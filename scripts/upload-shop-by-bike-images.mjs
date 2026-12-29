/**
 * Upload shop-by-bike brand images to ImageKit and write frontend/src/data/shopByBikeBrandImages.json
 *
 * Place files in frontend/public/images/shop-by-bikes/{slug}.{jpg|png|webp|avif}
 * Optional: scripts/shop-by-bike-sources.json maps slug -> HTTPS URL when no local file exists.
 *
 * Usage:
 *   node scripts/upload-shop-by-bike-images.mjs              # all brands (fetch sources if no local file)
 *   node scripts/upload-shop-by-bike-images.mjs --local-only # only slugs with files in shop-by-bikes/
 */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LOCAL_DIR = path.join(ROOT, 'frontend', 'public', 'images', 'shop-by-bikes');
const SOURCES_PATH = path.join(__dirname, 'shop-by-bike-sources.json');
const OUT_PATH = path.join(ROOT, 'frontend', 'src', 'data', 'shopByBikeBrandImages.json');

const require = createRequire(path.join(ROOT, 'backend', 'package.json'));
const dotenv = require('dotenv');
const ImageKit = require('imagekit');

dotenv.config({ path: path.join(ROOT, 'backend', '.env') });

const trimEnv = (v) => String(v || '').trim().replace(/^['"]|['"]$/g, '');
const uploadFolder = (process.env.IMAGEKIT_UPLOAD_FOLDER || 'motogear').replace(/^\/+|\/+$/g, '');
const IK_FOLDER = `/${uploadFolder}/shop-by-bikes`;

const BRANDS = [
  { name: 'KTM', slug: 'ktm' },
  { name: 'BMW', slug: 'bmw' },
  { name: 'YAMAHA', slug: 'yamaha' },
  { name: 'ROYAL ENFIELD', slug: 'royal-enfield' },
  { name: 'DUCATI', slug: 'ducati' },
  { name: 'HONDA', slug: 'honda' },
  { name: 'KAWASAKI', slug: 'kawasaki' },
  { name: 'HERO', slug: 'hero' },
  { name: 'TVS', slug: 'tvs' },
  { name: 'TRIUMPH', slug: 'triumph' },
  { name: 'BAJAJ', slug: 'bajaj' },
  { name: 'ATHER', slug: 'ather' },
  { name: 'APRILIA', slug: 'aprilia' },
  { name: 'HARLEY DAVIDSON', slug: 'harley-davidson' },
];

const DEFAULT_SOURCES = {
  ktm: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85',
  bmw: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
  yamaha: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=85',
  ducati: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85',
  honda: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=85',
  kawasaki: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
  hero: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85',
  tvs: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
  triumph: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85',
  bajaj: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1200&q=85',
  ather: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=85',
  aprilia: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85',
  'harley-davidson':
    'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=85',
};

function loadSources() {
  const extra = fs.existsSync(SOURCES_PATH)
    ? JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8'))
    : {};
  return { ...DEFAULT_SOURCES, ...extra };
}

function findLocalFile(slug) {
  const exts = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];
  for (const ext of exts) {
    const full = path.join(LOCAL_DIR, `${slug}${ext}`);
    if (fs.existsSync(full)) return { full, ext };
  }
  return null;
}

async function downloadBuffer(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function shopBikeImageUrl(baseUrl) {
  if (!baseUrl) return '';
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}tr=w-600,f-auto,q-auto`;
}

async function main() {
  const LOCAL_ONLY = process.argv.includes('--local-only');
  const publicKey = trimEnv(process.env.IMAGEKIT_PUBLIC_KEY);
  const privateKey = trimEnv(process.env.IMAGEKIT_PRIVATE_KEY);
  const urlEndpoint = trimEnv(process.env.IMAGEKIT_URL_ENDPOINT);

  if (!publicKey || !privateKey || !urlEndpoint) {
    console.error('ImageKit env missing in backend/.env');
    process.exit(1);
  }

  const imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });
  const sources = loadSources();
  const out = LOCAL_ONLY && fs.existsSync(OUT_PATH)
    ? JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'))
    : {};

  for (const brand of BRANDS) {
    const local = findLocalFile(brand.slug);
    if (LOCAL_ONLY && !local) continue;

    let buffer;
    let ext;

    if (local) {
      buffer = fs.readFileSync(local.full);
      ext = local.ext;
      console.log(`[local] ${brand.slug}${ext}`);
    } else {
      const url = sources[brand.slug];
      if (!url) {
        console.warn(`[skip] ${brand.slug} — no local file or source URL`);
        continue;
      }
      console.log(`[fetch] ${brand.slug} ← ${url.slice(0, 60)}…`);
      buffer = await downloadBuffer(url);
      try {
        const pathname = new URL(url).pathname;
        ext = path.extname(pathname) || '.jpg';
      } catch {
        ext = '.jpg';
      }
    }

    const fileName = `${brand.slug}${ext}`;
    const response = await imagekit.upload({
      file: buffer,
      fileName,
      folder: IK_FOLDER,
      useUniqueFileName: true,
      isPublished: true,
      overwriteFile: false,
      tags: ['shop-by-bike', brand.slug],
    });

    out[brand.name] = shopBikeImageUrl(response.url);
    console.log(`[ok] ${brand.name} → ${response.url}`);
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, `${JSON.stringify(out, null, 2)}\n`, 'utf8');
  console.log(`\nWrote ${OUT_PATH} (${Object.keys(out).length} brands)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});