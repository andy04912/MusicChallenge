import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

test('upgrades an existing database without changing release states or guessing import regions', async t => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const dir = await mkdtemp(join(tmpdir(), 'seoul-migration-'));
  const seed = JSON.parse(await readFile(join(root,'seeds/catalog.json'),'utf8'))[0];
  const db = new DatabaseSync(join(dir,'songs.sqlite'));
  db.exec(`CREATE TABLE songs (id INTEGER PRIMARY KEY,title TEXT,artist TEXT,album TEXT,artwork TEXT,preview TEXT,url TEXT,year TEXT,category TEXT,status TEXT,updatedAt TEXT);
    CREATE TABLE settings (key TEXT PRIMARY KEY,value TEXT); INSERT INTO settings VALUES ('seeded','1');`);
  const insert = db.prepare('INSERT INTO songs VALUES (?,?,?,?,?,?,?,?,?,?,?)');
  const values = [seed.title,seed.artist,seed.album,seed.artwork,seed.preview,seed.url,seed.year,seed.category];
  insert.run(seed.id,...values,'published','original-time');
  insert.run(999998,...values,'draft','original-time');
  db.close();
  let child;
  async function stop() { if(child && child.exitCode===null && !child.signalCode){const done=once(child,'exit');child.kill();await done;} child = null; }
  t.after(async()=>{await stop();assert.equal(dirname(resolve(dir)),resolve(tmpdir()));await rm(dir,{recursive:true,force:true});});
  async function boot() {
    child=spawn(process.execPath,['server.mjs'],{cwd:root,env:{...process.env,PORT:'0',HOST:'127.0.0.1',DATA_DIR:dir,NODE_ENV:'test',APP_ORIGIN:'',ADMIN_PASSWORD:'local-migration-password', SONG_LISTS: 'false'},stdio:['ignore','pipe','pipe']});
    await new Promise((done,reject)=>{
      let output='',errors=''; const timer=setTimeout(()=>reject(new Error('Startup timed out')),10000);
      child.stderr.on('data',part=>errors+=part);
      child.stdout.on('data',part=>{output+=part;if(output.includes('Local:')){clearTimeout(timer);done();}});
      child.once('exit',()=>{clearTimeout(timer);reject(new Error(errors));});
    });
  }
  await boot(); await stop();
  const migrated=new DatabaseSync(join(dir,'songs.sqlite'));
  const rows=migrated.prepare('SELECT * FROM songs ORDER BY id').all();
  assert.equal(rows.length,2);
  assert.ok(rows.every(s=>s.categorySource==='legacy' && s.categoryReview===0));
  assert.ok(rows.every(s=>s.category===seed.category));
  assert.equal(rows.find(s=>s.id===seed.id).region,'kr');
  assert.equal(rows.find(s=>s.id===seed.id).status,'published');
  assert.equal(rows.find(s=>s.id===999998).region,'other');
  assert.ok(rows.every(s=>s.updatedAt==='original-time'));
  migrated.prepare("UPDATE songs SET region='tw' WHERE id=?").run(seed.id);
  migrated.close();
  await boot(); await stop();
  const again=new DatabaseSync(join(dir,'songs.sqlite'));
  assert.equal(again.prepare('SELECT region FROM songs WHERE id=?').get(seed.id).region,'tw');
  again.close();
});

test('adding catalogs rebuilds the region check once and keeps every song exactly as it was', async t => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const dir = await mkdtemp(join(tmpdir(), 'seoul-regions-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'songs.sqlite');
  const boot = async () => {
    const child = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: '0', HOST: '127.0.0.1', DATA_DIR: dir, NODE_ENV: 'test', APP_ORIGIN: '', ADMIN_PASSWORD: 'local-migration-password', SONG_LISTS: 'false' }, stdio: ['ignore', 'pipe', 'inherit'] });
    for await (const part of child.stdout) if (String(part).includes('Local:')) break;
    const done = once(child, 'exit'); child.kill(); await done;
  };
  const open = fn => { const db = new DatabaseSync(file); try { return fn(db); } finally { db.close(); } };
  const songs = db => db.prepare("SELECT * FROM songs WHERE region IN ('tw','kr','other') ORDER BY id").all().map(({ aliases, ...row }) => { assert.ok(!aliases); return row; });
  // The production table before English and Japanese existed.
  const before = open(db => {
    db.exec(`CREATE TABLE songs (
      id INTEGER PRIMARY KEY, title TEXT NOT NULL, artist TEXT NOT NULL, album TEXT NOT NULL,
      artwork TEXT NOT NULL, preview TEXT NOT NULL, url TEXT NOT NULL, year TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('girl','boy','other')),
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','archived')),
      updatedAt TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    , region TEXT NOT NULL DEFAULT 'other' CHECK(region IN ('tw','kr','other')), categoryReview INTEGER NOT NULL DEFAULT 0, categorySource TEXT NOT NULL DEFAULT 'legacy', categoryReason TEXT NOT NULL DEFAULT '既有分類，可逐曲重新判斷');
    CREATE TABLE settings (key TEXT PRIMARY KEY,value TEXT NOT NULL); INSERT INTO settings VALUES ('seeded','1');`);
    const insert = db.prepare("INSERT INTO songs VALUES (?,?,'歌手','專輯','','https://a/p','https://a/u','2020',?,?,'original-time',?,?,'manual','人工')");
    [['girl', 'published', 'tw', 0], ['boy', 'archived', 'kr', 0], ['other', 'draft', 'other', 1]].forEach((row, i) => insert.run(i + 1, `歌 ${i}'"`, ...row));
    return songs(db);
  });
  await boot();
  const definition = open(db => {
    assert.deepEqual(songs(db), before);
    db.exec("UPDATE songs SET region='en' WHERE id=1; UPDATE songs SET region='jp' WHERE id=2;");
    assert.throws(() => db.exec("UPDATE songs SET region='us' WHERE id=3"), /CHECK/);
    return db.prepare("SELECT sql FROM sqlite_master WHERE name='songs'").get().sql;
  });
  await boot();
  open(db => {
    assert.equal(db.prepare("SELECT sql FROM sqlite_master WHERE name='songs'").get().sql, definition);
    assert.equal(db.prepare('SELECT region FROM songs WHERE id=1').get().region, 'en');
    assert.equal(db.prepare("SELECT count(*) AS n FROM sqlite_master WHERE name='songs_next'").get().n, 0);
  });
});

test('the curated English and Japanese list is complete, playable and added only once', async t => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const list = JSON.parse(await readFile(join(root, 'seeds/taiwan-western-japanese-2026.json'), 'utf8'));
  const { excludedVersionReason } = await import('../classify.mjs');
  assert.equal(new Set(list.map(s => s.id)).size, list.length);
  assert.equal(new Set(list.map(s => `${s.region}|${s.title}|${s.artist}`.toLowerCase())).size, list.length);
  for (const song of list) {
    assert.ok(['en', 'jp'].includes(song.region) && song.title && song.artist && song.album !== undefined, JSON.stringify(song));
    assert.ok(/^20[0-2]\d$/.test(song.year), `${song.title} ${song.year}`);
    assert.match(song.preview, /^https:\/\/[^/]+\.itunes\.apple\.com\//);
    assert.match(song.url, /^https:\/\/music\.apple\.com\/tw\//);
    assert.equal(excludedVersionReason(song), null, song.title);
    assert.ok(['girl', 'boy', 'other'].includes(song.category), `${song.title} ${song.category}`);
  }
  for (const region of ['en', 'jp']) for (const decade of ['200', '201', '202'])
    assert.ok(list.filter(s => s.region === region && s.year.startsWith(decade)).length >= 80, `${region} ${decade}0s`);
  const dir = await mkdtemp(join(tmpdir(), 'seoul-lists-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const boot = async () => {
    const child = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: '0', HOST: '127.0.0.1', DATA_DIR: dir, NODE_ENV: 'test', APP_ORIGIN: '', ADMIN_PASSWORD: 'local-migration-password', SONG_LISTS: '' }, stdio: ['ignore', 'pipe', 'inherit'] });
    let origin;
    for await (const part of child.stdout) if ((origin = String(part).match(/Local: (\S+)/)?.[1])) break;
    const catalog = await (await fetch(`${origin}/api/catalog`)).json();
    const done = once(child, 'exit'); child.kill(); await done;
    return catalog;
  };
  const file = join(dir, 'songs.sqlite');
  const read = sql => { const db = new DatabaseSync(file); try { return db.prepare(sql).all(); } finally { db.close(); } };
  // Nothing opens by itself; the operator reviews the most popular songs first.
  assert.deepEqual(await boot(), []);
  const added = read("SELECT id,status,categoryReview FROM songs WHERE region IN ('en','jp') ORDER BY updatedAt DESC,id DESC");
  assert.ok(added.every(s => s.status === 'draft' && !s.categoryReview));
  assert.deepEqual(added.map(s => s.id), list.map(s => s.id));
  const db = new DatabaseSync(file);
  db.prepare("UPDATE songs SET status='published' WHERE id=?").run(list[0].id);
  db.prepare('DELETE FROM songs WHERE id=?').run(list[1].id);
  db.close();
  // Operator decisions survive every later restart.
  const open = await boot();
  assert.deepEqual(open.map(s => s.id), [list[0].id]);
  assert.deepEqual(open[0].aliases, list[0].aliases);
  assert.equal(read("SELECT id FROM songs WHERE region IN ('en','jp')").length, list.length - 1);
});
