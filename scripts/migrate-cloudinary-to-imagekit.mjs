/**
 * Migrate Cloudinary URLs in frontend/src → ImageKit (omigztpap).
 *
 * Usage:
 *   node scripts/migrate-cloudinary-to-imagekit.mjs           # upload + rewrite
 *   node scripts/migrate-cloudinary-to-imagekit.mjs --dry-run # scan only
 *   node scripts/migrate-cloudinary-to-imagekit.mjs --rewrite-only # apply existing map
 */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FRONTEND_SRC = path.join(ROOT, 'frontend', 'src');
const MAP_PATH = path.join(__dirname, 'cloudinary-to-imagekit-map.json');
const FAIL_PATH = path.join(__dirname, 'cloudinary-to-imagekit-failures.json');

// Resolve deps from backend/node_modules (repo root has no imagekit/dotenv).
const require = createRequire(path.join(ROOT, 'backend', 'package.json'));
const dotenv = require('dotenv');
const ImageKit = require('imagekit');

dotenv.config({ path: path.join(ROOT, 'backend', '.env') });

const DRY_RUN = process.argv.includes('--dry-run');
const REWRITE_ONLY = process.argv.includes('--rewrite-only');
const CONCURRENCY = Number(process.env.MIGRATE_CONCURRENCY || 4);

const trimEnv = (value) => String(value || '').trim().replace(/^['"]|['"]$/g, '');

const publicKey = trimEnv(process.env.IMAGEKIT_PUBLIC_KEY);
const privateKey = trimEnv(process.env.IMAGEKIT_PRIVATE_KEY);
const urlEndpoint = trimEnv(process.env.IMAGEKIT_URL_ENDPOINT);
const uploadFolder = (process.env.IMAGEKIT_UPLOAD_FOLDER || 'motogear').replace(/^\/+|\/+$/g, '');

const CLOUDINARY_URL_RE = /https:\/\/res\.cloudinary\.com\/[^\s"'`)\\]+/g;
const TEXT_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.json', '.css', '.md', '.html']);

function walkFiles(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkFiles(full, out);
    else if (TEXT_EXT.has(path.extname(ent.name))) out.push(full);
  }
  return out;
}

function collectCloudinaryUrls(files) {
  const urls = new Set();
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.matchAll(CLOUDINARY_URL_RE)) {
      urls.add(match[0].replace(/[,;]+$/, ''));
    }
  }
  return [...urls];
}

function fileNameFromUrl(url) {
  try {
    const pathname = new URL(url).pathname;
    const base = path.basename(pathname);
    return base || `asset_${Date.now()}`;
  } catch {
    return `asset_${Date.now()}`;
  }
}

function folderForUrl(url) {
  const cloudName = String(url).split('res.cloudinary.com/')[1]?.split('/')[0] || 'unknown';
  return `/${uploadFolder}/migrated/${cloudName}`;
}

async function fetchOk(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (res.ok) return true;
    // some CDNs reject HEAD — try GET range
    const get = await fetch(url, {
      method: 'GET',
      headers: { Range: 'bytes=0-0' },
      redirect: 'follow',
    });
    return get.ok || get.status === 206;
  } catch {
    return false;
  }
}

async function downloadBuffer(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  const ab = await res.arrayBuffer();
  return Buffer.from(ab);
}

function loadJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function saveJson(filePath, data) {
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

async function mapPool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function run() {
    while (next < items.length) {
      const i = next++;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()));
  return results;
}

function rewriteFiles(files, urlMap) {
  const entries = Object.entries(urlMap).sort((a, b) => b[0].length - a[0].length);
  let filesChanged = 0;
  let replacements = 0;

  for (const file of files) {
    let text = fs.readFileSync(file, 'utf8');
    let changed = false;
    for (const [from, to] of entries) {
      if (!from || !to || from === to) continue;
      if (!text.includes(from)) continue;
      const parts = text.split(from);
      const count = parts.length - 1;
      if (count > 0) {
        text = parts.join(to);
        replacements += count;
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(file, text, 'utf8');
      filesChanged += 1;
    }
  }

  return { filesChanged, replacements };
}

async function main() {
  console.log('Scanning frontend/src for Cloudinary URLs…');
  const files = walkFiles(FRONTEND_SRC);
  const urls = collectCloudinaryUrls(files);
  console.log(`Found ${urls.length} unique Cloudinary URLs in ${files.length} files`);

  if (DRY_RUN) {
    const byCloud = {};
    for (const url of urls) {
      const cloud = url.split('res.cloudinary.com/')[1]?.split('/')[0] || 'unknown';
      byCloud[cloud] = (byCloud[cloud] || 0) + 1;
    }
    console.log('By cloud:', byCloud);
    return;
  }

  const urlMap = loadJson(MAP_PATH, {});
  const failures = loadJson(FAIL_PATH, {});

  if (REWRITE_ONLY) {
    const stats = rewriteFiles(files, urlMap);
    console.log(`Rewrite-only done: ${stats.filesChanged} files, ${stats.replacements} replacements`);
    return;
  }

  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new Error('Missing IMAGEKIT_* in backend/.env');
  }

  const imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });

  const pending = urls.filter((url) => !urlMap[url]);
  console.log(`Already mapped: ${urls.length - pending.length}; to upload: ${pending.length}`);

  let uploaded = 0;
  let failed = 0;

  await mapPool(pending, CONCURRENCY, async (url, index) => {
    const label = `[${index + 1}/${pending.length}]`;
    try {
      const fileName = fileNameFromUrl(url);
      const folder = folderForUrl(url);

      let response;
      const canFetch = await fetchOk(url);
      if (canFetch) {
        // Prefer remote URL upload (ImageKit fetches the asset)
        try {
          response = await imagekit.upload({
            file: url,
            fileName,
            folder,
            useUniqueFileName: true,
            isPublished: true,
          });
        } catch (remoteErr) {
          const buffer = await downloadBuffer(url);
          response = await imagekit.upload({
            file: buffer,
            fileName,
            folder,
            useUniqueFileName: true,
            isPublished: true,
          });
        }
      } else {
        // Last resort: try remote upload anyway (ImageKit servers may still reach it)
        try {
          response = await imagekit.upload({
            file: url,
            fileName,
            folder,
            useUniqueFileName: true,
            isPublished: true,
          });
        } catch {
          throw new Error(`Unreachable (likely 401/403): ${url}`);
        }
      }

      if (!response?.url) throw new Error('ImageKit upload returned no url');
      urlMap[url] = response.url;
      delete failures[url];
      uploaded += 1;
      if (uploaded % 25 === 0 || uploaded === pending.length) {
        saveJson(MAP_PATH, urlMap);
        saveJson(FAIL_PATH, failures);
        console.log(`${label} uploaded ${uploaded}/${pending.length}`);
      }
    } catch (err) {
      failed += 1;
      failures[url] = err.message || String(err);
      console.warn(`${label} FAIL ${url} → ${failures[url]}`);
      if (failed % 10 === 0) saveJson(FAIL_PATH, failures);
    }
  });

  saveJson(MAP_PATH, urlMap);
  saveJson(FAIL_PATH, failures);

  console.log(`Upload done. success=${uploaded} failed=${Object.keys(failures).length}`);
  console.log(`Map: ${MAP_PATH}`);

  const stats = rewriteFiles(files, urlMap);
  console.log(`Rewrote ${stats.filesChanged} files (${stats.replacements} replacements)`);

  const remaining = collectCloudinaryUrls(walkFiles(FRONTEND_SRC));
  console.log(`Cloudinary URLs remaining in source: ${remaining.length}`);
  if (remaining.length) {
    console.log('Sample remaining:', remaining.slice(0, 10));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
