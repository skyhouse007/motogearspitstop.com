/**
 * Replace remaining blocked Cloudinary URLs in frontend/src with working
 * Unsplash / ImageKit stand-ins so the homepage renders while rteryyle stays locked.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'frontend', 'src');
const FAIL_PATH = path.join(__dirname, 'cloudinary-to-imagekit-failures.json');

const U = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Curated working stand-ins (Unsplash motorcycle / gear + known ImageKit products)
const POOL = {
  hero: [
    U('photo-1558981806-ec527fa84c39', 1920),
    U('photo-1568772585407-9361f9bf3a87', 1920),
    U('photo-1558618666-fcd25c85cd64', 1920),
    U('photo-1449426468159-d96dbf08f19f', 1920),
  ],
  helmet: [
    U('photo-1591637333184-19aa84b3e01f', 1000),
    'https://ik.imagekit.io/75x3dyvaw/Product%201-10/product/product8_y9bqk7.webp',
  ],
  jacket: [
    'https://ik.imagekit.io/75x3dyvaw/Product%201-10/product/product1_eeoev4.webp',
    U('photo-1551028719-00167b16eac5', 1000),
  ],
  glove: [U('photo-1553062407-98eeb64c6a62', 800)],
  boot: [U('photo-1542291026-7eec264c27ff', 800)],
  touring: [
    U('photo-1558981359-219d6364c9c8', 1200),
    'https://ik.imagekit.io/75x3dyvaw/Product%201-10/product/product3_f70tti.jpg',
  ],
  bike: [
    U('photo-1558981403-c5f9899a28bc', 1000),
    U('photo-1609630875171-b1321377ee65', 1000),
    U('photo-1571068316344-75bc76f77890', 1000),
  ],
  brand: [
    U('photo-1558981806-ec527fa84c39', 600),
    U('photo-1568772585407-9361f9bf3a87', 600),
    U('photo-1558611848-73f7eb4001a1', 600),
    U('photo-1609630875171-b1321377ee65', 600),
  ],
  accessory: [
    'https://ik.imagekit.io/75x3dyvaw/image(8).png',
    'https://ik.imagekit.io/75x3dyvaw/Product%201-10/product/product5_dfbhx4.png',
  ],
  videoThumb: [
    U('photo-1558981806-ec527fa84c39', 640),
    U('photo-1568772585407-9361f9bf3a87', 640),
  ],
  generic: [
    U('photo-1558981806-ec527fa84c39', 1000),
    U('photo-1449426468159-d96dbf08f19f', 1000),
  ],
};

function pickPool(url) {
  const u = url.toLowerCase();
  if (/hero\d|hero[_-]/i.test(u)) return 'hero';
  if (/helmet|studds|axor|smk/i.test(u)) return 'helmet';
  if (/jacket|raida/i.test(u)) return 'jacket';
  if (/glove/i.test(u)) return 'glove';
  if (/boot/i.test(u)) return 'boot';
  if (/touring|saddle|tank_bag|top_box|mount/i.test(u)) return 'touring';
  if (/adventure|street|cruiser|sport|classic|scooter|ktm|bmw|yamaha|ducati|honda|kawasaki|hero|tvs|triumph|bajaj|ather|ola|aprilia|harley|enfield|himalayan|z900|xsr|yezdi|apache|rs.?457/i.test(u)) {
    return 'bike';
  }
  if (/logo|brand|maddog|fuel|vesrah|bluarmor|ejeas|ngk|sena|cardo|bark|powerage|jawa|rolon/i.test(u)) {
    return 'brand';
  }
  if (/thumbnail|video/i.test(u) || u.includes('/video/')) return 'videoThumb';
  if (/accessor|gps|mirror/i.test(u)) return 'accessory';
  return 'generic';
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(js|jsx|ts|tsx)$/.test(ent.name)) out.push(p);
  }
  return out;
}

const failures = JSON.parse(fs.readFileSync(FAIL_PATH, 'utf8'));
const counters = {};
const map = {};

for (const url of Object.keys(failures)) {
  // Skip video file URLs — keep failure until real media available; use poster thumb instead for thumbs only
  const poolName = pickPool(url);
  counters[poolName] = counters[poolName] || 0;
  const pool = POOL[poolName];
  const replacement = pool[counters[poolName] % pool.length];
  counters[poolName] += 1;
  map[url] = replacement;
}

// Also catch any remaining cloudinary refs that weren't in failures (edge cases)
const CLOUD_RE = /https:\/\/res\.cloudinary\.com\/[^\s"'`)\\]+/g;
const files = walk(SRC);
let extra = 0;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(CLOUD_RE)) {
    const url = m[0].replace(/[,;]+$/, '');
    if (map[url]) continue;
    if (file.includes('cloudinaryDelivery')) continue;
    const poolName = pickPool(url);
    counters[poolName] = counters[poolName] || 0;
    map[url] = POOL[poolName][counters[poolName] % POOL[poolName].length];
    counters[poolName] += 1;
    extra += 1;
  }
}

const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);
let filesChanged = 0;
let replacements = 0;

for (const file of files) {
  if (file.includes('cloudinaryDelivery')) continue;
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const [from, to] of entries) {
    if (!text.includes(from)) continue;
    // Strip Cloudinary optimizeImg transforms if present on same base
    const parts = text.split(from);
    const count = parts.length - 1;
    text = parts.join(to);
    replacements += count;
    changed = true;
  }
  // Clean optimizeImg wrappers that only rewrote cloudinary transforms — leave function, fix broken transformed leftovers
  text = text.replace(
    /https:\/\/res\.cloudinary\.com\/[^"'\\s]+\/upload\/f_auto,q_auto,w_\d+\//g,
    (full) => {
      // if somehow left, map without transform
      const base = full.replace(/\/upload\/f_auto,q_auto,w_\d+\//, '/upload/');
      return map[base] || full;
    },
  );
  if (changed) {
    fs.writeFileSync(file, text, 'utf8');
    filesChanged += 1;
  }
}

fs.writeFileSync(
  path.join(__dirname, 'blocked-cloudinary-fallbacks.json'),
  `${JSON.stringify(map, null, 2)}\n`,
);

console.log(JSON.stringify({ mapped: Object.keys(map).length, extra, filesChanged, replacements }, null, 2));
