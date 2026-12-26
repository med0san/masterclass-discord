import { build } from 'esbuild'; import fs from 'fs'; import zlib from 'zlib'; import crypto from 'crypto';
const out = '../../cavale/public'; fs.mkdirSync(out + '/fonts', { recursive: true });
for (const f of fs.readdirSync(out)) if (/\.(js|css|gz)$/.test(f)) fs.rmSync(`${out}/${f}`);
/* la version change dès qu'un fichier change : les téléphones la comparent et se rechargent tout seuls */
const h = crypto.createHash('sha256'); const lireTout = d => { for (const f of fs.readdirSync(d).sort()) { const p = d + '/' + f; if (fs.statSync(p).isDirectory()) lireTout(p); else h.update(f).update(fs.readFileSync(p)); } }; lireTout('src'); if (fs.existsSync(out + '/img')) lireTout(out + '/img'); h.update(fs.readFileSync('../../cavale/persos.js'));
const version = h.digest('hex').slice(0, 8), apk = +(/versionCode="(\d+)"/.exec(fs.readFileSync('android/AndroidManifest.xml', 'utf8')) || [])[1] || 1; fs.writeFileSync(out + '/version.json', JSON.stringify({ v: version, apk }));
await build({ entryPoints: ['src/app.js'], bundle: true, minify: true, format: 'esm', splitting: true, target: 'es2020', outdir: out, legalComments: 'none', define: { __VERSION__: JSON.stringify(version) } });
const leaflet = ['leaflet/dist/leaflet.css', 'maplibre-gl/dist/maplibre-gl.css'].map(f => fs.readFileSync('node_modules/' + f, 'utf8')).join('\n').replace(/url\("data:[^"]+"\)/g, 'none').replace(/url\(images\/[^)]+\)/g, 'none');
await build({ stdin: { contents: leaflet + fs.readFileSync('src/app.css', 'utf8'), loader: 'css', resolveDir: '.' }, external: ['*.woff2', '*.webp'], bundle: true, minify: true, outfile: out + '/app.css' });
for (const f of ['index.html', 'sw.js', 'manifest.webmanifest']) fs.copyFileSync('src/' + f, `${out}/${f}`);
const pol = (p, g, n) => fs.copyFileSync(`node_modules/@fontsource/${p}/files/${p}-latin-${g}-normal.woff2`, `${out}/fonts/${n}.woff2`); fs.rmSync(out + '/fonts', { recursive: true }); fs.mkdirSync(out + '/fonts'); pol('bungee', 400, 'titre'); pol('sofia-sans', 400, 'texte-400'); pol('sofia-sans', 700, 'texte-700');
for (const f of fs.readdirSync(out)) if (/\.(js|css)$/.test(f)) fs.writeFileSync(`${out}/${f}.gz`, zlib.gzipSync(fs.readFileSync(`${out}/${f}`), { level: 9 }));
console.log(fs.readdirSync(out).map(f => `${f} ${Math.round(fs.statSync(out + '/' + f).size / 1024)}k`).join('  '));
