// Converts lib/translations/<lang>.ts (generated data) into data/translations/<lang>.json.
// The .ts files grew past ~120 MB combined; bundling them into the tour page chunk
// overflowed V8's max string length during `next build` (OOM in String::SlowFlatten).
// The JSON is read from disk at runtime by lib/translations/index.ts instead.
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const srcDir = path.join(root, 'lib/translations');
const outDir = path.join(root, 'data/translations');
fs.mkdirSync(outDir, { recursive: true });
for (const lang of ['fr', 'de', 'es', 'it', 'zh']) {
  const src = fs.readFileSync(path.join(srcDir, `${lang}.ts`), 'utf8');
  const re = /export const (\w+)\s*:[^=]*=\s*/g;
  const marks = [...src.matchAll(re)];
  const out = {};
  marks.forEach((m, i) => {
    const start = m.index + m[0].length;
    const end = i + 1 < marks.length ? marks[i + 1].index : src.length;
    let body = src.slice(start, end).trim();
    if (body.endsWith(';')) body = body.slice(0, -1);
    const key = m[1].replace(/^[A-Z]+_/, '').toLowerCase(); // FR_TOURS -> tours
    out[key] = JSON.parse(body);
  });
  for (const k of ['tours', 'pages', 'cities', 'itineraries']) if (!out[k]) throw new Error(`${lang}: missing ${k}`);
  fs.writeFileSync(path.join(outDir, `${lang}.json`), JSON.stringify(out));
  console.log(lang, Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Object.keys(v).length])));
}
