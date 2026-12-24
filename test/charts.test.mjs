import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCharts } from '../charts.mjs';
const entry = (id, genre = '1253') => ({id:String(id),name:`Song ${id}`,artistName:'Artist',url:`https://music.apple.com/tw/song/${id}`,releaseDate:'2026-10-01',genres:[{genreId:genre}]});
const response = results => new Response(JSON.stringify({feed:{updated:'2026-10-12T16:00:00Z',results}}));
test('both categories use Taiwan ranks and genre metadata, not names or artist nationality',async()=>{
  const chart=createCharts({fetchFeed:async url=>{
    assert.equal(url,'https://rss.marketingtools.apple.com/api/v2/tw/music/most-played/100/songs.json');
    return response([entry(10),entry(20,'14'),entry(30,'51'),entry(40,'51'),{...entry(50),genres:[]}]);
  },lookup:async ids=>{
    assert.deepEqual(ids,[10,20,30,40,50]);return [{id:30,title:'English title',region:'other',preview:'https://audio-ssl.itunes.apple.com/3.m4a'},{id:10,title:'First',preview:'https://audio-ssl.itunes.apple.com/1.m4a'}];
  }});
  const data=await chart('kpop');
  assert.deepEqual(data.songs.map(s=>s.id),[30,40]);
  assert.deepEqual(data.songs.map(s=>s.rank),[3,4]);
  assert.equal(data.songs[1].unavailable,true);assert.equal(data.songs[1].preview,null);
  assert.equal(data.songs[0].unavailable,false);assert.equal(data.songs[0].region,'kr');
  assert.equal(data.storefront,'tw');assert.equal(data.type,'kpop');
  assert.deepEqual((await chart('mandopop')).songs.map(s=>[s.id,s.rank,s.region]),[[10,1,'tw']]);
});
test('type allowlist rejects countries, arbitrary URLs and prototype properties before network calls',async()=>{
  let calls=0;
  const chart=createCharts({fetchFeed:async()=>{calls++;return response([]);},lookup:async()=>[]});
  for(const type of ['tw','kr','us','../tw',null,'https://example.com','toString','__proto__']) await assert.rejects(chart(type),{status:400});
  assert.equal(calls,0);
});
test('category switches share one feed and lookup, coalescing requests and refreshing expiry',async()=>{
  let calls=0, lookups=0, time=1000;
  const chart=createCharts({now:()=>time,ttl:100,fetchFeed:async()=>{calls++;return response([entry(10)]);},lookup:async()=>{lookups++;return [];}});
  await Promise.all([chart('mandopop'),chart('kpop')]);assert.equal(calls,1);assert.equal(lookups,1);
  await chart('mandopop');await chart('kpop');assert.equal(calls,1);
  time=1200;await chart('kpop');assert.equal(calls,2);assert.equal(lookups,2);
});
test('valid chart without matching genre returns empty category, not unrelated fallback songs',async()=>{
  const chart=createCharts({fetchFeed:async()=>response([entry(10)]),lookup:async()=>[]});
  assert.deepEqual((await chart('kpop')).songs,[]);
});
test('failed or empty feeds are not cached and allow a clean retry',async()=>{
  let calls=0;
  const chart=createCharts({fetchFeed:async()=>response(++calls===1?[]:[entry(10)]),lookup:async()=>[]});
  await assert.rejects(chart('mandopop'),{status:502});
  assert.equal((await chart('mandopop')).songs.length,1);assert.equal(calls,2);
});
test('lookup throttling remains actionable',async()=>{
  const chart=createCharts({fetchFeed:async()=>response([entry(10)]),lookup:async()=>{throw Object.assign(new Error('Wait'),{status:429});}});
  await assert.rejects(chart('mandopop'),{status:429});
});

test('charts omit excluded feed and lookup versions without renumbering the original chart',async()=>{
  const chart=createCharts({fetchFeed:async()=>response([
    {...entry(10),name:'Song (Live)'}, {...entry(20),name:'Song (feat. Guest)'}, entry(30), entry(40), {...entry(50),name:'Song (Live)'}, entry(60)
  ]),lookup:async ids=>{
    assert.deepEqual(ids,[30,40,60]);
    return [{id:30,title:'Studio',album:'Live at Taipei'},{id:40,title:'Studio',artist:'Singer & Guest'},{id:60,title:'Version (ft. Guest)'}];
  }});
  const result=await chart('mandopop');
  assert.deepEqual(result.songs.map(s=>[s.id,s.rank]),[[40,4]]);
});
test('a chart containing only excluded versions is valid and does not query lookup with empty IDs',async()=>{
  const chart=createCharts({fetchFeed:async()=>response([{...entry(10),name:'Song (Live)'}]),lookup:async()=>assert.fail('No lookup expected')});
  assert.deepEqual((await chart('mandopop')).songs,[]);
});
const storeEntry = (id, name, artist, genre = '14') => ({'im:name':{label:name},'im:artist':{label:artist},'im:image':[{label:'small'},{label:'large'}],id:{label:`https://music.apple.com/tw/song/${id}`,attributes:{'im:id':String(id)}},category:{attributes:{'im:id':genre}},'im:releaseDate':{label:'2023-04-12T00:00:00-07:00'}});
const storeResponse = entry => new Response(JSON.stringify({feed:{updated:{label:'2026-12-24T05:24:43-07:00'},entry}}));
test('Western songs come from both Taiwan charts by title script and genre, once each and renumbered',async()=>{
  const urls=[];
  const song=(id,name,artistName,genre)=>({...entry(id,genre),name,artistName});
  const chart=createCharts({fetchFeed:async url=>{
    urls.push(url);
    return url.includes('most-played')
      ? response([song(1,'後來','歌手'),song(2,'Dynamite','BTS','51'),song(3,'STAY','樂洛伊小子 & Justin Bieber','14'),song(4,'想和你','陳華','14')])
      : storeResponse([storeEntry(3,'STAY','樂洛伊小子 & Justin Bieber'),storeEntry(5,'Enough','周深'),storeEntry(6,'This Love','魔力紅樂團'),storeEntry(7,'Closer (feat. Halsey)','The Chainsmokers'),storeEntry(8,'ถ้าบอก','Cykko'),storeEntry(12,'Swim','BTS')]);
  },lookup:async ids=>{assert.deepEqual(ids,[3,6]);return ids.map(id=>({id,preview:'https://audio-ssl.itunes.apple.com/a.m4a'}));}});
  const data=await chart('western');
  assert.deepEqual(data.songs.map(s=>[s.id,s.rank,s.region,s.unavailable]),[[3,1,'en',false],[6,2,'en',false]]);
  assert.equal(data.title,'台灣熱門・英文');
  assert.ok(urls.every(url=>url.includes('/tw/')));
  assert.ok(data.songs.every(s=>!('genreIds' in s)));
});
test('Japanese uses its own Taiwan chart, tolerates a missing date and shares a feed with other tabs only when needed',async()=>{
  const urls=[];
  const chart=createCharts({fetchFeed:async url=>{
    urls.push(url);const first=storeEntry(9,'アイドル','YOASOBI','27'),second=storeEntry(10,'Moon&Sun','YUNARIS','27');delete second['im:releaseDate'];
    return url.includes('genre=27')?storeResponse([first,second]):url.includes('genre=14')?storeResponse(storeEntry(11,'Only one','Singer')):response([entry(20)]);
  },lookup:async()=>[]});
  const data=await chart('jpop');
  assert.deepEqual(data.songs.map(s=>[s.id,s.rank,s.year,s.artwork,s.region]),[[9,1,'2023','large','jp'],[10,2,'','large','jp']]);
  assert.equal(data.updatedAt,'2026-12-24T05:24:43-07:00');assert.equal(urls.length,1);
  await chart('mandopop');
  // Apple returns an object instead of a list when a chart has a single song.
  assert.deepEqual((await chart('western')).songs.map(s=>s.id),[11]);
  assert.equal(urls.length,3);
});
