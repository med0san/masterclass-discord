/* Outils partagés : formatage des nombres, rendu KaTeX, saisie des réponses, tracés SVG. */
(function () {
  const M = {};
  const MINUS = "−";
  M.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  M.norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* --- nombres --- */
  M.isInt = n => Math.abs(n - Math.round(n)) < 1e-9;
  M.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  // texte (non LaTeX) : −3, 3/4, 2,35
  M.fx = function (n, dmax = 12) {
    if (!isFinite(n)) return "?";
    if (M.isInt(n)) { const r = Math.round(n); return (r < 0 ? MINUS : "") + Math.abs(r); }
    for (let q = 2; q <= dmax; q++) { const p = n * q; if (M.isInt(p)) { const r = Math.round(p); return (r < 0 ? MINUS : "") + Math.abs(r) + "/" + q; } }
    return (n < 0 ? MINUS : "") + Math.abs(n).toFixed(2).replace(".", ",");
  };
  // affichage d'une réponse attendue : entier, décimal court, multiple de π, fraction, sinon valeur approchée
  M.ans = function (v) {
    if (v >= 1e300) return "+∞"; if (v <= -1e300) return MINUS + "∞"; if (!isFinite(v)) return "?"; if (v !== 0 && (Math.abs(v) < 1e-2 || Math.abs(v) >= 1e6)) { const e = Math.floor(Math.log10(Math.abs(v))); const m = +(v / Math.pow(10, e)).toPrecision(3); return (m < 0 ? MINUS : "") + String(Math.abs(m)).replace(".", ",") + " × 10^" + (e < 0 ? MINUS : "") + Math.abs(e); } const sg = v < 0 ? MINUS : "", a = Math.abs(v);
    if (M.isInt(v)) return sg + Math.round(a);
    if (Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-6) return sg + (+a.toFixed(3)).toString().replace(".", ",");
    const k = v / Math.PI * 12; if (M.isInt(k)) { const g = M.gcd(Math.round(k), 12), p = Math.abs(Math.round(k)) / g, q = 12 / g; return sg + (p === 1 ? "" : p) + "π" + (q === 1 ? "" : "/" + q); }
    for (const r of [2, 3, 5, 6, 7]) { const c = a / Math.sqrt(r); for (let q = 1; q <= 4; q++) { const p = c * q; if (M.isInt(p) && Math.round(p) <= 12) { const P = Math.round(p); return sg + (P === 1 ? "" : P) + "√" + r + (q === 1 ? "" : "/" + q); } } }
    const f = M.fx(v, 20); if (!/,/.test(f)) return f;
    return "≈ " + sg + (+a.toFixed(3)).toString().replace(".", ",");
  };
  M.dec = (n, d = 2) => (n < 0 ? MINUS : "") + Math.abs(+n.toFixed(d)).toString().replace(".", ",");
  // LaTeX : -3, \frac{3}{4}, 2{,}35
  M.tx = function (n, dmax = 12) {
    if (!isFinite(n)) return "?";
    if (M.isInt(n)) return String(Math.round(n));
    for (let q = 2; q <= dmax; q++) { const p = n * q; if (M.isInt(p)) { const r = Math.round(p); return (r < 0 ? "-" : "") + "\\frac{" + Math.abs(r) + "}{" + q + "}"; } }
    return (+n.toFixed(3)).toString().replace(".", "{,}");
  };
  M.txd = (n, d = 2) => (+n.toFixed(d)).toString().replace(".", "{,}");
  M.par = n => (n < 0 ? "(" + M.tx(n) + ")" : M.tx(n));
  // polynôme LaTeX à partir des coefficients (degré décroissant)
  M.poly = function (co, v = "x") {
    const d = co.length - 1; let s = "";
    co.forEach((c, i) => {
      if (Math.abs(c) < 1e-12) return; const p = d - i; const a = Math.abs(c);
      const sign = c < 0 ? "-" : (s ? "+" : "");
      let core = p === 0 ? M.tx(a) : ((M.isInt(a) && Math.round(a) === 1) ? "" : M.tx(a)) + v + (p > 1 ? "^{" + p + "}" : "");
      s += (s ? " " + sign + " " : sign) + core;
    });
    return s || "0";
  };
  M.sgn = (c, first) => c < 0 ? " - " : (first ? "" : " + ");
  M.lin = (a, b, v = "x") => M.poly([a, b], v); // ax+b
  M.shift = (r, v = "x") => r === 0 ? v : "(" + v + (r > 0 ? " - " + M.tx(r) : " + " + M.tx(-r)) + ")";

  M.tick = v => { const s = (+v.toFixed(6)).toString(); return s.replace('.', ',').replace('-', MINUS); };
  /* --- hasard --- */
  M.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  M.nz = (a, b) => { let v; do v = M.rnd(a, b); while (v === 0); return v; };
  M.pick = a => a[Math.floor(Math.random() * a.length)];
  M.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  M.perm = function (n, seed) { let s = (seed * 2654435761) % 2147483647 || 7; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  M.hash = s => { let h = 5381; for (const c of String(s)) h = (h * 33 + c.charCodeAt(0)) % 1000003; return h; };

  /* --- KaTeX --- */
  M.tex = function (s, display) {
    if (window.katex) { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!display }); } catch (e) {} }
    return M.esc(s);
  };
  M.math = function (el) {
    if (!el || !window.renderMathInElement) return;
    try { renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false, ignoredTags: ["script", "noscript", "style", "textarea", "input", "option", "pre", "code"] }); } catch (e) {}
  };

  /* --- saisie : expressions (fractions, π, √, puissances, %) --- */
  M.evalExpr = function (src) {
    let s = String(src).toLowerCase().replace(/−|–/g, "-").replace(/×|·|x(?=\d)/g, "*").replace(/÷|:/g, "/").replace(/,/g, ".")
      .replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/racine/g, "sqrt").replace(/\s+/g, "");
    let i = 0;
    const expr = () => { let v = term(); while (s[i] === "+" || s[i] === "-") { const o = s[i++]; const r = term(); v = o === "+" ? v + r : v - r; } return v; };
    const term = () => { let v = unary(); for (;;) { if (s[i] === "*") { i++; v *= unary(); } else if (s[i] === "/") { i++; v /= unary(); } else if (i < s.length && /[0-9.(a-z]/.test(s[i])) { v *= unary(); } else break; } return v; };
    const unary = () => { if (s[i] === "-") { i++; return -unary(); } if (s[i] === "+") { i++; return unary(); } return power(); };
    const power = () => { let b = atom(); if (s[i] === "^") { i++; b = Math.pow(b, unary()); } while (s[i] === "%") { i++; b /= 100; } return b; };
    const atom = () => {
      if (s[i] === "(") { i++; const v = expr(); if (s[i] !== ")") throw 0; i++; return v; }
      const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/); if (m) { i += m[0].length; return parseFloat(m[0]); }
      if (s.startsWith("pi", i)) { i += 2; return Math.PI; }
      if (s.startsWith("sqrt", i)) { i += 4; return Math.sqrt(atom()); }
      if (s.startsWith("exp", i)) { i += 3; return Math.exp(atom()); }
      if (s.startsWith("ln", i)) { i += 2; return Math.log(atom()); }
      if (s.startsWith("inf", i)) { i += 3; return Infinity; }
      if (s.startsWith("∞", i)) { i += 1; return Infinity; }
      if (s[i] === "e") { i++; return Math.E; }
      throw 0;
    };
    if (!s) throw 0;
    const v = expr(); if (i !== s.length || isNaN(v)) throw 0; return v;
  };
  M.isNone = s => /aucun|∅|vide|pas de sol|impossible|^\s*non\s*$/i.test(s);
  M.parseAnswer = function (str) {
    if (M.isNone(str)) return { none: true, vals: [] };
    let s = String(str).replace(/[{}\[\]]/g, " ").replace(/\b(ou|et)\b/gi, ";").replace(/\|/g, ";");
    const toks = s.split(";").map(t => t.replace(/^[^=]*=/, "").trim()).filter(Boolean);
    const vals = [];
    for (let t of toks) {
      t = t.replace(/(\d)[eE]([-+]?\d+)(?![\d.,])/g, "$1*10^($2)");
      try { vals.push(M.evalExpr(t)); continue; } catch (e) {}
      // réponse avec unité (« 9,8 m/s », « 300 K ») ou notation 3,2e-19
      const m = t.match(/^(.*?[\d)])\s*([a-zµ°ωΩ%][\w\/·.²³⁻¹^\-µΩ°]*)$/i);
      const core = m && !/^(pi|e|inf|ln|exp|sqrt)$/i.test(m[2]) ? m[1] : t;
      try { vals.push(M.evalExpr(core)); } catch (e) { return { err: t, vals: [] }; }
    }
    return { vals };
  };
  // ±∞ : stocké comme ±1e308 dans les fichiers de données (le JSON ne connaît pas Infinity)
  const BIG = x => Math.abs(x) >= 1e300;
  M.close = (v, a, tol) => BIG(a) || BIG(v) ? BIG(a) && BIG(v) && Math.sign(a) === Math.sign(v) : Math.abs(v - a) <= (tol != null ? tol : Math.max(0.011, Math.abs(a) * 0.002));
  M.compare = function (vals, ans, ord, tol) {
    if (vals.length !== ans.length) return false;
    const A = ord ? ans : [...ans].sort((x, y) => x - y), V = ord ? vals : [...vals].sort((x, y) => x - y);
    return A.every((a, i) => M.close(V[i], a, tol));
  };

  /* --- tracés SVG en coordonnées mathématiques --- */
  M.Plot = function (o) {
    const P = Object.assign({ W: 600, H: 420, x0: -10, x1: 10, y0: -7, y1: 7 }, o);
    P.X = x => (x - P.x0) / (P.x1 - P.x0) * P.W;
    P.Y = y => P.H - (y - P.y0) / (P.y1 - P.y0) * P.H;
    P.s = "";
    const step = r => { const raw = r / 12; const p = Math.pow(10, Math.floor(Math.log10(raw))); const m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
    P.grid = function (sx, sy) {
      sx = sx || step(P.x1 - P.x0); sy = sy || step(P.y1 - P.y0); P.sx = sx; P.sy = sy;
      for (let x = Math.ceil(P.x0 / sx) * sx; x <= P.x1 + 1e-9; x += sx) P.s += `<line x1="${P.X(x)}" y1="0" x2="${P.X(x)}" y2="${P.H}" stroke="var(--grid)" stroke-width="1.6"/>`;
      for (let y = Math.ceil(P.y0 / sy) * sy; y <= P.y1 + 1e-9; y += sy) P.s += `<line x1="0" y1="${P.Y(y)}" x2="${P.W}" y2="${P.Y(y)}" stroke="var(--grid)" stroke-width="1.6"/>`;
      return P;
    };
    P.axes = function (lab = true) {
      const sx = P.sx || step(P.x1 - P.x0), sy = P.sy || step(P.y1 - P.y0);
      const ax = Math.min(P.H, Math.max(0, P.Y(0))), ay = Math.min(P.W, Math.max(0, P.X(0)));
      P.s += `<line x1="0" y1="${ax}" x2="${P.W}" y2="${ax}" stroke="var(--mute)" stroke-width="1.4"/><line x1="${ay}" y1="0" x2="${ay}" y2="${P.H}" stroke="var(--mute)" stroke-width="1.4"/>`;
      if (lab) {
        const ex = Math.max(2, Math.round((P.x1 - P.x0) / sx / 8)), ey = Math.max(2, Math.round((P.y1 - P.y0) / sy / 8));
        let k = 0;
        for (let x = Math.ceil(P.x0 / sx) * sx; x <= P.x1; x += sx, k++) { if (Math.abs(x) < 1e-9 || Math.round(x / sx) % ex) continue; P.s += `<text x="${P.X(x)}" y="${Math.min(P.H - 6, Math.max(16, ax + 17))}" font-size="13" text-anchor="middle" fill="var(--mute)">${M.tick(x)}</text>`; }
        for (let y = Math.ceil(P.y0 / sy) * sy; y <= P.y1; y += sy) { if (Math.abs(y) < 1e-9 || Math.round(y / sy) % ey) continue; P.s += `<text x="${Math.min(P.W - 4, Math.max(26, ay - 6))}" y="${P.Y(y) + 4}" font-size="13" text-anchor="end" fill="var(--mute)">${M.tick(y)}</text>`; }
      }
      return P;
    };
    P.fn = function (f, o = {}) {
      const a = o.from != null ? o.from : P.x0, b = o.to != null ? o.to : P.x1, n = o.n || 300; let d = "", pen = false, prev = null;
      for (let k = 0; k <= n; k++) {
        const x = a + (b - a) * k / n; let y; try { y = f(x); } catch (e) { y = NaN; }
        if (!isFinite(y) || (prev != null && Math.abs(y - prev) > (P.y1 - P.y0) * 3)) { pen = false; prev = isFinite(y) ? y : null; continue; }
        const Y = Math.max(-3 * P.H, Math.min(4 * P.H, P.Y(y)));
        d += (pen ? "L" : "M") + P.X(x).toFixed(1) + " " + Y.toFixed(1); pen = true; prev = y;
      }
      P.s += `<path d="${d}" fill="none" stroke="${o.c || "var(--c)"}" stroke-width="${o.w || 3.2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} stroke-linejoin="round" stroke-linecap="round" ${o.op ? `opacity="${o.op}"` : ""}/>`;
      return P;
    };
    P.seg = function (x1, y1, x2, y2, o = {}) { P.s += `<line x1="${P.X(x1)}" y1="${P.Y(y1)}" x2="${P.X(x2)}" y2="${P.Y(y2)}" stroke="${o.c || "var(--ink)"}" stroke-width="${o.w || 2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.op ? `opacity="${o.op}"` : ""} stroke-linecap="round"/>`; return P; };
    P.line = function (m, p, o) { return P.seg(P.x0, m * P.x0 + p, P.x1, m * P.x1 + p, o); };
    P.vline = function (x, o) { return P.seg(x, P.y0, x, P.y1, o); };
    P.arrow = function (x1, y1, x2, y2, o = {}) {
      const c = o.c || "var(--c)", X1 = P.X(x1), Y1 = P.Y(y1), X2 = P.X(x2), Y2 = P.Y(y2), L = Math.hypot(X2 - X1, Y2 - Y1);
      if (L < 1) return P; const ux = (X2 - X1) / L, uy = (Y2 - Y1) / L, h = o.h || 14;
      P.s += `<line x1="${X1}" y1="${Y1}" x2="${X2 - ux * h * .7}" y2="${Y2 - uy * h * .7}" stroke="${c}" stroke-width="${o.w || 3}" stroke-linecap="round"/>`;
      P.s += `<path d="M${X2} ${Y2} L${X2 - ux * h - uy * h * .45} ${Y2 - uy * h + ux * h * .45} L${X2 - ux * h + uy * h * .45} ${Y2 - uy * h - ux * h * .45}Z" fill="${c}"/>`;
      return P;
    };
    P.pt = function (x, y, o = {}) { P.s += `<circle cx="${P.X(x)}" cy="${P.Y(y)}" r="${o.r || 6}" fill="${o.f || o.c || "var(--red)"}" stroke="${o.st || "var(--paper)"}" stroke-width="${o.sw || 2}"/>`; return P; };
    P.ring = function (x, y, o = {}) { P.s += `<circle cx="${P.X(x)}" cy="${P.Y(y)}" r="${o.r || 7}" fill="var(--paper)" stroke="${o.c || "var(--green)"}" stroke-width="3"/>`; return P; };
    P.circ = function (cx, cy, r, o = {}) { const rx = r / (P.x1 - P.x0) * P.W, ry = r / (P.y1 - P.y0) * P.H; P.s += `<ellipse cx="${P.X(cx)}" cy="${P.Y(cy)}" rx="${rx}" ry="${ry}" fill="${o.f || "none"}" stroke="${o.c || "var(--c)"}" stroke-width="${o.w || 3}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`; return P; };
    P.txt = function (x, y, t, o = {}) {
      let X = P.X(x) + (o.dx || 0), Y = P.Y(y) + (o.dy || 0);
      X = Math.max(4, Math.min(P.W - 4, X)); Y = Math.max(15, Math.min(P.H - 5, Y));
      P.s += `<text x="${X}" y="${Y}" font-size="${o.s || 15}" font-weight="${o.b === false ? 400 : 700}" text-anchor="${o.a || "start"}" fill="${o.c || "var(--ink)"}" paint-order="stroke" stroke="var(--paper)" stroke-width="4">${M.esc(t)}</text>`; return P;
    };
    P.raw = s => { P.s += s; return P; };
    P.draw = function (svg) { svg.setAttribute("viewBox", `0 0 ${P.W} ${P.H}`); svg.innerHTML = P.s; return P; };
    return P;
  };

  /* --- bouts d'interface communs --- */
  M.slider = (id, lab, min, max, step, val) => `<div class="sl"><label for="${id}">${lab}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output id="${id}o"></output></div>`;
  M.today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  window.M = M;
})();
