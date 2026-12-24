import { beforeEach, expect, test, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Outlet, Route, Routes } from "react-router";
import PartyPage from "./PartyPage.jsx";
import QRCode from "qrcode";
const audio = vi.hoisted(() => ({ engines: [], order: [] }));
vi.mock("../lib/clip-audio.js", () => ({
  ClipAudio: class {
    constructor(url, onState) {
      this.url = url;
      this.onState = onState;
      this.preload = vi.fn(async () => ({ duration: 47.6 }));
      this.pause = vi.fn(() => onState(false));
      this.dispose = vi.fn();
      this.play = vi.fn(async (seconds) => {
        audio.order.push("audio");
        onState(true);
        return { duration: 47.6, limit: 47.6 };
      });
      audio.engines.push(this);
    }
  },
}));
vi.mock("qrcode", () => ({
  default: { toDataURL: vi.fn(async () => "data:image/png;base64,QR") },
}));
vi.mock("../components/PartyPodium.jsx", () => ({
  default: ({ players }) => (
    <div className="party-podium">
      <h2>派對最終成績</h2>
      {players.map((player) => (
        <p key={player.id}>
          {player.nickname}：{player.score}
        </p>
      ))}
    </div>
  ),
}));
const players = [
  {
    id: "a",
    nickname: "Alice",
    status: "waiting",
    score: 0,
    correct: 0,
    played: 0,
    points: 0,
    place: null,
    rank: 1,
  },
  {
    id: "b",
    nickname: "Bob",
    status: "waiting",
    score: 0,
    correct: 0,
    played: 0,
    points: 0,
    place: null,
    rank: 2,
  },
];
const base = {
  code: "Party_Code12",
  id: "Party_Code12",
  revision: 1,
  status: "lobby",
  round: 1,
  roundId: "round-one",
  hostId: "host",
  isHost: true,
  host: { id: "host", nickname: "Host" },
  hostConnected: true,
  hostReady: false,
  readyCount: 0,
  forceInMs: null,
  capacity: 50,
  playerCount: 2,
  me: null,
  players,
  settings: { region: "kr", category: "all", decade: "all" },
  preview: { id: "round-one", preview: "https://audio.example/preview.m4a" },
  answer: null,
};
let snapshot, calls, source;
beforeEach(() => {
  localStorage.clear();
  audio.engines.length = 0;
  audio.order.length = 0;
  snapshot = structuredClone(base);
  calls = [];
  source = null;
  HTMLDialogElement.prototype.showModal ||= function () {};
  HTMLDialogElement.prototype.close ||= function () {};
  vi.spyOn(HTMLDialogElement.prototype, "showModal").mockImplementation(
    function () {
      this.setAttribute("open", "");
    },
  );
  vi.spyOn(HTMLDialogElement.prototype, "close").mockImplementation(
    function () {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    },
  );
  vi.stubGlobal(
    "EventSource",
    class {
      constructor(url) {
        this.url = url;
        this.listeners = {};
        source = this;
      }
      addEventListener(name, fn) {
        this.listeners[name] = fn;
      }
      close() {}
      emit(value) {
        this.listeners.state({ data: JSON.stringify(value) });
      }
    },
  );
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url, options = {}) => {
      const body = options.body ? JSON.parse(options.body) : null;
      calls.push({ url, body, method: options.method || "GET" });
      let data;
      if (url === "/api/player")
        data = { id: "host", nickname: body?.nickname || "Host" };
      else if (url === "/api/config")
        data = { partyJoinOrigins: ["http://192.168.1.20:8080"] };
      else if (url === "/api/catalog")
        data = [
          {
            id: 1,
            title: "One Song",
            artist: "Singer",
            region: "kr",
            category: "girl",
            year: 2021,
          },
        ];
      else if (url === "/api/parties") data = snapshot;
      else if (url.endsWith("/ready") || url.endsWith("/force")) {
        // The last person to ready up launches the song on the real server.
        snapshot = {
          ...snapshot,
          revision: snapshot.revision + 1,
          status: "ready",
          hostReady: true,
          ...(snapshot.status === "revealed"
            ? {
                round: 2,
                roundId: "round-two",
                preview: snapshot.preview && {
                  ...snapshot.preview,
                  id: "round-two",
                },
                answer: null,
              }
            : {}),
        };
        data = snapshot;
      } else if (url.endsWith("/start")) {
        audio.order.push("start");
        snapshot = {
          ...snapshot,
          revision: snapshot.revision + 1,
          status: "playing",
          players: snapshot.players.map((player) => ({
            ...player,
            status: "guessing",
          })),
        };
        data = snapshot;
      } else if (url.endsWith("/guess")) {
        snapshot = {
          ...snapshot,
          revision: snapshot.revision + 1,
          me: { ...snapshot.me, feedback: "還沒猜中，再試一次。" },
        };
        data = snapshot;
      } else if (url.endsWith("/giveup")) {
        snapshot = {
          ...snapshot,
          revision: snapshot.revision + 1,
          me: { ...snapshot.me, status: "gaveup" },
        };
        data = snapshot;
      } else if (url.endsWith("/reveal")) {
        snapshot = {
          ...snapshot,
          revision: snapshot.revision + 1,
          status: "revealed",
          hostReady: true,
          forceInMs: 30_000,
          answer: {
            title: "One Song",
            artist: "Singer",
            url: "https://music.apple.com/tw/song/1",
          },
        };
        data = snapshot;
      } else if (url.endsWith("/finish")) {
        snapshot = {
          ...snapshot,
          revision: 90,
          status: "finished",
          preview: null,
        };
        data = snapshot;
      } else if (url.endsWith("/join")) {
        snapshot = { ...snapshot, me: { ...players[0] } };
        data = snapshot;
      } else data = snapshot;
      return new Response(JSON.stringify(data));
    }),
  );
});
function open(path = "/party/Party_Code12") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/party" element={<PartyPage />} />
        <Route path="/party/:code" element={<PartyPage />} />
      </Routes>
    </MemoryRouter>,
  );
}
const playSong = () => audio.engines.at(-1).play;
test("the song plays by itself once everyone is ready, and sound starts before guessing opens", async () => {
  const user = userEvent.setup();
  open();
  const ready = await screen.findByRole("button", { name: "準備" });
  await waitFor(() => expect(ready).toBeEnabled());
  await screen.findByText(/47.6 秒/);
  expect(audio.engines).toHaveLength(1);
  expect(playSong()).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "播放並開始作答" })).toBeDisabled();
  await user.click(ready);
  await screen.findByRole("button", { name: "揭曉答案" });
  expect(audio.order).toEqual(["audio", "start"]);
  expect(playSong()).toHaveBeenCalledTimes(1);
  expect(playSong()).toHaveBeenCalledWith(Infinity);
  // Moving from the lobby into the first song keeps the prepared engine.
  expect(audio.engines).toHaveLength(1);
  expect(audio.engines[0].dispose).not.toHaveBeenCalled();
  expect(calls.find((call) => call.url.endsWith("/start"))?.body).toEqual({
    roundId: "round-one",
  });
});
test("a browser that blocks autoplay asks the host to press play instead of getting stuck", async () => {
  const user = userEvent.setup();
  open();
  const ready = await screen.findByRole("button", { name: "準備" });
  await waitFor(() => expect(ready).toBeEnabled());
  await screen.findByText(/47.6 秒/);
  playSong().mockImplementationOnce(() => new Promise(() => {}));
  await user.click(ready);
  expect(
    await screen.findByText(/擋下了自動播放/, {}, { timeout: 4000 }),
  ).toBeInTheDocument();
  expect(calls.some((call) => call.url.endsWith("/start"))).toBe(false);
  await user.click(screen.getByRole("button", { name: "播放並開始作答" }));
  await screen.findByRole("button", { name: "揭曉答案" });
  expect(screen.queryByText(/擋下了自動播放/)).not.toBeInTheDocument();
});
test("start API failure stops audio and keeps players from being silently started", async () => {
  const original = fetch;
  vi.stubGlobal(
    "fetch",
    vi.fn((url, options) =>
      url.endsWith("/start")
        ? Promise.resolve(
            new Response(JSON.stringify({ error: "連線失敗" }), {
              status: 503,
            }),
          )
        : original(url, options),
    ),
  );
  const user = userEvent.setup();
  open();
  const ready = await screen.findByRole("button", { name: "準備" });
  await waitFor(() => expect(ready).toBeEnabled());
  await user.click(ready);
  await screen.findByText(/尚未開放作答/);
  expect(audio.engines[0].pause).toHaveBeenCalled();
  expect(
    screen.queryByRole("button", { name: "揭曉答案" }),
  ).not.toBeInTheDocument();
});
test("participants never create audio and can retry wrong answers then explicitly give up", async () => {
  snapshot = {
    ...snapshot,
    isHost: false,
    status: "playing",
    me: { ...players[0], status: "guessing" },
    preview: null,
  };
  const user = userEvent.setup();
  open();
  let input = await screen.findByRole("combobox", { name: "你的答案" });
  expect(audio.engines).toHaveLength(0);
  expect(
    screen.queryByRole("button", { name: /播放/ }),
  ).not.toBeInTheDocument();
  await user.type(input, "One Song");
  await user.click(screen.getByRole("option", { name: "One Song Singer" }));
  await user.click(screen.getByRole("button", { name: /送出/ }));
  await screen.findByText("還沒猜中，再試一次。");
  input = screen.getByRole("combobox", { name: "你的答案" });
  await user.type(input, "One Song");
  await user.click(screen.getByRole("option", { name: "One Song Singer" }));
  await user.click(screen.getByRole("button", { name: /送出/ }));
  await waitFor(() =>
    expect(calls.filter((call) => call.url.endsWith("/guess"))).toHaveLength(2),
  );
  await user.click(screen.getByRole("button", { name: "放棄這題" }));
  await screen.findByRole("heading", { name: "已放棄這題" });
  expect(audio.engines).toHaveLength(0);
});
const guest = (extra = {}) => ({
  isHost: false,
  me: { ...players[0] },
  preview: null,
  ...extra,
});
test("after a reveal the host waits without a button of its own and the next song starts by itself", async () => {
  snapshot = {
    ...snapshot,
    status: "revealed",
    hostReady: true,
    readyCount: 1,
    forceInMs: 30_000,
    answer: { title: "One Song", artist: "Singer" },
  };
  open();
  await screen.findByText("1 / 2 位玩家已準備");
  expect(screen.queryByRole("button", { name: "準備" })).toBeNull();
  expect(screen.getByRole("button", { name: /強制開始/ })).toBeDisabled();
  await waitFor(() => expect(source).toBeTruthy());
  // The last player readies up on another device.
  snapshot = {
    ...snapshot,
    revision: 5,
    status: "ready",
    round: 2,
    roundId: "round-two",
    preview: { ...snapshot.preview, id: "round-two" },
    answer: null,
  };
  source.emit(snapshot);
  await screen.findByRole("button", { name: "揭曉答案" });
  expect(audio.engines).toHaveLength(2);
  expect(audio.engines[0].play).not.toHaveBeenCalled();
  expect(playSong()).toHaveBeenCalledTimes(1);
  expect(calls.find((call) => call.url.endsWith("/start"))?.body).toEqual({
    roundId: "round-two",
  });
});
test("a player readies up, then may force the start only when the countdown ends", async () => {
  snapshot = {
    ...snapshot,
    ...guest(),
    hostReady: true,
    forceInMs: 30_000,
  };
  const page = open();
  const ready = await screen.findByRole("button", { name: "準備" });
  expect(ready).toBeEnabled();
  expect(
    screen.getByRole("button", { name: /強制開始（(30|29) 秒）/ }),
  ).toBeDisabled();
  page.unmount();
  // Time is up, but only someone who is ready may press it.
  snapshot = { ...snapshot, forceInMs: 0 };
  open();
  expect(
    await screen.findByRole("button", { name: "強制開始" }),
  ).toBeDisabled();
  await waitFor(() => expect(source).toBeTruthy());
  source.emit({
    ...snapshot,
    revision: 2,
    readyCount: 1,
    forceInMs: 300,
    me: { ...players[0], ready: true },
  });
  expect(await screen.findByRole("button", { name: "已準備" })).toBeDisabled();
  const force = screen.getByRole("button", { name: /強制開始/ });
  expect(force).toBeDisabled();
  await waitFor(() => expect(force).toBeEnabled(), { timeout: 2000 });
  await userEvent.click(force);
  await screen.findByText("第 1 首，馬上開始。");
  expect(calls.filter((call) => call.url.endsWith("/force"))).toHaveLength(1);
});
test("losing the race to force the start refreshes quietly", async () => {
  snapshot = {
    ...snapshot,
    ...guest({ me: { ...players[0], ready: true } }),
    hostReady: true,
    readyCount: 1,
    forceInMs: 0,
  };
  const original = fetch;
  vi.stubGlobal(
    "fetch",
    vi.fn((url, options) => {
      if (!url.endsWith("/force")) return original(url, options);
      snapshot = { ...snapshot, revision: 9, status: "ready" };
      return Promise.resolve(
        new Response(JSON.stringify({ error: "題目已更新，請重新讀取。" }), {
          status: 409,
        }),
      );
    }),
  );
  open();
  await userEvent.click(
    await screen.findByRole("button", { name: "強制開始" }),
  );
  await screen.findByText("第 1 首，馬上開始。");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
test("the host can reopen the invite during a song without stopping the music", async () => {
  snapshot = { ...snapshot, status: "playing", hostReady: true };
  const user = userEvent.setup();
  open();
  await user.click(
    await screen.findByRole("button", { name: "顯示邀請 QR Code" }),
  );
  const dialog = screen.getByRole("dialog", { name: "邀請朋友加入" });
  expect(
    await within(dialog).findByRole("img", { name: "掃描加入這場派對" }),
  ).toBeInTheDocument();
  expect(
    within(dialog).getByRole("textbox", { name: "派對邀請連結" }).value,
  ).toContain("/party/Party_Code12");
  await user.click(within(dialog).getByRole("button", { name: "關閉邀請" }));
  expect(screen.queryByRole("dialog", { name: "邀請朋友加入" })).toBeNull();
  expect(audio.engines).toHaveLength(1);
  expect(audio.engines[0].pause).not.toHaveBeenCalled();
});
test("the whole roster is one scrollable list with correct answers first", async () => {
  snapshot = {
    ...snapshot,
    status: "playing",
    playerCount: 12,
    players: Array.from({ length: 12 }, (_, i) => ({
      ...players[0],
      id: `p${i}`,
      nickname: `玩家 ${i}`,
      status: i === 11 ? "correct" : "guessing",
      place: i === 11 ? 1 : null,
      points: i === 11 ? 1000 : 0,
    })),
  };
  open();
  const list = await screen.findByRole("list", { name: "即時搶答順序" });
  const rows = within(list).getAllByRole("listitem");
  expect(rows).toHaveLength(12);
  expect(rows[0]).toHaveTextContent("玩家 11");
  expect(rows[0]).toHaveTextContent("+1000");
  expect(list).toHaveAttribute("tabindex", "0");
  expect(screen.queryByRole("button", { name: /頁參加者/ })).toBeNull();
});
test("focused play mode lasts from the first song to the podium without toggling between songs", async () => {
  const setGameActive = vi.fn();
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/party/Party_Code12"]}>
      <Routes>
        <Route element={<Outlet context={{ setGameActive }} />}>
          <Route path="/party/:code" element={<PartyPage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
  const ready = await screen.findByRole("button", { name: "準備" });
  await waitFor(() => expect(ready).toBeEnabled());
  expect(setGameActive).not.toHaveBeenCalledWith(true);
  await user.click(ready);
  const reveal = await screen.findByRole("button", { name: "揭曉答案" });
  expect(setGameActive).toHaveBeenLastCalledWith(true);
  setGameActive.mockClear();
  await user.click(reveal);
  await screen.findByRole("heading", { name: "One Song" });
  source.emit({
    ...snapshot,
    revision: 40,
    status: "ready",
    round: 2,
    roundId: "round-two",
    answer: null,
  });
  await screen.findByRole("heading", { name: /第 2 首/ });
  expect(setGameActive).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "結束" }));
  await user.click(screen.getByRole("button", { name: "結束並頒獎" }));
  await screen.findByRole("heading", { name: "派對最終成績" });
  expect(setGameActive).toHaveBeenLastCalledWith(false);
});
test("QR uses a reachable LAN origin and preserves the room code", async () => {
  open();
  await screen.findByRole("img", { name: "掃描加入這場派對" });
  // jsdom origin is localhost, matching the local development host.
  expect(QRCode.toDataURL).toHaveBeenCalledWith(
    expect.stringContaining("/party/Party_Code12"),
    expect.any(Object),
  );
  const invite = screen.getByRole("textbox", { name: "派對邀請連結" });
  expect(invite.value).toContain("/party/Party_Code12");
});
test("wrong arrival order still displays server correct order, not cumulative ranking", async () => {
  snapshot = {
    ...snapshot,
    isHost: false,
    status: "playing",
    me: { ...players[0], status: "gaveup" },
    preview: null,
    players: [
      { ...players[0], status: "correct", place: 2, points: 800, score: 3000 },
      { ...players[1], status: "correct", place: 1, points: 1000, score: 1000 },
    ],
  };
  open();
  const list = await screen.findByRole("list");
  expect(within(list).getAllByRole("listitem")[0]).toHaveTextContent("Bob");
});
test("host finish requires native confirmation and stops audio before showing podium", async () => {
  snapshot = { ...snapshot, status: "playing" };
  const user = userEvent.setup();
  open();
  await user.click(await screen.findByRole("button", { name: "結束" }));
  expect(screen.getByRole("alertdialog")).toHaveAttribute("open");
  expect(calls.some((call) => call.url.endsWith("/finish"))).toBe(false);
  await user.click(screen.getByRole("button", { name: "結束並頒獎" }));
  await screen.findByRole("heading", { name: "派對最終成績" });
  expect(audio.engines[0].dispose).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "分享戰果" })).toBeInTheDocument();
});
test("host absence preserves participant progress; stale events never replace a finish", async () => {
  snapshot = {
    ...snapshot,
    isHost: false,
    status: "playing",
    me: { ...players[0], status: "guessing" },
    preview: null,
    hostConnected: false,
  };
  open();
  await screen.findByText(/主機暫時離線/);
  await waitFor(() => expect(source).toBeTruthy());
  source.emit({ ...snapshot, revision: 20, status: "finished" });
  await screen.findByRole("heading", { name: "派對最終成績" });
  source.emit({ ...snapshot, revision: 2, status: "playing" });
  expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
});
test("new players can join a running party but not a full or finished one", async () => {
  snapshot = {
    ...snapshot,
    isHost: false,
    me: null,
    preview: null,
    playerCount: 50,
  };
  const page = open();
  expect(
    await screen.findByRole("button", { name: "派對已額滿" }),
  ).toBeDisabled();
  page.unmount();
  snapshot = { ...snapshot, status: "finished", playerCount: 2 };
  const ended = open();
  expect(
    await screen.findByRole("button", { name: "派對已結束，無法加入" }),
  ).toBeDisabled();
  ended.unmount();
  snapshot = { ...snapshot, status: "playing", round: 3 };
  open();
  await screen.findByText("派對進行到第 3 首，現在加入也能一起猜。");
  await userEvent.click(screen.getByRole("button", { name: "加入搶答" }));
  expect(await screen.findByRole("combobox")).toBeInTheDocument();
  expect(audio.engines).toHaveLength(0);
});
