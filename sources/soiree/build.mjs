import { build } from 'esbuild'; import fs from 'fs'; import zlib from 'zlib';
const out = 'public'; fs.mkdirSync(out + '/fonts', { recursive: true });
await build({ entryPoints: { tv: 'src/tv/main.js', phone: 'src/phone/main.js' }, bundle: true, minify: true, format: 'esm', target: 'es2020', outdir: out, legalComments: 'none' });
for (const [a, b] of [['src/tv/index.html', 'tv.html'], ['src/tv/tv.css', 'tv.css'], ['src/phone/index.html', 'index.html'], ['src/phone/phone.css', 'phone.css'], ['node_modules/@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff2', 'fonts/shrikhand.woff2'], ['node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'fonts/bricolage.woff2']]) fs.copyFileSync(a, out + '/' + b);
for (const f of ['tv.js', 'phone.js', 'tv.css', 'phone.css']) fs.writeFileSync(`${out}/${f}.gz`, zlib.gzipSync(fs.readFileSync(`${out}/${f}`), { level: 9 }));
console.log(fs.readdirSync(out).map(f => f + ' ' + Math.round(fs.statSync(out + '/' + f).size / 1024) + 'k').join('  '));
