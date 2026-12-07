import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'photos');
mkdirSync(OUT, { recursive: true });

// Curated Commons categories first, plain search as a fallback.
const SOURCES = {
  coffee: { cat: 'Category:Latte art', q: 'latte art coffee cup' },
  tea: { cat: 'Category:Cups of tea', q: 'cup of tea saucer' },
  juice: { cat: 'Category:Orange juice', q: 'glass of orange juice' },
  smoothie: { cat: 'Category:Smoothies', q: 'fruit smoothie glass' },
  dessert: { cat: 'Category:Cheesecakes', q: 'cheesecake slice' },
  breakfast: { cat: 'Category:Pancakes', q: 'pancakes stack' },
  hero: { cat: 'Category:Coffeehouse interiors', q: 'coffee shop interior' },
};

const UA = 'coffeemenu-mockup/1.0 (local demo)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s) => (s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

async function api(params, tries = 4) {
  const url = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', ...params });
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429) {
        await sleep(3000 * (i + 1));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (i === tries - 1) throw e;
      await sleep(1500 * (i + 1));
    }
  }
  return null;
}

function normalise(pages) {
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      const meta = info.extmetadata || {};
      return {
        title: String(p.title).replace(/^File:/, ''),
        thumb: info.thumburl,
        mime: info.mime,
        w: info.thumbwidth,
        h: info.thumbheight,
        license: strip(meta.LicenseShortName?.value) || 'unknown',
        artist: strip(meta.Artist?.value) || 'unknown',
        landing: info.descriptionurl,
      };
    })
    .filter((r) => r && /^image\/(jpeg|png)$/.test(r.mime) && r.w >= 700 && r.h > 0 && r.w / r.h >= 1.05);
}

const ii = { prop: 'imageinfo', iiprop: 'url|mime|extmetadata', iiurlwidth: '900' };

async function fromCategory(cat, limit) {
  const json = await api({
    action: 'query',
    generator: 'categorymembers',
    gcmtitle: cat,
    gcmtype: 'file',
    gcmlimit: String(limit),
    ...ii,
  });
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  return normalise(pages);
}

async function fromSearch(q, limit) {
  const json = await api({
    action: 'query',
    generator: 'search',
    gsrsearch: `filetype:bitmap ${q}`,
    gsrnamespace: '6',
    gsrlimit: String(limit),
    ...ii,
  });
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  return normalise(pages);
}

async function download(url, file) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429) {
      await sleep(2500 * (i + 1));
      continue;
    }
    if (!res.ok) throw new Error(`download HTTP ${res.status}`);
    const type = res.headers.get('content-type') || '';
    if (!/^image\//.test(type)) throw new Error(`not an image: ${type}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 8000) throw new Error('too small');
    writeFileSync(file, buf);
    return buf.length;
  }
  throw new Error('rate limited');
}

const manifest = {};
const credits = [
  '# Photo credits',
  '',
  'Placeholder photography from Wikimedia Commons (CC-licensed).',
  'These exist so the mockups can be judged with real imagery — replace them',
  'with the shop’s own photos before launch.',
  '',
];

for (const [cat, src] of Object.entries(SOURCES)) {
  const wanted = cat === 'hero' ? 1 : 6;
  let results = [];
  try {
    results = await fromCategory(src.cat, 24);
    console.log(`${cat}: ${results.length} from ${src.cat}`);
  } catch (e) {
    console.log(`${cat}: category failed (${e.message})`);
  }
  if (results.length < wanted) {
    await sleep(800);
    try {
      const more = await fromSearch(src.q, 24);
      const seen = new Set(results.map((r) => r.title));
      results = results.concat(more.filter((r) => !seen.has(r.title)));
      console.log(`${cat}: +${more.length} from search "${src.q}"`);
    } catch (e) {
      console.log(`${cat}: search failed (${e.message})`);
    }
  }

  const picked = [];
  for (const r of results) {
    if (picked.length >= wanted) break;
    const name = `${cat}-${picked.length + 1}.jpg`;
    try {
      const bytes = await download(r.thumb, join(OUT, name));
      picked.push({ file: `photos/${name}`, ...r, bytes });
      credits.push(`- \`${name}\` — _${r.title}_ by ${r.artist} (${r.license}) — ${r.landing}`);
    } catch (e) {
      console.log(`   skip ${name}: ${e.message}`);
    }
    await sleep(150);
  }
  manifest[cat] = picked;
  await sleep(600);
}

writeFileSync(join(HERE, 'photos.json'), JSON.stringify(manifest, null, 2), 'utf8');
writeFileSync(join(HERE, 'PHOTO-CREDITS.md'), credits.join('\n') + '\n', 'utf8');

console.log(`\nsaved ${Object.values(manifest).reduce((n, a) => n + a.length, 0)} photos`);
for (const [k, v] of Object.entries(manifest)) {
  console.log(`  ${k}: ${v.length}`);
  v.forEach((p) => console.log(`     ${p.file}  ${p.w}x${p.h}  ${p.title.slice(0, 55)}`));
}
