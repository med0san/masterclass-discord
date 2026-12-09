// node build.js [id...] : construit public/data/<id>.js depuis src/<id>.js et vérifie tout (champs, LaTeX avec KaTeX)
const fs = require("fs"), path = require("path"), vm = require("vm");
const PUB = path.join(__dirname, "..", "..", "public");
const katexSrc = fs.readFileSync(PUB + "/vendor/katex/katex.min.js", "utf8");
const kctx = { window: {}, document: undefined, console }; kctx.self = kctx.window; vm.createContext(kctx);
vm.runInContext(katexSrc, kctx);
const katex = kctx.katex || kctx.window.katex || kctx.module?.exports;
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(__dirname + "/src").filter(f => f.endsWith(".js") && !f.startsWith("_")).map(f => f.replace(/\.js$/, ""));
let errors = 0;
const err = (id, where, msg) => { errors++; console.log(`✗ ${id} ${where} : ${msg}`); };
function checkTex(id, where, str, display) {
  if (typeof str !== "string") return err(id, where, "pas une chaîne");
  const parts = display ? [str] : [];
  if (!display) {
    // segments $$..$$ puis $..$
    const re = /\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g; let m;
    const stripped = str.replace(re, (a, b, c) => { parts.push(b || c); return ""; });
    if (stripped.includes("$")) err(id, where, "dollar isolé : " + str.slice(0, 80));
    if (/\\[a-zA-Z]+/.test(stripped)) err(id, where, "commande LaTeX hors $ : " + stripped.slice(0, 80));
  }
  for (const t of parts) {
    try { katex.renderToString(t, { throwOnError: true, displayMode: !!display, strict: "ignore" }); }
    catch (e) { err(id, where, "KaTeX : " + e.message.slice(0, 140) + " ⟵ " + t.slice(0, 80)); }
  }
}
// vidéos YouTube choisies pour chaque leçon : videos.json, clé "<chapitre>-<numéro de leçon>"
const VID = fs.existsSync(path.join(__dirname, "videos.json")) ? JSON.parse(fs.readFileSync(path.join(__dirname, "videos.json"), "utf8")) : {};
for (const id of ids) {
  delete require.cache[require.resolve("./src/" + id)];
  const C = require("./src/" + id);
  const W = (w, s, d) => checkTex(id, w, s, d);
  for (const k of ["title", "short", "tag", "intro", "goals", "prereq", "parts", "lessons", "fiche", "ds"]) if (!C[k]) err(id, "chapitre", "champ manquant " + k);
  if (C.short && C.short.length > 20) err(id, "short", "plus de 20 caractères");
  W("intro", C.intro); (C.goals || []).forEach((g, i) => W("goals" + i, g)); (C.prereq || []).forEach((g, i) => W("prereq" + i, g));
  const partKeys = (C.parts || []).map(p => p[0]);
  (C.lessons || []).forEach((l, i) => {
    const vd = VID[id + "-" + (i + 1)]; if (vd) { l.v = vd.id || vd; if (vd.ch) l.vc = vd.ch.trim(); }
    const w = "leçon " + (i + 1);
    for (const k of ["p", "t", "idea", "ess", "f", "trap", "ex", "qcm", "pb"]) if (l[k] === undefined) err(id, w, "champ manquant " + k);
    if (!partKeys.includes(l.p)) err(id, w, "partie inconnue " + l.p);
    W(w + " idea", l.idea); (l.ess || []).forEach((x, j) => W(w + " ess" + j, x)); (l.f || []).forEach((x, j) => W(w + " f" + j, x, true));
    W(w + " trap", l.trap); W(w + " ex.q", l.ex.q); (l.ex.s || []).forEach((x, j) => W(w + " ex.s" + j, x));
    if ((l.qcm || []).length !== 2) err(id, w, "il faut 2 QCM");
    (l.qcm || []).forEach((q, j) => { W(w + " qcm" + j, q.q); if (!q.o || q.o.length !== 4) err(id, w, "QCM " + j + " : 4 options"); else { q.o.forEach((o, k) => W(w + " qcm" + j + "o" + k, o)); if (new Set(q.o).size !== 4) err(id, w, "QCM " + j + " options en double"); } W(w + " qcm" + j + " e", q.e); });
    const pb = l.pb || {};
    W(w + " pb.q", pb.q); W(w + " pb.h", pb.h); (pb.s || []).forEach((x, j) => W(w + " pb.s" + j, x));
    if (!pb.none && (!Array.isArray(pb.a) || !pb.a.length || !pb.a.every(v => typeof v === "number" && !isNaN(v)))) err(id, w, "pb.a doit être une liste de nombres");
    if (pb.u !== undefined && typeof pb.u !== "string") err(id, w, "pb.u");
  });
  (C.fiche || []).forEach((f, i) => { (f.items || []).forEach((x, j) => W("fiche" + i + "." + j, x)); (f.f || []).forEach((x, j) => W("fiche" + i + "f" + j, x, true)); if (f.trap) W("fiche" + i + " trap", f.trap); });
  (C.ds || []).forEach((q, i) => { W("ds" + i, q.q); if (!q.o || q.o.length !== 4) err(id, "ds" + i, "4 options"); else q.o.forEach((o, k) => W("ds" + i + "o" + k, o)); W("ds" + i + " e", q.e); if (!q.pt) err(id, "ds" + i, "pt manquant"); });
  const out = { title: C.title, short: C.short, tag: C.tag, intro: C.intro, goals: C.goals, prereq: C.prereq, parts: C.parts, lab: C.lab || null, lessons: C.lessons, fiche: C.fiche, ds: C.ds };
  fs.writeFileSync(path.join(PUB, "data", id + ".js"), `window.CH=window.CH||{};CH[${JSON.stringify(id)}]=${JSON.stringify(out, (k, v) => v === Infinity ? 1e308 : v === -Infinity ? -1e308 : v)};`);
  console.log(`✔ ${id} : ${C.lessons.length} leçons, ${C.ds.length} questions de DS, ${(C.fiche || []).length} blocs de fiche`);
}
console.log(errors ? `\n${errors} erreur(s)` : "\nAucune erreur.");
process.exitCode = errors ? 1 : 0;
