/* Texte prêt à être lu à voix haute : formules LaTeX ou Unicode → français parlé.
   « x² » → « x au carré », « \\dfrac{-b}{2a} » → « moins b sur 2a », « f′(x) » → « f prime de x »… */
function texToSpeech(src) {
  const s = String(src); let i = 0;
  const WORDS = { pi: "pi", Delta: "delta", delta: "delta", alpha: "alpha", beta: "bêta", theta: "thêta", lambda: "lambda", mu: "mu", sigma: "sigma", Omega: "oméga", omega: "oméga", varphi: "phi", phi: "phi",
    times: " fois ", cdot: " scalaire ", div: " divisé par ", pm: " plus ou moins ", mp: " moins ou plus ", le: " inférieur ou égal à ", leq: " inférieur ou égal à ", leqslant: " inférieur ou égal à ",
    ge: " supérieur ou égal à ", geq: " supérieur ou égal à ", geqslant: " supérieur ou égal à ", neq: " différent de ", ne: " différent de ", approx: " environ ", infty: " l'infini ",
    in: " appartient à ", notin: " n'appartient pas à ", cap: " inter ", cup: " union ", to: " tend vers ", mapsto: " donne ", Rightarrow: " donc ", iff: " équivaut à ", Leftrightarrow: " équivaut à ",
    ln: " logarithme de ", cos: " cosinus ", sin: " sinus ", tan: " tangente ", exp: " exponentielle ", lim: " limite ", emptyset: " l'ensemble vide ", forall: " pour tout ", exists: " il existe ",
    ldots: "…", dots: "…", quad: ", ", qquad: ", " };
  function group() { // {…} ou un seul élément
    while (s[i] === " ") i++;
    if (s[i] === "{") { i++; const out = seq("}"); i++; return out; }
    return atom();
  }
  function atom() {
    const c = s[i];
    if (c === undefined) return "";
    if (c === "\\") {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length; const cmd = m[1];
      if (/^[dt]?frac$/.test(cmd)) { const a = group(), b = group(); const simple = x => !/\s(plus|moins|fois|sur)\s/.test(" " + x.trim().replace(/^moins /, "") + " "); return simple(a) && simple(b) ? ` ${a} sur ${b} ` : ` le quotient de ${a} par ${b} `; }
      if (cmd === "sqrt") { if (s[i] === "[") { const j = s.indexOf("]", i); i = j + 1; } return ` racine carrée de ${group()} `; }
      if (cmd === "vec") return ` vecteur ${group()} `;
      if (cmd === "overline" || cmd === "bar") return ` ${group()} barre `;
      if (cmd === "mathbb") { const g = group(); return g.trim() === "R" ? " R " : ` ${g} `; }
      if (/^(text|mathrm|mathbf|operatorname|textbf|boldsymbol)$/.test(cmd)) return group();
      if (/^(left|right|displaystyle|big|Big|bigl|bigr|,|;|!|:)$/.test(cmd)) return " ";
      if (cmd === "{" || cmd === "}") return " ";
      return WORDS[cmd] !== undefined ? WORDS[cmd] : " ";
    }
    i++;
    if (c === "{") { const out = seq("}"); i++; return out; }
    if (c === "^") {
      const e = group().trim();
      if (e === "2") return " au carré "; if (e === "3") return " au cube ";
      if (e === "{,}" || !e) return "";
      return ` puissance ${e} `;
    }
    if (c === "_") return ` ${group()} `;
    const SYM = { "=": " égale ", "<": " inférieur à ", ">": " supérieur à ", "+": " plus ", "-": " moins ", "−": " moins ", "×": " fois ", "%": " pourcent ", "'": " prime ", ";": " , ", "|": " ", "&": " ", "~": " " };
    if (SYM[c] !== undefined) return SYM[c];
    if (c === ",") return ",";
    return c;
  }
  function seq(stop) { let out = ""; while (i < s.length && s[i] !== stop) { if (s.slice(i, i + 3) === "{,}") { out += ","; i += 3; continue; } out += atom(); } return out; }
  try { return seq(undefined).replace(/(\d) ,(\d)/g, "$1,$2").replace(/([A-Za-z]|prime)\s*\(([^()]*)\)/g, "$1 de $2").replace(/[()]/g, " ").replace(/\s+/g, " ").trim(); } catch (e) { return src.replace(/[\\{}^_$]/g, " "); }
}

const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n", "⁺": "+", "⁻": "-", "ˣ": "x" };
const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "ₙ": "n", "₊": "+", "₋": "-", "ₖ": "k", "ᴀ": "A", "ʙ": "B" };
function unicodeToSpeech(t) {
  return t
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻ˣ]+/g, m => { const e = [...m].map(c => SUP[c]).join(""); return e === "2" ? " au carré " : e === "3" ? " au cube " : ` puissance ${e.replace(/\+/g, " plus ").replace(/-/g, " moins ")} `; })
    .replace(/[₀₁₂₃₄₅₆₇₈₉ₙ₊₋ₖᴀʙ]+/g, m => " " + [...m].map(c => SUB[c]).join("").replace(/\+/g, " plus ").replace(/-/g, " moins ") + " ")
    .replace(/√\s*\(([^()]*)\)/g, " racine carrée de $1 ").replace(/√/g, " racine carrée de ")
    .replace(/([A-Za-z])\s*[′']\s*\(/g, "$1 prime (").replace(/[′']/g, " prime ")
    .replace(/\b([a-zA-Z]|prime)\s*\(([^()]{1,12})\)/g, "$1 de $2")
    .replace(/(\d|\))\s*\/\s*(\d|\()/g, "$1 sur $2")
    .replace(/π/g, " pi ").replace(/Δ/g, " delta ").replace(/α/g, " alpha ").replace(/β/g, " bêta ").replace(/θ/g, " thêta ").replace(/λ/g, " lambda ").replace(/σ/g, " sigma ").replace(/μ/g, " mu ").replace(/Ω/g, " oméga ")
    .replace(/≤|⩽/g, " inférieur ou égal à ").replace(/≥|⩾/g, " supérieur ou égal à ").replace(/≠/g, " différent de ").replace(/≈/g, " environ ")
    .replace(/∞/g, " l'infini ").replace(/∈/g, " appartient à ").replace(/∉/g, " n'appartient pas à ").replace(/∩/g, " inter ").replace(/∪/g, " union ").replace(/∅/g, " l'ensemble vide ")
    .replace(/⟹|⇒/g, " donc ").replace(/⟺|⇔/g, " équivaut à ").replace(/→|⟶/g, " donne ").replace(/↦/g, " donne ")
    .replace(/×|·/g, " fois ").replace(/÷/g, " divisé par ").replace(/±/g, " plus ou moins ").replace(/−/g, " moins ")
    .replace(/(\s|^)-(\s*[\w(])/g, "$1moins$2").replace(/\s=\s|=/g, " égale ").replace(/\s<\s/g, " inférieur à ").replace(/\s>\s/g, " supérieur à ")
    .replace(/(\d)\s\+\s?(\d|[a-z])/gi, "$1 plus $2").replace(/\s\+\s/g, " plus ").replace(/[()[\]]/g, " ");
}
function speakable(t) {
  return String(t || "")
    .replace(/```graphe?[\s\S]*?```/gi, " Regarde le graphique sur le site. ").replace(/```([\s\S]*?)```/g, "$1")
    .replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g, (a, b, c) => " " + texToSpeech(b || c) + " ")
    .replace(/<a?:\w+:\d+>|<[@#&!]+\d+>/g, " ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/https?:\/\/\S+/g, " ")
    .replace(/^\s*>\s?/gm, "").replace(/^\s*-#\s*/gm, "").replace(/^\s*([-*•]|\d+[.)])\s+/gm, "").replace(/\*\*|__|~~|\|\||[*_`#>]/g, "")
    .split("\n").map(l => unicodeToSpeech(l)).join("\n")
    .replace(/([^.!?:;,\s])[ \t]*\n+/g, "$1.\n").replace(/\s+([,.;:!?])/g, "$1").replace(/\s+/g, " ").trim();
}
module.exports = { speakable, texToSpeech };
