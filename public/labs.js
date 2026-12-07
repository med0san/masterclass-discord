/* Labos interactifs : une figure manipulable par chapitre. */
(function () {
  const { tex, fx, tx, poly } = M;
  const L = {};
  const $ = (el, s) => el.querySelector(s);
  function shell(el, controls, o = {}) {
    el.innerHTML = `<div class="lab"><div class="stack"><div class="plot${o.sq ? " sq" : ""}"><svg id="lp" role="img" aria-label="Figure interactive"></svg></div><div class="card">${o.title ? `<h3 class="sec" style="margin-bottom:6px">${o.title}</h3>` : ""}${controls}</div></div><div class="card" id="li"></div></div>`;
    return { svg: $(el, "#lp"), info: $(el, "#li") };
  }
  const val = (el, id) => +$(el, "#" + id).value;
  const out = (el, id, s) => { const o = $(el, "#" + id + "o"); if (o) o.textContent = s; };
  const bind = (el, f) => { el.querySelectorAll("input,select").forEach(i => i.addEventListener("input", f)); };
  const pills = (name, opts, cur) => `<div class="pills" role="group">${opts.map(([k, v]) => `<button type="button" data-${name}="${k}" aria-pressed="${k === cur}">${v}</button>`).join("")}</div>`;
  const kv = rows => `<div class="kv">${rows.map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join("")}</div>`;
  const T = s => tex(M.tidyMath ? M.tidyMath(s) : s);
  const dec = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : +x.toFixed(d)).toString().replace(".", ",").replace("-", "−");
  const ex = n => { const s = fx(n); return /,/.test(s) ? "≈ " + s : s; };

  /* ---------- 1. Parabole ---------- */
  L.parabola = function (el) {
    const { svg, info } = shell(el, M.slider("a", "a", -3, 3, 0.5, 1) + M.slider("b", "b", -8, 8, 0.5, -2) + M.slider("c", "c", -8, 8, 0.5, -3) +
      `<div class="pills" style="margin-top:10px">${[["x² − 2x − 3", 1, -2, -3], ["−x² + 4x − 4", -1, 4, -4], ["x² + 2x + 3", 1, 2, 3], ["2x² − 8", 2, 0, -8], ["−0,5x² + x + 4", -0.5, 1, 4]].map(p => `<button type="button" data-p="${p.slice(1).join(",")}">${p[0]}</button>`).join("")}</div><p class="small">a = 0 est sauté : ce ne serait plus un trinôme.</p>`, { title: "Fais bouger a, b et c" });
    let lastA = 1;
    const draw = () => {
      if (val(el, "a") === 0) $(el, "#a").value = lastA > 0 ? -0.5 : 0.5; lastA = val(el, "a");
      const a = val(el, "a"), b = val(el, "b"), c = val(el, "c"); out(el, "a", fx(a)); out(el, "b", fx(b)); out(el, "c", fx(c));
      const al = -b / (2 * a), be = a * al * al + b * al + c, D = b * b - 4 * a * c;
      const x0 = Math.round(al) - 8, x1 = x0 + 16; let y0, y1; if (a > 0) { y0 = Math.min(be, 0) - 2; y1 = y0 + 11.2; } else { y1 = Math.max(be, 0) + 2; y0 = y1 - 11.2; }
      const P = M.Plot({ x0, x1, y0, y1 }).grid(1, 1).axes();
      P.vline(al, { c: "var(--c)", dash: "6 6", op: 0.6, w: 1.5 }).fn(x => a * x * x + b * x + c);
      let rr = []; if (D > 1e-12) rr = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q); else if (Math.abs(D) <= 1e-12) rr = [al];
      rr.forEach(x => P.ring(x, 0)); P.pt(0, c, { r: 5, f: "var(--amber)" }).pt(al, be, { r: 8 }).txt(al, be, `S(${fx(al)} ; ${fx(be)})`, { dx: 12, dy: a > 0 ? 26 : -14, c: "var(--red)" }).draw(svg);
      const sa = a > 0 ? '<span class="pos">+</span>' : '<span class="neg">−</span>', sn = a > 0 ? '<span class="neg">−</span>' : '<span class="pos">+</span>';
      const tab = rr.length === 2 ? `<tr><td>x</td><td>−∞</td><td>${ex(rr[0])}</td><td></td><td>${ex(rr[1])}</td><td>+∞</td></tr><tr><td>P(x)</td><td>${sa}</td><td>0</td><td>${sn}</td><td>0</td><td>${sa}</td></tr>`
        : rr.length ? `<tr><td>x</td><td>−∞</td><td>${fx(al)}</td><td>+∞</td></tr><tr><td>P(x)</td><td>${sa}</td><td>0</td><td>${sa}</td></tr>` : `<tr><td>x</td><td>−∞</td><td>+∞</td></tr><tr><td>P(x)</td><td colspan="2">${sa} sur ℝ</td></tr>`;
      const can = (a === 1 ? "" : a === -1 ? "-" : tx(a)) + M.shift(al) + "^2" + (be ? (be > 0 ? "+" : "") + tx(be) : "");
      const fac = rr.length === 2 ? (/[,.]/.test(fx(rr[0]) + fx(rr[1])) ? r`a(x-x_1)(x-x_2)` : (a === 1 ? "" : a === -1 ? "-" : tx(a)) + M.shift(rr[0]) + M.shift(rr[1])) : rr.length ? (a === 1 ? "" : tx(a)) + M.shift(al) + "^2" : r`\text{impossible dans }\mathbb R`;
      info.innerHTML = `<h3 class="sec">P(x) =</h3><div class="big">${T(poly([a, b, c]))}</div>` + kv([["Forme canonique", T(can)], ["Sommet", `S(${fx(al)} ; ${fx(be)})`], [T(r`\Delta=b^2-4ac`), fx(D)],
        ["Racines", rr.length === 2 ? `x₁ ${ex(rr[0])} ; x₂ ${ex(rr[1])}` : rr.length ? "x₀ = " + fx(al) : "aucune (Δ < 0)"], ["Forme factorisée", T(fac)],
        ["Variations", (a > 0 ? "↘ puis ↗, minimum " : "↗ puis ↘, maximum ") + fx(be)], ["Ordonnée à l'origine", "P(0) = " + fx(c)]]) +
        `<h3 class="sec" style="margin-top:16px">Tableau de signe</h3><table class="sg">${tab}</table><p class="small"><span style="color:var(--red)">●</span> sommet · <span style="color:var(--green)">○</span> racines · <span style="color:var(--amber)">●</span> ordonnée à l'origine · pointillés : axe de symétrie</p>`;
    };
    const r = String.raw;
    el.addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (!b) return; const [a, bb, c] = b.dataset.p.split(",").map(Number); $(el, "#a").value = a; $(el, "#b").value = bb; $(el, "#c").value = c; draw(); });
    bind(el, draw); draw();
  };

  /* ---------- 2. Suites ---------- */
  L.suites = function (el) {
    let mode = "ari";
    const { svg, info } = shell(el, pills("m", [["ari", "Arithmétique"], ["geo", "Géométrique"], ["ag", T("u_{n+1}=au_n+b")]], mode) + `<div id="sc" style="margin-top:8px"></div>`, { title: "Choisis un type de suite" });
    const ctrl = () => {
      $(el, "#sc").innerHTML = mode === "ari" ? M.slider("u0", "u₀", -10, 10, 1, 2) + M.slider("r", "r", -3, 3, 0.25, 1.5)
        : mode === "geo" ? M.slider("u0", "u₀", -10, 10, 0.5, 1) + M.slider("q", "q", -1.5, 2, 0.05, 1.2)
          : M.slider("u0", "u₀", -10, 20, 0.5, 0) + M.slider("ka", "a", -1, 1.5, 0.05, 0.5) + M.slider("kb", "b", -5, 8, 0.5, 2) + '<label class="small" style="display:flex;gap:8px;align-items:center;margin-top:6px"><input type="checkbox" id="cob" checked> Vue « escalier » (courbe et droite y = x)</label>';
      bind($(el, "#sc"), draw);
    };
    const draw = () => {
      const u0 = val(el, "u0"); out(el, "u0", fx(u0)); const N = 15, u = [u0];
      let f, formula, rel, varTxt, lim, sum;
      if (mode === "ari") { const rr = val(el, "r"); out(el, "r", fx(rr)); f = x => x + rr; for (let n = 1; n <= N; n++) u.push(u0 + n * rr);
        formula = r`u_n=${tx(u0)}${rr >= 0 ? "+" : ""}${tx(rr)}n`; rel = r`u_{n+1}=u_n${rr >= 0 ? "+" : ""}${tx(rr)}`; varTxt = rr > 0 ? "croissante (r > 0)" : rr < 0 ? "décroissante (r < 0)" : "constante";
        lim = rr > 0 ? "+∞" : rr < 0 ? "−∞" : fx(u0); sum = 11 * (u[0] + u[10]) / 2; }
      else if (mode === "geo") { const q = val(el, "q"); out(el, "q", fx(q)); f = x => q * x; for (let n = 1; n <= N; n++) u.push(u0 * Math.pow(q, n));
        formula = r`u_n=${tx(u0)}\times${q < 0 ? "(" + tx(q) + ")" : tx(q)}^n`; rel = r`u_{n+1}=${tx(q)}\,u_n`;
        varTxt = q < 0 ? "alternée (q < 0)" : (q === 1 || u0 === 0) ? "constante" : ((q > 1) === (u0 > 0) ? "croissante" : "décroissante");
        lim = Math.abs(q) < 1 ? "0" : q === 1 ? fx(u0) : q > 1 ? (u0 > 0 ? "+∞" : u0 < 0 ? "−∞" : "0") : "pas de limite"; sum = q === 1 ? 11 * u0 : u0 * (1 - Math.pow(q, 11)) / (1 - q); }
      else { const a = val(el, "ka"), b = val(el, "kb"); out(el, "ka", fx(a)); out(el, "kb", fx(b)); f = x => a * x + b; for (let n = 1; n <= N; n++) u.push(a * u[n - 1] + b);
        formula = a !== 1 ? r`\ell=\frac{b}{1-a}=${tx(b / (1 - a))},\quad u_n=\ell+(u_0-\ell)\,a^n` : r`u_n=u_0+nb`; rel = r`u_{n+1}=${tx(a)}\,u_n${b >= 0 ? "+" : ""}${tx(b)}`;
        varTxt = "à lire sur le graphique"; lim = a === 1 ? (b > 0 ? "+∞" : b < 0 ? "−∞" : fx(u0)) : Math.abs(a) < 1 ? fx(b / (1 - a)) : "pas de limite finie (sauf u₀ = ℓ)"; sum = u.slice(0, 11).reduce((s, v) => s + v, 0); }
      const cob = mode === "ag" && $(el, "#cob") && $(el, "#cob").checked;
      if (cob) {
        const vs = u.slice(0, 12).filter(isFinite); let lo = Math.min(...vs, 0), hi = Math.max(...vs, 1); const pad = (hi - lo) * 0.15 + 1; lo -= pad; hi += pad;
        const P = M.Plot({ x0: lo, x1: hi, y0: lo, y1: hi, W: 600, H: 420 }).grid().axes().fn(x => x, { c: "var(--mute)", w: 2 }).fn(f);
        for (let n = 0; n < 10; n++) { const a0 = u[n], a1 = u[n + 1]; if (!isFinite(a1) || Math.abs(a1) > 1e6) break; P.seg(a0, n ? a0 : 0, a0, a1, { c: "var(--red)", w: 2 }).seg(a0, a1, a1, a1, { c: "var(--red)", w: 2 }); }
        u.slice(0, 6).forEach((v, n) => P.pt(v, 0, { r: 4, f: "var(--red)" }).txt(v, 0, "u" + "₀₁₂₃₄₅"[n], { dy: 18, a: "middle", s: 12, c: "var(--red)" }));
        P.draw(svg);
      } else {
        const vs = u.filter(v => isFinite(v) && Math.abs(v) < 1e6); let lo = Math.min(...vs, 0), hi = Math.max(...vs, 0); const pad = (hi - lo) * 0.12 + 1;
        const P = M.Plot({ x0: -1, x1: 16, y0: lo - pad, y1: hi + pad }).grid(1).axes(); u.forEach((v, n) => isFinite(v) && Math.abs(v) < 1e6 && P.pt(n, v, { r: 5.5, f: "var(--c)" })); P.draw(svg);
      }
      info.innerHTML = `<h3 class="sec">Ta suite</h3><div class="fm">${T(rel)}</div><div class="fm">${T(formula)}</div>` + kv([["Premiers termes", u.slice(0, 6).map(v => dec(v)).join(" ; ")], ["Sens de variation", varTxt], ["Limite", lim], [T("u_0+\\dots+u_{10}"), dec(sum)]]) +
        `<p class="small">${mode === "ag" ? "Dans la vue escalier, les termes se lisent sur l'axe des abscisses ; ils convergent vers l'intersection des deux droites quand |a| < 1." : "Chaque point a pour coordonnées (n ; uₙ). Une suite arithmétique donne des points alignés."}</p>`;
      M.math(info);
    };
    const r = String.raw;
    el.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; mode = b.dataset.m; el.querySelectorAll("[data-m]").forEach(x => x.setAttribute("aria-pressed", x === b)); ctrl(); draw(); });
    ctrl(); draw();
  };

  /* ---------- 3. Tangente et sécante ---------- */
  const FUN = { sq: ["x²", x => x * x, x => 2 * x, -3, 3], cu: ["x³ − 3x", x => x * x * x - 3 * x, x => 3 * x * x - 3, -2.5, 2.5], rt: ["√x", Math.sqrt, x => 0.5 / Math.sqrt(x), 0.25, 6], inv: ["1/x", x => 1 / x, x => -1 / (x * x), 0.3, 4], ex: ["eˣ", Math.exp, Math.exp, -2, 1.5] };
  L.tangent = function (el) {
    let k = "sq";
    const { svg, info } = shell(el, pills("f", Object.entries(FUN).map(([a, v]) => [a, v[0]]), k) + `<div id="tc" style="margin-top:8px"></div>`, { title: "Choisis la fonction, le point et l'écart h" });
    const ctrl = () => { const F = FUN[k]; $(el, "#tc").innerHTML = M.slider("ta", "a", F[3], F[4], 0.05, k === "rt" ? 1 : k === "inv" ? 1 : 1) + M.slider("th", "h", 0.02, 3, 0.01, 1.5) + '<p class="small">Fais tendre h vers 0 : la sécante (pointillés) se rapproche de la tangente.</p>'; bind($(el, "#tc"), draw); };
    const draw = () => {
      const F = FUN[k], f = F[1], d = F[2], a = val(el, "ta"), h = val(el, "th"); out(el, "ta", dec(a)); out(el, "th", dec(h));
      const fa = f(a), fb = f(a + h), tau = (fb - fa) / h, m = d(a), p = fa - m * a;
      const P = M.Plot({ x0: a - 4, x1: a + 4.5, y0: fa - 4.2, y1: fa + 4.2 }).grid(1, 1).axes();
      P.fn(f, { from: k === "rt" ? 0 : P.x0 }).line(tau, fa - tau * a, { c: "var(--amber)", dash: "7 6", w: 2.2 }).line(m, p, { c: "var(--red)", w: 2.6 })
        .pt(a, fa, { r: 7 }).pt(a + h, fb, { r: 6, f: "var(--amber)" }).txt(a, fa, "A", { dx: -18, dy: -8, c: "var(--red)" }).txt(a + h, fb, "B", { dx: 8, dy: -8, c: "var(--amber)" }).draw(svg);
      info.innerHTML = `<h3 class="sec">f(x) = ${F[0]}</h3>` + kv([["Point A", `(${dec(a)} ; ${dec(fa, 3)})`], ["Taux de variation τ(h)", dec(tau, 4)], ["Nombre dérivé f'(a)", dec(m, 4)], ["Écart τ(h) − f'(a)", dec(tau - m, 4)]]) +
        `<h3 class="sec" style="margin-top:14px">Tangente en A</h3><div class="fm">${T(String.raw`y=f'(a)(x-a)+f(a)`)}</div><div class="big">${T("y=" + M.txd(m, 3) + "x" + (p < 0 ? "" : "+") + M.txd(p, 3))}</div><p class="small">En rouge : la tangente. En orange : la sécante (AB), de pente τ(h).</p>`;
    };
    el.addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; k = b.dataset.f; el.querySelectorAll("[data-f]").forEach(x => x.setAttribute("aria-pressed", x === b)); ctrl(); draw(); });
    ctrl(); draw();
  };

  /* ---------- 4. f et f' ---------- */
  L.derivative = function (el) {
    const { svg, info } = shell(el, M.slider("da", "a", -2, 2, 0.25, 1) + M.slider("db", "b", -4, 4, 0.5, 0) + M.slider("dc", "c", -6, 6, 0.5, -3) + M.slider("dd", "d", -5, 5, 0.5, 1) +
      '<p class="small">f(x) = ax³ + bx² + cx + d. En bleu f, en orange f\'. Là où f\' est positive, f monte.</p>', { title: "Une fonction et sa dérivée" });
    const draw = () => {
      const a = val(el, "da"), b = val(el, "db"), c = val(el, "dc"), d = val(el, "dd");["da", "db", "dc", "dd"].forEach(i => out(el, i, fx(val(el, i))));
      const f = x => a * x ** 3 + b * x ** 2 + c * x + d, g = x => 3 * a * x * x + 2 * b * x + c;
      let z = []; if (a !== 0) { const D = 4 * b * b - 12 * a * c; if (D > 1e-12) z = [(-2 * b - Math.sqrt(D)) / (6 * a), (-2 * b + Math.sqrt(D)) / (6 * a)].sort((p, q) => p - q); else if (Math.abs(D) <= 1e-12) z = [-b / (3 * a)]; } else if (b !== 0) z = [-c / (2 * b)];
      const P = M.Plot({ x0: -5, x1: 5, y0: -8, y1: 8 }).grid(1, 1).axes().fn(g, { c: "var(--amber)", dash: "8 6", w: 2.6 }).fn(f);
      z.forEach(x => { P.pt(x, f(x), { r: 6 }).ring(x, 0, { c: "var(--amber)" }); }); P.draw(svg);
      const sg = x => g(x) > 1e-9 ? '<span class="pos">+</span>' : g(x) < -1e-9 ? '<span class="neg">−</span>' : "0";
      const pts = [-Infinity, ...z, Infinity]; let r1 = "<tr><td>x</td>", r2 = "<tr><td>f'(x)</td>", r3 = "<tr><td>f</td>";
      for (let i = 0; i < pts.length - 1; i++) { const mid = isFinite(pts[i]) && isFinite(pts[i + 1]) ? (pts[i] + pts[i + 1]) / 2 : isFinite(pts[i]) ? pts[i] + 1 : isFinite(pts[i + 1]) ? pts[i + 1] - 1 : 0;
        r1 += `<td>${i === 0 ? "−∞" : ex(pts[i])}</td><td></td>`; r2 += `<td>${i === 0 ? "" : "0"}</td><td>${sg(mid)}</td>`; r3 += `<td>${i === 0 ? "" : dec(f(pts[i]))}</td><td>${g(mid) > 0 ? "↗" : g(mid) < 0 ? "↘" : "→"}</td>`; }
      r1 += "<td>+∞</td></tr>"; r2 += "<td></td></tr>"; r3 += "<td></td></tr>";
      info.innerHTML = `<h3 class="sec">f(x) =</h3><div class="big">${T(poly([a, b, c, d]))}</div><div class="fm">${T("f'(x)=" + poly([3 * a, 2 * b, c]))}</div>` +
        kv([["f'(x) = 0 pour", z.length ? z.map(ex).join(" ; ") : "aucune valeur"], ["Extremums locaux", z.length === 2 ? z.map(x => (g(x - 0.01) > 0 ? "max " : "min ") + dec(f(x)) + " en " + ex(x)).join(" · ") : "aucun"]]) +
        `<h3 class="sec" style="margin-top:14px">Tableau de variation</h3><div class="scroll"><table class="sg">${r1}${r2}${r3}</table></div>`;
    };
    bind(el, draw); draw();
  };

  /* ---------- 5. Exponentielle ---------- */
  L.exp = function (el) {
    const { svg, info } = shell(el, M.slider("ek", "k", -2, 2, 0.1, 1) + M.slider("ea", "a", -2, 2, 0.1, 0) +
      `<h3 class="sec" style="margin:14px 0 6px">Vérifie la règle du produit</h3>` + M.slider("p1", "x", -2, 2, 0.5, 1) + M.slider("p2", "y", -2, 2, 0.5, 0.5), { title: "La fonction " + T("x\\mapsto\\mathrm e^{kx}") + " et sa tangente en " + T("a") });
    const draw = () => {
      const k = val(el, "ek"), a = val(el, "ea"), p1 = val(el, "p1"), p2 = val(el, "p2");["ek", "ea", "p1", "p2"].forEach(i => out(el, i, dec(val(el, i), 2)));
      const f = x => Math.exp(k * x), fa = f(a), m = k * fa;
      M.Plot({ x0: -4, x1: 4, y0: -1.5, y1: 7.5 }).grid(1, 1).axes().fn(Math.exp, { c: "var(--mute)", w: 1.6, dash: "4 5" }).fn(f).line(m, fa - m * a, { c: "var(--red)", w: 2.4 }).pt(a, fa, { r: 7 }).pt(0, 1, { r: 5, f: "var(--amber)" }).draw(svg);
      info.innerHTML = `<h3 class="sec">f(x) = e<sup>${dec(k, 1)}x</sup></h3>` + kv([["f(a)", dec(fa, 4)], ["f'(x)", T(M.txd(k, 1) + String.raw`\,\mathrm e^{${M.txd(k, 1)}x}`)], ["f'(a)", dec(m, 4)],
        ["Tangente en a", T("y=" + M.txd(m, 3) + "x" + (fa - m * a < 0 ? "" : "+") + M.txd(fa - m * a, 3))], ["Sens de variation", k > 0 ? "croissante" : k < 0 ? "décroissante" : "constante"]]) +
        `<h3 class="sec" style="margin-top:14px">Produit</h3><div class="fm">${T(String.raw`\mathrm e^{${M.txd(p1, 1)}}\times\mathrm e^{${M.txd(p2, 1)}}=${M.txd(Math.exp(p1) * Math.exp(p2), 4)}`)}</div><div class="fm">${T(String.raw`\mathrm e^{${M.txd(p1, 1)}+${M.txd(p2, 1)}}=\mathrm e^{${M.txd(p1 + p2, 1)}}=${M.txd(Math.exp(p1 + p2), 4)}`)}</div>
        <p class="small">En pointillés gris : eˣ. Le point orange ${T("(0\\,;\\,1)")} est commun à toutes les courbes ${T("y=\\mathrm e^{kx}")}.</p>`;
    };
    bind(el, draw); draw();
  };

  /* ---------- 6. Cercle trigonométrique ---------- */
  const EXC = { 0: ["1", "0"], 15: null, 30: ["\\frac{\\sqrt3}2", "\\frac12"], 45: ["\\frac{\\sqrt2}2", "\\frac{\\sqrt2}2"], 60: ["\\frac12", "\\frac{\\sqrt3}2"], 90: ["0", "1"] };
  function exactCS(deg) { // deg multiple de 15 dans ]-180;180]
    const d = ((deg % 360) + 360) % 360; const q = Math.floor(d / 90), r = d % 90; const base = r <= 90 ? r : 0;
    const look = (x) => { const e = EXC[x]; return e; };
    let c, s; const a = d;
    const ref = a <= 90 ? a : a <= 180 ? 180 - a : a <= 270 ? a - 180 : 360 - a; const e = look(ref); if (!e) return null;
    const sc = (a > 90 && a < 270) ? -1 : 1, ss = a > 180 ? -1 : 1;
    const sig = (v, sgn) => v === "0" ? "0" : (sgn < 0 ? "-" : "") + v; c = sig(e[0], sc); s = sig(e[1], ss); return [c, s];
  }
  L.circle = function (el) {
    const { svg, info } = shell(el, M.slider("tk", "θ", -24, 24, 1, 2) + `<p class="small" style="margin:0">Le curseur avance par pas de π/12 (15°). Tu peux aussi cliquer ou glisser sur le cercle.</p>
      <div style="margin-top:10px"><label class="small" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="as1"> Afficher −θ, π − θ et π + θ (angles associés)</label></div>`, { title: "Fais tourner le point M", sq: true });
    let free = null;
    const draw = () => {
      const k = val(el, "tk"); const th = free != null ? free : k * Math.PI / 12; out(el, "tk", free != null ? dec(th, 2) : M.fx(k / 12).replace("/", "π/").replace(/^(−?)1π/, "$1π").replace(/^0$/, "0") + (Number.isInteger(k / 12) && k ? "π" : ""));
      const c = Math.cos(th), s = Math.sin(th);
      const P = M.Plot({ x0: -1.6, x1: 1.6, y0: -1.6, y1: 1.6, W: 500, H: 500 }).grid(0.5, 0.5).axes(false);
      P.circ(0, 0, 1, { c: "var(--mute)", w: 2 });
      [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([x, y]) => P.pt(x, y, { r: 3.5, f: "var(--mute)", st: "none" }));
      // arc de 0 à θ
      let d = ""; const n = 80; for (let i = 0; i <= n; i++) { const t = th * i / n; d += (i ? "L" : "M") + P.X(0.28 * Math.cos(t)).toFixed(1) + " " + P.Y(0.28 * Math.sin(t)).toFixed(1); } P.raw(`<path d="${d}" fill="none" stroke="var(--amber)" stroke-width="3"/>`);
      if ($(el, "#as1").checked) [[-th, "−θ"], [Math.PI - th, "π−θ"], [Math.PI + th, "π+θ"]].forEach(([t, l]) => P.seg(0, 0, Math.cos(t), Math.sin(t), { c: "var(--mute)", w: 1.5, dash: "4 4" }).pt(Math.cos(t), Math.sin(t), { r: 5, f: "var(--mute)" }).txt(Math.cos(t), Math.sin(t), l, { dx: Math.cos(t) > 0 ? 8 : -40, dy: Math.sin(t) > 0 ? -8 : 18, s: 13, b: false }));
      P.seg(c, 0, c, s, { c: "var(--red)", dash: "5 5", w: 2 }).seg(0, s, c, s, { c: "var(--green)", dash: "5 5", w: 2 }).seg(0, 0, c, s, { c: "var(--c)", w: 3 })
        .seg(0, 0, c, 0, { c: "var(--red)", w: 5 }).seg(0, 0, 0, s, { c: "var(--green)", w: 5 }).pt(c, s, { r: 8, f: "var(--c)" }).txt(c, s, "M", { dx: c >= 0 ? 10 : -26, dy: s >= 0 ? -10 : 22 })
        .txt(c, 0, "cos", { dy: s >= 0 ? 20 : -10, a: "middle", c: "var(--red)", s: 13 }).txt(0, s, "sin", { dx: c >= 0 ? -36 : 8, c: "var(--green)", s: 13 }).draw(svg);
      let pm = ((th + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; if (pm <= -Math.PI + 1e-9) pm += 2 * Math.PI;
      const deg = Math.round(th * 180 / Math.PI), e = free == null ? exactCS(deg) : null;
      const pmk = Math.round(pm / Math.PI * 12);
      info.innerHTML = `<h3 class="sec">Angle θ</h3>` + kv([["En radians", free == null ? T(piK(k)) : dec(th, 3)], ["En degrés", deg + "°"], ["Mesure principale", free == null ? T(piK(pmk)) : dec(pm, 3)],
        ["cos θ", e ? T(e[0]) + " ≈ " + dec(c, 3) : dec(c, 3)], ["sin θ", e ? T(e[1]) + " ≈ " + dec(s, 3) : dec(s, 3)], ["cos²θ + sin²θ", dec(c * c + s * s, 3)]]) +
        `<p class="small">M a pour coordonnées (cos θ ; sin θ). En rouge le cosinus (abscisse), en vert le sinus (ordonnée).</p>`;
    };
    const piK = k => "\\displaystyle " + piK0(k); const piK0 = k => { if (k === 0) return "0"; const g = M.gcd(k, 12), a = k / g, b = 12 / g; const s = a < 0 ? "-" : ""; const A = Math.abs(a); return b === 1 ? s + (A === 1 ? "" : A) + "\\pi" : s + "\\frac{" + (A === 1 ? "" : A) + "\\pi}{" + b + "}"; };
    const pick = ev => { const r = svg.getBoundingClientRect(); const x = (ev.clientX - r.left) / r.width * 3.2 - 1.6, y = 1.6 - (ev.clientY - r.top) / r.height * 3.2; const t = Math.atan2(y, x); const kk = Math.round(t / (Math.PI / 12)); if (Math.abs(t - kk * Math.PI / 12) < 0.06) { free = null; $(el, "#tk").value = kk; } else free = t; draw(); };
    let drag = false; svg.addEventListener("pointerdown", e => { drag = true; svg.setPointerCapture(e.pointerId); pick(e); }); svg.addEventListener("pointermove", e => drag && pick(e)); svg.addEventListener("pointerup", () => drag = false);
    $(el, "#tk").addEventListener("input", () => { free = null; draw(); }); $(el, "#as1").addEventListener("input", draw); draw();
  };

  /* ---------- 7. Vecteurs et produit scalaire ---------- */
  L.vectors = function (el) {
    const { svg, info } = shell(el, M.slider("ux", T("x_{\\vec u}"), -5, 5, 0.5, 4) + M.slider("uy", T("y_{\\vec u}"), -5, 5, 0.5, 1) + M.slider("vx", T("x_{\\vec v}"), -5, 5, 0.5, 2) + M.slider("vy", T("y_{\\vec v}"), -5, 5, 0.5, 3), { title: "Deux vecteurs depuis l'origine", sq: true });
    const draw = () => {
      const ux = val(el, "ux"), uy = val(el, "uy"), vx = val(el, "vx"), vy = val(el, "vy");["ux", "uy", "vx", "vy"].forEach(i => out(el, i, fx(val(el, i))));
      const d = ux * vx + uy * vy, nu = Math.hypot(ux, uy), nv = Math.hypot(vx, vy), cs = nu && nv ? d / (nu * nv) : NaN, ang = Math.acos(Math.max(-1, Math.min(1, cs))) * 180 / Math.PI;
      const P = M.Plot({ x0: -6, x1: 6, y0: -6, y1: 6, W: 500, H: 500 }).grid(1, 1).axes();
      if (nu) { const k = d / (nu * nu), hx = k * ux, hy = k * uy; P.seg(-ux * 10, -uy * 10, ux * 10, uy * 10, { c: "var(--line)", w: 1.5 }).seg(vx, vy, hx, hy, { c: "var(--mute)", dash: "5 5", w: 2 }).seg(0, 0, hx, hy, { c: "var(--amber)", w: 7, op: 0.75 }).pt(hx, hy, { r: 5, f: "var(--amber)" }).txt(hx, hy, "H", { dx: 8, dy: 18, c: "var(--amber)" }); }
      P.arrow(0, 0, ux, uy, { c: "var(--c)" }).arrow(0, 0, vx, vy, { c: "var(--red)" }).txt(ux, uy, "u", { dx: 8, dy: -6, c: "var(--c)" }).txt(vx, vy, "v", { dx: 8, dy: -6, c: "var(--red)" }).draw(svg);
      info.innerHTML = `<h3 class="sec">Produit scalaire</h3><div class="fm">${T(String.raw`\vec u\cdot\vec v=xx'+yy'=${tx(ux)}\times${M.par(vx)}+${M.par(uy)}\times${M.par(vy)}=${tx(d)}`)}</div>` +
        kv([["‖u‖", dec(nu, 3)], ["‖v‖", dec(nv, 3)], ["cos(u, v)", isNaN(cs) ? "—" : dec(cs, 3)], ["Angle (u, v)", isNaN(cs) ? "—" : dec(ang, 1) + "°"], ["Orthogonaux ?", Math.abs(d) < 1e-9 ? '<b class="pos">oui</b>' : "non"], ["Angle", isNaN(cs) ? "—" : d > 1e-9 ? "aigu (produit > 0)" : d < -1e-9 ? "obtus (produit < 0)" : "droit"]]) +
        `<p class="small">En orange : la projection de v sur la droite de u. On a u·v = ± ‖u‖ × OH.</p>`;
    };
    bind(el, draw); draw();
  };

  /* ---------- 8. Droites et cercles ---------- */
  function lineEq(a, b, c) { let s = ""; const term = (k, v) => { if (!k) return; const sg = k < 0 ? "-" : (s ? "+" : ""); const A = Math.abs(k); s += sg + (v && A === 1 ? "" : M.tx(A)) + v; }; term(a, "x"); term(b, "y"); term(c, ""); return (s || "0") + "=0"; }
  L.lines = function (el) {
    const { svg, info } = shell(el, `<b class="small">Droite ax + by + c = 0</b>` + M.slider("la", "a", -4, 4, 0.5, 1) + M.slider("lb", "b", -4, 4, 0.5, -2) + M.slider("lc", "c", -8, 8, 0.5, 2) +
      `<b class="small">Cercle de centre Ω(α ; β) et de rayon r</b>` + M.slider("ca", "α", -5, 5, 0.5, 1) + M.slider("cb", "β", -5, 5, 0.5, 1) + M.slider("cr", "r", 0.5, 6, 0.5, 2.5), { title: "Une droite et un cercle", sq: true });
    const draw = () => {
      let a = val(el, "la"), b = val(el, "lb"); const c = val(el, "lc"), A = val(el, "ca"), B = val(el, "cb"), r = val(el, "cr");["la", "lb", "lc", "ca", "cb", "cr"].forEach(i => out(el, i, fx(val(el, i))));
      if (a === 0 && b === 0) { b = 1; }
      const P = M.Plot({ x0: -8, x1: 8, y0: -8, y1: 8, W: 500, H: 500 }).grid(1, 1).axes();
      P.circ(A, B, r, { c: "var(--green)" }).pt(A, B, { r: 5, f: "var(--green)" }).txt(A, B, "Ω", { dx: 8, dy: -8, c: "var(--green)" });
      if (b !== 0) P.line(-a / b, -c / b, { c: "var(--c)", w: 3 }); else P.vline(-c / a, { c: "var(--c)", w: 3 });
      // point de la droite le plus proche de l'origine, pour accrocher les vecteurs
      const k = -c / (a * a + b * b), x0 = a * k, y0 = b * k, nn = Math.hypot(a, b);
      P.arrow(x0, y0, x0 + a / nn * 2, y0 + b / nn * 2, { c: "var(--red)" }).arrow(x0, y0, x0 - b / nn * 2, y0 + a / nn * 2, { c: "var(--amber)" });
      const dist = Math.abs(a * A + b * B + c) / nn; const pos = Math.abs(dist - r) < 1e-9 ? "tangente au cercle" : dist < r ? "sécante : 2 points communs" : "extérieure : aucun point commun";
      // pied de la perpendiculaire depuis Ω
      const t = -(a * A + b * B + c) / (a * a + b * b), hx = A + a * t, hy = B + b * t; P.seg(A, B, hx, hy, { c: "var(--green)", dash: "4 4", w: 1.8 }).pt(hx, hy, { r: 4, f: "var(--green)" }).draw(svg);
      const dev = [1, 1, -2 * A, -2 * B, A * A + B * B - r * r];
      const red = b !== 0 ? "y=" + M.txd(-a / b, 3) + "x" + (-c / b < 0 ? "" : "+") + M.txd(-c / b, 3) : "x=" + M.txd(-c / a, 3);
      info.innerHTML = `<h3 class="sec">La droite</h3><div class="fm">${T(lineEq(a, b, c))}</div>` +
        kv([["Forme réduite", T(red)], ["Vecteur normal (rouge)", T(String.raw`\vec n(${M.tx(a)}\,;\,${M.tx(b)})`)], ["Vecteur directeur (orange)", T(String.raw`\vec u(${M.tx(-b)}\,;\,${M.tx(a)})`)]]) +
        `<h3 class="sec" style="margin-top:14px">Le cercle</h3><div class="fm">${T(String.raw`(x${A ? (A > 0 ? "-" : "+") + M.tx(Math.abs(A)) : ""})^2+(y${B ? (B > 0 ? "-" : "+") + M.tx(Math.abs(B)) : ""})^2=${M.tx(r * r)}`)}</div>` +
        `<div class="fm">${T(String.raw`x^2+y^2${dev[2] ? (dev[2] > 0 ? "+" : "") + M.tx(dev[2]) + "x" : ""}${dev[3] ? (dev[3] > 0 ? "+" : "") + M.tx(dev[3]) + "y" : ""}${dev[4] ? (dev[4] > 0 ? "+" : "") + M.tx(dev[4]) : ""}=0`)}</div>` +
        kv([["Distance de Ω à la droite", dec(dist, 3)], ["Position", pos]]);
    };
    bind(el, draw); draw();
  };

  /* ---------- 9. Arbre pondéré ---------- */
  L.tree = function (el) {
    el.innerHTML = `<div class="lab"><div class="stack"><div class="plot"><svg id="lp" role="img" aria-label="Arbre pondéré"></svg></div><div class="card"><h3 class="sec" style="margin-bottom:6px">Règle les probabilités</h3>${M.slider("pa", T("P(A)"), 0.05, 0.95, 0.05, 0.4) + M.slider("pab", T("P_A(B)"), 0, 1, 0.05, 0.7) + M.slider("pnb", T("P_{\\bar A}(B)"), 0, 1, 0.05, 0.2)}
      <div class="pills" style="margin-top:8px"><button type="button" data-v="0">Arbre direct</button><button type="button" data-v="1">Arbre inversé</button></div></div></div><div class="card" id="li"></div></div>`;
    const svg = $(el, "#lp"), info = $(el, "#li"); let inv = false;
    const node = (x, y, t, c) => `<g><circle cx="${x}" cy="${y}" r="21" fill="var(--paper)" stroke="${c || "var(--c)"}" stroke-width="2.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${t}</text></g>`;
    const br = (x1, y1, x2, y2, p) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mute)" stroke-width="2.4"/><rect x="${mx - 30}" y="${my - 14}" width="60" height="24" rx="7" fill="var(--paper)" stroke="var(--line)"/><text x="${mx}" y="${my + 4}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c)">${p}</text>`; };
    const draw = () => {
      const a = val(el, "pa"), pab = val(el, "pab"), pnb = val(el, "pnb");["pa", "pab", "pnb"].forEach(i => out(el, i, dec(val(el, i))));
      const AB = a * pab, AnB = a * (1 - pab), nAB = (1 - a) * pnb, nAnB = (1 - a) * (1 - pnb), B = AB + nAB;
      const lvl = inv ? [["B", B], ["B̄", 1 - B]] : [["A", a], ["Ā", 1 - a]];
      const sub = inv ? [[["A", B ? AB / B : 0, AB], ["Ā", B ? nAB / B : 0, nAB]], [["A", 1 - B ? AnB / (1 - B) : 0, AnB], ["Ā", 1 - B ? nAnB / (1 - B) : 0, nAnB]]]
        : [[["B", pab, AB], ["B̄", 1 - pab, AnB]], [["B", pnb, nAB], ["B̄", 1 - pnb, nAnB]]];
      let s = ""; const W = 600, x0 = 40, x1 = 250, x2 = 450;
      const ys = [110, 310], yl = [[50, 170], [250, 370]];
      lvl.forEach(([n, p], i) => { s += br(x0 + 21, 210, x1 - 21, ys[i], dec(p)); sub[i].forEach(([m, q, j], k) => { s += br(x1 + 21, ys[i], x2 - 21, yl[i][k], dec(q)); s += node(x2, yl[i][k], m, "var(--amber)") + `<text x="${x2 + 32}" y="${yl[i][k] + 5}" font-size="13.5" fill="var(--ink)">${n}∩${m} : ${dec(j, 4)}</text>`; }); s += node(x1, ys[i], n); });
      s += node(x0, 210, "Ω", "var(--mute)"); svg.setAttribute("viewBox", `0 0 ${W} 420`); svg.innerHTML = s;
      const indep = Math.abs(pab - pnb) < 1e-9;
      const N = 1000, t = [[AB, AnB], [nAB, nAnB]].map(r => r.map(v => Math.round(v * N)));
      info.innerHTML = `<h3 class="sec">Calculs</h3>` + kv([[T("P(A\\cap B)=P(A)\\times P_A(B)"), dec(AB, 4)], [T("P(B)") + " (probabilités totales)", dec(B, 4)], [T("P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}"), B ? dec(AB / B, 4) : "—"],
        [T("P(A\\cup B)"), dec(a + B - AB, 4)], ["A et B indépendants ?", indep ? '<b class="pos">oui : ' + T("P_A(B)=P_{\\bar A}(B)") + '</b>' : "non"]]) +
        `<h3 class="sec" style="margin-top:14px">Le même modèle en tableau (1 000 individus)</h3><table class="sg"><tr><th></th><th>B</th><th>B̄</th><th>Total</th></tr><tr><td>A</td><td>${t[0][0]}</td><td>${t[0][1]}</td><td>${t[0][0] + t[0][1]}</td></tr><tr><td>Ā</td><td>${t[1][0]}</td><td>${t[1][1]}</td><td>${t[1][0] + t[1][1]}</td></tr><tr><td>Total</td><td>${t[0][0] + t[1][0]}</td><td>${t[0][1] + t[1][1]}</td><td>${N}</td></tr></table>`;
      el.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "1") === inv));
    };
    el.addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (!b) return; inv = b.dataset.v === "1"; draw(); });
    bind(el, draw); draw();
  };

  /* ---------- 10. Loi de probabilité ---------- */
  L.law = function (el) {
    let X = [-1, 1, 5], Pp = [0.5, 0.3, 0.2];
    el.innerHTML = `<div class="lab"><div class="stack"><div class="plot"><svg id="lp" role="img" aria-label="Diagramme de la loi"></svg></div><div class="card"><h3 class="sec">Écris ta loi</h3><div class="scroll"><table class="sg" id="lt"></table></div>
      <div class="row" style="margin-top:10px"><button type="button" class="btn s" data-l="add">+ une valeur</button><button type="button" class="btn s" data-l="del">− une valeur</button><button type="button" class="btn s" data-l="ex">Exemple : jeu de dé</button></div>
      <h3 class="sec" style="margin:14px 0 4px">Transformation Y = aX + b</h3>${M.slider("ya", "a", -3, 3, 0.5, 2) + M.slider("yb", "b", -5, 5, 0.5, 1)}</div></div><div class="card" id="li"></div></div>`;
    const svg = $(el, "#lp"), info = $(el, "#li");
    const table = () => { $(el, "#lt").innerHTML = `<tr><td>xᵢ</td>${X.map((x, i) => `<td><input data-x="${i}" value="${x}" inputmode="decimal" style="width:64px;min-height:38px;text-align:center;border:1px solid var(--line);border-radius:8px;background:var(--bg)"></td>`).join("")}</tr><tr><td>pᵢ</td>${Pp.map((p, i) => `<td><input data-q="${i}" value="${p}" inputmode="decimal" style="width:64px;min-height:38px;text-align:center;border:1px solid var(--line);border-radius:8px;background:var(--bg)"></td>`).join("")}</tr>`; };
    const num = v => { try { return M.evalExpr(v); } catch (e) { return NaN; } };
    const draw = () => {
      const a = val(el, "ya"), b = val(el, "yb"); out(el, "ya", fx(a)); out(el, "yb", fx(b));
      const sum = Pp.reduce((s, p) => s + p, 0), ok = Pp.every(p => p >= 0 && p <= 1) && Math.abs(sum - 1) < 1e-9 && X.every(isFinite);
      const E = X.reduce((s, x, i) => s + x * Pp[i], 0), E2 = X.reduce((s, x, i) => s + x * x * Pp[i], 0), V = E2 - E * E;
      const lo = Math.min(...X, 0) - 1, hi = Math.max(...X, 0) + 1, P = M.Plot({ x0: lo, x1: hi, y0: -0.08, y1: Math.max(0.6, ...Pp) + 0.1 }).grid(undefined, 0.1).axes();
      X.forEach((x, i) => { if (!isFinite(x) || !isFinite(Pp[i])) return; const w = (hi - lo) / 40; P.raw(`<rect x="${P.X(x - w)}" y="${P.Y(Math.max(0, Pp[i]))}" width="${P.X(x + w) - P.X(x - w)}" height="${Math.abs(P.Y(0) - P.Y(Pp[i]))}" fill="var(--c)" rx="3"/>`); });
      if (ok) P.vline(E, { c: "var(--red)", dash: "6 5", w: 2 }).txt(E, Math.max(...Pp) + 0.05, "E(X)", { a: "middle", c: "var(--red)", s: 13 });
      P.draw(svg);
      info.innerHTML = (ok ? `<div class="fb ok">C'est bien une loi de probabilité : <span>somme = 1</span></div>` : `<div class="fb ko">Pas une loi valide : <span>somme des pᵢ = ${dec(sum, 4)}${Pp.some(p => p < 0 || p > 1) ? ", une probabilité sort de [0 ; 1]" : ""}</span></div>`) +
        kv([["E(X)", dec(E, 4)], ["E(X²)", dec(E2, 4)], ["V(X) = E(X²) − E(X)²", dec(V, 4)], ["σ(X)", V >= 0 ? dec(Math.sqrt(V), 4) : "—"]]) +
        `<h3 class="sec" style="margin-top:14px">Y = ${fx(a)}X ${b < 0 ? "−" : "+"} ${fx(Math.abs(b))}</h3>` + kv([["E(Y) = aE(X) + b", dec(a * E + b, 4)], ["V(Y) = a²V(X)", dec(a * a * V, 4)], ["σ(Y) = |a|σ(X)", V >= 0 ? dec(Math.abs(a) * Math.sqrt(V), 4) : "—"]]) +
        `<p class="small">Tu peux écrire des fractions dans les cases (1/6). La ligne rouge marque l'espérance.</p>`;
    };
    el.addEventListener("input", e => { const t = e.target; if (t.dataset.x != null) { X[+t.dataset.x] = num(t.value); draw(); } else if (t.dataset.q != null) { Pp[+t.dataset.q] = num(t.value); draw(); } });
    el.addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b) return; const k = b.dataset.l;
      if (k === "add" && X.length < 7) { X.push(Math.max(...X.filter(isFinite)) + 1); Pp.push(0); } if (k === "del" && X.length > 2) { X.pop(); Pp.pop(); } if (k === "ex") { X = [-1, 1, 5]; Pp = [1 / 2, 1 / 3, 1 / 6]; }
      table(); if (k === "ex") el.querySelectorAll("[data-q]").forEach((inp, i) => inp.value = ["1/2", "1/3", "1/6"][i]); draw(); });
    el.querySelectorAll("input[type=range]").forEach(i => i.addEventListener("input", draw));
    table(); draw();
  };

  window.LABS = L;
})();
