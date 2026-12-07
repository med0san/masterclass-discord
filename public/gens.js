/* Générateurs d'exercices infinis (par chapitre) et coach d'automatismes.
   Chaque générateur renvoie { tex?, ask, ans?, ord?, none?, qcm?, s[], u?, tol? } ; dans un QCM, la bonne réponse est qcm[0]. */
(function () {
  const { rnd, nz, pick, tx, poly, shift, fx, gcd } = M;
  const R = String.raw;
  const G = {};
  const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : (p < 0 ? "-" : "") + R`\frac{${Math.abs(p)}}{${q}}`; };
  const dec = (x, d = 2) => (+x.toFixed(d)).toString().replace(".", "{,}");
  const sq = v => v < 0 ? "(" + v + ")" : String(v);
  const piFrac = (k, n) => { const g = gcd(k, n); k /= g; n /= g; if (k === 0) return "0"; const s = k < 0 ? "-" : ""; const a = Math.abs(k); return s + (n === 1 ? (a === 1 ? R`\pi` : a + R`\pi`) : R`\frac{${a === 1 ? "" : a}\pi}{${n}}`); };

  /* ====================== SECOND DEGRÉ ====================== */
  G.second = {
    eq: { label: "Équations", gen() {
      const k = Math.random();
      if (k < 0.15) { const b = 2 * nz(-4, 4), m = rnd(1, 6), c = b * b / 4 + m, D = b * b - 4 * c;
        return { tex: poly([1, b, c]) + "=0", ask: "Résous l'équation (tape « aucune » s'il n'y a pas de solution).", none: true, ans: [], s: [R`$\Delta=${sq(b)}^2-4\times1\times${sq(c)}=${D}<0$.`, R`Aucune solution réelle : $S=\varnothing$.`] }; }
      const a = pick([1, 1, 1, 2, -1, 3, -2]), r1 = rnd(-6, 6), r2 = k < 0.3 ? r1 : rnd(-6, 6), b = -a * (r1 + r2), c = a * r1 * r2, D = b * b - 4 * a * c;
      const s = [R`$a=${a}$, $b=${b}$, $c=${c}$.`, R`$\Delta=${sq(b)}^2-4\times${sq(a)}\times${sq(c)}=${D}$.`];
      if (D === 0) s.push(R`$\Delta=0$ : solution double $x_0=-\dfrac{b}{2a}=${r1}$.`);
      else s.push(R`$\sqrt\Delta=${Math.sqrt(D)}$ : $x=\dfrac{${-b}\pm${Math.sqrt(D)}}{${2 * a}}$, soit $${Math.min(r1, r2)}$ et $${Math.max(r1, r2)}$.`);
      return { tex: poly([a, b, c]) + "=0", ask: "Résous l'équation. Sépare les solutions par « ; ».", ans: D === 0 ? [r1] : [r1, r2], s };
    } },
    ca: { label: "Forme canonique", gen() {
      const a = pick([1, 2, -1, 3, -2]), al = rnd(-5, 5), be = rnd(-9, 9), b = -2 * a * al, c = a * al * al + be;
      return { tex: "P(x)=" + poly([a, b, c]), ask: R`Donne $\alpha$ puis $\beta$ tels que $P(x)=a(x-\alpha)^2+\beta$.`, ans: [al, be], ord: 1, u: "α ; β",
        s: [R`$\alpha=-\dfrac{b}{2a}=-\dfrac{${b}}{${2 * a}}=${al}$.`, R`$\beta=P(${al})=${be}$.`, R`$P(x)=${a === 1 ? "" : a === -1 ? "-" : a}${shift(al)}^2${be ? (be > 0 ? "+" : "") + be : ""}$.`] };
    } },
    ex: { label: "Extremum", gen() {
      const a = pick([1, 2, -1, -2, -3]), al = rnd(-5, 5), be = rnd(-12, 12), b = -2 * a * al, c = a * al * al + be;
      return { tex: "f(x)=" + poly([a, b, c]), ask: `$f$ admet un ${a > 0 ? "minimum" : "maximum"}. Donne l'abscisse où il est atteint, puis sa valeur.`, ans: [al, be], ord: 1, u: "x ; valeur",
        s: [`$a=${a}$ : ${a > 0 ? "minimum" : "maximum"}.`, R`$\alpha=-\dfrac{b}{2a}=${al}$.`, `$f(${al})=${be}$.`] };
    } },
    in: { label: "Inéquations", gen() {
      const a = pick([1, 1, -1, 2, -2]), r1 = rnd(-6, 5), r2 = rnd(r1 + 1, 7), b = -a * (r1 + r2), c = a * r1 * r2, op = pick(["<", ">", R`\leq`, R`\geq`]);
      const pos = op === ">" || op === R`\geq`, large = op.includes("q"), inside = (a > 0) !== pos, o1 = large ? "[" : "]", o2 = large ? "]" : "[";
      const opts = [R`]${r1}\,;\,${r2}[`, R`[${r1}\,;\,${r2}]`, R`]-\infty\,;\,${r1}[\,\cup\,]${r2}\,;\,+\infty[`, R`]-\infty\,;\,${r1}]\,\cup\,[${r2}\,;\,+\infty[`];
      const good = inside ? R`${o1}${r1}\,;\,${r2}${o2}` : R`]-\infty\,;\,${r1}${o2}\,\cup\,${o1}${r2}\,;\,+\infty[`;
      const q = [good, ...opts.filter(o => o !== good)].map(o => "$" + o + "$");
      return { tex: poly([a, b, c]) + op + "0", ask: "Quel est l'ensemble des solutions ?", qcm: q,
        s: [`Racines : $${r1}$ et $${r2}$.`, R`$a=${a}$ : signe de $a$ à l'extérieur des racines, de $-a$ entre.`, `Donc $S=${good}$.`] };
    } },
    sp: { label: "Somme et produit", gen() {
      const r1 = nz(-6, 6), r2 = nz(-9, 9), b = -(r1 + r2), c = r1 * r2;
      return { tex: poly([1, b, c]) + "=0", ask: `$${r1}$ est solution. Trouve l'autre solution sans $\\Delta$.`, ans: [r2],
        s: [R`Produit des racines : $x_1x_2=\dfrac ca=${c}$.`, R`$x_2=\dfrac{${c}}{${r1}}=${r2}$.`, R`Contrôle : $x_1+x_2=${r1 + r2}=-\dfrac ba$.`] };
    } }
  };

  /* ====================== SUITES (généralités) ====================== */
  G.suitesgen = {
    expl: { label: "Terme explicite", gen() {
      const a = nz(-3, 3), b = rnd(-6, 6), c = rnd(-9, 9), k = rnd(2, 10), v = a * k * k + b * k + c;
      return { tex: "u_n=" + poly([a, b, c], "n"), ask: `Calcule $u_{${k}}$.`, ans: [v], s: [`On remplace $n$ par $${k}$.`, `$u_{${k}}=${a}\\times${k}^2${b < 0 ? "" : "+"}${b}\\times${k}${c < 0 ? "" : "+"}${c}=${v}$.`] };
    } },
    rec: { label: "Terme récurrent", gen() {
      const a = pick([2, 3, -1, 2, 0.5]), b = rnd(-4, 4), u0 = rnd(-3, 6); const t = [u0]; for (let i = 0; i < 3; i++) t.push(a * t[i] + b);
      return { tex: R`u_0=${u0},\quad u_{n+1}=${a === 0.5 ? R`\tfrac12` : a === -1 ? "-" : a}u_n${b ? (b > 0 ? "+" : "") + b : ""}`, ask: "Calcule $u_3$.", ans: [t[3]],
        s: [`$u_1=${dec(t[1])}$.`, `$u_2=${dec(t[2])}$.`, `$u_3=${dec(t[3])}$.`] };
    } },
    var: { label: "Sens de variation", gen() {
      const k = rnd(1, 9), sg = pick([1, -1]), c = rnd(1, 5);
      const tex = R`u_{n+1}=u_n${sg > 0 ? "+" : "-"}(n^2+${c})`;
      return { tex, ask: "Quel est le sens de variation de $(u_n)$ ?", qcm: [sg > 0 ? "strictement croissante" : "strictement décroissante", sg > 0 ? "strictement décroissante" : "strictement croissante", "constante", "on ne peut pas savoir sans $u_0$"],
        s: [R`$u_{n+1}-u_n=${sg > 0 ? "" : "-"}(n^2+${c})$.`, `Ce nombre est ${sg > 0 ? "strictement positif" : "strictement négatif"} pour tout $n$.`, `$(u_n)$ est ${sg > 0 ? "strictement croissante" : "strictement décroissante"}.`] };
    } },
    seuil: { label: "Seuil", gen() {
      const a = rnd(2, 9), b = rnd(-10, 20), S = rnd(50, 300); const n = Math.floor((S - b) / a) + 1;
      return { tex: R`u_n=${a}n${b ? (b > 0 ? "+" : "") + b : ""}`, ask: `Plus petit entier $n$ tel que $u_n>${S}$ ?`, ans: [n],
        s: [R`$${a}n${b >= 0 ? "+" : ""}${b}>${S}\iff n>\dfrac{${S - b}}{${a}}\approx${dec((S - b) / a)}$.`, `Vérification : $u_{${n - 1}}=${a * (n - 1) + b}\\leq${S}$ et $u_{${n}}=${a * n + b}>${S}$.`, `Réponse : $n=${n}$.`] };
    } },
    algo: { label: "Algorithme", gen() {
      const u0 = rnd(1, 9), a = pick([2, 3, -1]), b = rnd(-3, 3), k = rnd(2, 4); let u = u0; const tr = []; for (let i = 0; i < k; i++) { u = a * u + b; tr.push(u); }
      const code = "```\nu = " + u0 + "\nfor i in range(" + k + "):\n    u = " + a + "*u " + (b < 0 ? "- " + (-b) : "+ " + b) + "\nprint(u)\n```";
      return { ask: "Qu'affiche ce programme ?\n" + code, ans: [u], s: [`La boucle fait ${k} tours.`, "Valeurs successives : $" + tr.join("$, $") + "$.", `Le programme affiche $${u}$.`] };
    } }
  };

  /* ====================== SUITES ARITHM. ET GÉOM. ====================== */
  G.suitesag = {
    ar: { label: "Terme arithmétique", gen() {
      const u0 = rnd(-10, 20), r = nz(-6, 6), n = rnd(5, 40);
      return { tex: R`u_0=${u0},\ r=${r}`, ask: `$(u_n)$ est arithmétique. Calcule $u_{${n}}$.`, ans: [u0 + n * r], s: [R`$u_n=u_0+nr$.`, `$u_{${n}}=${u0}${r < 0 ? "" : "+"}${n}\\times${sq(r)}=${u0 + n * r}$.`] };
    } },
    ge: { label: "Terme géométrique", gen() {
      const u0 = pick([1, 2, 3, 5, -2, 4]), q = pick([2, 3, -2, 0.5]), n = rnd(3, 6), v = u0 * Math.pow(q, n);
      return { tex: R`u_0=${u0},\ q=${q === 0.5 ? R`\tfrac12` : q}`, ask: `$(u_n)$ est géométrique. Calcule $u_{${n}}$.`, ans: [v], s: [R`$u_n=u_0\times q^n$.`, `$u_{${n}}=${u0}\\times${q === 0.5 ? R`\left(\tfrac12\right)` : sq(q)}^{${n}}=${dec(v, 6)}$.`] };
    } },
    sa: { label: "Somme arithmétique", gen() {
      const u0 = rnd(-5, 10), r = rnd(1, 6), n = rnd(9, 30), last = u0 + n * r, S = (n + 1) * (u0 + last) / 2;
      return { tex: R`u_n=${u0}+${r}n`, ask: `Calcule $u_0+u_1+\\dots+u_{${n}}$.`, ans: [S], s: [`Nombre de termes : $${n + 1}$.`, `$u_0=${u0}$ et $u_{${n}}=${last}$.`, R`$S=${n + 1}\times\dfrac{${u0}+${last}}{2}=${S}$.`] };
    } },
    sg: { label: "Somme géométrique", gen() {
      const u0 = rnd(1, 5), q = pick([2, 3]), N = rnd(4, 7), S = u0 * (Math.pow(q, N) - 1) / (q - 1);
      return { tex: R`u_0=${u0},\ q=${q}`, ask: `$(u_n)$ géométrique. Calcule la somme des $${N}$ premiers termes $u_0+\\dots+u_{${N - 1}}$.`, ans: [S],
        s: [`Nombre de termes : $${N}$.`, R`$S=u_0\times\dfrac{q^{${N}}-1}{q-1}=${u0}\times\dfrac{${Math.pow(q, N)}-1}{${q - 1}}$.`, `$S=${S}$.`] };
    } },
    rai: { label: "Raison par deux termes", gen() {
      const u0 = rnd(-10, 10), r = nz(-5, 5), p = rnd(1, 4), k = p + rnd(2, 6);
      return { ask: `$(u_n)$ est arithmétique avec $u_{${p}}=${u0 + p * r}$ et $u_{${k}}=${u0 + k * r}$. Donne la raison $r$, puis $u_0$.`, ans: [r, u0], ord: 1, u: "r ; u₀",
        s: [R`$u_{${k}}-u_{${p}}=(${k}-${p})r$, donc $${k - p}r=${(k - p) * r}$.`, `$r=${r}$.`, `$u_0=u_{${p}}-${p}r=${u0}$.`] };
    } },
    lim: { label: "Limite géométrique", gen() {
      const q = pick([0.5, 0.9, 1.2, 3, -0.5, -2, 0.25]), u0 = pick([2, 5, -3]);
      const L = Math.abs(q) < 1 ? "0" : q > 1 ? (u0 > 0 ? R`+\infty` : R`-\infty`) : "pas de limite";
      const opts = ["$0$", R`$+\infty$`, R`$-\infty$`, "pas de limite"]; const good = L === "pas de limite" ? L : "$" + L + "$";
      return { tex: R`u_n=${u0}\times${q < 0 ? "(" + dec(q) + ")" : dec(q)}^n`, ask: "Limite de $(u_n)$ ?", qcm: [good, ...opts.filter(o => o !== good)],
        s: [Math.abs(q) < 1 ? R`$-1<q<1$ donc $q^n\to0$.` : q > 1 ? R`$q>1$ donc $q^n\to+\infty$, multiplié par $u_0$.` : R`$q\leq-1$ : les termes alternent sans se stabiliser.`, `Limite : ${good}.`] };
    } }
  };

  /* ====================== DÉRIVATION LOCALE ====================== */
  G.derloc = {
    nd: { label: "Nombre dérivé", gen() {
      const a = nz(-3, 3), b = rnd(-6, 6), c = rnd(-5, 5), x0 = rnd(-4, 4);
      return { tex: "f(x)=" + poly([a, b, c]), ask: `Calcule $f'(${x0})$.`, ans: [2 * a * x0 + b], s: [R`$f'(x)=${2 * a}x${b < 0 ? "" : "+"}${b}$ (ou par la limite du taux de variation).`, `$f'(${x0})=${2 * a * x0 + b}$.`] };
    } },
    tg: { label: "Tangente", gen() {
      const a = nz(-2, 2), b = rnd(-5, 5), c = rnd(-5, 5), x0 = rnd(-3, 3), y0 = a * x0 * x0 + b * x0 + c, m = 2 * a * x0 + b, p = y0 - m * x0;
      return { tex: "f(x)=" + poly([a, b, c]), ask: `Tangente au point d'abscisse $${x0}$ : $y=mx+p$. Donne $m$ puis $p$.`, ans: [m, p], ord: 1, u: "m ; p",
        s: [`$f(${x0})=${y0}$ et $f'(${x0})=${m}$.`, R`$y=${m}(x-${sq(x0)})+${sq(y0)}$.`, `$y=${m}x${p < 0 ? "" : "+"}${p}$.`] };
    } },
    lec: { label: "Lecture de pente", gen() {
      const xa = rnd(-4, 2), ya = rnd(-4, 4), dx = pick([1, 2, 3, 4]), m = pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3]), xb = xa + dx, yb = ya + m * dx;
      return { ask: `La tangente en $A(${xa}\\,;\\,${ya})$ passe par $B(${xb}\\,;\\,${dec(yb)})$. Que vaut le nombre dérivé en $${xa}$ ?`, ans: [m],
        s: [R`$f'(${xa})=\dfrac{y_B-y_A}{x_B-x_A}$.`, R`$=\dfrac{${dec(yb)}-${sq(ya)}}{${dx}}=${dec(m)}$.`] };
    } }
  };

  /* ====================== DÉRIVATION GLOBALE ====================== */
  G.derglob = {
    poly: { label: "Dérivée de polynôme", gen() {
      const a = nz(-3, 3), b = rnd(-4, 4), c = rnd(-6, 6), d = rnd(-5, 5), x0 = rnd(-3, 3);
      return { tex: "f(x)=" + poly([a, b, c, d]), ask: `Calcule $f'(${x0})$.`, ans: [3 * a * x0 * x0 + 2 * b * x0 + c], s: [`$f'(x)=${poly([3 * a, 2 * b, c])}$.`, `$f'(${x0})=${3 * a * x0 * x0 + 2 * b * x0 + c}$.`] };
    } },
    quo: { label: "Dérivée de quotient", gen() {
      let a, b, c, d; do { a = nz(-4, 4); b = rnd(-5, 5); c = 1; d = nz(-4, 4); } while (a * d - b * c === 0);
      let x0; do x0 = rnd(-3, 3); while (c * x0 + d === 0);
      const v = (a * d - b * c) / Math.pow(c * x0 + d, 2);
      return { tex: R`f(x)=\dfrac{${poly([a, b])}}{${poly([c, d])}}`, ask: `Calcule $f'(${x0})$ (fraction acceptée).`, ans: [v],
        s: [R`$f'(x)=\dfrac{${a}(${poly([c, d])})-(${poly([a, b])})\times${c}}{(${poly([c, d])})^2}=\dfrac{${a * d - b * c}}{(${poly([c, d])})^2}$.`, R`$f'(${x0})=\dfrac{${a * d - b * c}}{${Math.pow(c * x0 + d, 2)}}=${frac(a * d - b * c, Math.pow(c * x0 + d, 2))}$.`] };
    } },
    ext: { label: "Extremums", gen() {
      const k = rnd(1, 3), c = rnd(-6, 6), sgn = pick([1, -1]);
      return { tex: "f(x)=" + poly([1, 0, -3 * k * k, c]), ask: `Donne la valeur du ${sgn > 0 ? "maximum" : "minimum"} local de $f$.`, ans: [sgn > 0 ? 2 * k * k * k + c : -2 * k * k * k + c],
        s: [R`$f'(x)=3x^2-${3 * k * k}=3(x-${k})(x+${k})$ : signe $+$, $-$, $+$.`, `Maximum local en $x=${-k}$, minimum local en $x=${k}$.`, sgn > 0 ? `$f(${-k})=${2 * k * k * k + c}$.` : `$f(${k})=${-2 * k * k * k + c}$.`] };
    } },
    form: { label: "Formules (QCM)", gen() {
      const L = [[R`(x^5)'`, "$5x^4$", "$x^4$", "$5x^5$", "$4x^5$"], [R`\left(\frac1x\right)'`, R`$-\dfrac{1}{x^2}$`, R`$\dfrac1{x^2}$`, R`$-\dfrac1x$`, R`$\ln x$`],
        [R`(\sqrt x)'`, R`$\dfrac{1}{2\sqrt x}$`, R`$\dfrac{1}{\sqrt x}$`, R`$2\sqrt x$`, R`$\dfrac{\sqrt x}{2}$`], [R`\left((2x+1)^3\right)'`, "$6(2x+1)^2$", "$3(2x+1)^2$", "$6(2x+1)^3$", "$2(2x+1)^2$"],
        [R`(x\sqrt x)'`, R`$\dfrac32\sqrt x$`, R`$\dfrac{1}{2\sqrt x}$`, R`$\sqrt x$`, R`$x$`], [R`\left(\frac{1}{x^2+1}\right)'`, R`$-\dfrac{2x}{(x^2+1)^2}$`, R`$\dfrac{2x}{(x^2+1)^2}$`, R`$-\dfrac{1}{(x^2+1)^2}$`, R`$\dfrac{1}{2x}$`]];
      const l = pick(L); return { tex: l[0] + "=\\ ?", ask: "Choisis la bonne dérivée.", qcm: l.slice(1), s: ["Formule : " + l[1] + "."] };
    } }
  };

  /* ====================== EXPONENTIELLE ====================== */
  G.exp = {
    simp: { label: "Simplifier", gen() {
      const a = nz(-3, 3), b = rnd(-4, 4), c = nz(-3, 3), d = rnd(-4, 4), e = nz(-2, 3), f = rnd(-3, 3);
      const p = a + c - e, q = b + d - f;
      return { tex: R`A=\dfrac{\mathrm e^{${poly([a, b])}}\times\mathrm e^{${poly([c, d])}}}{\mathrm e^{${poly([e, f])}}}`, ask: R`$A=\mathrm e^{px+q}$ : donne $p$ puis $q$.`, ans: [p, q], ord: 1, u: "p ; q",
        s: [R`On additionne les exposants du numérateur et on soustrait celui du dénominateur.`, `$p=${a}${c < 0 ? "" : "+"}${c}-${sq(e)}=${p}$ ; $q=${b}${d < 0 ? "" : "+"}${d}-${sq(f)}=${q}$.`] };
    } },
    eq: { label: "Équation", gen() {
      let a, c; do { a = nz(-4, 5); c = nz(-4, 5); } while (a === c); const x = rnd(-5, 5), b = rnd(-6, 6), d = (a - c) * x + b;
      return { tex: R`\mathrm e^{${poly([a, b])}}=\mathrm e^{${poly([c, d])}}`, ask: "Résous l'équation.", ans: [x], s: [R`$\mathrm e^A=\mathrm e^B\iff A=B$.`, `$${poly([a, b])}=${poly([c, d])}\\iff ${a - c}x=${d - b}$.`, `$x=${x}$.`] };
    } },
    der: { label: "Dérivée en 0", gen() {
      const a = nz(-4, 4), b = rnd(-5, 5), k = pick([1, 2, -1, 3]);
      return { tex: R`f(x)=(${poly([a, b])})\,\mathrm e^{${k === 1 ? "" : k === -1 ? "-" : k}x}`, ask: "Calcule $f'(0)$.", ans: [a + k * b],
        s: [R`$f'(x)=${a}\,\mathrm e^{${k === 1 ? "" : k === -1 ? "-" : k}x}+(${poly([a, b])})\times${sq(k)}\,\mathrm e^{${k === 1 ? "" : k === -1 ? "-" : k}x}$.`, R`$f'(0)=${a}+${sq(b)}\times${sq(k)}=${a + k * b}$ (car $\mathrm e^0=1$).`] };
    } },
    ineq: { label: "Inéquation (QCM)", gen() {
      const a = pick([1, 2, 3, -1, -2]), b = rnd(-6, 6), c = rnd(-6, 6), x0 = (c - b) / a;
      const good = a > 0 ? R`$x<${tx(x0)}$` : R`$x>${tx(x0)}$`, bad = a > 0 ? R`$x>${tx(x0)}$` : R`$x<${tx(x0)}$`;
      const rhs = c === 0 ? "1" : c === 1 ? R`\mathrm e` : R`\mathrm e^{${c}}`;
      return { tex: R`\mathrm e^{${poly([a, b])}}<${rhs}`, ask: "Ensemble des solutions ?", qcm: [good, bad, R`$x<${tx(c - b)}$`, "aucune solution"].filter((v, i, s) => s.indexOf(v) === i).slice(0, 4),
        s: [(c === 0 ? R`$1=\mathrm e^0$ et ` : c === 1 ? R`$\mathrm e=\mathrm e^1$ et ` : "") + R`$\exp$ est strictement croissante : $${poly([a, b])}<${c}$.`, a > 0 ? `On divise par $${a}>0$ : ${good}.` : `On divise par $${a}<0$ : le sens change, ${good}.`] };
    } }
  };

  /* ====================== TRIGONOMÉTRIE ====================== */
  const RA = [[0, 1], [1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [-1, 6], [-1, 4], [-1, 3], [-1, 2], [-2, 3], [-3, 4], [-5, 6]];
  const exactCos = { 0: "1", 30: R`\frac{\sqrt3}2`, 45: R`\frac{\sqrt2}2`, 60: R`\frac12`, 90: "0", 120: R`-\frac12`, 135: R`-\frac{\sqrt2}2`, 150: R`-\frac{\sqrt3}2`, 180: "-1" };
  G.trigo = {
    d2r: { label: "Degrés → radians", gen() {
      const d = pick([15, 30, 36, 45, 60, 72, 75, 90, 105, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]);
      return { ask: `Convertis $${d}°$ en radians (écris par exemple 3pi/4).`, ans: [d * Math.PI / 180], u: "rad", s: [R`$${d}\times\dfrac{\pi}{180}=${piFrac(d, 180)}$.`] };
    } },
    r2d: { label: "Radians → degrés", gen() {
      const [k, n] = pick([[1, 6], [1, 4], [1, 3], [2, 3], [3, 4], [5, 6], [7, 6], [5, 4], [5, 3], [7, 12], [5, 12], [11, 6]]);
      return { ask: `Convertis $${piFrac(k, n)}$ en degrés.`, ans: [180 * k / n], u: "°", s: [R`$${piFrac(k, n)}\times\dfrac{180}{\pi}=${180 * k / n}°$.`] };
    } },
    mp: { label: "Mesure principale", gen() {
      const n = pick([2, 3, 4, 6]); let k; do k = nz(-40, 40); while (Math.abs(k / n) < 1.2);
      let r = k % (2 * n); if (r > n) r -= 2 * n; if (r <= -n) r += 2 * n; const t = (k - r) / (2 * n);
      return { ask: `Mesure principale de $${piFrac(k, n)}$ ? (écris par exemple -pi/3)`, ans: [r * Math.PI / n], u: "rad",
        s: [`On ${t > 0 ? "retire" : "ajoute"} $${Math.abs(t) * 2}\\pi$ (soit $${Math.abs(t)}$ tour${Math.abs(t) > 1 ? "s" : ""}).`, `$${piFrac(k, n)}${t > 0 ? "-" : "+"}${Math.abs(2 * t)}\\pi=${piFrac(r, n)}$, qui est dans $]-\\pi\\,;\\,\\pi]$.`] };
    } },
    val: { label: "Valeurs exactes", gen() {
      const [k, n] = pick(RA), f = pick(["cos", "sin"]), F = "\\" + f, x = k * Math.PI / n, v = Math.round((f === "cos" ? Math.cos(x) : Math.sin(x)) * 1e9) / 1e9;
      return { ask: R`Calcule $${F}\left(${piFrac(k, n)}\right)$ (écris par exemple √3/2 ou -1/2).`, ans: [v],
        s: ["Place l'angle sur le cercle trigonométrique et repère le quart (signe).", R`$${F}\left(${piFrac(k, n)}\right)=${trigEx(v)}$.`] };
    } },
    eqc: { label: "Équations cos/sin", gen() {
      let f = pick(["cos", "sin"]), sols, v;
      if (f === "cos") { const [k, n] = pick([[1, 6], [1, 4], [1, 3], [2, 3], [3, 4], [5, 6]]); const a = k * Math.PI / n; sols = [-a, a]; v = Math.cos(a); }
      else { const [k, n] = pick([[1, 6], [1, 4], [1, 3]]); const a = k * Math.PI / n, s = pick([1, -1]); sols = s > 0 ? [a, Math.PI - a] : [-a, -Math.PI + a]; v = s * Math.sin(a); }
      return { tex: "\\" + f + R`\,x=${trigEx(v)}`, ask: R`Résous dans $]-\pi\,;\,\pi]$. Sépare les solutions par « ; » (ex : -pi/3 ; pi/3).`, ans: sols, u: "rad",
        s: [f === "cos" ? R`$\cos x=\cos\alpha\iff x=\pm\alpha+2k\pi$.` : R`$\sin x=\sin\alpha\iff x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$.`, "Dans $]-\\pi\\,;\\,\\pi]$ : $" + sols.map(s => piFrac(Math.round(s / Math.PI * 12), 12)).join("$ et $") + "$."] };
    } }
  };
  function trigEx(v) { const a = Math.abs(v), s = v < 0 ? "-" : ""; if (a < 1e-9) return "0"; if (Math.abs(a - 1) < 1e-9) return s + "1"; if (Math.abs(a - 0.5) < 1e-9) return s + R`\frac12`; if (Math.abs(a - Math.SQRT1_2) < 1e-9) return s + R`\frac{\sqrt2}2`; if (Math.abs(a - Math.sqrt(3) / 2) < 1e-9) return s + R`\frac{\sqrt3}2`; return M.txd(v, 3); }

  /* ====================== PRODUIT SCALAIRE ====================== */
  G.ps = {
    co: { label: "Avec les coordonnées", gen() {
      const a = rnd(-6, 6), b = rnd(-6, 6), c = rnd(-6, 6), d = rnd(-6, 6);
      return { tex: R`\vec u(${a}\,;\,${b})\quad\vec v(${c}\,;\,${d})`, ask: R`Calcule $\vec u\cdot\vec v$.`, ans: [a * c + b * d], s: [R`$\vec u\cdot\vec v=xx'+yy'$.`, `$=${a}\\times${sq(c)}+${sq(b)}\\times${sq(d)}=${a * c + b * d}$.`] };
    } },
    no: { label: "Norme", gen() {
      const [x, y, n] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [1, 1, Math.SQRT2], [2, 1, Math.sqrt(5)], [1, 3, Math.sqrt(10)]]); const sx = pick([1, -1]), sy = pick([1, -1]);
      return { tex: R`\vec u(${sx * x}\,;\,${sy * y})`, ask: R`Calcule $\|\vec u\|$ (racine acceptée, ex : √5).`, ans: [n], s: Number.isInteger(n)
        ? [R`$\|\vec u\|=\sqrt{${x * x}+${y * y}}=\sqrt{${x * x + y * y}}=${n}$.`]
        : [R`$\|\vec u\|=\sqrt{${x * x}+${y * y}}=\sqrt{${x * x + y * y}}$ (valeur exacte).`, `Valeur approchée : $\\approx${dec(n, 3)}$.`] };
    } },
    ang: { label: "Normes et angle", gen() {
      const a = rnd(1, 6), b = rnd(1, 6), [k, n, c, ct] = pick([[1, 3, 0.5, R`\frac12`], [2, 3, -0.5, R`-\frac12`], [1, 2, 0, "0"], [0, 1, 1, "1"], [1, 1, -1, "-1"]]);
      return { tex: R`\|\vec u\|=${a},\ \|\vec v\|=${b},\ (\vec u,\vec v)=${piFrac(k, n)}`, ask: R`Calcule $\vec u\cdot\vec v$.`, ans: [a * b * c], s: [R`$\vec u\cdot\vec v=${a}\times${b}\times\cos\left(${piFrac(k, n)}\right)=${a * b}\times${ct.startsWith("-") ? R`\left(${ct}\right)` : ct}$.`, `$=${dec(a * b * c)}$.`] };
    } },
    m: { label: "Paramètre m", gen() {
      const c = nz(-5, 5), d = nz(-5, 5), m = rnd(-6, 6), b = -c * m / d; if (!Number.isInteger(b)) return G.ps.m.gen();
      return { tex: R`\vec u(m\,;\,${b})\quad\vec v(${c}\,;\,${d})`, ask: R`Pour quelle valeur de $m$ les vecteurs sont-ils orthogonaux ?`, ans: [m], s: [R`$\vec u\cdot\vec v=${c}m+${sq(b)}\times${sq(d)}=${c}m${b * d < 0 ? "" : "+"}${b * d}$.`, `$=0\\iff m=${m}$.`] };
    } }
  };

  /* ====================== GÉOMÉTRIE REPÉRÉE ====================== */
  G.georep = {
    dr: { label: "Droite par deux points", gen() {
      const m = nz(-4, 4), p = rnd(-6, 6), xa = rnd(-5, 1), xb = xa + rnd(1, 4);
      return { ask: `Équation réduite de $(AB)$ avec $A(${xa}\\,;\\,${m * xa + p})$ et $B(${xb}\\,;\\,${m * xb + p})$ : donne $m$ puis $p$.`, ans: [m, p], ord: 1, u: "m ; p",
        s: [R`$m=\dfrac{${m * xb + p}-${sq(m * xa + p)}}{${xb}-${sq(xa)}}=${m}$.`, `$p=y_A-mx_A=${p}$.`, `$y=${m}x${p < 0 ? "" : "+"}${p}$.`] };
    } },
    ce: { label: "Centre et rayon", gen() {
      const a = rnd(-5, 5), b = rnd(-5, 5), r = rnd(1, 7), c = a * a + b * b - r * r;
      return { tex: R`x^2+y^2${-2 * a ? (-2 * a > 0 ? "+" : "") + (-2 * a) + "x" : ""}${-2 * b ? (-2 * b > 0 ? "+" : "") + (-2 * b) + "y" : ""}${c ? (c > 0 ? "+" : "") + c : ""}=0`, ask: "Donne l'abscisse du centre, son ordonnée, puis le rayon.", ans: [a, b, r], ord: 1, u: "a ; b ; r",
        s: ["On complète les carrés.", R`$(x${a ? (a > 0 ? "-" : "+") + Math.abs(a) : ""})^2+(y${b ? (b > 0 ? "-" : "+") + Math.abs(b) : ""})^2=${r * r}$.`, `Centre $(${a}\\,;\\,${b})$, rayon $${r}$.`] };
    } },
    pe: { label: "Perpendiculaire", gen() {
      const m = pick([1, 2, -2, 3, -1, 0.5, -0.5]), x0 = rnd(-4, 4), y0 = rnd(-4, 4), mp = -1 / m, p = y0 - mp * x0;
      return { ask: `Droite perpendiculaire à $y=${dec(m)}x+1$ passant par $(${x0}\\,;\\,${y0})$ : $y=m'x+p$. Donne $m'$ puis $p$.`, ans: [mp, p], ord: 1, u: "m' ; p",
        s: [R`$m\times m'=-1$ donc $m'=${tx(mp)}$.`, `$p=${y0}-${M.par(mp)}\\times${sq(x0)}=${tx(p)}$.`] };
    } }
  };

  /* ====================== PROBABILITÉS ====================== */
  const p2 = () => rnd(1, 9) / 10, p5 = () => rnd(1, 19) * 5 / 100;
  G.proba = {
    inter: { label: "Intersection", gen() { const a = p2(), b = p5(); return { ask: `$P(A)=${dec(a)}$ et $P_A(B)=${dec(b)}$. Calcule $P(A\\cap B)$.`, ans: [a * b], s: [R`$P(A\cap B)=P(A)\times P_A(B)$.`, `$=${dec(a)}\\times${dec(b)}=${dec(a * b, 4)}$.`] }; } },
    tot: { label: "Probabilités totales", gen() { const a = p2(), b = p5(), c = p5(), v = a * b + (1 - a) * c;
      return { ask: `$P(A)=${dec(a)}$, $P_A(B)=${dec(b)}$, $P_{\\bar A}(B)=${dec(c)}$. Calcule $P(B)$.`, ans: [v], tol: 0.001, s: [R`$P(B)=P(A)P_A(B)+P(\bar A)P_{\bar A}(B)$.`, `$=${dec(a)}\\times${dec(b)}+${dec(1 - a)}\\times${dec(c)}=${dec(v, 6)}$.`] }; } },
    bayes: { label: "Inverser (Bayes)", gen() { const a = p2(), b = p5(), c = p5(), pb = a * b + (1 - a) * c, v = a * b / pb;
      return { ask: `$P(A)=${dec(a)}$, $P_A(B)=${dec(b)}$, $P_{\\bar A}(B)=${dec(c)}$. Calcule $P_B(A)$ (arrondi au centième).`, ans: [+v.toFixed(2)], tol: 0.006,
        s: [`$P(A\\cap B)=${dec(a * b, 4)}$.`, `$P(B)=${dec(pb, 4)}$.`, R`$P_B(A)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{${dec(a * b, 4)}}{${dec(pb, 4)}}\approx${dec(v, 2)}$ au centième.`] }; } },
    uni: { label: "Réunion", gen() { const a = p2(), b = p2(), i = Math.min(a, b) * rnd(1, 9) / 10, v = a + b - i;
      return { ask: `$P(A)=${dec(a)}$, $P(B)=${dec(b)}$, $P(A\\cap B)=${dec(i, 3)}$. Calcule $P(A\\cup B)$.`, ans: [v], tol: 0.001, s: [R`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, `$=${dec(v, 3)}$.`] }; } },
    ind: { label: "Indépendance (QCM)", gen() { const a = p2(), b = p2(), indep = Math.random() < 0.5, i = indep ? a * b : a * b + pick([0.05, -0.02, 0.03]);
      if (i <= 0 || i >= Math.min(a, b)) return G.proba.ind.gen(); // une probabilité d'intersection doit rester entre 0 et min(P(A), P(B))
      return { ask: `$P(A)=${dec(a)}$, $P(B)=${dec(b)}$ et $P(A\\cap B)=${dec(i, 4)}$. $A$ et $B$ sont-ils indépendants ?`, qcm: [indep ? "Oui" : "Non", indep ? "Non" : "Oui", "On ne peut pas savoir", "Seulement s'ils sont incompatibles"],
        s: [`$P(A)\\times P(B)=${dec(a * b, 4)}$.`, indep ? "C'est égal à $P(A\\cap B)$ : indépendants." : "C'est différent de $P(A\\cap B)$ : pas indépendants."] }; } }
  };

  /* ====================== VARIABLES ALÉATOIRES ====================== */
  function law() { const n = rnd(3, 4); const xs = [...new Set(Array.from({ length: n }, () => rnd(-5, 10)))].sort((a, b) => a - b); let ps = xs.map(() => rnd(1, 6)); const s = ps.reduce((a, b) => a + b, 0); ps = ps.map(p => Math.round(p / s * 20) / 20); const d = 1 - ps.reduce((a, b) => a + b, 0); ps[ps.length - 1] = Math.round((ps[ps.length - 1] + d) * 100) / 100; if (xs.length < 3 || ps.some(p => p <= 0)) return law(); return { xs, ps }; }
  const lawTex = (xs, ps) => R`\begin{array}{c|${"c".repeat(xs.length)}}x_i&${xs.join("&")}\\\hline P(X=x_i)&${ps.map(p => dec(p)).join("&")}\end{array}`;
  G.va = {
    esp: { label: "Espérance", gen() { const { xs, ps } = law(); const E = xs.reduce((a, x, i) => a + x * ps[i], 0);
      return { tex: lawTex(xs, ps), ask: "Calcule $E(X)$.", ans: [E], tol: 0.001, s: [R`$E(X)=\sum x_ip_i$.`, "$=" + xs.map((x, i) => sq(x) + R`\times` + dec(ps[i])).join("+") + "=" + dec(E, 3) + "$."] }; } },
    var: { label: "Variance", gen() { const { xs, ps } = law(); const E = xs.reduce((a, x, i) => a + x * ps[i], 0), E2 = xs.reduce((a, x, i) => a + x * x * ps[i], 0), V = E2 - E * E;
      return { tex: lawTex(xs, ps), ask: "Calcule $V(X)$ (arrondi au centième).", ans: [+V.toFixed(2)], tol: 0.006, s: [`$E(X)=${dec(E, 3)}$.`, `$E(X^2)=${dec(E2, 3)}$.`, `$V(X)=E(X^2)-E(X)^2=${dec(E2, 3)}-${sq(dec(E, 3))}^2=${dec(V, 4)}$` + (Math.abs(V - +V.toFixed(2)) < 1e-9 ? "." : `, soit $V(X)\\approx${dec(V, 2)}$ au centième.`)] }; } },
    miss: { label: "Probabilité manquante", gen() { const { xs, ps } = law(); const k = rnd(0, xs.length - 1), q = ps[k]; const sh = ps.map((p, i) => i === k ? "q" : dec(p));
      return { tex: R`\begin{array}{c|${"c".repeat(xs.length)}}x_i&${xs.join("&")}\\\hline P(X=x_i)&${sh.join("&")}\end{array}`, ask: "Que vaut $q$ ?", ans: [q], s: ["La somme des probabilités vaut $1$.", `$q=1-(${ps.filter((_, i) => i !== k).map(p => dec(p)).join("+")})=${dec(q)}$.`] }; } },
    aff: { label: "aX+b", gen() { const E = rnd(-5, 9), V = rnd(1, 9), a = pick([-4, -3, -2, -1, 2, 3, 4]), b = nz(-6, 6), what = pick(["E", "V"]);
      return { ask: `$E(X)=${E}$ et $V(X)=${V}$. Calcule $${what}(${a}X${b < 0 ? "" : "+"}${b})$.`, ans: [what === "E" ? a * E + b : a * a * V], s: [what === "E" ? R`$E(aX+b)=aE(X)+b=${a}\times${sq(E)}${b < 0 ? "" : "+"}${b}=${a * E + b}$.` : R`$V(aX+b)=a^2V(X)=${a * a}\times${V}=${a * a * V}$.`] }; } }
  };

  /* ====================== AUTOMATISMES (18 thèmes, sans calculatrice) ====================== */
  const A = [];
  const T = (id, cat, label, gen) => A.push({ id, cat, label, gen });
  const C1 = "Calcul numérique et algébrique", C2 = "Équations, inéquations et signe", C3 = "Traitement de données", C4 = "Représentations graphiques";
  T("dec", C1, "Nombres décimaux", () => { const k = rnd(0, 2);
    if (k === 0) { const a = rnd(1, 9) / 10, b = rnd(1, 9) / 10; return { ask: `Calcule $${dec(a)}\\times${dec(b)}$.`, ans: [a * b], s: [`$${Math.round(a * 10)}\\times${Math.round(b * 10)}=${Math.round(a * b * 100)}$, puis deux chiffres après la virgule : $${dec(a * b, 2)}$.`] }; }
    if (k === 1) { const b = pick([0.5, 0.25, 0.2, 0.1]), q = rnd(2, 30), a = +(b * q).toFixed(2); return { ask: `Calcule $${dec(a)}\\div${dec(b)}$.`, ans: [q], s: [`Diviser par $${dec(b)}$, c'est multiplier par $${1 / b}$.`, `$${dec(a)}\\times${1 / b}=${q}$.`] }; }
    const a = rnd(11, 99) / 10, b = rnd(11, 99) / 100; return { ask: `Calcule $${dec(a)}+${dec(b)}$.`, ans: [a + b], s: ["On aligne les virgules.", `$${dec(a + b, 2)}$.`] }; });
  T("fra", C1, "Fractions", () => { const a = rnd(1, 7), b = rnd(2, 9), c = rnd(1, 7), d = rnd(2, 9), k = rnd(0, 2);
    if (k === 0) return { ask: R`Calcule $\frac{${a}}{${b}}+\frac{${c}}{${d}}$ (fraction irréductible).`, ans: [a / b + c / d], s: [R`Dénominateur commun : $\frac{${a * d}+${c * b}}{${b * d}}$.`, `$=${frac(a * d + c * b, b * d)}$.`] };
    if (k === 1) return { ask: R`Calcule $\frac{${a}}{${b}}\times\frac{${c}}{${d}}$.`, ans: [a * c / (b * d)], s: [R`$\frac{${a}\times${c}}{${b}\times${d}}=${frac(a * c, b * d)}$.`] };
    return { ask: R`Calcule $\frac{${a}}{${b}}\div\frac{${c}}{${d}}$.`, ans: [(a / b) / (c / d)], s: [R`Diviser par une fraction, c'est multiplier par son inverse : $\frac{${a}}{${b}}\times\frac{${d}}{${c}}=${frac(a * d, b * c)}$.`] }; });
  T("pui", C1, "Puissances", () => { const k = rnd(0, 2), a = rnd(-6, 8), b = rnd(-6, 8), c = rnd(-5, 5);
    if (k === 0) return { ask: R`$\dfrac{10^{${a}}\times10^{${b}}}{10^{${c}}}=10^n$. Donne $n$.`, ans: [a + b - c], s: [`$n=${a}+${sq(b)}-${sq(c)}=${a + b - c}$.`] };
    if (k === 1) { const x = pick([2, 3, 5]), p = rnd(2, 4), q = rnd(2, 3); return { ask: R`$\left(${x}^{${p}}\right)^{${q}}=${x}^n$. Donne $n$.`, ans: [p * q], s: [`$(a^p)^q=a^{pq}$ : $n=${p * q}$.`] }; }
    const x = pick([-2, -3, 2, 3]), p = rnd(2, 4); return { ask: `Calcule $(${x})^{${p}}$.`, ans: [Math.pow(x, p)], s: [`$(${x})^{${p}}=${Math.pow(x, p)}$${x < 0 ? (p % 2 ? " (exposant impair : négatif)" : " (exposant pair : positif)") : ""}.`] }; });
  T("pct", C1, "Calculer un pourcentage", () => { const t = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), N = pick([20, 40, 60, 80, 120, 200, 240, 300, 500]);
    return { ask: `Calcule $${t}\\,\\%$ de $${N}$.`, ans: [t * N / 100], s: [R`$\frac{${t}}{100}\times${N}=${dec(t * N / 100)}$.`] }; });
  T("ecr", C1, "Changer d'écriture", () => { const [p, q] = pick([[1, 4], [3, 4], [1, 5], [2, 5], [3, 8], [1, 8], [7, 20], [9, 25], [1, 2]]), k = rnd(0, 1);
    if (k === 0) return { ask: R`Écris $\frac{${p}}{${q}}$ sous forme décimale.`, ans: [p / q], s: [`$${p}\\div${q}=${dec(p / q, 3)}$.`] };
    return { ask: R`Écris $\frac{${p}}{${q}}$ en pourcentage (nombre seul).`, ans: [100 * p / q], u: "%", s: [R`$\frac{${p}}{${q}}=${dec(p / q, 3)}=${dec(100 * p / q, 1)}\,\%$.`] }; });
  T("odg", C1, "Ordre de grandeur", () => { const a = rnd(2, 9) * 10 + pick([-1, 1]), b = rnd(2, 9) * 10 + pick([-1, 1]), e = Math.round(a / 10) * Math.round(b / 10) * 100;
    const o = [e, e * 10, e / 10, e * 100].map(String); return { ask: `Quel est le meilleur ordre de grandeur de $${a}\\times${b}$ ?`, qcm: o.map(v => "$" + v + "$"), s: [`$${a}\\approx${Math.round(a / 10) * 10}$ et $${b}\\approx${Math.round(b / 10) * 10}$.`, `Produit $\\approx${e}$.`] }; });
  T("frm", C1, "Appliquer une formule", () => { const k = rnd(0, 2);
    if (k === 0) { const m = pick([2, 4, 6, 10]), v = rnd(1, 5); return { ask: R`$E=\frac12mv^2$. Calcule $E$ pour $m=${m}$ et $v=${v}$.`, ans: [m * v * v / 2], s: [R`$E=\frac12\times${m}\times${v}^2=${m * v * v / 2}$.`] }; }
    if (k === 1) { const d = rnd(2, 20) * 10, t = pick([2, 4, 5]); return { ask: R`$v=\frac dt$. Calcule $v$ pour $d=${d}$ km et $t=${t}$ h.`, ans: [d / t], u: "km/h", s: [`$v=\\frac{${d}}{${t}}=${dec(d / t)}$ km/h.`] }; }
    const L = rnd(2, 9), l = rnd(2, 9); return { ask: R`$\mathcal P=2(L+\ell)$. Calcule $\mathcal P$ pour $L=${L}$ et $\ell=${l}$.`, ans: [2 * (L + l)], s: [`$2\\times(${L}+${l})=${2 * (L + l)}$.`] }; });
  T("equ", C2, "Équations et inéquations", () => { const a = nz(-6, 6), x = rnd(-6, 6), b = rnd(-9, 9), c = a * x + b, k = rnd(0, 1);
    if (k === 0) return { ask: `Résous $${poly([a, b])}=${c}$.`, ans: [x], s: [`$${a}x=${c - b}$.`, `$x=${x}$.`] };
    const good = a > 0 ? `$x<${x}$` : `$x>${x}$`, bad = a > 0 ? `$x>${x}$` : `$x<${x}$`;
    return { ask: `Résous $${poly([a, b])}<${c}$.`, qcm: [good, bad, `$x<${-x}$`, `$x>${-x}$`, `$x<${x + 1}$`, `$x>${x - 1}$`].filter((v, i, s) => s.indexOf(v) === i).slice(0, 4), s: [`$${a}x<${c - b}$.`, a > 0 ? `On divise par $${a}>0$ : ${good}.` : `On divise par $${a}<0$ : le sens s'inverse, ${good}.`] }; });
  T("x2a", C2, "Équation x² = a", () => { const k = rnd(0, 4), r = rnd(1, 12);
    if (k === 0) return { ask: `Résous $x^2=-${r * r}$ (tape « aucune » si besoin).`, none: true, ans: [], s: ["Un carré est toujours positif : aucune solution."] };
    if (k === 1) return { ask: "Résous $x^2=0$.", ans: [0], s: ["Une seule solution : $0$."] };
    return { ask: `Résous $x^2=${r * r}$.`, ans: [-r, r], s: [`$x=-${r}$ ou $x=${r}$.`] }; });
  T("dev", C2, "Développer, factoriser", () => { const a = rnd(2, 7), k = rnd(0, 3);
    const L = [[R`(x+${a})^2`, R`$x^2+${2 * a}x+${a * a}$`, R`$x^2+${a * a}$`, R`$x^2+${a}x+${a * a}$`, R`$2x+${2 * a}$`],
      [R`(x-${a})(x+${a})`, R`$x^2-${a * a}$`, R`$x^2+${a * a}$`, R`$x^2-${2 * a}x-${a * a}$`, R`$x^2-${a}$`],
      [R`x^2-${a * a}\ \text{(factoriser)}`, R`$(x-${a})(x+${a})$`, R`$(x-${a})^2$`, R`$(x+${a})^2$`, R`$x(x-${a * a})$`],
      [R`${a}x^2+${a * 2}x\ \text{(factoriser)}`, R`$${a}x(x+2)$`, R`$${a}(x^2+2)$`, R`$x(${a}x+2)$`, R`$${a}x(x+${2 * a})$`]][k];
    return { tex: L[0] + "=\\ ?", ask: "Choisis l'expression égale.", qcm: L.slice(1), s: [`Réponse : ${L[1]}.`] }; });
  T("evo", C3, "Évolutions en pourcentage", () => { const N = pick([50, 80, 120, 200, 250, 400]), t = pick([5, 10, 20, 25, 30, 50]), up = Math.random() < 0.5, k = rnd(0, 1);
    if (k === 0) return { ask: `Un prix de $${N}$ € ${up ? "augmente" : "baisse"} de $${t}\\,\\%$. Nouveau prix ?`, ans: [N * (1 + (up ? t : -t) / 100)], u: "€", s: [`Coefficient multiplicateur : $${dec(1 + (up ? t : -t) / 100)}$.`, `$${N}\\times${dec(1 + (up ? t : -t) / 100)}=${dec(N * (1 + (up ? t : -t) / 100))}$ €.`] };
    return { ask: `${up ? "Augmenter" : "Diminuer"} de $${t}\\,\\%$ revient à multiplier par :`, ans: [1 + (up ? t : -t) / 100], s: [`$1${up ? "+" : "-"}\\frac{${t}}{100}=${dec(1 + (up ? t : -t) / 100)}$.`] }; });
  T("tau", C3, "Taux global et réciproque", () => { const k = rnd(0, 1);
    if (k === 0) { const a = pick([10, 20, 50]), b = pick([10, 20, 25]), g = (1 + a / 100) * (1 - b / 100); return { ask: `Hausse de $${a}\\,\\%$ puis baisse de $${b}\\,\\%$. Taux d'évolution global (en %, négatif si baisse) ?`, ans: [Math.round((g - 1) * 1000) / 10], u: "%", s: [`$${dec(1 + a / 100)}\\times${dec(1 - b / 100)}=${dec(g, 4)}$.`, `Taux global : $${dec((g - 1) * 100, 1)}\\,\\%$.`] }; }
    const [t, r] = pick([[25, -20], [100, -50], [-20, 25], [-50, 100], [60, -37.5], [-60, 150]]); return { ask: `Quel taux d'évolution annule une évolution de $${t > 0 ? "+" : ""}${t}\\,\\%$ ? (en %)`, ans: [r], u: "%", s: [R`Coefficient réciproque : $\frac{1}{${dec(1 + t / 100)}}=${dec(1 + r / 100, 3)}$.`, `Taux réciproque : $${dec(r, 1)}\\,\\%$.`] }; });
  T("sta", C3, "Statistiques", () => { const n = pick([5, 5, 6]), v = Array.from({ length: n }, () => rnd(2, 20)), k = rnd(0, 1);
    if (k === 0) { const s = v.reduce((a, b) => a + b, 0); return { ask: `Moyenne de la série : $${v.join("\\ ;\\ ")}$ ?`, ans: [s / n], s: [`Somme : $${s}$.`, `Moyenne : $\\frac{${s}}{${n}}=${dec(s / n, 2)}$.`] }; }
    const w = v.slice().sort((a, b) => a - b), med = n % 2 ? w[(n - 1) / 2] : (w[n / 2 - 1] + w[n / 2]) / 2; return { ask: `Médiane de la série : $${v.join("\\ ;\\ ")}$ ?`, ans: [med], s: [`Série rangée : $${w.join("\\ ;\\ ")}$.`, `Médiane : $${dec(med)}$.`] }; });
  T("pro", C3, "Probabilités", () => { const r = rnd(1, 9), b = rnd(1, 9), g = rnd(0, 5), N = r + b + g, k = rnd(0, 1);
    if (k === 0) return { ask: `Une urne contient $${r}$ boules rouges, $${b}$ bleues${g ? ` et $${g}$ vertes` : ""}. Probabilité de tirer une boule rouge ?`, ans: [r / N], s: [R`$P(R)=\frac{${r}}{${N}}${frac(r, N) !== R`\frac{${r}}{${N}}` ? "=" + frac(r, N) : ""}$.`] };
    const p = rnd(1, 9) / 10; return { ask: `$P(A)=${dec(p)}$. Que vaut $P(\\bar A)$ ?`, ans: [1 - p], s: [R`$P(\bar A)=1-P(A)=${dec(1 - p)}$.`] }; });
  // graphique : fonction affine par morceaux à sommets entiers
  function pw() { const xs = [-4, -2, 0, 2, 4, 6]; const ys = xs.map(() => rnd(-3, 4)); return { xs, ys, f: x => { for (let i = 0; i < xs.length - 1; i++) if (x >= xs[i] && x <= xs[i + 1]) return ys[i] + (ys[i + 1] - ys[i]) * (x - xs[i]) / (xs[i + 1] - xs[i]); return NaN; } }; }
  const drawPW = (g, extra) => svg => { const P = M.Plot({ x0: -5, x1: 7, y0: -4.5, y1: 5.5, W: 600, H: 420 }).grid(1, 1).axes(); P.fn(g.f, { from: -4, to: 6, n: 200 }); g.xs.forEach((x, i) => P.pt(x, g.ys[i], { r: 4.5, f: "var(--c)" })); if (extra) extra(P); P.draw(svg); };
  T("lec", C4, "Lire un graphique", () => { const g = pw(), k = rnd(0, 1);
    if (k === 0) { const i = rnd(0, 5); return { svg: drawPW(g), ask: `Lis l'image de $${g.xs[i]}$ par $f$.`, ans: [g.ys[i]], s: [`On part de $x=${g.xs[i]}$ sur l'axe des abscisses et on lit l'ordonnée du point de la courbe : $${g.ys[i]}$.`] }; }
    const mx = Math.max(...g.ys); return { svg: drawPW(g), ask: "Quel est le maximum de $f$ sur $[-4\\,;\\,6]$ ?", ans: [mx], s: [`Le point le plus haut a pour ordonnée $${mx}$.`] }; });
  T("dro", C4, "Droites : équation réduite", () => { const m = nz(-4, 4), p = rnd(-5, 5), xa = rnd(-3, 1), xb = xa + rnd(1, 3);
    return { ask: `Coefficient directeur de la droite passant par $A(${xa}\\,;\\,${m * xa + p})$ et $B(${xb}\\,;\\,${m * xb + p})$ ?`, ans: [m], s: [R`$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{${m * xb + p}-${sq(m * xa + p)}}{${xb}-${sq(xa)}}=${m}$.`] }; });
  T("uni", C4, "Grandeurs et unités", () => { const k = rnd(0, 3);
    if (k === 0) { const v = pick([36, 72, 90, 108, 18, 54]); return { ask: `Convertis $${v}$ km/h en m/s.`, ans: [v / 3.6], u: "m/s", s: ["$1$ m/s $=3{,}6$ km/h : on divise par $3{,}6$.", `$${v}\\div3{,}6=${dec(v / 3.6)}$ m/s.`] }; }
    if (k === 1) { const c = pick([15, 30, 45, 90, 150, 12]); return { ask: `Convertis $${c}$ minutes en heures.`, ans: [c / 60], u: "h", s: [`$${c}\\div60=${dec(c / 60, 2)}$ h.`] }; }
    if (k === 2) { const a = pick([2, 5, 0.5, 3.5]); return { ask: `Convertis $${dec(a)}$ m² en cm².`, ans: [a * 10000], u: "cm²", s: ["$1$ m² $=10\\,000$ cm².", `$${dec(a)}\\times10\\,000=${a * 10000}$ cm².`] }; }
    const l = pick([1.5, 2, 0.25, 3]); return { ask: `Convertis $${dec(l)}$ L en cL.`, ans: [l * 100], u: "cL", s: [`$1$ L $=100$ cL : $${l * 100}$ cL.`] }; });
  T("est", C4, "Image, antécédent, seuil", () => { const g = pw();
    const uniq = []; for (let i = 0; i < 6; i++) { const v = g.ys[i]; let cnt = 0; for (let j = 0; j < 5; j++) { const a = g.ys[j], b = g.ys[j + 1]; if ((a - v) * (b - v) < 0) cnt++; } if (g.ys.filter(y => y === v).length === 1 && cnt === 0) uniq.push(i); }
    if (uniq.length && Math.random() < 0.6) { const i = pick(uniq), v = g.ys[i]; return { svg: drawPW(g, P => P.seg(-5, v, 7, v, { c: "var(--red)", dash: "6 6", w: 1.5 })), ask: `Quel est l'unique antécédent de $${v}$ par $f$ ?`, ans: [g.xs[i]], s: [`On trace la droite horizontale $y=${v}$ (en pointillés) et on lit l'abscisse du point de la courbe : $${g.xs[i]}$.`] }; }
    const i = rnd(0, 5); return { svg: drawPW(g), ask: `Que vaut $f(${g.xs[i]})$ ?`, ans: [g.ys[i]], s: [`On part de $x=${g.xs[i]}$ sur l'axe des abscisses, on monte (ou descend) jusqu'à la courbe : $f(${g.xs[i]})=${g.ys[i]}$.`] }; });
  G.auto = { themes: A };

  /* ---------- relecture automatique de l'écriture mathématique ----------
     Appliquée à chaque exercice généré : pas de « 1x », « +0 », « 0x + », « × − », point décimal… */
  const tidyMath = m => {
    let t = String(m);
    t = t.replace(/(\d)\.(\d)/g, "$1{,}$2");                                   // 2.5 → 2,5
    t = t.replace(/\+\s*-/g, "-").replace(/-\s*-/g, "+").replace(/-\s*\+/g, "-"); // doubles signes
    t = t.replace(/(\\times|\\cdot)\s*-\s*(\\[dt]?frac(?:\{[^{}]*\}|\d)(?:\{[^{}]*\}|\d)|\d+(?:\{,\}\d+)?)/g, R`$1\left(-$2\right)`); // 8 × (−½)
    t = t.replace(/(^|[=(\[<>+\-\s;,]|\\iff|\\Leftrightarrow)(-?)1(?=[xnmtkXY](?![a-zA-Z{(]))/g, "$1$2");  // 1x → x
    t = t.replace(/([+\-])\s*0\s*[xnmtk](?![a-zA-Z{\d])(?:\^\{?\d+\}?)?/g, "");  // + 0x → (rien)
    t = t.replace(/(^|=|\(|\\iff\s?)\s*0\s*[xnmtk](?![a-zA-Z{\d])\s*(\+?)/g, (all, pre, plus, off, str) => {
      const rest = str.slice(off + all.length); return pre + (/^\s*(\$|=|\)|<|>|$)/.test(rest) ? "0" : "");
    });                                                                         // y = 0x + 1 → y = 1
    t = t.replace(/([a-zA-Z)\]}])\s*[+\-]\s*0(?![\d{,.]|\s*(?:\\times|\\cdot|\^|×|\)))/g, "$1"); // 4n + 0 → 4n (mais (y − 0) reste)
    return t;
  };
  const tidyText = s => String(s).replace(/\$([^$]+)\$/g, (a, m) => "$" + tidyMath(m) + "$");
  const tidy = e => {
    if (!e || typeof e !== "object") return e;
    if (typeof e.tex === "string") e.tex = tidyMath(e.tex);
    if (typeof e.ask === "string") e.ask = tidyText(e.ask);
    if (Array.isArray(e.s)) e.s = e.s.map(x => typeof x === "string" ? tidyText(x) : x);
    if (Array.isArray(e.qcm)) e.qcm = e.qcm.map(x => typeof x === "string" ? tidyText(x) : x);
    return e;
  };
  (function wrap(o, seen) {
    if (!o || typeof o !== "object" || seen.has(o)) return; seen.add(o);
    if (typeof o.gen === "function" && !o.gen.tidy) { const g = o.gen; o.gen = function () { return tidy(g.apply(this, arguments)); }; o.gen.tidy = true; }
    for (const k of Object.keys(o)) wrap(o[k], seen);
  })(G, new Set());
  M.tidyMath = tidyMath;

  window.GENS = G;
})();
