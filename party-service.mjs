import { randomBytes, randomInt } from "node:crypto";
import { isRegion } from "./regions.mjs";
const fail = (status, message) => Object.assign(new Error(message), { status });
const norm = (value) =>
  String(value || "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[\p{P}\p{Z}\p{S}\s]/gu, "");
const shuffle = (input) => {
  const copy = [...input];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const newRoundId = () => randomBytes(15).toString("base64url");
export const ROOM_TIMEOUTS = { idleMs: 10 * 60_000, offlineMs: 2 * 60_000 };
// Everyone readies up before a song. After forceMs any ready person may start;
// players offline for awayMs no longer hold up the rest of the party.
export const READY_RULES = { forceMs: 30_000, awayMs: 20_000 };
// Presence is process-local. After a restart allow two minutes to reconnect,
// while the persisted activity timestamp still enforces the idle deadline.
export function roomTimeouts(listeners, now, policy = ROOM_TIMEOUTS) {
  const bootAt = now(),
    missing = new Map();
  const key = (id, player) => `${id}:${player}`;
  return {
    connected(id, player) {
      missing.delete(key(id, player));
    },
    disconnected(id, player) {
      if (!listeners.get(id)?.get(player)?.size)
        missing.set(key(id, player), now());
    },
    offlineFor(id, player) {
      const since = missing.get(key(id, player));
      return since === undefined ? 0 : now() - since;
    },
    track(s) {
      for (const id of s.kind === "party"
        ? [s.host.id]
        : s.members.map((m) => m.id)) {
        if (!listeners.get(s.id)?.get(id)?.size && !missing.has(key(s.id, id)))
          missing.set(key(s.id, id), now());
      }
    },
    reason(s) {
      if (["finished", "closed"].includes(s.status)) return null;
      if (now() - (s.lastActivityAt ?? s.createdAt) >= policy.idleMs)
        return "idle";
      const required =
        s.kind === "party" ? [s.host.id] : s.members.map((m) => m.id);
      if (
        required.some(
          (id) =>
            !listeners.get(s.id)?.get(id)?.size &&
            now() -
              (missing.get(key(s.id, id)) ?? Math.max(bootAt, s.createdAt)) >=
              policy.offlineMs,
        )
      )
        return "disconnected";
      return null;
    },
    forget(id) {
      for (const k of missing.keys())
        if (k.startsWith(`${id}:`)) missing.delete(k);
    },
    clear() {
      missing.clear();
    },
  };
}
export function createPartyService({
  db,
  getPublishedSongs,
  getPublishedSong = (id) => getPublishedSongs().find((song) => song.id === id),
  now = () => Date.now(),
  timeouts = ROOM_TIMEOUTS,
}) {
  db.exec(
    "CREATE TABLE IF NOT EXISTS game_states(id TEXT PRIMARY KEY,kind TEXT NOT NULL,value TEXT NOT NULL,updatedAt INTEGER NOT NULL)",
  );
  const listeners = new Map();
  const deadlines = roomTimeouts(listeners, now, timeouts);
  db.exec(
    "CREATE INDEX IF NOT EXISTS game_room_status ON game_states(kind, json_extract(value, '$.status'))",
  );
  // The catalog is immutable for a room. Persist it once, rather than rewriting
  // hundreds of full song objects on every guess. Legacy rooms migrate on write.
  db.exec(
    "CREATE TABLE IF NOT EXISTS party_catalogs(id TEXT PRIMARY KEY,value TEXT NOT NULL)",
  );
  const saveCatalog = db.prepare(
    "INSERT OR IGNORE INTO party_catalogs VALUES (?,?)",
  );
  const readCatalog = db.prepare("SELECT value FROM party_catalogs WHERE id=?");
  const saveState = db.prepare(
    "INSERT OR REPLACE INTO game_states VALUES (?,?,?,?)",
  );
  const readState = db.prepare(
    "SELECT value,updatedAt FROM game_states WHERE id=? AND kind='party'",
  );
  const activeStates = db.prepare(
    "SELECT id FROM game_states WHERE kind='party' AND json_extract(value, '$.status') IN ('lobby','ready','playing','revealed')",
  );
  const catalogs = new Map();
  function catalog(id) {
    if (!catalogs.has(id)) {
      const row = readCatalog.get(id);
      if (!row) throw new Error("Party catalog missing");
      const pool = JSON.parse(row.value);
      catalogs.set(id, { pool, songs: new Map(pool.map((s) => [s.id, s])) });
      if (catalogs.size > 32) catalogs.delete(catalogs.keys().next().value);
    }
    const value = catalogs.get(id);
    catalogs.delete(id);
    catalogs.set(id, value);
    return value;
  }
  const save = (s) => {
    const { pool, deck, ...state } = s;
    if (s.storageVersion !== 2) saveCatalog.run(s.id, JSON.stringify(pool));
    saveState.run(
      s.id,
      "party",
      JSON.stringify({
        ...state,
        storageVersion: 2,
        deck: deck.map((song) => song.id),
      }),
      now(),
    );
  };
  const read = (id) => {
    const row = readState.get(id);
    if (!row) throw fail(404, "找不到派對房間。");
    const state = JSON.parse(row.value);
    if (state.storageVersion === 2) {
      const assets = catalog(id);
      state.pool = assets.pool;
      state.deck = state.deck.map((id) => assets.songs.get(id));
    }
    state.lastActivityAt ??= row.updatedAt;
    return state;
  };
  const member = (s, p) => s.members.find((m) => m.id === p.id);
  const access = (s, p) => {
    if (p.id !== s.host.id && !member(s, p)) throw fail(403, "請先加入派對。");
  };
  const host = (s, p) => {
    if (p.id !== s.host.id) throw fail(403, "只有主持人可以操作。");
  };
  const ranking = (s) =>
    [...s.members].sort(
      (a, b) =>
        b.score - a.score ||
        b.correct - a.correct ||
        a.orderTotal - b.orderTotal ||
        a.joinOrder - b.joinOrder,
    );
  // Between songs the host is always ready; only the first song needs the host
  // to confirm that people have arrived.
  const gathering = (s) => ["lobby", "revealed"].includes(s.status);
  const hostReady = (s) => s.status !== "lobby" || !!s.hostReady;
  const forceInMs = (s) =>
    gathering(s) && hostReady(s)
      ? Math.max(0, READY_RULES.forceMs - (now() - (s.readySince ?? 0)))
      : null;
  const everyoneReady = (s) =>
    gathering(s) &&
    hostReady(s) &&
    s.members.some((m) => m.ready) &&
    s.members.every(
      (m) => m.ready || deadlines.offlineFor(s.id, m.id) >= READY_RULES.awayMs,
    );
  function advance(s) {
    const previous = s.deck[s.cursor];
    s.round++;
    s.cursor++;
    if (s.cursor >= s.deck.length) {
      s.deck = shuffle(s.pool);
      if (s.deck.length > 1 && s.deck[0].id === previous.id)
        [s.deck[0], s.deck[1]] = [s.deck[1], s.deck[0]];
      s.cursor = 0;
    }
    s.roundId = newRoundId();
    s.correctCount = 0;
  }
  // "ready" means the song is chosen and waits only for the host's audio.
  function launch(s) {
    if (s.status === "revealed") advance(s);
    s.status = "ready";
    for (const m of s.members) {
      m.status = "waiting";
      m.ready = false;
      m.place = null;
      m.points = 0;
      m.feedback = "";
    }
  }
  const playerViews = new WeakMap();
  function view(s, p) {
    const isHost = s.host.id === p.id,
      mine = member(s, p),
      authorized = isHost || !!mine;
    const { preview: _privateAudio, ...publicSong } = s.deck[s.cursor];
    if (authorized && !playerViews.has(s))
      playerViews.set(
        s,
        ranking(s).map((m, i) => ({
          id: m.id,
          nickname: m.nickname,
          status: m.status,
          ready: !!m.ready,
          score: m.score,
          correct: m.correct,
          played: m.played,
          place: m.place,
          points: m.points,
          rank: i + 1,
        })),
      );
    const players = authorized ? playerViews.get(s) : [];
    return {
      id: s.id,
      code: s.id,
      revision: s.revision,
      status: s.status,
      settings: s.settings,
      round: s.round,
      roundId: s.roundId,
      hostId: authorized ? s.host.id : null,
      host: authorized ? s.host : { nickname: s.host.nickname },
      isHost,
      me: mine
        ? { ...players.find((m) => m.id === p.id), feedback: mine.feedback }
        : null,
      players,
      capacity: 50,
      playerCount: s.members.length,
      hostConnected: !!listeners.get(s.id)?.get(s.host.id)?.size,
      hostReady: hostReady(s),
      readyCount: s.members.filter((m) => m.ready).length,
      forceInMs: forceInMs(s),
      totalRounds: s.status === "finished" ? s.completedRounds : null,
      completedRounds: s.completedRounds,
      preview:
        isHost && s.status !== "finished"
          ? { id: s.roundId, preview: s.deck[s.cursor].preview }
          : null,
      answer:
        authorized && s.status === "revealed"
          ? isHost
            ? s.deck[s.cursor]
            : publicSong
          : null,
      endedBy: authorized ? s.endedBy || null : null,
      endReason: s.endReason || null,
    };
  }
  function emit(s, onlyPlayer = null) {
    for (const [id, set] of listeners.get(s.id) || [])
      if (!onlyPlayer || id === onlyPlayer) {
        const snapshot = view(s, { id });
        for (const callback of set) callback(snapshot);
      }
  }
  function transaction(id, fn, recipient = () => null) {
    db.exec("BEGIN IMMEDIATE");
    let state;
    try {
      state = fn();
      state.lastActivityAt = now();
      save(state);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
    emit(state, recipient());
    if (state.status === "finished") deadlines.forget(id);
    return state;
  }
  function create(p, input = {}) {
    const settings = {
      region: input.region ?? "kr",
      category: input.category ?? "all",
      decade: input.decade ?? "all",
    };
    if (
      !isRegion(settings.region) ||
      !["all", "boy", "girl", "other"].includes(settings.category) ||
      !["all", "2000s", "2010s", "2020s"].includes(settings.decade)
    )
      throw fail(400, "派對設定不正確。");
    const pool = getPublishedSongs().filter(
      (song) =>
        song.region === settings.region &&
        (settings.category === "all" || song.category === settings.category) &&
        (settings.decade === "all" ||
          (Number(song.year) >= Number(settings.decade.slice(0, 4)) &&
            Number(song.year) < Number(settings.decade.slice(0, 4)) + 10)),
    );
    const unique = [
      ...new Map(
        pool.map((song) => [`${norm(song.title)}|${norm(song.artist)}`, song]),
      ).values(),
    ];
    if (!unique.length) throw fail(400, "這個分類還沒有開放歌曲。");
    const state = {
      id: `P${randomBytes(11).toString("base64url")}`,
      kind: "party",
      revision: 0,
      status: "lobby",
      settings,
      host: { id: p.id, nickname: p.nickname },
      hostId: p.id,
      members: [],
      round: 1,
      roundId: newRoundId(),
      completedRounds: 0,
      correctCount: 0,
      pool: unique,
      deck: shuffle(unique),
      cursor: 0,
      history: [],
      createdAt: now(),
      lastActivityAt: now(),
    };
    db.exec("BEGIN IMMEDIATE");
    try {
      save(state);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
    deadlines.track(state);
    return view(state, p);
  }
  function join(id, p) {
    expire(id);
    const original = read(id);
    if (p.id === original.host.id || member(original, p))
      return view(original, p);
    const state = transaction(id, () => {
      const s = read(id);
      if (s.status === "finished") throw fail(409, "派對已結束，無法加入。");
      if (s.members.length >= 50) throw fail(409, "派對已滿，最多 50 位玩家。");
      s.members.push({
        id: p.id,
        nickname: p.nickname,
        joinOrder: s.members.length,
        // Latecomers may answer the current song; earlier answers rank first.
        status: s.status === "playing" ? "guessing" : "waiting",
        ready: false,
        score: 0,
        correct: 0,
        played: 0,
        orderTotal: 0,
        place: null,
        points: 0,
        feedback: "",
      });
      s.revision++;
      return s;
    });
    return view(state, p);
  }
  function settle(s) {
    if (s.settledRound === s.round) return;
    for (const m of s.members) {
      if (m.status !== "correct") m.status = "gaveup";
      m.ready = false;
      m.played++;
      m.feedback = "";
      s.history.push({
        playerId: m.id,
        round: s.round,
        points: m.points,
        correct: m.status === "correct",
      });
    }
    s.history = s.history.slice(-1000);
    s.completedRounds++;
    s.settledRound = s.round;
    s.status = "revealed";
    s.readySince = now();
  }
  function mutate(id, p, action, input = {}) {
    expire(id);
    let notifyOnly = null;
    const state = transaction(
      id,
      () => {
        const s = read(id);
        access(s, p);
        if (typeof input.roundId !== "string" || input.roundId !== s.roundId)
          throw fail(409, "題目已更新，請重新讀取。");
        if (s.status === "finished") throw fail(409, "派對已結束。");
        const m = member(s, p);
        if (["start", "reveal", "finish"].includes(action)) host(s, p);
        if (action === "ready") {
          if (!gathering(s)) throw fail(409, "這一題已經開始。");
          if (m) m.ready = true;
          else {
            if (!s.members.length) throw fail(409, "至少需要一位玩家加入。");
            if (!hostReady(s)) {
              s.hostReady = true;
              s.readySince = now();
            }
          }
          if (everyoneReady(s)) launch(s);
        } else if (action === "force") {
          if (!gathering(s)) throw fail(409, "這一題已經開始。");
          if (m && !m.ready) throw fail(403, "請先按準備，再強制開始。");
          if (!hostReady(s)) throw fail(409, "主控準備後才會開始倒數。");
          if (!s.members.length) throw fail(409, "至少需要一位玩家加入。");
          if (forceInMs(s) > 0) throw fail(409, "倒數結束後才能強制開始。");
          launch(s);
        } else if (action === "start") {
          if (gathering(s)) throw fail(409, "還有玩家沒準備好。");
          if (s.status !== "ready") throw fail(409, "這一題已開始。");
          s.status = "playing";
          s.startedAt = now();
          for (const m of s.members) {
            m.status = "guessing";
            m.feedback = "";
          }
        } else if (action === "guess" || action === "giveup") {
          if (!m) throw fail(403, "主持人不能參加搶答。");
          if (s.status !== "playing" || m.status !== "guessing")
            throw fail(409, "本題已完成或尚未開始。");
          if (action === "giveup") {
            m.status = "gaveup";
            m.feedback = "";
          } else {
            if (
              typeof input.answer !== "string" ||
              input.answer.length > 300 ||
              !norm(input.answer)
            )
              throw fail(400, "請輸入完整歌名。");
            const target = s.deck[s.cursor],
              selected = Number.isSafeInteger(input.songId)
                ? getPublishedSong(input.songId)
                : null;
            if (!selected) throw fail(400, "請從搜尋選單選擇歌曲。");
            const correct =
              norm(selected.title) === norm(target.title) &&
              norm(selected.artist) === norm(target.artist);
            if (correct) {
              m.status = "correct";
              m.place = ++s.correctCount;
              m.points = Math.max(100, 1100 - m.place * 100);
              m.score += m.points;
              m.correct++;
              m.orderTotal += m.place;
              m.feedback = "";
            } else {
              m.feedback = "還沒猜中，再試一次。";
              notifyOnly = p.id;
            }
          }
          if (s.members.every((m) => m.status !== "guessing")) settle(s);
        } else if (action === "reveal") {
          if (s.status !== "playing") throw fail(409, "請先開始播放這一題。");
          settle(s);
        } else if (action === "finish") {
          if (s.status === "playing") settle(s);
          s.status = "finished";
          s.endedBy = { id: p.id, nickname: s.host.nickname };
        } else throw fail(404, "找不到派對操作。");
        s.revision++;
        return s;
      },
      () => notifyOnly,
    );
    return view(state, p);
  }
  function resultData(s, p) {
    access(s, p);
    if (s.status !== "finished") throw fail(409, "請先結束派對，再分享成績。");
    const me = member(s, p),
      isHost = s.host.id === p.id;
    const players = ranking(s).map((m, i) => ({
      rank: i + 1,
      nickname: m.nickname,
      score: m.score,
      correct: m.correct,
      played: m.played,
      isYou: m.id === p.id,
    }));
    return {
      type: "party",
      mode: "party",
      isHost,
      settings: { ...s.settings },
      nickname: isHost ? s.host.nickname : me.nickname,
      score: me?.score || 0,
      correct: me?.correct || 0,
      played: me?.played ?? s.completedRounds,
      totalRounds: s.completedRounds,
      roundScores: isHost
        ? []
        : s.history
            .filter((r) => r.playerId === p.id)
            .slice(-20)
            .map((r) => ({
              round: r.round,
              points: r.points,
              correct: r.correct,
            })),
      roundScoresTotal: me?.played ?? s.completedRounds,
      players,
      outcome: isHost
        ? "host"
        : players.findIndex((m) => m.isYou) === 0
          ? "win"
          : "played",
    };
  }
  function canSubscribe(id, p) {
    expire(id);
    const s = read(id);
    access(s, p);
    if ((listeners.get(id)?.get(p.id)?.size || 0) >= 4)
      throw fail(429, "此玩家已開啟太多派對連線。");
    return view(s, p);
  }
  function subscribe(id, p, callback) {
    const snapshot = canSubscribe(id, p);
    if (snapshot.status === "finished") {
      callback(snapshot);
      return () => {};
    }
    const state = read(id),
      wasConnected = !!listeners.get(id)?.get(state.host.id)?.size;
    let room = listeners.get(id);
    if (!room) {
      room = new Map();
      listeners.set(id, room);
    }
    let set = room.get(p.id);
    if (!set) {
      set = new Set();
      room.set(p.id, set);
    }
    set.add(callback);
    deadlines.connected(id, p.id);
    if (p.id === state.host.id && !wasConnected) emit(state);
    else callback(view(state, p));
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      set.delete(callback);
      if (!set.size) room.delete(p.id);
      if (!room.size) listeners.delete(id);
      const latest = read(id);
      if (latest.status !== "finished") deadlines.disconnected(id, p.id);
      if (p.id === state.host.id && !room.has(p.id)) emit(latest);
    };
  }
  function expire(id) {
    const state = read(id),
      reason = deadlines.reason(state);
    if (!reason) return;
    transaction(id, () => {
      if (state.status === "playing") settle(state);
      state.status = "finished";
      state.endReason = reason;
      state.endedBy = { id: "system", nickname: "系統" };
      state.revision++;
      return state;
    });
  }
  function sweep() {
    for (const { id } of activeStates.all()) {
      expire(id);
      // Someone who closed the page may have been the last one not ready.
      if (everyoneReady(read(id)))
        transaction(id, () => {
          const s = read(id);
          launch(s);
          s.revision++;
          return s;
        });
    }
  }
  return {
    create,
    join,
    mutate,
    resultData,
    canSubscribe,
    subscribe,
    sweep,
    get: (id, p) => {
      expire(id);
      return view(read(id), p);
    },
    close: () => {
      listeners.clear();
      deadlines.clear();
      catalogs.clear();
    },
  };
}
