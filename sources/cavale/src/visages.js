/* Portraits dessinés à partir de quelques traits : les six personnages du quartier, et les suspects du portrait-robot. */
const PEAUX = ['#f3cfb0', '#d9a070', '#a86b42', '#6f4329'], CHEVEUX = ['#1d1a26', '#6b3b1f', '#d9a441', '#b9bdc9', '#a13b2b'];
const coiffes = {
  rien: () => '',
  court: c => `<path d="M27 44q-3-27 23-27t23 27q-6-13-23-13T27 44z" fill="${c}"/>`,
  chignon: c => `<circle cx="50" cy="13" r="9" fill="${c}"/><path d="M26 47q-3-30 24-30t24 30q-5-15-24-16T26 47z" fill="${c}"/>`,
  long: c => `<path d="M24 74q-4-57 26-57t26 57l-9 2q3-34-17-41-20 7-17 41z" fill="${c}"/>`,
  boucles: c => `<g fill="${c}"><circle cx="31" cy="33" r="10"/><circle cx="42" cy="23" r="11"/><circle cx="57" cy="22" r="11"/><circle cx="69" cy="33" r="10"/></g>`,
  casquette: (c, k) => `<path d="M26 38q0-23 24-23t24 23z" fill="${k}"/><path d="M50 34h33q4 0 2 5H50z" fill="${k}" stroke="#101f5c" stroke-width="1.5"/>`,
  casque: (c, k) => `<path d="M22 52q-2-39 28-39t28 39l-7-2V38H29v12z" fill="${k}"/><path d="M50 13v25" stroke="#fff" stroke-width="4"/>`,
  chantier: (c, k) => `<path d="M27 36q0-21 23-21t23 21z" fill="${k}"/><path d="M21 36h58v5H21z" fill="${k}"/><path d="M45 15h10v21H45z" fill="#fff" opacity=".6"/>`,
  oreilles: (c, k) => `<path d="M26 45q-3-31 24-31t24 31q-7-13-24-13T26 45z" fill="${k}"/><path d="M27 32 24 8l17 11zM73 32 76 8 59 19z" fill="${k}"/><path d="m29 25-1-10 8 6zM71 25l1-10-8 6z" fill="#ffb524"/>`
};
export function visage(v, taille = 100) {
  const p = v.peau, c = v.cheveux, m = v.bouche || 'droit';
  const yeux = v.lunettes ? `<g fill="none" stroke="#101f5c" stroke-width="3"><circle cx="40" cy="50" r="8" fill="#fff" fill-opacity=".55"/><circle cx="60" cy="50" r="8" fill="#fff" fill-opacity=".55"/><path d="M48 50h4"/></g>` : '';
  const b = { droit: 'M43 68h14', sourire: 'M41 66q9 9 18 0', moue: 'M42 70q8-6 16 0', coin: 'M43 68q8 3 15-3' }[m];
  return `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" aria-hidden="true"><path d="M12 100q4-20 38-20t38 20z" fill="${v.habit || '#1f3fa6'}"/>${v.col || ''}<path d="M42 72h16v14q-8 7-16 0z" fill="${p}"/><path d="M42 78q8 5 16 0v-4H42z" fill="#000" opacity=".14"/><ellipse cx="50" cy="49" rx="23" ry="29" fill="${p}"/>${(coiffes[v.coiffe] || coiffes.rien)(c, v.couvre || '#1f3fa6')}<circle cx="40" cy="50" r="3" fill="#101f5c"/><circle cx="60" cy="50" r="3" fill="#101f5c"/><path d="M34 ${v.sourcil ? 41 : 43}l11 ${v.sourcil ? 3 : 0}M66 ${v.sourcil ? 41 : 43}l-11 ${v.sourcil ? 3 : 0}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>${yeux}<path d="M50 52v7h-3" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${v.moustache ? `<path d="M50 62q-6-3-12 3 7 2 12-1 5 3 12 1-6-6-12-3z" fill="${c}"/>` : ''}<path d="${b}" fill="none" stroke="#5e1b1b" stroke-width="3" stroke-linecap="round"/>${v.cicatrice ? '<path d="m64 57 5 8m-6-4 5-1" stroke="#a13b2b" stroke-width="2" stroke-linecap="round"/>' : ''}${v.boucle ? '<circle cx="73" cy="59" r="3" fill="#ffb524"/>' : ''}</svg>`;
}
export const TETES = {
  concierge: { peau: PEAUX[0], cheveux: CHEVEUX[4], coiffe: 'chignon', sourcil: 1, bouche: 'moue', habit: '#8c2f5e', boucle: 1 },
  facteur: { peau: PEAUX[2], cheveux: CHEVEUX[0], coiffe: 'casquette', couvre: '#ffd23e', moustache: 1, bouche: 'sourire', habit: '#ffd23e' },
  livreur: { peau: PEAUX[1], cheveux: CHEVEUX[0], coiffe: 'casque', couvre: '#1e9a6b', bouche: 'coin', habit: '#1e9a6b' },
  electricien: { peau: PEAUX[3], cheveux: CHEVEUX[0], coiffe: 'chantier', couvre: '#ff8b2b', bouche: 'sourire', habit: '#ff8b2b' },
  chat: { peau: PEAUX[1], cheveux: CHEVEUX[0], coiffe: 'oreilles', couvre: '#2a2438', sourcil: 1, bouche: 'coin', habit: '#2a2438' },
  mamie: { peau: PEAUX[0], cheveux: CHEVEUX[3], coiffe: 'boucles', lunettes: 1, bouche: 'sourire', habit: '#6f63c9' }
};
export const tete = (k, t) => visage(TETES[k] || TETES.facteur, t);
const h = t => t[Math.floor(Math.random() * t.length)];
/* un suspect, puis des sosies qui en diffèrent par un ou deux traits */
export function suspect() { return { peau: h(PEAUX), cheveux: h(CHEVEUX), coiffe: h(['court', 'chignon', 'long', 'boucles', 'casquette']), couvre: h(['#1e7b4f', '#e8362f', '#ffb524']), lunettes: Math.random() < .5, moustache: Math.random() < .4, cicatrice: Math.random() < .4, boucle: Math.random() < .4, bouche: h(['droit', 'sourire', 'moue']), habit: '#5b6484' }; }
export function sosie(v) {
  const o = { ...v }, k = [...['cheveux', 'coiffe', 'lunettes', 'moustache', 'cicatrice', 'boucle', 'bouche']].sort(() => Math.random() - .5).slice(0, 2);
  for (const x of k) { if (typeof o[x] === 'boolean') o[x] = !o[x]; else { const l = { cheveux: CHEVEUX, coiffe: ['court', 'chignon', 'long', 'boucles', 'casquette'], bouche: ['droit', 'sourire', 'moue'] }[x].filter(y => y !== o[x]); o[x] = h(l); } }
  return o;
}
