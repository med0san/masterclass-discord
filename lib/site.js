/* Charge le contenu du site (chapitres, générateurs d'exercices) côté serveur,
   pour que le serveur et le bot calculent les mêmes statistiques que le site. */
const vm = require("vm"), fs = require("fs"), path = require("path");

const PUB = path.join(__dirname, "..", "public");
const ORDER = ["second", "suitesgen", "suitesag", "derloc", "derglob", "exp", "trigo", "ps", "georep", "proba", "va"];

const ctx = { console, Math, Date, JSON, Number, String, Array, Object, Set, Map, RegExp, isFinite, isNaN, parseFloat, parseInt };
ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of [...ORDER.map(c => `data/${c}.js`), "core.js", "gens.js"]) {
  vm.runInContext(fs.readFileSync(path.join(PUB, f), "utf8"), ctx, { filename: f });
}
const CH = ctx.CH, M = ctx.M, GENS = ctx.GENS;

/* ---------- statistiques (même calcul que le site) ---------- */
function stats(S) {
  S = S || {};
  const les = S.les || {}, gym = S.gym || {}, auto = S.auto || {}, ds = S.ds || {};
  let n = 0, st = 0, done = 0, qok = 0, pb = 0;
  const chapters = [];
  for (const c of ORDER) {
    let cst = 0, cdone = 0;
    CH[c].lessons.forEach((l, i) => {
      const o = les[c + "-" + (i + 1)] || {};
      let s = 0; if (o.w) s++; if (o.q && l.qcm.every((_, k) => o.q[k] === true)) s++; if (o.pb) s++;
      n++; st += s; cst += s; if (s === 3) { done++; cdone++; }
      if (o.q) qok += o.q.filter(v => v === true).length; if (o.pb) pb++;
    });
    const ln = CH[c].lessons.length;
    chapters.push({ id: c, title: CH[c].title, pct: Math.round(cst / (3 * ln) * 100), done: cdone, n: ln, ds: ds[c] ?? null });
  }
  const w = Object.values(les).filter(o => o && o.w).length;
  const autoOk = Object.values(auto.th || {}).reduce((a, t) => a + (t.ok || 0), 0);
  const xp = w * 20 + qok * 15 + pb * 80 + (gym.ok || 0) * 5 + autoOk * 5 + Object.values(ds).reduce((a, v) => a + Math.round((+v || 0) * 5), 0);
  return { xp, pct: n ? Math.round(st / (3 * n) * 100) : 0, done, n, stars: st, qok, pb, streak: streak(S.days || []), days: (S.days || []).length,
    gym: gym.ok || 0, examBest: (S.exam || {}).best ?? null, chapters };
}
function streak(days) {
  const set = new Set(days); let k = 0; const d = new Date();
  const f = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  if (!set.has(f(d))) d.setDate(d.getDate() - 1);
  while (set.has(f(d))) { k++; d.setDate(d.getDate() - 1); }
  return k;
}

/* ---------- niveaux ---------- */
const LEVELS = [
  { xp: 0, name: "Débutant", emoji: "🌱", color: 0x94a3b8 },
  { xp: 200, name: "Apprenti", emoji: "📘", color: 0x3b82f6 },
  { xp: 800, name: "Initié", emoji: "🧭", color: 0x14b8a6 },
  { xp: 2000, name: "Confirmé", emoji: "⚡", color: 0x22c55e },
  { xp: 4000, name: "Expert", emoji: "🔥", color: 0xf59e0b },
  { xp: 7000, name: "Maître", emoji: "🏆", color: 0xef4444 },
  { xp: 11000, name: "Légende", emoji: "👑", color: 0xa855f7 }
];
function level(xp) {
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  const cur = LEVELS[i], next = LEVELS[i + 1] || null;
  return { i, ...cur, next, toNext: next ? next.xp - xp : 0, frac: next ? (xp - cur.xp) / (next.xp - cur.xp) : 1 };
}

/* ---------- fusion de deux progressions (plusieurs appareils) ---------- */
function mergeVal(a, b) {
  if (a === undefined || a === null) return b; if (b === undefined || b === null) return a;
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "boolean" || typeof b === "boolean") return !!(a || b);
  if (Array.isArray(a) && Array.isArray(b)) {
    const prim = x => x.every(v => v === null || typeof v === "boolean");
    if (prim(a) && prim(b)) { const r = []; for (let i = 0; i < Math.max(a.length, b.length); i++) r[i] = mergeVal(a[i], b[i]) ?? null; return r; }
    return [...new Set([...a, ...b])].sort();
  }
  if (typeof a === "object" && typeof b === "object") { const r = { ...a }; for (const k of Object.keys(b)) r[k] = mergeVal(a[k], b[k]); return r; }
  return a; // texte : on garde le plus récent (a)
}
/* incoming = état envoyé par le navigateur (le plus récent), stored = état du serveur.
   union=true seulement à la connexion : on additionne aussi les listes d'erreurs. */
function merge(incoming, stored, union) {
  if (!stored) return incoming; if (!incoming) return stored;
  const r = mergeVal(incoming, stored);
  r.err = union ? { ...(stored.err || {}), ...(incoming.err || {}) } : (incoming.err || {});
  r.last = incoming.last || stored.last || null;
  if (Array.isArray(r.days) && r.days.length > 500) r.days = r.days.slice(-500);
  return r;
}

/* ---------- exercices pour le bot ---------- */
function themes(c) { return Object.entries(GENS[c] || {}).filter(([, g]) => g && typeof g.gen === "function").map(([k, g]) => ({ key: k, label: g.label })); }
function exercise(c, key) {
  const ts = themes(c); if (!ts.length) return null;
  const t = key ? ts.find(x => x.key === key) || ts[0] : ts[Math.floor(Math.random() * ts.length)];
  for (let k = 0; k < 20; k++) {
    const e = GENS[c][t.key].gen();
    if (e && !e.svg) return { chapter: c, chapterTitle: CH[c].title, theme: t.key, themeLabel: t.label, ...JSON.parse(JSON.stringify(e)) };
  }
  return null;
}
function check(ex, text) {
  const r = M.parseAnswer(String(text || ""));
  if (r.err) return { error: r.err };
  if (!r.vals.length && !r.none) return { error: "réponse vide" };
  const ok = ex.none ? !!r.none : (!r.none && M.compare(r.vals, ex.ans, ex.ord, ex.tol));
  return { ok };
}
const expected = ex => ex.qcm ? ex.qcm[0] : ex.none ? "aucune solution" : (ex.ans || []).map(v => M.ans(v)).join(" ; ") + (ex.u && !/[;α-ω]/.test(ex.u) ? " " + ex.u : "");

/* ---------- LaTeX → texte lisible dans Discord ---------- */
const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "n": "ⁿ", "x": "ˣ", "(": "⁽", ")": "⁾", "i": "ⁱ", "k": "ᵏ", "p": "ᵖ", "t": "ᵗ" };
const SUB = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", "n": "ₙ", "k": "ₖ", "p": "ₚ", "i": "ᵢ", "m": "ₘ", "t": "ₜ", "a": "ₐ", "e": "ₑ", "x": "ₓ", "(": "₍", ")": "₎" };
const SYM = { times: "×", cdot: "·", pi: "π", Delta: "Δ", delta: "δ", theta: "θ", alpha: "α", beta: "β", lambda: "λ", mu: "μ", sigma: "σ", Omega: "Ω", omega: "ω", varphi: "φ", phi: "φ",
  le: "≤", leq: "≤", leqslant: "≤", ge: "≥", geq: "≥", geqslant: "≥", neq: "≠", ne: "≠", infty: "∞", in: "∈", notin: "∉", to: "→", rightarrow: "→", Rightarrow: "⇒", iff: "⇔", Leftrightarrow: "⇔",
  approx: "≈", pm: "±", mp: "∓", cap: "∩", cup: "∪", emptyset: "∅", varnothing: "∅", ldots: "…", dots: "…", cdots: "⋯", prime: "′", perp: "⟂", parallel: "∥", circ: "°", forall: "∀", exists: "∃",
  sum: "Σ", mid: "|", lvert: "|", rvert: "|", vert: "|", subset: "⊂", setminus: "∖", star: "*", ast: "*", neg: "¬", quad: "  ", qquad: "    ", Leftarrow: "⇐", mapsto: "↦", ell: "ℓ", degree: "°" };
const BB = { R: "ℝ", N: "ℕ", Z: "ℤ", Q: "ℚ", C: "ℂ" };
function group(s, i) { // lit {…} ou un seul caractère/commande à partir de i
  while (s[i] === " ") i++;
  if (s[i] === "{") { let d = 1, j = i + 1; while (j < s.length && d) { if (s[j] === "{") d++; else if (s[j] === "}") d--; j++; } return [s.slice(i + 1, j - 1), j]; }
  if (s[i] === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); return [m[0], i + m[0].length]; }
  return [s[i] || "", i + 1];
}
const simple = x => /^[-−]?[\w.,π√′]+$/u.test(x);
function texToText(s) {
  s = String(s);
  let out = "", i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\") {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); const cmd = m[1]; i += m[0].length;
      if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") { let a, b; [a, i] = group(s, i); [b, i] = group(s, i); a = texToText(a); b = texToText(b); out += (/^[\w.,π√′]+$/u.test(a) ? a : "(" + a + ")") + "/" + (/^(\d+([.,]\d+)?|[a-zA-Zπ]|√\w+)$/u.test(b) ? b : "(" + b + ")"); continue; }
      if (cmd === "sqrt") { let a; if (s[i] === "[") { const j = s.indexOf("]", i); const n = s.slice(i + 1, j); i = j + 1; [a, i] = group(s, i); a = texToText(a); out += (n === "3" ? "∛" : n + "√") + (simple(a) ? a : "(" + a + ")"); continue; } [a, i] = group(s, i); a = texToText(a); out += "√" + (simple(a) ? a : "(" + a + ")"); continue; }
      if (cmd === "mathbb") { let a; [a, i] = group(s, i); out += BB[a] || a; continue; }
      if (["text", "textrm", "mathrm", "operatorname", "mathbf", "textbf", "mathit", "boldsymbol", "mathcal", "textit", "mbox"].includes(cmd)) { let a; [a, i] = group(s, i); out += texToText(a); continue; }
      if (cmd === "overrightarrow" || cmd === "vec") { let a; [a, i] = group(s, i); a = texToText(a); out += a.length === 1 ? a + "⃗" : "vect(" + a + ")"; continue; }
      if (cmd === "overline" || cmd === "bar") { let a; [a, i] = group(s, i); a = texToText(a); out += [...a].map(c => c + "̅").join(""); continue; }
      if (cmd === "binom") { let a, b; [a, i] = group(s, i); [b, i] = group(s, i); out += `C(${texToText(a)}, ${texToText(b)})`; continue; }
      if (cmd === "begin") {
        let env; [env, i] = group(s, i);
        if (env === "array" || env === "tabular") [, i] = group(s, i); // spécification des colonnes
        const endTag = "\\end{" + env + "}", j = s.indexOf(endTag, i); const body = s.slice(i, j < 0 ? s.length : j); i = j < 0 ? s.length : j + endTag.length;
        const rows = body.replace(/\\hline/g, "").split(/\\\\/).map(r => r.split("&").map(c => texToText(c))).filter(r => r.join("").trim());
        if (env === "cases") { out += "{ " + rows.map(r => r.join(" ")).join(" ; ") + " }"; continue; }
        const w = []; rows.forEach(r => r.forEach((c, k) => { w[k] = Math.max(w[k] || 0, [...c].length); }));
        out += "\n" + rows.map(r => r.map((c, k) => c + "\u00A0".repeat(w[k] - [...c].length)).join(" │ ")).join("\n") + "\n";
        continue;
      }
      if (cmd === "end") { [, i] = group(s, i); continue; }
      if (["left", "right", "bigl", "bigr", "Bigl", "Bigr", "big", "Big", "displaystyle", "textstyle", "limits", "nolimits", "hfill", "!"].includes(cmd)) continue;
      if (cmd === "," || cmd === ";" || cmd === ":" || cmd === " " || cmd === ">") { out += " "; continue; }
      if (cmd === "{" || cmd === "}" || cmd === "%" || cmd === "$" || cmd === "&" || cmd === "#" || cmd === "_") { out += cmd; continue; }
      if (cmd === "\\") { out += " ; "; continue; }
      if (cmd === "lim") { out += "lim"; if (s[i] === "_") { let a; [a, i] = group(s, i + 1); out += "(" + texToText(a) + ") "; } else out += " "; continue; }
      if (SYM[cmd] !== undefined) { out += SYM[cmd]; continue; }
      out += cmd; // \cos, \sin, \ln, \exp, \log…
      continue;
    }
    if (ch === "^" || ch === "_") {
      let a; [a, i] = group(s, i + 1); a = texToText(a);
      const map = ch === "^" ? SUP : SUB;
      if (a === "′" || a === "\\prime") { out += "′"; continue; }
      out += [...a].every(c => map[c]) ? [...a].map(c => map[c]).join("") : (ch === "^" ? "^(" + a + ")" : "_" + a);
      continue;
    }
    if (ch === "{" || ch === "}") { i++; continue; }
    if (ch === "&") { i++; continue; }
    if (ch === "~") { out += " "; i++; continue; }
    out += ch; i++;
  }
  return out.replace(/[ \t]{2,}/g, " ").trim();
}
/* texte avec des $…$ → texte Discord (les formules en gras) */
function richToDiscord(s) {
  return String(s || "")
    .replace(/\$\$([\s\S]+?)\$\$/g, (m, x) => "\n**" + texToText(x) + "**\n")
    .replace(/\$([^$]+)\$/g, (m, x) => texToText(x))
    .replace(/```\n?([\s\S]*?)```/g, (m, c) => "```\n" + c.replace(/\n$/, "") + "\n```");
}

module.exports = { CH, M, GENS, ORDER, stats, level, LEVELS, merge, themes, exercise, check, expected, texToText, richToDiscord };
