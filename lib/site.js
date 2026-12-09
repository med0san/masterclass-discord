/* Charge le contenu du site (chapitres, générateurs d'exercices) côté serveur,
   pour que le serveur et le bot calculent les mêmes statistiques que le site. */
const vm = require("vm"), fs = require("fs"), path = require("path");

const PUB = path.join(__dirname, "..", "public");
const ORDER1 = ["second", "suitesgen", "suitesag", "derloc", "derglob", "exp", "trigo", "ps", "georep", "proba", "va"];
const ORDER_P_ALL = ["pacide", "ptitr", "pcin", "pnuc", "peq", "psyn", "pmvt", "pnewt", "pgrav", "pflu", "pthermo", "pondes", "popt", "prc"];
const ORDER_Q_ALL = ["qmat", "qavan", "qredox", "qdos", "qlewis", "qcohe", "qorga", "qcomb", "qchamp", "qflu", "qmvt", "qelec", "qener", "qondes", "qlent", "qcoul", "qphot"];
const ORDER_T_ALL = ["trec", "tsuites", "tdenom", "tvect", "tps", "tparam", "tlim", "tcont", "tconv", "tln", "tprim", "tint", "tdiff", "ttrig", "tbinom", "tlgn"];

const ctx = { console, Math, Date, JSON, Number, String, Array, Object, Set, Map, RegExp, isFinite, isNaN, parseFloat, parseInt };
ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of [...ORDER1.map(c => `data/${c}.js`), ...ORDER_T_ALL.map(c => `data/${c}.js`), ...ORDER_Q_ALL.map(c => `data/${c}.js`), ...ORDER_P_ALL.map(c => `data/${c}.js`), "core.js", "gens.js", "gens-tle.js", "gens-phy.js", "gens-phy1.js"]) {
  const file = path.join(PUB, f); if (!fs.existsSync(file)) continue;
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: f });
}
const CH = ctx.CH, M = ctx.M, GENS = ctx.GENS;
const ORDERT = ORDER_T_ALL.filter(c => CH[c]);
const ORDERP = ORDER_P_ALL.filter(c => CH[c]);
const ORDERQ = ORDER_Q_ALL.filter(c => CH[c]);
const ORDER = ORDER1.concat(ORDERT, ORDERQ, ORDERP); // tous les chapitres (maths 1re, maths Tle, physique-chimie 1re, physique-chimie Tle)
const LV = c => ORDERP.includes(c) ? "phy" : ORDERQ.includes(c) ? "phy1" : ORDERT.includes(c) ? "tle" : "1re";

/* ---------- statistiques (même calcul que le site) ---------- */
function stats(S) {
  S = S || {};
  const les = S.les || {}, gym = S.gym || {}, auto = S.auto || {}, ds = S.ds || {};
  let n = 0, st = 0, done = 0, qok = 0, pb = 0;
  const chapters = [], lvl = S.lvl === "phy" && ORDERP.length ? "phy" : S.lvl === "phy1" && ORDERQ.length ? "phy1" : S.lvl === "tle" && ORDERT.length ? "tle" : "1re";
  for (const c of ORDER) {
    let cst = 0, cdone = 0;
    CH[c].lessons.forEach((l, i) => {
      const o = les[c + "-" + (i + 1)] || {};
      let s = 0; if (o.w) s++; if (o.q && l.qcm.every((_, k) => o.q[k] === true)) s++; if (o.pb) s++;
      if (LV(c) === lvl) { n++; st += s; if (s === 3) done++; } cst += s; if (s === 3) cdone++;
      if (o.q) qok += o.q.filter(v => v === true).length; if (o.pb) pb++;
    });
    const ln = CH[c].lessons.length;
    if (LV(c) === lvl) chapters.push({ id: c, title: CH[c].title, pct: Math.round(cst / (3 * ln) * 100), done: cdone, n: ln, ds: ds[c] ?? null });
  }
  const w = Object.values(les).filter(o => o && o.w).length;
  const autoOk = Object.values(auto.th || {}).reduce((a, t) => a + (t.ok || 0), 0);
  const xp = w * 20 + qok * 15 + pb * 80 + (gym.ok || 0) * 5 + autoOk * 5 + Object.values(ds).reduce((a, v) => a + Math.round((+v || 0) * 5), 0);
  return { xp, pct: n ? Math.round(st / (3 * n) * 100) : 0, done, n, stars: st, qok, pb, streak: streak(S.days || []), days: (S.days || []).length,
    gym: gym.ok || 0, examBest: ((lvl === "phy" ? S.examP : lvl === "phy1" ? S.examQ : lvl === "tle" ? S.examT : S.exam) || {}).best ?? null, chapters, lvl };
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
const SMALLCAP = { A: "ᴀ", B: "ʙ", C: "ᴄ", D: "ᴅ", E: "ᴇ", F: "ꜰ", G: "ɢ", H: "ʜ", I: "ɪ", J: "ᴊ", K: "ᴋ", L: "ʟ", M: "ᴍ", N: "ɴ", O: "ᴏ", P: "ᴘ", Q: "ǫ", R: "ʀ", S: "ꜱ", T: "ᴛ", U: "ᴜ", V: "ᴠ", W: "ᴡ", X: "x", Y: "ʏ", Z: "ᴢ" };
/* Typographie « comme sur une copie » pour un résultat de texToText : vrai signe moins, espaces autour
   des signes = + − ×, virgule décimale, prime f′. */
const OPERAND = /[0-9A-Za-zα-ωΑ-Ωπ∞)\]′″⃗̅̄⁰¹²³⁴⁵⁶⁷⁸⁹ⁿˣ⁾₀₁₂₃₄₅₆₇₈₉ₙₖₚᵢ⁻%!°ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/u;
function pretty(t) {
  t = t.replace(/(\d)\.(\d)/g, "$1,$2").replace(/\b(cos|sin|tan|ln|exp|lim)(?=[α-ωA-Za-z])/g, "$1 ")
    .replace(/([A-Za-z])''(?=[(\s=]|$)/g, "$1″").replace(/([A-Za-z])'(?=[(\s=]|$)/g, "$1′")
    .replace(/\s*(<=>|⇔|⟺)\s*/g, " ⟺ ").replace(/\s*(=>|⇒)\s*/g, " ⟹ ")
    .replace(/\s*([=≤≥≠≈<>∈∉⊂∪∩→×])\s*/g, " $1 ");
  // + et − : binaires (espacés) ou unaires (collés)
  let out = "";
  const chars = [...t];
  for (let k = 0; k < chars.length; k++) {
    const c = chars[k];
    if (c === "-" || c === "−" || c === "+" || c === "±") {
      let j = out.length - 1; while (j >= 0 && out[j] === " ") j--;
      const prev = j >= 0 ? out[j] : "";
      let opening = false;
      if (prev === "]" ) { let q = j - 1; while (q >= 0 && out[q] === " ") q--; opening = q < 0 || /[=∪∈;:(\s]/.test(out[q] || " ") || j === 0; }
      const binary = prev && OPERAND.test(prev) && !opening;
      const sign = c === "-" ? "−" : c;
      if (binary) { out = out.slice(0, j + 1) + " " + sign + " "; while (chars[k + 1] === " ") k++; }
      else out += sign;
      continue;
    }
    out += c;
  }
  return out.replace(/\( /g, "(").replace(/ \)/g, ")").replace(/[ \t]{2,}/g, " ").replace(/ ([,.])(?=\s|$)/g, "$1").replace(/(\S);/g, "$1 ;").trim();
}
function prettyAll(t) { // les tableaux (déjà alignés) ne sont pas retouchés
  return String(t).split(/(\u0001[\s\S]*?\u0002)/).map((x, k) => k % 2 ? x.slice(1, -1) : pretty(x)).join("");
}
function group(s, i) { // lit {…} ou un seul caractère/commande à partir de i
  while (s[i] === " ") i++;
  if (s[i] === "{") { let d = 1, j = i + 1; while (j < s.length && d) { if (s[j] === "{") d++; else if (s[j] === "}") d--; j++; } return [s.slice(i + 1, j - 1), j]; }
  if (s[i] === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); return [m[0], i + m[0].length]; }
  return [s[i] || "", i + 1];
}
const simple = x => /^[-−]?[\w.,π√′α-ωΔΩ]+$/u.test(x);
function texToText(s) { return prettyAll(rawTex(s)); }
function rawTex(s) {
  s = String(s);
  let out = "", i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\") {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); const cmd = m[1]; i += m[0].length;
      if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") { let a, b; [a, i] = group(s, i); [b, i] = group(s, i); a = rawTex(a); b = rawTex(b); out += (/^[\w.,π√′]+$/u.test(a) ? a : "(" + a + ")") + "/" + (/^(\d+([.,]\d+)?|[a-zA-Zπ]|√\w+)$/u.test(b) ? b : "(" + b + ")"); continue; }
      if (cmd === "sqrt") { let a; if (s[i] === "[") { const j = s.indexOf("]", i); const n = s.slice(i + 1, j); i = j + 1; [a, i] = group(s, i); a = rawTex(a); out += (n === "3" ? "∛" : n + "√") + (simple(a) ? a : "(" + a + ")"); continue; } [a, i] = group(s, i); a = rawTex(a); out += "√" + (simple(a) ? a : "(" + a + ")"); continue; }
      if (cmd === "mathbb") { let a; [a, i] = group(s, i); out += BB[a] || a; continue; }
      if (["text", "textrm", "mathrm", "operatorname", "mathbf", "textbf", "mathit", "boldsymbol", "mathcal", "textit", "mbox"].includes(cmd)) { let a; [a, i] = group(s, i); out += rawTex(a); continue; }
      if (cmd === "overrightarrow" || cmd === "vec") { let a; [a, i] = group(s, i); a = rawTex(a); out += a.length === 1 ? a + "⃗" : "vect(" + a + ")"; continue; }
      if (cmd === "overline" || cmd === "bar") { let a; [a, i] = group(s, i); a = rawTex(a); out += [...a].map(c => c + "̅").join(""); continue; }
      if (cmd === "binom") { let a, b; [a, i] = group(s, i); [b, i] = group(s, i); out += `C(${rawTex(a)}, ${rawTex(b)})`; continue; }
      if (cmd === "begin") {
        let env; [env, i] = group(s, i);
        if (env === "array" || env === "tabular") [, i] = group(s, i); // spécification des colonnes
        const endTag = "\\end{" + env + "}", j = s.indexOf(endTag, i); const body = s.slice(i, j < 0 ? s.length : j); i = j < 0 ? s.length : j + endTag.length;
        const rows = body.replace(/\\hline/g, "").split(/\\\\/).map(r => r.split("&").map(c => pretty(rawTex(c)))).filter(r => r.join("").trim());
        if (env === "cases") { out += "{ " + rows.map(r => r.join(" ")).join(" ; ") + " }"; continue; }
        const w = []; rows.forEach(r => r.forEach((c, k) => { w[k] = Math.max(w[k] || 0, [...c].length); }));
        out += "\u0001\n```\n" + rows.map(r => r.map((c, k) => c + "\u00A0".repeat(w[k] - [...c].length)).join(" │ ")).join("\n") + "\n```\n\u0002";
        continue;
      }
      if (cmd === "end") { [, i] = group(s, i); continue; }
      if (["left", "right", "bigl", "bigr", "Bigl", "Bigr", "big", "Big", "displaystyle", "textstyle", "limits", "nolimits", "hfill", "!"].includes(cmd)) continue;
      if (cmd === "," || cmd === ";" || cmd === ":" || cmd === " " || cmd === ">") { out += " "; continue; }
      if (cmd === "{" || cmd === "}" || cmd === "%" || cmd === "$" || cmd === "&" || cmd === "#" || cmd === "_") { out += cmd; continue; }
      if (cmd === "\\") { out += " ; "; continue; }
      if (cmd === "lim") { out += "lim"; if (s[i] === "_") { let a; [a, i] = group(s, i + 1); out += "(" + rawTex(a) + ") "; } else out += " "; continue; }
      if (SYM[cmd] !== undefined) { out += SYM[cmd]; continue; }
      out += cmd; // \cos, \sin, \ln, \exp, \log…
      continue;
    }
    if (ch === "^" || ch === "_") {
      let a; [a, i] = group(s, i + 1); a = rawTex(a);
      const map = ch === "^" ? SUP : SUB;
      if (a === "′" || a === "\\prime") { out += "′"; continue; }
      const b = a.replace(/\s+/g, "").replace(/−/g, "-");
      if ([...b].every(c => map[c])) { out += [...b].map(c => map[c]).join(""); continue; }
      if (ch === "_" && /^[A-Z]\u0305?$/.test(b)) { out += SMALLCAP[b[0]] + (b[1] || ""); continue; } // P_A(B) → Pᴀ(B)
      if (ch === "_" && /^[A-Z]{2}$/.test(b)) { out += SMALLCAP[b[0]] + SMALLCAP[b[1]]; continue; }
      if (ch === "^" && /e$/.test(out) && !/[A-Za-z]e$/.test(out)) { out = out.slice(0, -1) + "exp(" + a + ")"; continue; }
      out += ch === "^" ? "^(" + a + ")" : "_" + a;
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
/* le modèle écrit parfois du LaTeX sans $ (\\( \\), \\[ \\], ou un bloc […] sur plusieurs lignes) : on le ramène en $…$ */
function normTex(s) {
  return String(s || "")
    .replace(/\\\(([\s\S]+?)\\\)/g, (m, x) => "$" + x + "$")
    .replace(/\\\[([\s\S]+?)\\\]/g, (m, x) => "$$" + x.trim() + "$$")
    .replace(/(^|\n)[ \t]*\[[ \t]*\n([\s\S]*?)\][ \t]*(?=\n|$)/g, (m, p, x) => p + "$$" + x.trim() + "$$");
}
// texToText supprime les espaces et sauts de ligne du bord : on les remet
const keepEdges = (src, out) => (/^\s/.test(src) ? " " : "") + out + (/\s$/.test(src) ? " " : "");
function richToDiscord(s) {
  const plain = t => (/\\[a-zA-Z]/.test(t) ? keepEdges(t, texToText(t)) : t).replace(/(^|[\s(\[;:])-(?=[\d∞π])/g, "$1−").replace(/(\d)\.(\d)/g, "$1,$2");
  return normTex(s).split(/(```[\s\S]*?```)/).map((part, k) => {
    if (k % 2) return part.replace(/```\n?([\s\S]*?)```/, (m, c) => "```\n" + c.replace(/\n$/, "") + "\n```"); // code : tel quel
    const bits = part.split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/);
    return bits.map((x, j) => {
      if (!(j % 2)) return plain(x);
      if (!x.startsWith("$$")) {
        // texToText supprime les espaces du bord : on les rend si le texte autour n'en a pas
        const t = texToText(x.slice(1, -1));
        const before = bits[j - 1] || "", after = bits[j + 1] || "";
        return (before && !/\s$/.test(before) ? " " : "") + t + (after && !/^\s/.test(after) ? " " : "");
      }
      const t = texToText(x.slice(2, -2)); return t.includes("```") ? "\n" + t + "\n" : "\n**" + t + "**\n";
    }).join("");
  }).join("");
}

module.exports = { CH, M, GENS, ORDER, ORDER1, ORDERT, ORDERP, ORDERQ, LV, stats, level, LEVELS, merge, themes, exercise, check, expected, texToText, richToDiscord, normTex };
