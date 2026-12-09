/* Masterclass 1re — moteur de l'application (accueil, chapitres, leçons, entraînement, DS, automatismes). */
(function () {
  const { norm, tex, math, fx } = M;
  // texte riche : échappement + blocs de code ```...``` + code en ligne `...` (les $...$ sont rendus ensuite par KaTeX)
  const esc = s => M.esc(s).replace(/```\n?([\s\S]*?)```/g, (m, c) => `<pre class="code">${c.replace(/\n$/, "")}</pre>`).replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
  const CH = window.CH || {};
  const ORDER1 = ["second", "suitesgen", "suitesag", "derloc", "derglob", "exp", "trigo", "ps", "georep", "proba", "va"].filter(k => CH[k]);
  const ORDERT = ["trec", "tsuites", "tdenom", "tvect", "tps", "tparam", "tlim", "tcont", "tconv", "tln", "tprim", "tint", "tdiff", "ttrig", "tbinom", "tlgn"].filter(k => CH[k]);
  const ORDERP = ["pacide", "ptitr", "pcin", "pnuc", "peq", "psyn", "pmvt", "pnewt", "pgrav", "pflu", "pthermo", "pondes", "popt", "prc"].filter(k => CH[k]);
  const ORDERQ = ["qmat", "qavan", "qredox", "qdos", "qlewis", "qcohe", "qorga", "qcomb", "qchamp", "qflu", "qmvt", "qelec", "qener", "qondes", "qlent", "qcoul", "qphot"].filter(k => CH[k]);
  const ALL = ORDER1.concat(ORDERT, ORDERQ, ORDERP);
  const LV = c => ORDERP.includes(c) ? "phy" : ORDERQ.includes(c) ? "phy1" : ORDERT.includes(c) ? "tle" : "1re";
  const ORD = lv => { lv = lv || S.lvl; return lv === "phy" ? ORDERP : lv === "phy1" ? ORDERQ : lv === "tle" ? ORDERT : ORDER1; };
  const PC = lv => lv === "phy" || lv === "phy1"; // physique-chimie (Première ou Terminale)
  const LVN = c => ({ phy: "Physique-chimie Tle · ", phy1: "Physique-chimie 1re · ", tle: "Terminale · ", "1re": "1re · " })[LV(c)];
  const GENS = window.GENS || {}, LABS = window.LABS || {};
  const app = document.getElementById("app");

  /* ================= ÉTAT & PROGRESSION ================= */
  const KEY = "m1re_master_v1";
  const DEF = () => ({ les: {}, err: {}, last: null, days: [], gym: { ok: 0, tot: 0, stk: 0, best: 0 }, auto: { th: {}, best: 0, runs: 0 }, ds: {}, exam: { best: null }, examT: { best: null }, examP: { best: null }, examQ: { best: null }, lvl: "1re" });
  let S = DEF();
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) S = Object.assign(DEF(), s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (window.APP_HOOK) try { window.APP_HOOK.saved(); } catch (e) {} };
  const touch = () => { const d = M.today(); if (!S.days.includes(d)) { S.days.push(d); if (S.days.length > 500) S.days.shift(); } };
  function streak() {
    const set = new Set(S.days); let n = 0; const d = new Date();
    if (!set.has(M.today())) d.setDate(d.getDate() - 1);
    for (;;) { const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (set.has(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  }
  const LK = (c, n) => c + "-" + n;
  const LS = (c, n) => S.les[LK(c, n)] || {};
  const LW = (c, n) => S.les[LK(c, n)] || (S.les[LK(c, n)] = {});
  function stars(c, n) {
    const o = LS(c, n), l = CH[c].lessons[n - 1]; let s = 0;
    if (o.w) s++; if (o.q && l.qcm.every((_, i) => o.q[i] === true)) s++; if (o.pb) s++; return s;
  }
  function chProg(c) { const n = CH[c].lessons.length; let st = 0, done = 0, seen = 0; for (let i = 1; i <= n; i++) { const x = stars(c, i); st += x; if (x === 3) done++; if (x) seen++; } return { pct: Math.round(st / (3 * n) * 100), done, n, seen }; }
  // progression : celle du niveau affiché (1re ou Terminale) ; XP : tout compte, les deux niveaux
  function totals(lv) {
    let n = 0, st = 0, done = 0, qok = 0, pb = 0;
    ORD(lv).forEach(c => CH[c].lessons.forEach((l, i) => { n++; const x = stars(c, i + 1); st += x; if (x === 3) done++; }));
    ALL.forEach(c => CH[c].lessons.forEach((l, i) => { const o = LS(c, i + 1); if (o.q) qok += o.q.filter(v => v === true).length; if (o.pb) pb++; }));
    const w = Object.values(S.les).filter(o => o.w).length;
    const xp = w * 20 + qok * 15 + pb * 80 + S.gym.ok * 5 + Object.values(S.auto.th).reduce((a, t) => a + t.ok, 0) * 5 + Object.values(S.ds).reduce((a, v) => a + Math.round(v * 5), 0);
    return { n, pct: n ? Math.round(st / (3 * n) * 100) : 0, done, qok, pb, xp };
  }
  function hud() { const t = totals(); document.getElementById("xpv").textContent = t.xp; document.getElementById("pct").textContent = t.pct; document.getElementById("xpb").style.width = t.pct + "%"; }
  const starHTML = k => `<span class="stars" aria-label="${k} étoile(s) sur 3">${[0, 1, 2].map(i => `<span class="${i < k ? "on" : ""}">★</span>`).join("")}</span>`;

  /* ================= COULEURS & ICÔNES ================= */
  const COL = { second: "#2450c8", suitesgen: "#0e7c86", suitesag: "#0b8a5f", derloc: "#c2410c", derglob: "#b4235a", exp: "#5b47c9", trigo: "#0369a1", ps: "#7a3fb8", georep: "#a16207", proba: "#be123c", va: "#4d7c0f", auto: "#334155",
    trec: "#1d4ed8", tsuites: "#0f766e", tdenom: "#9333ea", tvect: "#b45309", tps: "#7c3aed", tparam: "#a16207", tlim: "#be185d", tcont: "#0e7490", tconv: "#c2410c",
    tln: "#4338ca", tprim: "#15803d", tint: "#0369a1", tdiff: "#b91c1c", ttrig: "#0891b2", tbinom: "#be123c", tlgn: "#4d7c0f",
    pacide: "#be123c", ptitr: "#7c3aed", pcin: "#c2410c", pnuc: "#15803d", peq: "#0369a1", psyn: "#a16207", pmvt: "#1d4ed8", pnewt: "#b91c1c",
    pgrav: "#4338ca", pflu: "#0e7490", pthermo: "#dc2626", pondes: "#0891b2", popt: "#9333ea", prc: "#0f766e",
    qmat: "#0369a1", qavan: "#0f766e", qredox: "#b45309", qdos: "#7c3aed", qlewis: "#4338ca", qcohe: "#0e7490", qorga: "#15803d", qcomb: "#dc2626", qchamp: "#9333ea",
    qflu: "#0891b2", qmvt: "#1d4ed8", qelec: "#ca8a04", qener: "#c2410c", qondes: "#0e7c86", qlent: "#5b47c9", qcoul: "#be185d", qphot: "#a16207" };
  const ICO = {
    second: '<path d="M8 10 Q32 74 56 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="42" r="5" fill="currentColor"/>',
    suitesgen: '<g fill="currentColor"><circle cx="10" cy="48" r="5"/><circle cx="22" cy="38" r="5"/><circle cx="34" cy="31" r="5"/><circle cx="46" cy="26" r="5"/><circle cx="56" cy="23" r="5"/></g>',
    suitesag: '<path d="M8 54h10V44h10V34h10V24h10V14h10" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>',
    derloc: '<path d="M6 52 C24 52 28 14 58 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M8 50 L56 18" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/><circle cx="30" cy="34" r="5" fill="currentColor"/>',
    derglob: '<path d="M6 40 C16 10 26 10 32 32 S48 56 58 20" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M20 54h24" stroke="currentColor" stroke-width="4"/>',
    exp: '<path d="M6 54 C30 52 42 44 58 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="48" r="4.5" fill="currentColor"/>',
    trigo: '<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M32 32 L48 16" stroke="currentColor" stroke-width="4"/><circle cx="48" cy="16" r="5" fill="currentColor"/><path d="M48 16V32" stroke="currentColor" stroke-width="3" stroke-dasharray="3 3"/>',
    ps: '<path d="M10 52 L50 44" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M10 52 L30 12" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M44 38l8 6-9 4zM24 14l7-5 1 9z" fill="currentColor"/>',
    georep: '<circle cx="36" cy="30" r="16" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M6 56 L58 10" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',
    proba: '<path d="M10 32 L30 16 M10 32 L30 48 M30 16 L54 9 M30 16 L54 23 M30 48 L54 41 M30 48 L54 55" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="10" cy="32" r="5" fill="currentColor"/>',
    va: '<g fill="currentColor"><rect x="8" y="34" width="9" height="22" rx="2"/><rect x="22" y="18" width="9" height="38" rx="2"/><rect x="36" y="26" width="9" height="30" rx="2"/><rect x="50" y="42" width="9" height="14" rx="2"/></g>',
    auto: '<circle cx="32" cy="36" r="20" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M32 36 L42 26" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M26 8h12" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
    trec: '<g fill="currentColor"><rect x="6" y="18" width="9" height="34" rx="2" transform="rotate(-18 10 52)"/><rect x="21" y="18" width="9" height="34" rx="2" transform="rotate(-10 25 52)"/><rect x="36" y="18" width="9" height="34" rx="2"/><rect x="50" y="18" width="9" height="34" rx="2" opacity=".55"/></g>',
    tsuites: '<path d="M6 16H58" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/><g fill="currentColor"><circle cx="10" cy="54" r="4.5"/><circle cx="20" cy="38" r="4.5"/><circle cx="30" cy="28" r="4.5"/><circle cx="40" cy="22" r="4.5"/><circle cx="50" cy="19" r="4.5"/></g>',
    tdenom: '<g fill="currentColor"><circle cx="14" cy="14" r="6"/><circle cx="32" cy="14" r="6"/><circle cx="50" cy="14" r="6"/><circle cx="14" cy="32" r="6"/><circle cx="32" cy="32" r="6" opacity=".5"/><circle cx="50" cy="32" r="6"/><circle cx="14" cy="50" r="6" opacity=".5"/><circle cx="32" cy="50" r="6"/><circle cx="50" cy="50" r="6" opacity=".5"/></g>',
    tvect: '<path d="M12 24 L32 12 L54 22 L54 46 L34 58 L12 48Z M12 24 L34 34 L54 22 M34 34 V58" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>',
    tps: '<path d="M10 52 H54 M10 52 V10 M10 52 L30 36" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M10 42 H20 V52" fill="none" stroke="currentColor" stroke-width="3"/>',
    tparam: '<path d="M6 44 L26 24 H58 L38 44Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M32 6 V58" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="34" r="5" fill="currentColor"/>',
    tlim: '<path d="M6 30 H58" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/><path d="M8 58 C14 36 26 32 58 31" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M44 6 V58" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4" opacity=".5"/>',
    tcont: '<path d="M6 50 C18 50 22 14 34 20 S46 40 58 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M6 32 H58" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/><circle cx="25" cy="32" r="5" fill="currentColor"/>',
    tconv: '<path d="M8 12 Q32 76 56 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M14 30 L50 30" stroke="currentColor" stroke-width="3" opacity=".7"/>',
    tln: '<path d="M14 60 C16 30 26 24 58 16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M6 44 H58 M14 6 V60" stroke="currentColor" stroke-width="2.5" opacity=".6"/>',
    tprim: '<path d="M38 8 C30 8 30 16 30 24 V40 C30 48 30 56 22 56" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="44" r="4" fill="currentColor"/>',
    tint: '<path d="M10 54 V36 C22 24 34 20 54 14 V54Z" fill="currentColor" opacity=".35"/><path d="M6 54 H58 M10 36 C22 24 34 20 54 14" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',
    tdiff: '<g stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M8 48 l8 -4 M24 44 l8 -6 M40 36 l8 -9 M8 30 l8 -2 M24 26 l8 -3 M40 20 l8 -5"/></g><path d="M6 56 C26 50 40 36 58 8" fill="none" stroke="currentColor" stroke-width="3" opacity=".6"/>',
    ttrig: '<path d="M4 32 C12 8 20 8 28 32 S44 56 52 32 S60 20 62 22" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M4 32 H60" stroke="currentColor" stroke-width="2.5" opacity=".6"/>',
    tbinom: '<g fill="currentColor"><rect x="6" y="48" width="7" height="8" rx="1"/><rect x="15" y="36" width="7" height="20" rx="1"/><rect x="24" y="20" width="7" height="36" rx="1"/><rect x="33" y="14" width="7" height="42" rx="1"/><rect x="42" y="28" width="7" height="28" rx="1"/><rect x="51" y="44" width="7" height="12" rx="1"/></g>',
    tlgn: '<path d="M6 12 C18 50 26 22 34 36 S48 30 58 32" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M6 32 H58" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/>',
    exam: '<rect x="12" y="8" width="40" height="50" rx="5" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M20 22h24M20 32h24M20 42h14" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    err: '<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M32 20v15" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="44" r="3.5" fill="currentColor"/>'
  };
  const icon = k => `<svg viewBox="0 0 64 64" aria-hidden="true" style="color:var(--c)">${ICO[k] || ICO.second}</svg>`;
  const iconW = k => `<svg viewBox="0 0 64 64" aria-hidden="true" style="color:#fff">${ICO[k] || ICO.second}</svg>`;
  function setColor(k) { const c = COL[k] || "#2450c8"; const r = document.documentElement.style; r.setProperty("--c", c); r.setProperty("--cs", `color-mix(in srgb, ${c} 13%, var(--paper))`); }
  const cvar = k => `--c:${COL[k]};--cs:color-mix(in srgb, ${COL[k]} 13%, var(--paper))`;

  /* ================= ROUTAGE ================= */
  let ACT = {}, SUB = null, INP = null, CLEAN = null;
  app.addEventListener("click", e => { const t = e.target.closest("[data-act]"); if (t && ACT[t.dataset.act]) ACT[t.dataset.act](t, e); });
  app.addEventListener("submit", e => { e.preventDefault(); if (SUB) SUB(e.target, e); });
  app.addEventListener("input", e => { if (INP) INP(e.target, e); });
  function mount(html, k) { if (CLEAN) { try { CLEAN(); } catch (e) {} CLEAN = null; } ACT = {}; SUB = null; INP = null; setColor(k); app.innerHTML = html; math(app); hud(); }
  function route() {
    hideRes();
    const h = decodeURIComponent(location.hash.slice(1)) || "home"; const p = h.split("-");
    window.scrollTo({ top: 0 });
    if (window.EXTRA && window.EXTRA[h]) return window.EXTRA[h]();
    if (h === "auto") return viewAuto();
    if (h === "erreurs") return viewErr();
    if (h === "exam") return viewExam();
    if (h === "phy" || h === "physique" || h === "physique-tle") { setLvl("phy"); return viewHome(); }
    if (h === "phy1" || h === "physique-1re") { setLvl("phy1"); return viewHome(); }
    if (h === "pc") { setLvl(PC(S.lvl) ? S.lvl : S.lastP || "phy1"); return viewHome(); }
    if (h === "maths") { setLvl(PC(S.lvl) ? S.lastM || "1re" : S.lvl); return viewHome(); }
    if (h === "1re" || h === "tle" || h === "terminale" || h === "premiere") { setLvl(h === "tle" || h === "terminale" ? "tle" : "1re"); return viewHome(); }
    if (p[0] === "c" && CH[p[1]]) { const c = p[1], sub = p[2]; setLvl(LV(c)); if (!sub) return viewChapter(c, "lessons"); if (/^\d+$/.test(sub) && CH[c].lessons[+sub - 1]) return viewLesson(c, +sub); return viewChapter(c, sub); }
    viewHome();
  }
  window.addEventListener("hashchange", route);
  function setLvl(lv) { if (S.lvl !== lv) { S.lvl = lv; if (PC(lv)) S.lastP = lv; else S.lastM = lv; save(); } }

  /* ================= RECHERCHE ================= */
  const IDX = []; ALL.forEach(c => { const lv = ({ phy: " physique chimie terminale", phy1: " physique chimie premiere 1re", tle: " terminale tle maths", "1re": " premiere 1re maths" })[LV(c)]; IDX.push({ c, n: 0, t: CH[c].title, k: norm(CH[c].title + " " + (CH[c].short || "") + lv) }); CH[c].lessons.forEach((l, i) => IDX.push({ c, n: i + 1, t: l.t, k: norm(l.t + " " + CH[c].title + " " + (l.kw || "") + lv) })); });
  const qin = document.getElementById("q"), res = document.getElementById("res");
  function hideRes() { res.hidden = true; }
  qin.addEventListener("input", () => {
    const ws = norm(qin.value).split(/\s+/).filter(w => w.length > 1); if (!ws.length) return hideRes();
    const r = IDX.filter(x => ws.every(w => x.k.includes(w))).slice(0, 12);
    res.innerHTML = r.length ? r.map(x => `<a href="#c-${x.c}${x.n ? "-" + x.n : ""}">${esc(x.t)}<small>${LVN(x.c)}${x.n ? esc(CH[x.c].title) + " · leçon " + x.n : "Chapitre"}</small></a>`).join("") : '<a>Aucune leçon trouvée</a>';
    res.hidden = false;
  });
  res.addEventListener("click", e => { if (e.target.closest("a[href]")) { qin.value = ""; hideRes(); } });
  document.addEventListener("click", e => { if (!e.target.closest(".srch")) hideRes(); });
  qin.addEventListener("keydown", e => { if (e.key === "Enter") { const a = res.querySelector("a[href]"); if (a) { location.hash = a.getAttribute("href"); qin.value = ""; hideRes(); } } if (e.key === "Escape") hideRes(); });

  /* ================= ACCUEIL ================= */
const DECO = '<svg class="deco" viewBox="0 0 420 170" aria-hidden="true"><defs><pattern id="hg" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1"/></pattern></defs><rect width="420" height="170" fill="url(#hg)"/><path d="M0 150H420M110 0V170" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/><path d="M28 10 Q110 290 192 10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M40 150 L190 40" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="7 6"/><circle cx="110" cy="150" r="6" fill="#ff7d86" stroke="#fff" stroke-width="2"/><circle cx="312" cy="86" r="58" fill="none" stroke="#fff" stroke-width="3"/><path d="M312 86 L353 45" stroke="#fff" stroke-width="3"/><path d="M353 45 V86" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M312 86 H353" stroke="#ff7d86" stroke-width="4"/><circle cx="353" cy="45" r="6" fill="#ffd166" stroke="#fff" stroke-width="2"/></svg>';
  function viewHome() {
    const phy1 = S.lvl === "phy1", phy = S.lvl === "phy" || phy1, tle = S.lvl === "tle" || S.lvl === "phy", O = ORD(), t = totals(); const nErr = Object.values(S.err).filter(e => CH[e.c] && LV(e.c) === S.lvl).length;
    const last = S.last && CH[S.last.c] && LV(S.last.c) === S.lvl && CH[S.last.c].lessons[S.last.n - 1] ? S.last : null;
    const nq = O.reduce((a, c) => a + CH[c].lessons.reduce((b, l) => b + l.qcm.length, 0), 0);
    const nv = O.reduce((a, c) => a + CH[c].lessons.filter(l => l.v).length, 0);
    const first = O[0], ex = phy1 ? (S.examQ || (S.examQ = { best: null })) : phy ? (S.examP || (S.examP = { best: null })) : tle ? S.examT : S.exam;
    const cur = 'aria-current="page"', sw = `<nav class="lvl" aria-label="Niveau${phy ? " de physique-chimie" : " de maths"}"><a href="${phy ? "#phy1" : "#1re"}" ${tle ? "" : cur}>${phy ? "Physique-chimie 1re" : "Maths 1re"}</a><a href="${phy ? "#phy" : "#tle"}" ${tle ? cur : ""}>${phy ? "Physique-chimie Tle" : "Maths Tle"}</a></nav>`;
    let h = sw + `<section class="hero"><div class="card"><span class="chip">${phy1 ? "Physique-chimie · Première spécialité" : phy ? "Physique-chimie · Terminale spécialité" : tle ? "Terminale spécialité · programme du bac" : "Première spécialité · programme complet"}</span>
      <h1 style="margin-top:12px">${phy1 ? "La physique-chimie de Première, du cours au DS" : phy ? "Réussir le bac de physique-chimie" : tle ? "Réussir le bac de maths, une leçon après l'autre" : "Comprendre chaque leçon, puis la réussir en DS"}</h1>
      <p class="lead">${O.length} chapitres, ${t.n} leçons ${nv === t.n ? "avec leur vidéo" : nv ? "dont " + nv + " avec vidéo" : "avec cours et méthode"}, ${nq} QCM, ${t.n} problèmes corrigés pas à pas${tle || phy ? ", une fiche et un DS blanc par chapitre et des exercices qui ne s'épuisent jamais." : ", des figures à manipuler et des exercices qui ne s'épuisent jamais."}</p>
      <div class="kpis"><div class="kpi"><b>${t.done}/${t.n}</b><span>leçons maîtrisées</span></div><div class="kpi"><b>${t.qok}</b><span>QCM réussis</span></div><div class="kpi"><b>${streak()}</b><span>jour(s) d'affilée</span></div><div class="kpi"><b>${t.xp}</b><span>points d'XP</span></div></div></div>
      <div class="cont">${last ? `<span class="small">Reprendre là où tu t'es arrêté</span><h3>${esc(CH[last.c].lessons[last.n - 1].t)}</h3><span class="small">${esc(CH[last.c].title)} · leçon ${last.n}</span><div><a class="btn w" href="#c-${last.c}-${last.n}">Continuer la leçon</a></div>`
        : first ? `<span class="small">Par où commencer ?</span><h3>${phy1 ? "Quantité de matière, premier chapitre" : phy ? "Acides, bases et pH, premier chapitre" : tle ? "La récurrence, premier chapitre de Terminale" : "Le second degré, premier chapitre de l'année"}</h3><span class="small">Chaque leçon : une vidéo, l'essentiel, un exemple corrigé, 2 QCM et un problème type ${tle ? "bac" : "DS"}.</span><div><a class="btn w" href="#c-${first}-1">Commencer la leçon 1</a></div>` : ""}
        <div class="row" style="margin-top:6px">${tle || phy ? "" : '<a class="btn w" style="background:rgba(255,255,255,.16);color:#fff" href="#auto">Automatismes</a>'}<a class="btn w" style="background:rgba(255,255,255,.16);color:#fff" href="#exam">${tle ? "Bac blanc" : phy ? "DS blanc annuel" : "Examen blanc"}</a><a class="btn w" style="background:rgba(255,255,255,.16);color:#fff" href="#erreurs">Mes erreurs (${nErr})</a></div>${DECO}</div></section>
      <h2 class="t" style="margin:30px 0 14px;font-size:26px">Les chapitres${phy1 ? " de physique-chimie de Première" : phy ? " de physique-chimie" : tle ? " de Terminale" : ""}</h2><div class="chgrid">`;
    O.forEach((c, i) => {
      const p = chProg(c), C = CH[c];
      h += `<a class="chc" style="${cvar(c)}" href="#c-${c}"><div class="row between"><div class="ic">${icon(c)}</div><span class="chip n">Chapitre ${i + 1}</span></div><h3>${esc(C.title)}</h3><p>${esc(C.tag || "")}</p><div class="bar"><i style="width:${p.pct}%"></i></div><div class="meta"><span>${p.done}/${p.n} leçons maîtrisées</span><span>${p.pct} %</span></div></a>`;
    });
    if (!O.length) h += `<div class="card empty">Les chapitres arrivent très bientôt.</div>`;
    h += `</div><h2 class="t" style="margin:30px 0 14px;font-size:26px">${tle ? "Préparer le bac" : phy ? "Préparer les DS" : "Préparer l'épreuve"}</h2><div class="chgrid">
      ${tle || phy ? "" : `<a class="chc" style="${cvar("auto")}" href="#auto"><div class="ic">${icon("auto")}</div><h3>Coach d'automatismes</h3><p>Les 18 thèmes de l'épreuve anticipée, sans calculatrice : séries de 10 questions courtes, ciblées sur tes points faibles.</p><div class="meta"><span>Meilleur score</span><span>${S.auto.best}/10</span></div></a>`}
      <a class="chc" style="${cvar("proba")}" href="#exam"><div class="ic">${icon("exam")}</div><h3>${tle ? "Bac blanc" : phy ? "DS blanc de toute l'année" : "Examen blanc général"}</h3><p>${phy1 ? "Deux questions par chapitre de physique-chimie de Première, notées sur 20, avec chrono et correction détaillée." : phy ? "Deux questions par chapitre de physique-chimie, notées sur 20, avec chrono et correction détaillée." : tle ? "Deux questions par chapitre de Terminale, notées sur 20, avec chrono et correction détaillée." : "22 questions tirées de tous les chapitres, notées sur 20, avec chrono et correction détaillée."}</p><div class="meta"><span>Meilleure note</span><span>${ex.best == null ? "—" : fx(ex.best) + "/20"}</span></div></a>
      <a class="chc" style="${cvar("derloc")}" href="#erreurs"><div class="ic">${icon("err")}</div><h3>Mes erreurs à revoir</h3><p>Chaque QCM raté est gardé ici jusqu'à ce que tu le réussisses. Le meilleur endroit pour progresser vite.</p><div class="meta"><span>À revoir</span><span>${nErr}</span></div></a></div>`;
    mount(h, tle || phy ? (O[0] || "second") : "second");
  }

  /* ================= CHAPITRE ================= */
  function tabs(c, cur) {
    const T = [["lessons", "Leçons"], ["lab", "Labo interactif"], ["gym", "Entraînement infini"], ["fiche", "Fiche de révision"], ["ds", "DS blanc /20"]].filter(([k]) => k !== "lab" || (CH[c].lab && LABS[CH[c].lab]));
    return `<nav class="ctabs" aria-label="Sections du chapitre">${T.map(([k, v]) => `<a href="#c-${c}${k === "lessons" ? "" : "-" + k}" ${k === cur ? 'aria-current="page"' : ""}>${v}</a>`).join("")}</nav>`;
  }
  function firstTodo(c) { const L = CH[c].lessons; for (let i = 1; i <= L.length; i++) if (stars(c, i) < 3) return i; return 1; }
  function viewChapter(c, sub) {
    const C = CH[c], p = chProg(c), ft = firstTodo(c);
    let h = `<div class="stack"><section class="band"><div><span class="chip" style="background:rgba(255,255,255,.18);color:#fff">${LV(c) === "1re" ? "" : LVN(c)}Chapitre ${ORD(LV(c)).indexOf(c) + 1} · ${C.lessons.length} leçons</span>
      <h2 style="margin-top:10px">${esc(C.title)}</h2><p>${esc(C.intro || "")}</p><div class="bar"><i style="width:${p.pct}%"></i></div>
      <div class="row" style="margin-top:14px"><a class="btn w" href="#c-${c}-${ft}">${p.seen ? "Reprendre à la leçon " + ft : "Commencer la leçon 1"}</a><span style="opacity:.9;font-size:14px">${p.done}/${p.n} maîtrisées · ${p.pct} %</span></div></div><div class="ic">${iconW(c)}</div></section>${tabs(c, sub)}`;
    if (sub === "lab") h += labHTML(c);
    else if (sub === "gym") h += gymHTML(c);
    else if (sub === "fiche") h += ficheHTML(c);
    else if (sub === "ds") h += `<div id="ds"></div>`;
    else h += lessonsHTML(c);
    h += "</div>";
    mount(h, c);
    if (sub === "lab") labMount(c); else if (sub === "gym") gymMount(c); else if (sub === "ds") dsMount(c, document.getElementById("ds"));
  }
  function lessonsHTML(c) {
    const C = CH[c];
    let h = `<div class="two"><div class="card"><h3 class="sec">Ce que tu sauras faire à la fin</h3><ul class="ess">${(C.goals || []).map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>
      <div class="card"><h3 class="sec">Ce qu'il faut savoir avant</h3><ul class="ess">${(C.prereq || []).map(g => `<li>${esc(g)}</li>`).join("")}</ul>
      <p class="small" style="margin-top:12px">Les étoiles : ★ vidéo vue · ★ les 2 QCM réussis · ★ problème résolu.</p></div></div>`;
    (C.parts || [["A", "Leçons"]]).forEach(([k, name]) => {
      const ls = C.lessons.map((l, i) => [l, i + 1]).filter(([l]) => (l.p || "A") === k); if (!ls.length) return;
      h += `<div class="card"><h3 class="sec" style="margin-bottom:6px">${esc(name)}</h3>${ls.map(([l, n]) => { const s = stars(c, n); return `<a class="lrow" href="#c-${c}-${n}"><span class="num ${s === 3 ? "d" : s ? "w" : ""}">${s === 3 ? "✓" : n}</span><span>${esc(l.t)}</span>${starHTML(s)}</a>`; }).join("")}</div>`;
    });
    return h;
  }
  function ficheHTML(c) {
    const F = CH[c].fiche || [];
    return `<div class="card"><h3 class="sec">Tout le chapitre sur une page</h3><p class="small" style="margin:6px 0 0">Relis-la la veille du DS, puis teste-toi dans l'onglet DS blanc.</p></div><div class="fiche">${F.map(f => `<div class="card"><h3>${esc(f.t)}</h3>${(f.f || []).map(x => `<div class="fm">${tex(x)}</div>`).join("")}<ul>${(f.items || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>${f.trap ? `<div class="trap" style="margin-top:12px;padding:12px"><h3>Piège</h3><p>${esc(f.trap)}</p></div>` : ""}</div>`).join("")}</div>`;
  }

  /* ================= LEÇON ================= */
  let framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  const EMBED = location.protocol === "file:" || !(framed || /claude|anthropic|\.frame\./i.test(location.hostname));
  const BGP = '<svg class="bgp" viewBox="0 0 160 90" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="gp" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#2a3a66" stroke-width=".4"/></pattern></defs><rect width="160" height="90" fill="#101a33"/><rect width="160" height="90" fill="url(#gp)"/><path d="M20 6 Q80 150 140 6" fill="none" stroke="#86a8ff" stroke-width="1.6"/><circle cx="80" cy="78" r="2.4" fill="#ff7d86"/></svg>';
  function videoHTML(l) {
    if (!l.v) return "";
    const url = "https://www.youtube.com/watch?v=" + l.v, vt = esc(l.t);
    const bar = `<div class="vbar"><span>Vidéo de cours · chaîne ${esc(l.vc || "Galilée")}</span><a href="${url}" target="_blank" rel="noopener">Ouvrir sur YouTube ↗</a></div>`;
    if (!EMBED) return `<div><a class="vid" href="${url}" target="_blank" rel="noopener">${BGP}<span class="play" aria-hidden="true">▶</span><span class="vt">${vt} — regarder la vidéo</span></a>${bar}</div>`;
    return `<div><div class="vid" id="vbox">${BGP}<img src="https://i.ytimg.com/vi/${l.v}/hqdefault.jpg" alt="" onerror="this.remove()"><button class="play" data-act="play" aria-label="Lire la vidéo">▶</button><span class="vt">${vt}</span></div>${bar}${location.protocol === "file:" ? '<p class="small">Fichier ouvert en local : si le lecteur affiche « Erreur 153 », utilise « Ouvrir sur YouTube ».</p>' : ""}</div>`;
  }
  const sideTog = () => `<button class="tog" data-act="tog">Sommaire du chapitre ▾</button>`;
  function sideHTML(c, n) {
    const C = CH[c];
    return `<aside class="side" id="side"><a class="back" href="#c-${c}">‹ ${esc(C.title)}</a>${(C.parts || [["A", ""]]).map(([k, name]) => {
      const ls = C.lessons.map((l, i) => [l, i + 1]).filter(([l]) => (l.p || "A") === k); if (!ls.length) return "";
      const dn = ls.filter(([, i]) => stars(c, i) === 3).length;
      return `<div class="grp"><h4><span>${esc(name)}</span><span>${dn}/${ls.length}</span></h4>${ls.map(([l, i]) => { const s = stars(c, i); return `<a class="it${i === n ? " on" : ""}" href="#c-${c}-${i}"><span class="num ${s === 3 ? "d" : s ? "w" : ""}">${s === 3 ? "✓" : i}</span><span>${esc(l.t)}</span></a>`; }).join("")}</div>`;
    }).join("")}</aside>`;
  }
  let LP = {}; // état passager de la leçon (sélections, étapes)
  function qcmBlock(c, n, i) {
    const l = CH[c].lessons[n - 1], q = l.qcm[i], o = LS(c, n), res = o.q ? o.q[i] : undefined, done = res !== undefined;
    const perm = M.perm(q.o.length, M.hash(c + n + "q" + i)); const sel = LP.sel[i], last = LP.last[i];
    return `<div class="card q" id="qb${i}"><div class="row between"><span class="chip">Question ${i + 1} / ${l.qcm.length}</span>${done ? `<span class="chip ${res ? "g" : "r"}">${res ? "Bonne réponse" : "À revoir"}</span>` : ""}</div>
      <div class="qt">${esc(q.q)}</div><div class="opts">${perm.map((oi, j) => { let cl = "opt"; if (done) { if (oi === 0) cl += " ok"; else if (oi === last) cl += " ko"; } else if (sel === oi) cl += " sel";
        return `<button class="${cl}" data-act="opt" data-i="${i}" data-o="${oi}" ${done ? "disabled" : ""}><b>${"ABCDEF"[j]}</b><span>${esc(q.o[oi])}</span></button>`; }).join("")}</div>
      ${done ? `<div class="fb ${res ? "ok" : "ko"}">${res ? "Exact." : "Pas tout à fait."} <span>${esc(q.e)}</span></div>${res ? "" : `<div><button class="btn s" data-act="retry" data-i="${i}">Réessayer</button></div>`}`
        : `<div><button class="btn" data-act="val" data-i="${i}" ${sel === undefined ? "disabled" : ""}>Valider ma réponse</button></div>`}</div>`;
  }
  function stepsHTML(l) {
    const k = LP.step, s = l.ex.s;
    return `<div class="steps">${s.slice(0, k).map(x => `<div>${esc(x)}</div>`).join("")}</div>
      <div class="row" style="margin-top:10px">${k < s.length ? `<button class="btn" data-act="step">${k ? "Étape suivante" : "Voir la 1re étape"}</button><button class="btn s" data-act="allsteps">Tout afficher</button>` : `<span class="small">Refais l'exemple seul(e) sur ta feuille, sans regarder : c'est le meilleur entraînement.</span>`}</div>`;
  }
  function pbHTML(c, n) {
    const l = CH[c].lessons[n - 1], pb = l.pb, o = LS(c, n);
    const k = pb.a.length;
    const help = pb.none ? "Tape « aucune » s'il n'y a pas de solution." : k > 1 ? `Donne les ${k} valeurs ${pb.ord ? "dans l'ordre demandé" : "(ordre libre)"}, séparées par « ; ».` : "";
    return `<div class="card pb stack" style="gap:12px" id="pbb"><div class="row between"><span class="chip r">Problème type DS</span>${o.pb ? '<span class="chip g">Résolu</span>' : ""}</div>
      <div class="qt">${esc(pb.q)}</div>
      <form class="row" id="pbf"><label class="inp"><input id="pbin" autocomplete="off" placeholder="${k > 1 ? "ex : −2 ; 3" : "ta réponse"}" aria-label="Ta réponse">${pb.u ? `<em>${esc(pb.u)}</em>` : ""}</label><button class="btn g">Vérifier</button>
      <button type="button" class="btn s" data-act="hint">Indice</button><button type="button" class="btn s" data-act="corr">Corrigé rédigé</button></form>
      <p class="small" style="margin:0">${help} Fractions, racines, π et puissances : utilise les boutons ou écris par exemple 3/4, √2, 2pi/3, 2^5 — l'aperçu montre ta réponse comme sur une copie.</p>
      <div id="pbfb"></div><div id="pbh"></div><div id="pbc">${o.pb ? corrHTML(pb) : ""}</div></div>`;
  }
  const corrHTML = pb => `<div class="card" style="background:var(--paper2)"><span class="hand">Rédaction attendue sur ta copie</span><div class="steps">${pb.s.map(x => `<div>${esc(x)}</div>`).join("")}</div></div>`;
  function doneHTML(c, n) {
    const L = CH[c].lessons, nx = n < L.length ? `#c-${c}-${n + 1}` : `#c-${c}-ds`;
    return `<div class="done"><svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="var(--green)"/><path d="M14 25l7 7 13-15" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><div class="big">Leçon maîtrisée</div><span class="small">Trois étoiles : vidéo, QCM et problème. Bravo.</span></div><a class="btn g" href="${nx}">${n < L.length ? "Leçon suivante ›" : "Passer le DS blanc du chapitre"}</a></div>`;
  }
  function viewLesson(c, n) {
    const C = CH[c], l = C.lessons[n - 1], o = LS(c, n); LP = { sel: {}, last: {}, step: 0 };
    S.last = { c, n }; touch(); save();
    const open = o.w || o.pb || o.q;
    const prev = n > 1 ? `<a href="#c-${c}-${n - 1}" aria-label="Leçon précédente">‹</a>` : `<span>‹</span>`, next = n < C.lessons.length ? `<a href="#c-${c}-${n + 1}" aria-label="Leçon suivante">›</a>` : `<span>›</span>`;
    const partName = ((C.parts || []).find(p => p[0] === (l.p || "A")) || [, ""])[1];
    let h = `<div class="lesson"><div>${sideTog()}${sideHTML(c, n)}</div><div class="stack" id="lmain">
      <div class="card"><div class="lhead"><div><div class="row"><span class="chip">Leçon ${n} / ${C.lessons.length}</span><span class="chip n">${esc(partName)}</span>${starHTML(stars(c, n))}</div><h2>${esc(l.t)}</h2></div><div class="nav2">${prev}${next}</div></div></div>
      ${l.idea ? `<div class="idea"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/></svg><p><b>L'idée :</b> ${esc(l.idea)}</p></div>` : ""}
      ${videoHTML(l)}
      <div class="two"><div class="card"><h3 class="sec">Le cours : l'essentiel</h3><ul class="ess">${l.ess.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="stack"><div class="card"><h3 class="sec">Formules et repères</h3>${l.f.map(x => `<div class="fm">${tex(x)}</div>`).join("")}</div>
      <div class="trap"><h3>Le piège classique en DS</h3><p>${esc(l.trap)}</p></div></div></div>
      <div class="card exm"><span class="hand">Exemple corrigé</span><p style="font-weight:700;margin:6px 0 0">${esc(l.ex.q)}</p><div id="exs">${stepsHTML(l)}</div></div>
      <div id="exo">${open ? exoHTML(c, n) : `<div class="gate"><h3>À toi de jouer</h3><p>2 QCM pour vérifier le cours, puis un problème type DS corrigé étape par étape.</p><button class="btn w" data-act="open">${l.v ? "J'ai vu la vidéo" : "J'ai lu le cours"} — passer aux exercices</button></div>`}</div>
      </div></div>`;
    mount(h, c);
    const markW = () => { if (!LW(c, n).w) { LW(c, n).w = 1; save(); hud(); } };
    const refresh = id => { const el = document.getElementById(id); return el; };
    const rq = i => { const el = document.getElementById("qb" + i); el.outerHTML = qcmBlock(c, n, i); math(document.getElementById("qb" + i)); };
    const checkDone = () => { if (stars(c, n) === 3 && !document.querySelector(".done")) { document.getElementById("exo").insertAdjacentHTML("beforeend", doneHTML(c, n)); } };
    ACT.tog = () => document.getElementById("side").classList.toggle("open");
    ACT.open = () => { markW(); const e = document.getElementById("exo"); e.innerHTML = exoHTML(c, n); math(e); e.scrollIntoView({ behavior: "smooth", block: "start" }); };
    ACT.play = () => { markW(); document.getElementById("vbox").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${l.v}?autoplay=1&rel=0" title="${esc(l.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`; };
    ACT.step = () => { LP.step++; const e = document.getElementById("exs"); e.innerHTML = stepsHTML(l); math(e); };
    ACT.allsteps = () => { LP.step = l.ex.s.length; const e = document.getElementById("exs"); e.innerHTML = stepsHTML(l); math(e); };
    ACT.opt = t => { const i = +t.dataset.i; LP.sel[i] = +t.dataset.o; rq(i); };
    ACT.val = t => {
      const i = +t.dataset.i; if (LP.sel[i] === undefined) return; const w = LW(c, n); w.q = w.q || []; const ok = LP.sel[i] === 0; w.q[i] = ok; LP.last[i] = LP.sel[i];
      const ek = c + "|" + n + "|" + i; if (ok) delete S.err[ek]; else S.err[ek] = { c, n, i, t: Date.now() };
      touch(); save(); hud(); rq(i); checkDone();
    };
    ACT.retry = t => { const i = +t.dataset.i; const w = LW(c, n); if (w.q) delete w.q[i]; delete LP.sel[i]; save(); rq(i); };
    ACT.hint = () => { const e = document.getElementById("pbh"); e.innerHTML = e.innerHTML ? "" : `<div class="fb h">Coup de pouce : <span>${esc(l.pb.h)}</span></div>`; math(e); };
    ACT.corr = () => { const e = document.getElementById("pbc"); e.innerHTML = e.innerHTML ? "" : corrHTML(l.pb); math(e); };
    SUB = () => {
      const inp = document.getElementById("pbin"), fb = document.getElementById("pbfb"), pb = l.pb; const r = M.parseAnswer(inp.value);
      if (r.err) { fb.innerHTML = `<div class="fb h">Je n'ai pas compris « ${esc(r.err)} ». <span>Écris des nombres séparés par « ; ».</span></div>`; return; }
      let ok;
      if (pb.none) ok = !!r.none; else if (r.none) ok = false; else { if (!r.vals.length) { fb.innerHTML = '<div class="fb h">Écris une valeur.</div>'; return; } ok = M.compare(r.vals, pb.a, pb.ord, pb.tol); }
      if (ok) {
        fb.innerHTML = `<div class="fb ok">Excellent ! <span>C'est la bonne réponse${pb.a.length ? " : " + pb.a.map(v => M.ans(v)).join(" ; ") : ""} ${esc(pb.u || "")}. Compare ta rédaction avec le corrigé.</span></div>`;
        const w = LW(c, n); w.pb = 1; w.w = 1; touch(); save(); hud(); const e = document.getElementById("pbc"); e.innerHTML = corrHTML(pb); math(e); checkDone();
      } else {
        const msg = !pb.none && r.vals.length !== pb.a.length ? `Il faut ${pb.a.length} valeur(s), tu en as donné ${r.vals.length}. ` : "";
        fb.innerHTML = `<div class="fb ko">Pas encore. <span>${msg}Reprends ton calcul étape par étape, ou demande l'indice.</span></div>`;
      }
      math(fb);
    };
  }
  function exoHTML(c, n) {
    const l = CH[c].lessons[n - 1];
    return `<div class="stack">${l.qcm.map((_, i) => qcmBlock(c, n, i)).join("")}${pbHTML(c, n)}${stars(c, n) === 3 ? doneHTML(c, n) : ""}</div>`;
  }

  /* ================= LABO ================= */
  function labHTML(c) { return `<div id="labroot"></div>`; }
  function labMount(c) {
    const el = document.getElementById("labroot"), k = CH[c].lab;
    if (k && LABS[k]) { const r = LABS[k](el); if (typeof r === "function") CLEAN = r; math(el); }
    else el.innerHTML = '<div class="card empty">Le labo de ce chapitre arrive bientôt.</div>';
  }

  /* ================= ENTRAÎNEMENT INFINI ================= */
  function gymHTML(c) { return `<div class="gymg"><div class="stack"><div class="card"><h3 class="sec">Exercices générés au hasard</h3><p class="small" style="margin:6px 0 12px">Jamais deux fois le même, avec la correction rédigée. Choisis un type ou mélange tout.</p><div class="pills" id="gt"></div></div><div class="card" id="gc"></div></div>
    <div class="card"><h3 class="sec">Ta série</h3><div class="kv"><div><span>Réussis</span><span class="statn" id="g1">0</span></div><div><span>Tentés</span><span id="g2">0</span></div><div><span>Série en cours</span><span id="g3">0</span></div><div><span>Meilleure série</span><span id="g4">0</span></div></div>
    <p class="small">Plusieurs valeurs ? Sépare-les par « ; ». Les boutons sous le champ ajoutent √, π, puissances et fractions, et l'aperçu montre ta réponse bien écrite. S'il n'y a pas de solution, tape « aucune ».</p></div></div>`; }
  function gymMount(c) {
    const G = GENS[c]; const gt = document.getElementById("gt"), gc = document.getElementById("gc");
    if (!G) { gc.innerHTML = '<div class="empty">Bientôt disponible.</div>'; return; }
    const types = Object.keys(G); let type = "mix", cur = null, shown = false, sel;
    const stat = () => { document.getElementById("g1").textContent = S.gym.ok; document.getElementById("g2").textContent = S.gym.tot; document.getElementById("g3").textContent = S.gym.stk; document.getElementById("g4").textContent = S.gym.best; };
    gt.innerHTML = types.map(k => `<button data-act="gtype" data-k="${k}" aria-pressed="false">${esc(G[k].label)}</button>`).join("") + `<button data-act="gtype" data-k="mix" aria-pressed="true">Mélange</button>`;
    const fresh = () => { const k = type === "mix" ? M.pick(types) : type; try { cur = G[k].gen(); } catch (e) { console.error(e); cur = null; } cur.k = k; shown = false; sel = undefined; render(); };
    const render = () => {
      let h = `<span class="chip">${esc(G[cur.k].label)}</span>${cur.tex ? `<div class="eq">${tex(cur.tex, true)}</div>` : ""}<p class="qt" style="margin:8px 0 12px">${esc(cur.ask)}</p>`;
      if (cur.qcm) { const pm = cur.perm || (cur.perm = M.shuffle([...cur.qcm.keys()]));
        h += `<div class="opts">${pm.map((oi, j) => { let cl = "opt"; if (shown) { if (oi === 0) cl += " ok"; else if (oi === sel) cl += " ko"; } else if (sel === oi) cl += " sel"; return `<button class="${cl}" data-act="gopt" data-o="${oi}" ${shown ? "disabled" : ""}><b>${"ABCDEF"[j]}</b><span>${esc(cur.qcm[oi])}</span></button>`; }).join("")}</div><div class="row" style="margin-top:12px">`;
      } else h += `<form class="row" id="gf"><label class="inp"><input id="gin" autocomplete="off" placeholder="ta réponse" aria-label="Ta réponse" ${shown ? "disabled" : ""}>${cur.u ? `<em>${esc(cur.u)}</em>` : ""}</label>`;
      h += (shown ? "" : `<button class="btn g" ${cur.qcm ? 'type="button" data-act="gval"' : ""}>Vérifier</button><button type="button" class="btn s" data-act="gsol">Voir la solution</button>`) + `<button type="button" class="btn" data-act="gnew">Exercice suivant ›</button>` + (cur.qcm ? "</div>" : "</form>") + `<div id="gfb" style="margin-top:12px"></div>`;
      gc.innerHTML = h; math(gc);
    };
    const result = (ok, msg) => {
      const keep = document.getElementById("gin") ? document.getElementById("gin").value : ""; shown = true;
      S.gym.tot++; if (ok) { S.gym.ok++; S.gym.stk++; S.gym.best = Math.max(S.gym.best, S.gym.stk); } else S.gym.stk = 0; touch(); save(); hud(); stat();
      render(); if (document.getElementById("gin")) document.getElementById("gin").value = keep;
      const fb = document.getElementById("gfb"); fb.innerHTML = `<div class="fb ${ok ? "ok" : "ko"}">${msg}</div><div class="card" style="background:var(--paper2);margin-top:10px"><span class="hand">Correction</span><div class="steps">${cur.s.map(x => `<div>${esc(x)}</div>`).join("")}</div></div>`; math(fb);
    };
    ACT.gtype = t => { type = t.dataset.k; gt.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === t)); fresh(); };
    ACT.gnew = fresh;
    ACT.gopt = t => { sel = +t.dataset.o; render(); };
    ACT.gval = () => { if (sel === undefined) return; result(sel === 0, sel === 0 ? "Bravo ! <span>+5 XP</span>" : "Raté. <span>La bonne réponse est en vert.</span>"); };
    ACT.gsol = () => { sel = undefined; result(false, "Solution affichée. <span>Lis-la, puis tente le suivant.</span>"); };
    SUB = () => {
      const raw = document.getElementById("gin").value; const r = M.parseAnswer(raw); const fb = document.getElementById("gfb");
      if (r.err) { fb.innerHTML = `<div class="fb h">Je n'ai pas compris « ${esc(r.err)} ».</div>`; return; }
      let ok; if (cur.none) ok = !!r.none; else if (r.none) ok = false; else { if (!r.vals.length) return; ok = M.compare(r.vals, cur.ans, cur.ord, cur.tol); }
      const exp = cur.none ? "aucune solution" : cur.ans.map(v => M.ans(v)).join(" ; ");
      result(ok, ok ? "Bravo ! <span>+5 XP</span>" : `Pas tout à fait. <span>Réponse attendue : ${esc(exp)} ${esc(cur.u || "")}</span>`);
    };
    stat(); fresh();
  }

  /* ================= DS BLANC (chapitre) & EXAMEN GÉNÉRAL ================= */
  function quizMount(el, Q, opt) {
    // Q : [{q,o,e,pt,c?}] avec bonne réponse en o[0]
    let A = {}, sub = false, t0 = null, tEnd = null, tm = null;
    const perms = Q.map(q => M.shuffle([...q.o.keys()]));
    const total = Q.reduce((a, q) => a + q.pt, 0);
    const tick = () => { const ch = el.querySelector("#chrono"); if (!ch || !t0) return; const s = Math.floor(((tEnd || Date.now()) - t0) / 1000); ch.textContent = "Chrono : " + Math.floor(s / 60) + " min " + String(s % 60).padStart(2, "0") + " s"; };
    const render = () => {
      const raw = Q.reduce((a, q, i) => a + (A[i] === 0 ? q.pt : 0), 0); const note = Math.round(raw / total * 20 * 2) / 2; const n = Object.keys(A).length;
      let h = `<div class="dshead"><div><span class="chip" style="background:#fff;color:var(--red)">${esc(opt.kicker)}</span><h2 style="margin-top:8px">${esc(opt.title)}</h2><p style="margin:6px 0 0;opacity:.92">${Q.length} questions, note sur 20, conseillé en ${opt.min} minutes. <span id="chrono"></span></p></div>${sub ? `<div class="note">${fx(note)} / 20<small>ta note</small></div>` : ""}</div>`;
      h += Q.map((q, i) => `<div class="card q"><div class="row between"><span class="chip">Question ${i + 1}${q.from ? " · " + esc(q.from) : ""}</span><span class="chip r">${fx(q.pt)} pt${q.pt > 1 ? "s" : ""}</span></div><div class="qt">${esc(q.q)}</div><div class="opts">${perms[i].map((oi, j) => { let cl = "opt"; if (sub) { if (oi === 0) cl += " ok"; else if (oi === A[i]) cl += " ko"; } else if (A[i] === oi) cl += " sel"; return `<button class="${cl}" data-act="qa" data-i="${i}" data-o="${oi}" ${sub ? "disabled" : ""}><b>${"ABCDEF"[j]}</b><span>${esc(q.o[oi])}</span></button>`; }).join("")}</div>${sub ? `<div class="fb ${A[i] === 0 ? "ok" : "ko"}">${A[i] === 0 ? "+" + fx(q.pt) + " pt. " : "0 pt. "}<span>${esc(q.e)}</span></div>` : ""}</div>`).join("");
      h += `<div class="card row between">${sub ? `<span>${note >= 16 ? "Très bien : tu es prêt(e)." : note >= 10 ? "Correct : revois les leçons des questions ratées." : "Reprends les leçons du chapitre, puis retente."}</span><button class="btn s" data-act="qagain">Recommencer</button>` : `<span class="small">${n} / ${Q.length} réponses</span><button class="btn r" data-act="qsub" ${n < Q.length ? "disabled" : ""}>Corriger ma copie</button>`}</div>`;
      el.innerHTML = h; math(el); tick();
      return note;
    };
    ACT.qa = t => { A[+t.dataset.i] = +t.dataset.o; if (!t0) { t0 = Date.now(); tm = setInterval(tick, 1000); } const y = window.scrollY; render(); window.scrollTo(0, y); };
    ACT.qsub = () => { sub = true; tEnd = Date.now(); clearInterval(tm); const note = render(); opt.done && opt.done(note); touch(); save(); hud(); el.scrollIntoView({ behavior: "smooth" }); };
    ACT.qagain = () => { if (opt.again) return opt.again(); A = {}; sub = false; t0 = null; tEnd = null; render(); };
    CLEAN = () => clearInterval(tm);
    render();
  }
  function dsMount(c, el) {
    const Q = (CH[c].ds || []).map(q => Object.assign({}, q));
    if (!Q.length) { el.innerHTML = '<div class="card empty">DS bientôt disponible.</div>'; return; }
    quizMount(el, Q, { kicker: "Simulation de devoir surveillé", title: "DS blanc — " + CH[c].title, min: 40, done: note => { S.ds[c] = Math.max(S.ds[c] || 0, note); } });
  }
  function viewExam() {
    mount(`<div class="stack"><div id="exam"></div></div>`, "proba");
    const build = () => {
      const tle = S.lvl !== "1re", Q = []; ORD().forEach(c => M.shuffle(CH[c].ds || []).slice(0, 2).forEach(q => Q.push(Object.assign({}, q, { from: CH[c].short || CH[c].title, pt: 1 }))));
      const ex = S.lvl === "phy1" ? (S.examQ || (S.examQ = { best: null })) : S.lvl === "phy" ? (S.examP || (S.examP = { best: null })) : tle ? (S.examT || (S.examT = { best: null })) : S.exam;
      quizMount(document.getElementById("exam"), Q, { kicker: S.lvl === "phy1" ? "DS blanc de physique-chimie" : S.lvl === "phy" ? "Bac blanc de physique-chimie" : tle ? "Bac blanc" : "Examen blanc général", title: S.lvl === "phy1" ? "Physique-chimie, toute l'année de Première" : S.lvl === "phy" ? "Physique-chimie, toute l'année de Terminale" : tle ? "Toute l'année de Terminale" : "Toute l'année de Première", min: tle ? 80 : 60, done: note => { ex.best = Math.max(ex.best || 0, note); }, again: build });
    };
    build();
  }

  /* ================= MES ERREURS ================= */
  function viewErr() {
    const E = Object.values(S.err).filter(e => CH[e.c] && CH[e.c].lessons[e.n - 1]).sort((a, b) => b.t - a.t);
    let h = `<div class="stack"><section class="band" style="background:#c2410c"><div><h2>Mes erreurs à revoir</h2><p>Chaque QCM raté reste ici tant que tu ne l'as pas réussi. Revois la leçon, puis retente la question : elle disparaîtra.</p></div><div class="ic">${iconW("err")}</div></section>`;
    if (!E.length) h += `<div class="card empty"><h3>Rien à revoir pour l'instant</h3><p>Fais les QCM des leçons : tes erreurs s'afficheront ici.</p><a class="btn" href="#home">Retour aux chapitres</a></div>`;
    else ALL.forEach(c => { const L = E.filter(e => e.c === c); if (!L.length) return;
      h += `<div class="card" style="${cvar(c)}"><h3 class="sec">${esc(CH[c].title)} · ${L.length}</h3>${L.map(e => { const l = CH[c].lessons[e.n - 1], q = l.qcm[e.i]; return `<a class="lrow" href="#c-${c}-${e.n}"><span class="num w">${e.n}</span><span><b>${esc(l.t)}</b><br><span class="small">${esc(q.q)}</span></span><span class="chip">Revoir ›</span></a>`; }).join("")}</div>`; });
    mount(h + "</div>", "derloc");
  }

  /* ================= AUTOMATISMES ================= */
  function viewAuto() {
    const A = (GENS.auto || {}).themes || [];
    const cats = [...new Set(A.map(t => t.cat))];
    const th = id => S.auto.th[id] || { ok: 0, n: 0 };
    let chosen = new Set(), run = null;
    const pickThemes = () => {
      if (chosen.size) return M.shuffle([...chosen]);
      const sc = id => { const s = th(id); return s.n ? s.ok / s.n + Math.random() * 0.15 : Math.random() * 0.3; };
      return A.map(t => [t.id, sc(t.id)]).sort((a, b) => a[1] - b[1]).slice(0, 10).map(x => x[0]);
    };
    const home = () => {
      let h = `<div class="stack"><section class="band" style="background:${COL.auto}"><div><span class="chip" style="background:rgba(255,255,255,.18);color:#fff">Épreuve anticipée de Première</span><h2 style="margin-top:10px">Coach d'automatismes</h2><p>Dix questions courtes, sans calculatrice, comme le jour de l'épreuve. Coche des thèmes, ou laisse le coach viser tes points faibles.</p></div><div class="ic">${iconW("auto")}</div></section>`;
      h += `<div class="card row between"><div><b>Meilleur score : ${S.auto.best}/10</b> <span class="small">· ${S.auto.runs} série(s) faite(s)</span></div><div class="row"><button class="btn s" data-act="aall">Tout cocher</button><button class="btn s" data-act="anone">Tout décocher</button><button class="btn" data-act="ago">Lancer 10 questions</button></div></div>`;
      cats.forEach(cat => { h += `<div class="card"><h3 class="sec" style="margin-bottom:8px">${esc(cat)}</h3><div class="pills">${A.filter(t => t.cat === cat).map(t => { const s = th(t.id); return `<button data-act="atog" data-id="${t.id}" aria-pressed="${chosen.has(t.id)}">${esc(t.label)} <span class="small">${s.n ? Math.round(s.ok / s.n * 100) + " %" : "nouveau"}</span></button>`; }).join("")}</div></div>`; });
      mount(h + "</div>", "auto");
      ACT.atog = t => { const id = t.dataset.id; chosen.has(id) ? chosen.delete(id) : chosen.add(id); t.setAttribute("aria-pressed", chosen.has(id)); };
      ACT.aall = () => { A.forEach(t => chosen.add(t.id)); app.querySelectorAll("[data-act=atog]").forEach(b => b.setAttribute("aria-pressed", "true")); };
      ACT.anone = () => { chosen.clear(); app.querySelectorAll("[data-act=atog]").forEach(b => b.setAttribute("aria-pressed", "false")); };
      ACT.ago = start;
    };
    const start = () => {
      const ids = pickThemes(); const qs = [];
      for (let k = 0; k < 10; k++) { const t = A.find(x => x.id === ids[k % ids.length]) || M.pick(A); let q; try { q = t.gen(); } catch (e) { console.error(e); q = null; } if (q) { q.th = t; qs.push(q); } }
      run = { qs: M.shuffle(qs), i: 0, ok: 0, shown: false, sel: undefined, t0: Date.now() };
      play();
    };
    const play = () => {
      const q = run.qs[run.i];
      let h = `<div class="stack"><div class="card row between"><span class="chip" style="${cvar("auto")}">Question ${run.i + 1} / 10 · ${esc(q.th.label)}</span><span class="small">Score : ${run.ok}</span><button class="btn s" data-act="aquit">Arrêter</button></div><div class="card" style="${cvar("auto")}">`;
      if (q.svg) h += `<div class="plot" style="max-width:520px;margin:0 auto 12px"><svg id="asvg"></svg></div>`;
      h += `<p class="qt" style="font-size:18px">${esc(q.ask)}</p>${q.tex ? `<div class="eq">${tex(q.tex, true)}</div>` : ""}`;
      if (q.qcm) { q.perm = q.perm || M.shuffle([...q.qcm.keys()]); h += `<div class="opts">${q.perm.map((oi, j) => { let cl = "opt"; if (run.shown) { if (oi === 0) cl += " ok"; else if (oi === run.sel) cl += " ko"; } else if (run.sel === oi) cl += " sel"; return `<button class="${cl}" data-act="aopt" data-o="${oi}" ${run.shown ? "disabled" : ""}><b>${"ABCD"[j]}</b><span>${esc(q.qcm[oi])}</span></button>`; }).join("")}</div>${run.shown ? "" : '<div style="margin-top:12px"><button class="btn" data-act="aval">Valider</button></div>'}`; }
      else h += `<form class="row" id="af"><label class="inp"><input id="ain" autocomplete="off" placeholder="ta réponse" aria-label="Ta réponse" ${run.shown ? "disabled" : ""}>${q.u ? `<em>${esc(q.u)}</em>` : ""}</label>${run.shown ? "" : '<button class="btn">Valider</button>'}</form>`;
      h += `<div id="afb" style="margin-top:12px"></div>${run.shown ? `<div class="row" style="margin-top:12px"><button class="btn" data-act="anext">${run.i < 9 ? "Question suivante ›" : "Voir mon score"}</button></div>` : ""}</div></div>`;
      mount(h, "auto");
      if (q.svg) { const s = document.getElementById("asvg"); q.svg(s); }
      const inp = document.getElementById("ain"); if (inp && !run.shown) inp.focus({ preventScroll: true });
      ACT.aquit = home; ACT.aopt = t => { run.sel = +t.dataset.o; play(); };
      ACT.aval = () => { if (run.sel === undefined) return; judge(run.sel === 0); };
      ACT.anext = () => { run.i++; if (run.i >= 10) finish(); else { run.shown = false; run.sel = undefined; play(); } };
      SUB = () => { const r = M.parseAnswer(document.getElementById("ain").value); if (r.err) { document.getElementById("afb").innerHTML = `<div class="fb h">Je n'ai pas compris « ${esc(r.err)} ».</div>`; return; } if (!r.vals.length && !r.none) return; run.inp = document.getElementById("ain").value; judge(q.none ? !!r.none : (!r.none && M.compare(r.vals, q.ans, q.ord, q.tol))); };
    };
    const judge = ok => {
      const q = run.qs[run.i]; run.shown = true; if (ok) run.ok++;
      const s = S.auto.th[q.th.id] || (S.auto.th[q.th.id] = { ok: 0, n: 0 }); s.n++; if (ok) s.ok++; touch(); save();
      play(); if (run.inp && document.getElementById("ain")) document.getElementById("ain").value = run.inp; run.inp = null;
      const exp = q.qcm ? "" : (q.none ? "aucune solution" : q.ans.map(v => M.ans(v)).join(" ; ") + " " + (q.u || ""));
      const fb = document.getElementById("afb"); fb.innerHTML = `<div class="fb ${ok ? "ok" : "ko"}">${ok ? "Juste !" : "Faux."} ${exp ? `<span>Réponse : ${esc(exp)}</span>` : ""}</div><div class="card" style="background:var(--paper2);margin-top:10px"><span class="hand">Explication</span><div class="steps">${q.s.map(x => `<div>${esc(x)}</div>`).join("")}</div></div>`; math(fb);
    };
    const finish = () => {
      S.auto.runs++; S.auto.best = Math.max(S.auto.best, run.ok); save(); hud();
      const sec = Math.round((Date.now() - run.t0) / 1000);
      mount(`<div class="stack"><div class="card" style="text-align:center;${cvar("auto")}"><span class="hand">Ta série</span><div style="font:700 64px Lexend,sans-serif;color:var(--c)">${run.ok}/10</div><p class="small">en ${Math.floor(sec / 60)} min ${sec % 60} s</p><p>${run.ok >= 9 ? "Excellent, tes automatismes sont solides." : run.ok >= 6 ? "Bien. Relance une série : le coach visera tes thèmes les plus fragiles." : "Ça viendra en répétant : une série par jour suffit pour progresser vite."}</p><div class="row" style="justify-content:center"><button class="btn" data-act="ago">Nouvelle série</button><button class="btn s" data-act="ahome">Choisir les thèmes</button></div></div></div>`, "auto");
      ACT.ago = start; ACT.ahome = home;
    };
    home();
  }

  /* ================= API pour les modules (compte Discord) ================= */
  window.APP = { get: () => S, set(s) { S = Object.assign(DEF(), s || {}); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} route(); }, totals, streak, chProg, stars, mount, esc, hud, route, ORDER: ORDER1, ORDERT, ORDERP, ORDERQ, ALL, ORD, LV, CH, COL, cvar, icon };

  /* ================= DÉMARRAGE ================= */
  route();
})();
