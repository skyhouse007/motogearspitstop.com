/**
 * 1) Undo Unsplash/ImageKit stand-ins from blocked-cloudinary-fallbacks.json
 *    (restore original Cloudinary URLs).
 * 2) Clear blocked home/marketing media URLs to empty so no fake images show
 *    and broken 401 requests are not fired for those sections.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'frontend', 'src');
const FALLBACKS = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'blocked-cloudinary-fallbacks.json'), 'utf8'),
);
const FAILURES = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'cloudinary-to-imagekit-failures.json'), 'utf8'),
);

const HOME_FILES = new Set([
  'components/HeroCarousel.jsx',
  'components/home/CategoryShowcase.jsx',
  'components/home/ShopByBrands.jsx',
  'components/home/ShopByBikeShowcase.jsx',
  'components/home/ShopBySpecificBike.jsx',
  'components/home/ShopBySpecificBrands.jsx',
  'components/home/RidingGearShowcase.jsx',
  'components/home/FeaturedCollections.jsx',
  'components/home/TouringShowcase.jsx',
  'data/videos.js',
  'config/seo.js',
].map((p) => path.normalize(p)));

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(js|jsx|ts|tsx)$/.test(ent.name)) out.push(p);
  }
  return out;
}

function rel(file) {
  return path.relative(SRC, file).split(path.sep).join('/');
}

const files = walk(SRC);

// Step 1: restore original Cloudinary URLs (reverse fallbacks)
const reverse = Object.entries(FALLBACKS)
  .map(([from, to]) => [to, from])
  .sort((a, b) => b[0].length - a[0].length);

let restoredFiles = 0;
let restoredCount = 0;
for (const file of files) {
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const [fake, original] of reverse) {
    if (!fake || !text.includes(fake)) continue;
    const parts = text.split(fake);
    restoredCount += parts.length - 1;
    text = parts.join(original);
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(file, text, 'utf8');
    restoredFiles += 1;
  }
}

// Step 2: clear blocked URLs in home/marketing files (no image shown)
const blocked = Object.keys(FAILURES);
let clearedFiles = 0;
let clearedCount = 0;
for (const file of files) {
  const key = path.normalize(rel(file));
  if (!HOME_FILES.has(key)) continue;
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const url of blocked) {
    if (!text.includes(url)) continue;
    // Replace quoted URL with empty string
    const variants = [
      [`'${url}'`, "''"],
      [`"${url}"`, '""'],
      [`\`${url}\``, '``'],
    ];
    for (const [from, to] of variants) {
      if (!text.includes(from)) continue;
      const parts = text.split(from);
      clearedCount += parts.length - 1;
      text = parts.join(to);
      changed = true;
    }
    // optimizeImg('url') → ''
    const optSingle = `optimizeImg('${url}')`;
    const optDouble = `optimizeImg("${url}")`;
    if (text.includes(optSingle)) {
      text = text.split(optSingle).join("''");
      changed = true;
      clearedCount += 1;
    }
    if (text.includes(optDouble)) {
      text = text.split(optDouble).join('""');
      changed = true;
      clearedCount += 1;
    }
  }
  if (changed) {
    fs.writeFileSync(file, text, 'utf8');
    clearedFiles += 1;
  }
}

console.log(
  JSON.stringify(
    { restoredFiles, restoredCount, clearedFiles, clearedCount },
    null,
    2,
  ),
);
