import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, 'photos');
const FINAL = join(SRC, 'final');
mkdirSync(FINAL, { recursive: true });

const old = JSON.parse(readFileSync(join(SRC, '..', 'photos.json'), 'utf8'));
const tries = JSON.parse(readFileSync(join(SRC, 'try.json'), 'utf8'));

const meta = new Map();
for (const [, list] of Object.entries(old)) {
  for (const p of list) meta.set(p.file.replace('photos/', ''), p);
}
for (const p of tries) meta.set(p.file, p);

// reviewed by eye against the contact sheets
const PICKS = {
  coffee: [
    ['coffee-1.jpg', 'coffee-1.jpg'],
    ['coffee-3.jpg', 'coffee-2.jpg'],
    ['coffee-6.jpg', 'coffee-3.jpg'],
    ['coffee-5.jpg', 'coffee-4.jpg'],
  ],
  tea: [
    ['tea-3.jpg', 'tea-1.jpg'],
    ['tea-5.jpg', 'tea-2.jpg'],
    ['tea-2.jpg', 'tea-3.jpg'],
  ],
  juice: [
    ['juice-4.jpg', 'juice-1.jpg'],
    ['try/juice-7.jpg', 'juice-2.jpg'],
    ['try/juice-5.jpg', 'juice-3.jpg'],
  ],
  smoothie: [
    ['smoothie-2.jpg', 'smoothie-1.jpg'],
    ['try/smoothie-2.jpg', 'smoothie-2.jpg'],
    ['try/smoothie-1.jpg', 'smoothie-3.jpg'],
  ],
  dessert: [
    ['dessert-6.jpg', 'dessert-1.jpg'],
    ['dessert-4.jpg', 'dessert-2.jpg'],
    ['dessert-5.jpg', 'dessert-3.jpg'],
    ['dessert-1.jpg', 'dessert-4.jpg'],
    ['dessert-2.jpg', 'dessert-5.jpg'],
  ],
  breakfast: [
    ['breakfast-1.jpg', 'breakfast-1.jpg'],
    ['breakfast-5.jpg', 'breakfast-2.jpg'],
    ['breakfast-2.jpg', 'breakfast-3.jpg'],
  ],
  // pouring shot, cropped wide as the hero
  hero: [['coffee-6.jpg', 'hero-1.jpg']],
};

const manifest = {};
const credits = [
  '# Photo credits',
  '',
  'Placeholder photography from Wikimedia Commons (CC-licensed), picked by eye from',
  'candidate sets. Swap in the shop’s own photos before launch.',
  '',
];

let missing = 0;
for (const [cat, picks] of Object.entries(PICKS)) {
  manifest[cat] = [];
  for (const [from, to] of picks) {
    const fromPath = from.startsWith('try/') ? join(SRC, from) : join(SRC, from);
    if (!statSync(fromPath, { throwIfNoEntry: false })) {
      console.log(`MISSING ${fromPath}`);
      missing += 1;
      continue;
    }
    copyFileSync(fromPath, join(FINAL, to));
    manifest[cat].push(`photos/${to}`);
    const m = meta.get(from) || {};
    credits.push(`- \`${to}\` — _${m.title || 'untitled'}_ by ${m.artist || 'unknown'} (${m.license || '?'}) — ${m.landing || ''}`);
  }
}

// retire the candidate sets
for (const f of readdirSync(SRC)) {
  if (f.endsWith('.jpg')) rmSync(join(SRC, f));
}
rmSync(join(SRC, 'try'), { recursive: true, force: true });
rmSync(join(SRC, 'try.json'), { force: true });

for (const f of readdirSync(FINAL)) {
  copyFileSync(join(FINAL, f), join(SRC, f));
}
rmSync(FINAL, { recursive: true, force: true });

writeFileSync(join(SRC, '..', 'photos.json'), JSON.stringify(manifest, null, 2), 'utf8');
writeFileSync(join(SRC, '..', 'PHOTO-CREDITS.md'), credits.join('\n') + '\n', 'utf8');

let total = 0;
for (const [k, v] of Object.entries(manifest)) {
  total += v.length;
  console.log(`${k.padEnd(10)} ${v.length}  ${v.join(', ')}`);
}
console.log(`\n${total} photos kept, ${missing} missing`);
