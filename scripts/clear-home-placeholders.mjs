import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const failures = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'cloudinary-to-imagekit-failures.json'), 'utf8'),
);
const blocked = Object.keys(failures);

for (const rel of ['frontend/src/data/videos.js', 'frontend/src/config/seo.js']) {
  const file = path.join(ROOT, rel);
  let text = fs.readFileSync(file, 'utf8');
  let n = 0;
  for (const url of blocked) {
    for (const q of ["'", '"']) {
      const from = q + url + q;
      const to = q + q;
      if (!text.includes(from)) continue;
      const parts = text.split(from);
      n += parts.length - 1;
      text = parts.join(to);
    }
  }
  fs.writeFileSync(file, text);
  console.log(rel, 'cleared', n);
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.jsx?$/.test(ent.name)) out.push(p);
  }
  return out;
}

const targets = [
  ...walk(path.join(ROOT, 'frontend/src/components/home')),
  path.join(ROOT, 'frontend/src/components/HeroCarousel.jsx'),
];

for (const file of targets) {
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  text = text.replace(
    /e\.target\.src\s*=\s*['"]https:\/\/placehold\.co[^'"]+['"]/g,
    'e.target.removeAttribute("src")',
  );
  text = text.replace(
    /e\.target\.src\s*=\s*['"]https:\/\/placehold\.co[^'"]+['"]\s*\+\s*[^;]+;/g,
    'e.target.removeAttribute("src");',
  );
  // Common pattern: e.target.src = 'https://placehold.co/...' + encodeURIComponent(...)
  text = text.replace(
    /e\.target\.src\s*=\s*['"]https:\/\/placehold\.co[^'"]+['"]\s*\+\s*encodeURIComponent\([^)]+\);?/g,
    'e.target.removeAttribute("src");',
  );
  if (text !== before) {
    fs.writeFileSync(file, text);
    console.log('fixed placeholders', path.relative(ROOT, file));
  }
}
