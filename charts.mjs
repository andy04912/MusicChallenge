import { excludedVersionReason } from './classify.mjs';
import { regions } from './regions.mjs';
// Taiwan charts only; never use another country's chart. The streaming Top 100
// mixes every language, so Japanese uses Apple's own Taiwan J-Pop chart and
// Western songs, which have no chart, are gathered from both kinds.
const feeds = {
  streaming: 'https://rss.marketingtools.apple.com/api/v2/tw/music/most-played/100/songs.json',
  pop: 'https://itunes.apple.com/tw/rss/topsongs/limit=100/genre=14/json',
  jpop: 'https://itunes.apple.com/tw/rss/topsongs/limit=100/genre=27/json'
};
const groups = {
  taiwan: { feeds: ['streaming'] },
  western: { feeds: ['streaming', 'pop'], keep: isWestern },
  japan: { feeds: ['jpop'] }
};
const chartTypes = {
  mandopop: { group: 'taiwan', genreId: '1253', region: 'tw' },
  kpop: { group: 'taiwan', genreId: '51', region: 'kr' },
  western: { group: 'western', region: 'en' },
  jpop: { group: 'japan', region: 'jp' }
};
const languageGenres = new Set(['1253', '51', '27']);
const inLanguage = song => song.genreIds.some(id => languageGenres.has(id));
// Genre says pop for many languages, including English songs by K-pop groups.
// Skip anyone the same charts list under another language, then rely on a Latin
// title and no short Chinese-only name; the operator still picks each song.
function isWestern({ title, artist }, localArtists) {
  return !localArtists.has(artist)
    && /^[\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]+$/u.test(title)
    && (/\p{Script=Latin}/u.test(artist) || artist.length > 4);
}
const parsers = {
  streaming: feed => (feed.results || []).slice(0, 100).map(song => ({
    id: Number(song.id), title: song.name, artist: song.artistName, artwork: song.artworkUrl100 || '', url: song.url,
    year: (song.releaseDate || '').slice(0, 4), genreIds: (song.genres || []).map(genre => String(genre.genreId))
  })),
  store: feed => [feed.entry || []].flat().slice(0, 100).map(song => ({
    id: Number(song.id?.attributes?.['im:id']), title: song['im:name']?.label || '', artist: song['im:artist']?.label || '',
    artwork: song['im:image']?.at(-1)?.label || '', url: song.id?.label || '',
    year: (song['im:releaseDate']?.label || '').slice(0, 4), genreIds: [String(song.category?.attributes?.['im:id'] || '')]
  }))
};
export function createCharts({ lookup, fetchFeed = fetch, now = Date.now, ttl = 30 * 60 * 1000 }) {
  // Share one result between simultaneous requests and never cache a failure.
  const cached = new Map();
  function once(key, load) {
    const entry = cached.get(key);
    if (entry && (entry.pending || now() - entry.at < ttl)) return entry.value;
    const next = { pending: true };
    next.value = load().then(value => { next.pending = false; next.at = now(); return value; }, error => { cached.delete(key); throw error; });
    cached.set(key, next);
    return next.value;
  }
  const loadFeed = name => once(`feed:${name}`, async () => {
    const response = await fetchFeed(feeds[name], { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`Apple chart ${response.status}`);
    const { feed } = await response.json();
    const songs = (feed ? parsers[name === 'streaming' ? name : 'store'](feed) : [])
      .map((song, index) => ({ ...song, rank: index + 1 })).filter(song => Number.isSafeInteger(song.id) && song.id > 0);
    if (!songs.length) throw new Error('Empty Apple chart');
    return { songs, updatedAt: (typeof feed.updated === 'string' ? feed.updated : feed.updated?.label) || null };
  });
  const loadGroup = name => once(`group:${name}`, async () => {
    const { feeds: sources, keep } = groups[name];
    const loaded = await Promise.all(sources.map(loadFeed));
    const localArtists = new Set(loaded.flatMap(({ songs }) => songs.filter(inLanguage).map(song => song.artist)));
    const merged = new Map();
    for (const { songs } of loaded) for (const song of songs) if (!merged.has(song.id) && (!keep || keep(song, localArtists))) merged.set(song.id, song);
    const entries = [...merged.values()].filter(song => !excludedVersionReason(song))
      // Two charts have two number ones; count the combined list instead.
      .map((song, index) => sources.length > 1 ? { ...song, rank: index + 1 } : song);
    const previews = new Map((entries.length ? await lookup(entries.map(song => song.id)) : []).map(song => [song.id, song]));
    return {
      storefront: 'tw', updatedAt: loaded[0].updatedAt, fetchedAt: new Date(now()).toISOString(), sourceUrl: feeds[sources[0]],
      songs: entries.map(({ genreIds, ...entry }) => {
        const song = previews.get(entry.id);
        return { album: '', category: 'other', preview: null, ...entry, ...song, rank: entry.rank, unavailable: !song, genreIds };
      }).filter(song => !excludedVersionReason(song))
    };
  });
  return async function getChart(type) {
    if (!Object.hasOwn(chartTypes, type)) throw Object.assign(new Error('請選擇要查看的台灣熱門榜。'), { status: 400 });
    const { group, genreId, region } = chartTypes[type];
    let data;
    try { data = await loadGroup(group); }
    catch (error) {
      if (error.status === 429) throw error;
      throw Object.assign(new Error('Apple 台灣排行榜暫時無法載入，請稍後再試。'), { status: 502 });
    }
    return { ...data, type, region, title: `台灣熱門・${regions[region]}`,
      songs: data.songs.filter(song => !genreId || song.genreIds.includes(genreId)).map(({ genreIds, ...song }) => ({ ...song, region })) };
  };
}
