/* Le plan de la ville, à nos couleurs : données OpenStreetMap servies par OpenFreeMap (gratuit, sans clé).
   Voies rapides et voies ferrées sont en rouge exprès : on n'y met jamais les pieds. */
import L from 'leaflet';
const NUIT = { terre: '#1d1159', bati: '#2f1f8a', bord: '#1d1159', rue: '#6a55dc', axe: '#8f7bff', sentier: '#a596ff', parc: '#14695c', eau: '#1476b8', sport: '#1b8270', texte: '#f0ebff', halo: '#1d1159', danger: '#ff3d5e' };
const JOUR = { terre: '#ece6ff', bati: '#d3c8f7', bord: '#b5a7ea', rue: '#ffffff', axe: '#fff6d8', sentier: '#8f7ddb', parc: '#a9e8c4', eau: '#8fd3ff', sport: '#8fdcb0', texte: '#2c1a78', halo: '#ffffff', danger: '#ff2f52' };
function style(n) {
  const c = n ? NUIT : JOUR, z = (a, b, d, e) => ['interpolate', ['exponential', 1.6], ['zoom'], a, b, d, e], cl = (...l) => ['in', ['get', 'class'], ['literal', l]], tr = (id, filter, paint, layout = {}) => ({ id, type: 'line', source: 'v', 'source-layer': 'transportation', filter, layout: { 'line-cap': 'round', 'line-join': 'round', ...layout }, paint });
  const nom = ['coalesce', ['get', 'name:fr'], ['get', 'name']], petites = cl('minor', 'service', 'tertiary', 'busway', 'pedestrian'), axes = cl('primary', 'secondary'), rapides = cl('motorway', 'trunk'), dehors = ['!=', ['get', 'brunnel'], 'tunnel'];
  const txt = (id, couche, filter, layout, paint = {}) => ({ id, type: 'symbol', source: 'v', 'source-layer': couche, filter, layout: { 'text-field': nom, 'text-font': ['Noto Sans Bold'], ...layout }, paint: { 'text-color': c.texte, 'text-halo-color': c.halo, 'text-halo-width': 1.8, ...paint } });
  return { version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf', sources: { v: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } }, layers: [
    { id: 'terre', type: 'background', paint: { 'background-color': c.terre } },
    { id: 'vert', type: 'fill', source: 'v', 'source-layer': 'landcover', filter: cl('grass', 'wood'), paint: { 'fill-color': c.parc, 'fill-opacity': .75 } },
    { id: 'parc', type: 'fill', source: 'v', 'source-layer': 'park', paint: { 'fill-color': c.parc, 'fill-opacity': .7 } },
    { id: 'sport', type: 'fill', source: 'v', 'source-layer': 'landuse', filter: cl('pitch', 'stadium', 'playground', 'cemetery'), paint: { 'fill-color': c.sport } },
    { id: 'eau', type: 'fill', source: 'v', 'source-layer': 'water', paint: { 'fill-color': c.eau } },
    { id: 'ruisseau', type: 'line', source: 'v', 'source-layer': 'waterway', paint: { 'line-color': c.eau, 'line-width': z(13, 1, 18, 6) } },
    { id: 'bati', type: 'fill', source: 'v', 'source-layer': 'building', minzoom: 13, paint: { 'fill-color': c.bati } },
    tr('sentier', cl('path', 'track'), { 'line-color': c.sentier, 'line-width': z(14, 1, 19, 4), 'line-dasharray': [1.2, 1.8] }, { 'line-cap': 'butt' }),
    tr('rueBord', petites, { 'line-color': c.bord, 'line-width': z(13, 1.6, 18, 17) }), tr('axeBord', axes, { 'line-color': c.bord, 'line-width': z(12, 2.6, 18, 25) }),
    tr('rue', petites, { 'line-color': c.rue, 'line-width': z(13, .9, 18, 13) }), tr('axe', axes, { 'line-color': c.axe, 'line-width': z(12, 1.6, 18, 20) }),
    tr('rapide', ['all', rapides, dehors], { 'line-color': c.danger, 'line-width': z(11, 1.6, 18, 22) }), tr('rail', ['all', cl('rail'), dehors], { 'line-color': c.danger, 'line-width': z(12, 1.2, 18, 5) }), tr('railT', ['all', cl('rail'), dehors], { 'line-color': c.danger, 'line-width': z(12, 4, 18, 15), 'line-dasharray': [.18, 1.4] }, { 'line-cap': 'butt' }),
    txt('nomRue', 'transportation_name', ['any', petites, axes, cl('path')], { 'symbol-placement': 'line', 'text-size': z(14, 11, 18, 16), 'text-font': ['Noto Sans Regular'], 'text-padding': 6 }),
    txt('lieu', 'poi', ['all', cl('park', 'school', 'college', 'stadium', 'town_hall', 'railway', 'bus', 'playground', 'library', 'place_of_worship', 'museum', 'hospital', 'pharmacy', 'police', 'cinema', 'swimming', 'sports_centre', 'pitch'), ['<=', ['get', 'rank'], 25]], { 'text-size': 12, 'text-max-width': 8, 'text-font': ['Noto Sans Regular'], 'text-padding': 12 }, { 'text-opacity': .85 }),
    txt('quartier', 'place', cl('suburb', 'quarter', 'neighbourhood', 'village', 'town'), { 'text-size': z(12, 13, 16, 19), 'text-max-width': 8 }, { 'text-opacity': .75 })
  ] };
}
const MERCI = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
let lib = null; const charger = () => lib || (lib = Promise.all([import('maplibre-gl'), import('@maplibre/maplibre-gl-leaflet')]).catch(e => { lib = null; throw e; }));
export async function poserFond(carte, n) {
  const el = carte.getContainer(); el.classList.toggle('sombre', n); carte.attributionControl.addAttribution(MERCI); let ok = false; const vivante = () => carte._loaded && carte._mapPane && el.isConnected; // la carte a pu être fermée pendant le chargement
  const secours = () => { if (ok || carte.secours || !vivante()) return; carte.secours = true; el.classList.add('raster'); carte.addLayer(L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin' })); }; // téléphone sans WebGL, ou service en panne
  const t = setTimeout(secours, 9000);
  try { await charger(); if (!vivante()) return clearTimeout(t); const g = L.maplibreGL({ style: style(n), interactive: false, attributionControl: false, pixelRatio: Math.min(2, devicePixelRatio || 1) }).addTo(carte), m = carte.gl = g.getMaplibreMap(); m.once('idle', () => { ok = true; clearTimeout(t); }); m.on('error', () => {}); }
  catch (e) { clearTimeout(t); secours(); }
}
export const prechauffer = () => charger().catch(() => {});

/* Lieux publics et voies dangereuses lus dans le plan affiché, au format d'OpenStreetMap attendu par cavale/lieux.js */
export async function lieuxDuPlan(carte, z) {
  const m = carte.gl; if (!m) return []; if (!m.areTilesLoaded()) await new Promise(r => { m.once('idle', r); setTimeout(r, 6000); });
  const l = [], vus = new Set(), kx = 111320 * Math.cos(z.la * Math.PI / 180), dedans = ([x, y]) => Math.hypot((x - z.ln) * kx, (y - z.la) * 111320) < z.r;
  const CLE = { park: 'leisure', playground: 'leisure', garden: 'leisure', pitch: 'leisure', fitness_station: 'leisure', bus_stop: 'highway', square: 'place', artwork: 'tourism', picnic_site: 'tourism', information: 'tourism', monument: 'historic', memorial: 'historic', castle: 'historic', ruins: 'historic', fountain: 'amenity', drinking_water: 'amenity', shelter: 'amenity', library: 'amenity', townhall: 'amenity', community_centre: 'amenity', theatre: 'amenity', cinema: 'amenity', bench: 'amenity', post_box: 'amenity' };
  for (const f of m.querySourceFeatures('v', { sourceLayer: 'poi' })) { const p = f.properties, k = CLE[p.subclass], g = f.geometry; if (!k || g.type !== 'Point' || !dedans(g.coordinates)) continue; const id = g.coordinates.map(v => v.toFixed(5)).join(); if (vus.has(id)) continue; vus.add(id); l.push({ lat: g.coordinates[1], lon: g.coordinates[0], tags: { [k]: p.subclass, ...(p.name ? { name: p['name:fr'] || p.name } : {}) } }); }
  /* les voies à ne pas traverser passent en premier : si la liste est trop longue, ce sont des lieux qu'on perd, jamais un danger */
  const voies = [], ouvert = ['!=', ['get', 'brunnel'], 'tunnel'], dy = z.r / 111320, dx = z.r / kx, proche = c => { const X = c.map(p => p[0]), Y = c.map(p => p[1]); return Math.min(...X) < z.ln + dx && Math.max(...X) > z.ln - dx && Math.min(...Y) < z.la + dy && Math.max(...Y) > z.la - dy; };
  for (const [couche, classes] of [['transportation', ['motorway', 'trunk', 'rail']], ['waterway', ['canal', 'river']]]) for (const f of m.querySourceFeatures('v', { sourceLayer: couche, filter: ['all', ['in', ['get', 'class'], ['literal', classes]], ouvert] })) for (const c of f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.type === 'MultiLineString' ? f.geometry.coordinates : []) if (voies.length < 600 && proche(c)) voies.push({ geometry: c.map(([x, y]) => ({ lat: +y.toFixed(5), lon: +x.toFixed(5) })) });
  l.unshift(...voies);
  while (l.length && JSON.stringify(l).length > 150000) l.length = Math.floor(l.length * .8);
  return l;
}
