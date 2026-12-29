/* Lieux publics de la zone (fontaines, parcs, bancs, statues…) pour les missions, d'après OpenStreetMap.
   On ne tire jamais un point au hasard : il pourrait tomber sur une route, une voie ferrée ou chez quelqu'un. */
const SERVEURS = (process.env.CAVALE_OVERPASS || 'https://overpass-api.de/api/interpreter,https://overpass.private.coffee/api/interpreter,https://overpass.kumi.systems/api/interpreter').split(',');
const NOMS = [
  ['amenity', 'fountain', 'la fontaine'], ['amenity', 'drinking_water', 'le point d’eau'], ['amenity', 'bench', 'un banc'], ['amenity', 'shelter', 'l’abri'],
  ['leisure', 'playground', 'l’aire de jeux'], ['leisure', 'fitness_station', 'les agrès de sport'], ['leisure', 'pitch', 'le terrain de sport'], ['leisure', 'park', 'le parc'], ['leisure', 'garden', 'le jardin'],
  ['leisure', 'picnic_table', 'la table de pique-nique'], ['tourism', 'artwork', 'l’œuvre d’art'], ['tourism', 'picnic_site', 'le coin pique-nique'], ['tourism', 'information', 'le panneau d’information'],
  ['historic', null, 'le monument'], ['place', 'square', 'la place'],
  ['amenity', 'library', 'la bibliothèque'], ['amenity', 'townhall', 'la mairie'], ['amenity', 'community_centre', 'la maison de quartier'], ['amenity', 'theatre', 'le théâtre'], ['amenity', 'cinema', 'le cinéma'],
  ['amenity', 'post_box', 'la boîte aux lettres'], ['highway', 'bus_stop', 'l’arrêt de bus']
];
const APPOINT = { bench: 2, post_box: 2, bus_stop: 3 }; // seulement s'il n'y a pas assez de vrais lieux
const ASSEZ = 20;
function decrire(t) {
  for (const [k, v, nom] of NOMS) if (t[k] && (!v || t[k] === v)) return { nom: v === 'bus_stop' ? (t.name ? `Arrêt ${t.name}` : nom) : t.name && !APPOINT[v] ? t.name : nom, rang: APPOINT[v] || 1 };
  return null;
}
const INTERDIT = t => /^(private|no|customers|permit)$/.test(t.access || '') || t.railway || t.abandoned || t.historic === 'ruins' || t.indoor === 'yes';

async function autour(z) {
  const a = `(around:${Math.round(z.r * .9)},${z.la},${z.ln})`;
  const q = `[out:json][timeout:20];(nwr${a}[leisure~"^(park|playground|garden|pitch|fitness_station|picnic_table)$"];nwr${a}[amenity~"^(fountain|drinking_water|shelter|library|townhall|community_centre|theatre|cinema)$"];node${a}[amenity~"^(bench|post_box)$"];node${a}[highway=bus_stop];nwr${a}[tourism~"^(artwork|picnic_site|information)$"];nwr${a}[historic];nwr${a}[place=square];);out center 300;(way${a}[highway~"^(motorway|trunk)$"][tunnel!=yes];way${a}[railway=rail][tunnel!=yes];way${a}[waterway~"^(canal|river)$"][tunnel!=yes];);out geom 400;`;
  let derniere;
  for (const url of SERVEURS) {
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Cavale/1.0 (jeu entre amis)' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(); if (j.remark && !(j.elements || []).length) throw new Error(j.remark); return trier(j.elements || [], z);
    } catch (e) { derniere = e; }
  }
  throw derniere;
}
/* Une voie rapide, une voie ferrée, un canal ou une rivière coupe la zone ? On ne garde que les lieux du même côté que le centre, pour que le jeu n'invite jamais à la traverser. */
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
  /* deux arrêts ou deux bancs collés ne comptent que pour un, et on complète avec eux seulement si besoin */
  const r = []; for (const x of l.sort((a, b) => a.rang - b.rang)) { if (x.rang > 1 && (r.length >= ASSEZ || r.some(y => { const p = plan(z, x), q = plan(z, y); return Math.hypot(p[0] - q[0], p[1] - q[1]) < 45; }))) continue; if (r.length < 80) r.push({ la: x.la, ln: x.ln, nom: x.nom }); }
  return { lieux: r, danger: seg.length > 0, sur };
}
const distance = (z, a, b) => { const p = plan(z, a), q = plan(z, b); return Math.hypot(p[0] - q[0], p[1] - q[1]); };
module.exports = { autour, trier, distance };
