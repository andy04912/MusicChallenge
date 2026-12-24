import { isRegion, regions } from "../../regions.mjs";
import { foldText } from "./search-text.js";
// Compare text without casing, spacing or punctuation differences. Preserve
// letters, numbers and diacritics so unrelated titles do not become equal.
export const normalize = (value) =>
  String(value || "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[\p{P}\p{Z}\p{S}\s]/gu, "");
export const songKey = (song) =>
  `${normalize(song.title)}|${normalize(song.artist)}`;
export const decadeLabels = {
  all: "不限年代",
  "2000s": "2000–2009",
  "2010s": "2010–2019",
  "2020s": "2020–2029",
};
export function matchesDecade(year, decade = "all") {
  if (decade === "all") return true;
  const known = /^(19|20)\d{2}$/.test(String(year ?? ""));
  if (decade === "unknown") return !known;
  if (!known || !Object.hasOwn(decadeLabels, decade)) return false;
  const start = Number(decade.slice(0, 4));
  return Number(year) >= start && Number(year) < start + 10;
}
// Offer only catalogs that have opened songs, so an unreviewed one never shows
// up as an empty choice. Until the catalog loads, list them all.
export function openRegions(songs) {
  const open = new Set(songs.map((song) => song.region));
  return songs.length
    ? Object.fromEntries(
        Object.entries(regions).filter(([region]) => open.has(region)),
      )
    : regions;
}
export const filterPool = (
  songs,
  region = "kr",
  category = "all",
  decade = "all",
) =>
  songs.filter(
    (song) =>
      isRegion(region) &&
      song.region === region &&
      !song.categoryReview &&
      matchesDecade(song.year, decade) &&
      (category === "all" || song.category === category),
  );

export const clipTiers = [
  { seconds: 1, points: 1000 },
  { seconds: 6, points: 800 },
  { seconds: 12, points: 600 },
  { seconds: 18, points: 400 },
  { seconds: 24, points: 200 },
  { seconds: Infinity, points: 100 },
];
export function stagesForDuration(duration = 0) {
  const end = Number.isFinite(duration) && duration > 0 ? duration : 30;
  const stages = [];
  for (const tier of clipTiers) {
    stages.push({ ...tier, seconds: Math.min(tier.seconds, end) });
    if (tier.seconds >= end) break;
  }
  return stages;
}
// Search is more forgiving than answer matching: it also accepts translated
// names, romanized Japanese and either form of a shared Chinese character.
export const searchKey = (value) => foldText(normalize(value));
// Romanized Japanese is written with or without long vowels: gunjou, gunjo.
const romanized = (song, name) =>
  song.region === "jp" && /^[a-z0-9]+$/.test(name) && /ou|oo|uu/.test(name)
    ? [name, name.replace(/ou|oo/g, "o").replace(/uu/g, "u")]
    : [name];
const searchIndexes = new WeakMap();
function songSearchIndex(songs) {
  if (searchIndexes.has(songs)) return searchIndexes.get(songs);
  const seen = new Set();
  const entries = [],
    titles = new Map();
  for (const song of songs) {
    const key = songKey(song);
    if (!seen.has(key)) {
      seen.add(key);
      const names = [song.title, ...(song.aliases?.title || [])]
          .map(searchKey)
          .flatMap((name) => romanized(song, name)),
        artists = [song.artist, ...(song.aliases?.artist || [])].map(searchKey);
      entries.push({ song, titles: names, artists });
      for (const title of new Set(names)) {
        const matches = titles.get(title) || [];
        matches.push(song);
        titles.set(title, matches);
      }
    }
  }
  // The catalog/filtered pool is immutable. Prepare once, not on each keypress.
  entries.sort((a, b) => a.song.title.localeCompare(b.song.title, "zh-Hant"));
  const index = { entries, titles };
  searchIndexes.set(songs, index);
  return index;
}
export function exactSong(songs, query) {
  const matches = songSearchIndex(songs).titles.get(searchKey(query));
  // Different singers with the same title still require an explicit choice.
  return matches?.length === 1 ? matches[0] : null;
}
export function searchSongs(songs, query, limit = Infinity) {
  const q = searchKey(query);
  if (!q) return [];
  const tokens = String(query)
    .normalize("NFKC")
    .split(/[\p{P}\p{Z}\p{S}\s]+/u)
    .map(searchKey)
    .filter(Boolean);
  const { entries } = songSearchIndex(songs);
  const matching = ({ titles, artists }) => {
    if (titles.includes(q)) return 0;
    if (titles.some((title) => title.startsWith(q))) return 1;
    if (artists.includes(q)) return 2;
    if (titles.some((title) => title.includes(q))) return 3;
    if (artists.some((artist) => artist.startsWith(q))) return 4;
    if (artists.some((artist) => artist.includes(q))) return 5;
    if (
      titles.some((title) =>
        artists.some(
          (artist) =>
            (artist + title).includes(q) || (title + artist).includes(q),
        ),
      )
    )
      return 6;
    const names = [...titles, ...artists];
    return tokens.length > 1 &&
      tokens.every((token) => names.some((name) => name.includes(token)))
      ? 7
      : Infinity;
  };
  return entries
    .map((entry) => ({ ...entry, rank: matching(entry) }))
    .filter((entry) => Number.isFinite(entry.rank))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((entry) => entry.song);
}
// The other name that matched, so a result found by translation makes sense.
export function matchedAlias(song, query) {
  const q = searchKey(query),
    matching = (names = []) =>
      names.find((name) => searchKey(name).includes(q));
  if (
    !q ||
    [song.title, song.artist].some((name) => searchKey(name).includes(q))
  )
    return {};
  const title = matching(song.aliases?.title);
  return title ? { title } : { artist: matching(song.aliases?.artist) };
}
export function isCorrectGuess(answer, text, selectedSong = null) {
  if (selectedSong) return songKey(answer) === songKey(selectedSong);
  return false;
}
