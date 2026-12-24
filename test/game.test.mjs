import { test } from "node:test";
import assert from "node:assert/strict";
import {
  filterPool,
  searchSongs,
  isCorrectGuess,
  exactSong,
  matchedAlias,
  openRegions,
  stagesForDuration,
  matchesDecade,
} from "../src/lib/game-logic.js";
const songs = [
  { id: 1, title: "七里香", artist: "周杰倫", region: "tw", category: "other" },
  { id: 2, title: "稻香", artist: "周杰倫", region: "tw", category: "other" },
  {
    id: 3,
    title: "How You Like That",
    artist: "BLACKPINK",
    region: "kr",
    category: "girl",
  },
  {
    id: 4,
    title: "How You Like That",
    artist: "BLACKPINK",
    region: "kr",
    category: "girl",
  },
  {
    id: 5,
    title: "七里香",
    artist: "Cover artist",
    region: "other",
    category: "other",
  },
];
test("decades include their exact boundaries and intersect language and voice", () => {
  const rows = [
    "1999",
    "2000",
    "2009",
    "2010",
    "2019",
    "2020",
    "2029",
    "2030",
    "",
    null,
    "2004x",
  ].map((year, id) => ({ id, year, region: "tw", category: "boy" }));
  assert.deepEqual(
    filterPool(rows, "tw", "boy", "2000s").map((s) => s.year),
    ["2000", "2009"],
  );
  assert.deepEqual(
    filterPool(rows, "tw", "boy", "2010s").map((s) => s.year),
    ["2010", "2019"],
  );
  assert.deepEqual(
    filterPool(rows, "tw", "boy", "2020s").map((s) => s.year),
    ["2020", "2029"],
  );
  assert.equal(filterPool(rows, "kr", "boy", "2000s").length, 0);
  assert.equal(filterPool(rows, "tw", "girl", "2000s").length, 0);
  assert.equal(filterPool(rows, "tw", "boy").length, rows.length);
  assert.equal(matchesDecade("", "unknown"), true);
  assert.equal(matchesDecade("2004", "unknown"), false);
  assert.equal(matchesDecade("2004", "invalid"), false);
});
test("region and artist-type filters intersect without including unclassified songs", () => {
  assert.deepEqual(
    filterPool(songs, "tw").map((s) => s.id),
    [1, 2],
  );
  assert.deepEqual(
    filterPool(songs, "kr", "girl").map((s) => s.id),
    [3, 4],
  );
  assert.deepEqual(filterPool(songs, "tw", "girl"), []);
  assert.equal(filterPool(songs).length, 2);
  assert.deepEqual(filterPool(songs, "all"), []);
  assert.deepEqual(filterPool(songs, "other"), []);
  assert.deepEqual(
    filterPool([{ ...songs[2], categoryReview: 1 }], "kr", "all"),
    [],
  );
});
test("autocomplete searches artist, title and combined text; deduplicates album versions", () => {
  assert.equal(searchSongs(songs, "周杰倫").length, 2);
  assert.equal(searchSongs(songs, "ｂｌａｃｋｐｉｎｋ")[0].id, 3);
  assert.equal(searchSongs(songs, "周杰倫 七里香")[0].id, 1);
  assert.equal(searchSongs(songs, "七里香").length, 2);
  assert.equal(searchSongs(songs, "").length, 0);
  assert.equal(searchSongs(filterPool(songs, "kr"), "周杰倫").length, 0);
  assert.equal(searchSongs(songs, "周杰倫", 1).length, 1);
});
test("free text cannot be scored without a selected song", () => {
  assert.equal(isCorrectGuess(songs[2], " ＨＯＷ you-like that! "), false);
  assert.equal(isCorrectGuess(songs[2], "BLACKPINK"), false);
  assert.equal(isCorrectGuess(songs[2], "How You"), false);
  assert.equal(isCorrectGuess(songs[0], "七里香"), false);
  assert.equal(isCorrectGuess(songs[0], "？！"), false);
});
test("selected songs accept another album version but reject a different artist with the same title", () => {
  assert.equal(isCorrectGuess(songs[2], songs[3].title, songs[3]), true);
  assert.equal(isCorrectGuess(songs[0], songs[4].title, songs[4]), false);
});

test("clip tiers preserve scores and stop at the actual preview length", () => {
  assert.deepEqual(
    stagesForDuration(30).map((x) => [x.seconds, x.points]),
    [
      [1, 1000],
      [6, 800],
      [12, 600],
      [18, 400],
      [24, 200],
      [30, 100],
    ],
  );
  assert.deepEqual(
    stagesForDuration(8).map((x) => [x.seconds, x.points]),
    [
      [1, 1000],
      [6, 800],
      [8, 600],
    ],
  );
  assert.deepEqual(stagesForDuration(0.5), [{ seconds: 0.5, points: 1000 }]);
  assert.equal(stagesForDuration(90).at(-1).seconds, 90);
  assert.equal(stagesForDuration(NaN).at(-1).seconds, 30);
});

test("search returns all artist songs and ranks exact titles before partial and token matches", () => {
  const tracks = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    title: `Song ${i}`,
    artist: "Singer",
  }));
  assert.equal(searchSongs(tracks, "Singer").length, 20);
  assert.equal(searchSongs(tracks, "Song 1")[0].id, 1);
  assert.equal(searchSongs(tracks, "1 Singer Song")[0].id, 1);
  assert.equal(searchSongs(tracks, "ｓｉｎｇｅｒ　ｓｏｎｇ　１９")[0].id, 19);
  assert.equal(searchSongs(tracks, "missing").length, 0);
});
test("Japanese songs are found by translation, either character form, kana and romanized names", () => {
  const list = [
    {
      id: 1,
      title: "雪の華",
      artist: "中島美嘉",
      aliases: { title: ["雪花", "yuki no hana"], artist: [] },
    },
    {
      id: 2,
      title: "ブルーバード",
      artist: "いきものがかり",
      aliases: { title: ["青鳥", "blue bird"], artist: ["生物股長"] },
    },
    { id: 3, title: "残響散歌", artist: "Aimer" },
    { id: 4, title: "恋", artist: "星野源" },
    { id: 5, title: "SEASONS", artist: "浜崎あゆみ" },
  ];
  const find = (query) => searchSongs(list, query).map((song) => song.id);
  for (const query of ["雪花", "雪の華", "雪", "Yuki no Hana", "yukinohana"])
    assert.deepEqual(find(query), [1], query);
  for (const query of ["青鳥", "ぶるーばーど", "ブルーバード", "生物股長"])
    assert.deepEqual(find(query), [2], query);
  for (const query of ["殘響散歌", "残響", "殘響 aimer"])
    assert.deepEqual(find(query), [3], query);
  assert.deepEqual(find("戀"), [4]);
  const long = [
    {
      id: 9,
      title: "群青",
      artist: "YOASOBI",
      region: "jp",
      aliases: { title: ["gunjou"], artist: [] },
    },
  ];
  for (const query of ["gunjou", "gunjo", "Gunjo"])
    assert.equal(searchSongs(long, query).length, 1, query);
  assert.deepEqual(find("濱崎"), [5]);
  assert.deepEqual(find("美嘉 雪花"), [1]);
  assert.equal(exactSong(list, "雪花").id, 1);
  // Say which name matched, but stay quiet when the visible text already shows it.
  assert.deepEqual(matchedAlias(list[0], "雪花"), { title: "雪花" });
  assert.deepEqual(matchedAlias(list[1], "生物"), { artist: "生物股長" });
  assert.deepEqual(matchedAlias(list[0], "雪の"), {});
  assert.deepEqual(matchedAlias(list[2], "殘響"), {});
  // Folding is for searching only; answers still compare the real titles.
  assert.equal(
    isCorrectGuess(list[3], "", { title: "戀", artist: "星野源" }),
    false,
  );
});
test("Chinese names of Western artists find their songs", () => {
  const list = [
    {
      id: 1,
      title: "Love Story",
      artist: "Taylor Swift",
      aliases: { title: [], artist: ["泰勒絲"] },
    },
    {
      id: 2,
      title: "This Love",
      artist: "Maroon 5",
      aliases: { title: [], artist: ["魔力紅"] },
    },
  ];
  assert.deepEqual(
    searchSongs(list, "泰勒絲").map((s) => s.id),
    [1],
  );
  assert.deepEqual(
    searchSongs(list, "魔力紅 love").map((s) => s.id),
    [2],
  );
  assert.equal(searchSongs(list, "love").length, 2);
});
test("catalogs without an opened song are not offered to players", () => {
  assert.deepEqual(Object.keys(openRegions([])), ["tw", "kr", "en", "jp"]);
  assert.deepEqual(
    Object.keys(openRegions([{ region: "kr" }, { region: "tw" }])),
    ["tw", "kr"],
  );
  assert.deepEqual(openRegions([{ region: "jp" }]), { jp: "日文" });
});
