/* Lieux publics de la zone (fontaines, parcs, bancs, statues…) pour les missions, d'après OpenStreetMap.
   On ne tire jamais un point au hasard : il pourrait tomber sur une route, une voie ferrée ou chez quelqu'un. */
const SERVEURS = (process.env.CAVALE_OVERPASS || 'https://overpass-api.de/api/interpreter,https://overpass.private.coffee/api/interpreter,https://overpass.kumi.systems/api/interpreter').split(',');
const NOMS = [
  ['amenity', 'fountain', 'la fontaine'], ['amenity', 'drinking_water', 'le point d’eau'], ['amenity', 'bench', 'un banc'], ['amenity', 'shelter', 'l’abri'],
  ['leisure', 'playground', 'l’aire de jeux'], ['leisure', 'fitness_station', 'les agrès de sport'], ['leisure', 'pitch', 'le terrain de sport'], ['leisure', 'park', 'le parc'], ['leisure', 'garden', 'le jardin'],
  ['leisure', 'picnic_table', 'la table de pique-nique'], ['tourism', 'artwork', 'l’œuvre d’art'], ['tourism', 'picnic_site', 'le coin pique-nique'], ['tourism', 'information', 'le panneau d’information'],
  ['historic', null, 'le monument'], ['place', 'square', 'la place']
];
function decrire(t) {
  for (const [k, v, nom] of NOMS) if (t[k] && (!v || t[k] === v)) return { nom: t.name && k !== 'amenity' ? t.name : nom, rang: k === 'amenity' && v === 'bench' ? 2 : 1 };
  return null;
}
const INTERDIT = t => /^(private|no|customers|permit)$/.test(t.access || '') || t.railway || t.abandoned || t.historic === 'ruins' || t.indoor === 'yes';

async function autour(z) {
  const a = `(around:${Math.round(z.r * .9)},${z.la},${z.ln})`;
  const q = `[out:json][timeout:20];(nwr${a}[leisure~"^(park|playground|garden|pitch|fitness_station|picnic_table)$"];nwr${a}[amenity~"^(fountain|drinking_water|shelter)$"];node${a}[amenity=bench];nwr${a}[tourism~"^(artwork|picnic_site|information)$"];nwr${a}[historic];nwr${a}[place=square];);out center tags 300;(way${a}[highway~"^(motorway|trunk)$"][tunnel!=yes];way${a}[railway=rail][tunnel!=yes];);out geom 400;`;
  let derniere;
  for (const url of SERVEURS) {
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Cavale/1.0 (jeu entre amis)' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(22000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return trier((await r.json()).elements || [], z);
    } catch (e) { derniere = e; }
  }
  throw derniere;
}
/* Une voie rapide ou ferrée coupe la zone ? On ne garde que les lieux du même côté que le centre, pour que le jeu n'invite jamais à la traverser. */
const plan = (z, p) => [(p.lon ?? p.ln) * 111320 * Math.cos(z.la * Math.PI / 180) - z.ln * 111320 * Math.cos(z.la * Math.PI / 180), ((p.lat ?? p.la) - z.la) * 111320];
function croise(a, b, c, d) { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b); }
function ecart(p, a, b) { const x = b[0] - a[0], y = b[1] - a[1], l = x * x + y * y, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / l)) : 0; return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y); }
function trier(elements, z) {
  const l = [], seg = [];
  for (const e of elements) if (Array.isArray(e.geometry)) { const g = e.geometry.filter(Boolean).map(p => plan(z, p)); for (let i = 1; i < g.length; i++) if (ecart([0, 0], g[i - 1], g[i]) < z.r) seg.push([g[i - 1], g[i]]); }
  const sur = p => { const q = plan(z, p); return !seg.some(([a, b]) => ecart(q, a, b) < 35 || croise([0, 0], q, a, b)); };
  for (const e of elements) {
    if (Array.isArray(e.geometry)) continue;
    const t = e.tags || {}, la = Number(e.lat ?? (e.center && e.center.lat)), ln = Number(e.lon ?? (e.center && e.center.lon));
    if (!Number.isFinite(la) || !Number.isFinite(ln) || INTERDIT(t)) continue;
    const d = decrire(t); if (!d || !sur({ la, ln })) continue;
    const nom = String(d.nom).replace(/[<>]/g, '').slice(0, 48); l.push({ la: +la.toFixed(6), ln: +ln.toFixed(6), nom: nom.charAt(0).toUpperCase() + nom.slice(1), rang: d.rang });
  }
  const bons = l.filter(x => x.rang === 1), bancs = l.filter(x => x.rang === 2), r = [...bons, ...bancs.slice(0, Math.max(0, 14 - bons.length))].slice(0, 80).map(({ la, ln, nom }) => ({ la, ln, nom }));
  return { lieux: r, danger: seg.length > 0 };
}
module.exports = { autour, trier };
