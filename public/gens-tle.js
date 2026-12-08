/* Générateurs d'exercices infinis de Terminale (même format que gens.js).
   Chaque générateur renvoie { tex?, ask, ans?, ord?, none?, qcm?, s[], u?, tol? } ; dans un QCM, la bonne réponse est qcm[0]. */
(function () {
  const { rnd, nz, pick, shuffle, gcd } = M;
  const R = String.raw;
  const G = window.GENS || (window.GENS = {});
  const T = n => M.tx(n);                                   // nombre en LaTeX (signe moins, virgule)
  const P = n => (n < 0 ? "(" + T(n) + ")" : T(n));           // entre parenthèses s'il est négatif
  const PP = n => (n < 0 || !Number.isInteger(n) ? R`\left(${T(n)}\right)` : T(n)); // base d'une puissance
  const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? T(p) : (p < 0 ? "-" : "") + R`\dfrac{${Math.abs(p)}}{${q}}`; };
  const dec = (x, d = 2) => T(+x.toFixed(d));
  const D = x => String(x).replace("-", "-").replace(".", "{,}");          // nombre décimal tel quel (0,8 et non 4/5)
  const lin = (a, b, v = "x") => M.poly([a, b], v);
  const poly = (c, v = "x") => M.poly(c, v);
  const fact = n => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
  const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const cv = (a, v) => (a === 1 ? "" : a === -1 ? "-" : T(a)) + v;            // a·v sans « 1 »
  const sb = b => (b < 0 ? "-" : "+") + T(Math.abs(b));                       // « + b » ou « - |b| »
  const qcm = (good, bad) => { const o = [good]; for (const b of bad) if (!o.includes(b) && o.length < 4) o.push(b); return o; };
  M.tle = { T, P, PP, frac, dec, lin, poly, fact, C, qcm, cv, sb };

  /* ====================== RÉCURRENCE ====================== */
  G.trec = {
    terme: { label: "Calculer des termes", gen() {
      const a = pick([2, 3, -1, 0.5, -2]), b = nz(-4, 5), u0 = rnd(-3, 4);
      const u = [u0]; for (let k = 0; k < 3; k++) u.push(a * u[k] + b);
      const st = k => R`$u_${k + 1}=${T(a)}\times${P(u[k])}${sb(b)}=${T(u[k + 1])}$.`;
      return { tex: R`u_0=${T(u0)}\qquad u_{n+1}=${cv(a, "u_n")}${sb(b)}`, ask: R`Calcule $u_3$.`, ans: [u[3]], u: "u₃", s: [st(0), st(1), st(2)] };
    } },
    rang: { label: "Écrire P(n+1)", gen() {
      const a = nz(-5, 6), b = rnd(-6, 6), c = rnd(1, 4), d = rnd(1, 5);
      const k = rnd(0, 2);
      if (k === 0) {
        return { ask: R`$P(n)$ : « $u_n=${lin(a, b, "n")}$ ». Quelle est la propriété $P(n+1)$ ?`, qcm: qcm(R`$u_{n+1}=${lin(a, a + b, "n")}$`, [R`$u_{n+1}=${lin(a, b + 1, "n")}$`, R`$u_{n+1}=${lin(a + 1, b, "n")}$`, R`$u_{n+1}=${lin(a, b, "n")}+1$`, R`$u_{n+1}=${lin(a, b - a, "n")}$`]),
          s: [R`On remplace $n$ par $(n+1)$ : $u_{n+1}=${cv(a, "(n+1)")}${b ? sb(b) : ""}$.`, R`On développe : $u_{n+1}=${lin(a, a + b, "n")}$.`] };
      }
      if (k === 1) {
        return { ask: R`$P(n)$ : « $${c + 1}^n\geq ${lin(d, 1, "n")}$ ». Quelle est $P(n+1)$ ?`, qcm: qcm(R`$${c + 1}^{n+1}\geq ${lin(d, d + 1, "n")}$`, [R`$${c + 1}^{n+1}\geq ${lin(d, 2, "n")}$`, R`$${c + 1}^{n}+1\geq ${lin(d, d + 1, "n")}$`, R`$${c + 1}^{n+1}\geq ${lin(d, 1, "n")}$`]),
          s: [R`Chaque $n$ devient $(n+1)$ : $${c + 1}^{n+1}\geq ${d === 1 ? "" : d}(n+1)+1$.`, R`Soit $${c + 1}^{n+1}\geq ${lin(d, d + 1, "n")}$.`] };
      }
      return { ask: R`$P(n)$ : « $u_n=\dfrac{${lin(c, b, "n")}}{n+${d}}$ ». Quelle est $P(n+1)$ ?`, qcm: qcm(R`$u_{n+1}=\dfrac{${lin(c, b + c, "n")}}{n+${d + 1}}$`, [R`$u_{n+1}=\dfrac{${lin(c, b + 1, "n")}}{n+${d + 1}}$`, R`$u_{n+1}=\dfrac{${lin(c, b + c, "n")}}{n+${d}}$`, R`$u_{n+1}=\dfrac{${lin(c, b, "n")}}{n+${d}}+1$`]),
        s: [R`On remplace chaque $n$ par $(n+1)$, au numérateur et au dénominateur.`, R`$u_{n+1}=\dfrac{${lin(c, b + c, "n")}}{n+${d + 1}}$.`] };
    } },
    expl: { label: "Formule explicite", gen() {
      if (Math.random() < 0.5) {
        const u0 = pick([2, 3, -1, 5, -3, 4]), q = pick([2, 3, -2, 0.5]), n = rnd(4, 7), v = u0 * Math.pow(q, n);
        return { tex: R`u_0=${T(u0)}\qquad u_{n+1}=${T(q)}\,u_n`, ask: R`On démontre par récurrence que $u_n=${T(u0)}\times${PP(q)}^n$. Calcule $u_{${n}}$.`, ans: [v], u: "",
          s: [R`Hérédité : $u_{n+1}=${T(q)}\times ${T(u0)}\times${PP(q)}^n=${T(u0)}\times${PP(q)}^{n+1}$.`, R`$u_{${n}}=${T(u0)}\times${PP(q)}^{${n}}=${T(v)}$.`] };
      }
      const r = nz(-4, 6), u0 = rnd(-5, 5), n = rnd(10, 40), v = u0 + n * r;
      return { tex: R`u_0=${T(u0)}\qquad u_{n+1}=u_n${r < 0 ? "-" : "+"}${Math.abs(r)}`, ask: R`On démontre par récurrence que $u_n=${T(u0)}${r < 0 ? "-" : "+"}${Math.abs(r)}n$. Calcule $u_{${n}}$.`, ans: [v], u: "",
        s: [R`Hérédité : $u_{n+1}=u_n${r < 0 ? "-" : "+"}${Math.abs(r)}=${T(u0)}${r < 0 ? "-" : "+"}${Math.abs(r)}n${r < 0 ? "-" : "+"}${Math.abs(r)}=${T(u0)}${r < 0 ? "-" : "+"}${Math.abs(r)}(n+1)$.`, R`$u_{${n}}=${T(u0)}${r < 0 ? "-" : "+"}${Math.abs(r)}\times${n}=${T(v)}$.`] };
    } },
    somme: { label: "Sommes", gen() {
      const n = rnd(10, 60);
      if (Math.random() < 0.5) return { tex: R`1+2+3+\dots+${n}`, ask: "Calcule cette somme (formule démontrée par récurrence).", ans: [n * (n + 1) / 2], u: "", s: [R`$1+2+\dots+n=\dfrac{n(n+1)}{2}$.`, R`$\dfrac{${n}\times${n + 1}}{2}=${n * (n + 1) / 2}$.`] };
      const m = rnd(5, 25); return { tex: R`1^2+2^2+\dots+${m}^2`, ask: "Calcule cette somme.", ans: [m * (m + 1) * (2 * m + 1) / 6], u: "", s: [R`$\displaystyle\sum_{k=1}^{n}k^2=\dfrac{n(n+1)(2n+1)}{6}$.`, R`$\dfrac{${m}\times${m + 1}\times${2 * m + 1}}{6}=${m * (m + 1) * (2 * m + 1) / 6}$.`] };
    } },
    borne: { label: "Majorant d'une suite", gen() {
      const a = pick([0.5, 0.2, 0.25, 0.75, 0.4]), L = pick([2, 4, 5, 6, 8, 10]), b = +(L * (1 - a)).toFixed(4);
      return { tex: R`u_0=0\qquad u_{n+1}=${T(a)}\,u_n+${T(b)}`, ask: R`On veut montrer $u_n\leq M$ par récurrence avec $M$ tel que $${T(a)}M+${T(b)}=M$. Calcule $M$.`, ans: [L], u: "M",
        s: [R`$${T(a)}M+${T(b)}=M\iff ${T(b)}=${T(+(1 - a).toFixed(4))}M\iff M=${T(L)}$.`, R`Hérédité : $u_n\leq ${L}\Rightarrow ${T(a)}u_n+${T(b)}\leq ${T(a)}\times${L}+${T(b)}=${L}$ (on multiplie par $${T(a)}>0$).`] };
    } }
  };

  const INF = 1e308; // ±∞ (comme dans les fichiers de données)
  const limTex = v => v >= 1e300 ? R`+\infty` : v <= -1e300 ? R`-\infty` : T(v);

  /* ====================== LIMITES DE SUITES ====================== */
  G.tsuites = {
    rat: { label: "Fractions rationnelles", gen() {
      const p = rnd(1, 3), q = pick([p, p, p - 1, p + 1].filter(x => x >= 1)), a = nz(-6, 6), b = nz(-6, 6), c = rnd(-5, 5), d = rnd(-5, 5);
      const num = poly([a, ...Array(p - 1).fill(0), c].slice(0, p + 1), "n"), den = poly([b, ...Array(q - 1).fill(0), d].slice(0, q + 1), "n");
      let ans, s;
      const dom = R`\dfrac{${a === 1 ? "" : a === -1 ? "-" : a}n${p > 1 ? "^" + p : ""}}{${b === 1 ? "" : b === -1 ? "-" : b}n${q > 1 ? "^" + q : ""}}`;
      if (p === q) { ans = a / b; s = [R`On factorise par $n${p > 1 ? "^" + p : ""}$ en haut et en bas : la limite est celle de $${dom}$.`, R`Les puissances se simplifient : limite $${frac(a, b)}$.`]; }
      else if (p < q) { ans = 0; s = [R`On factorise par les termes dominants : la limite est celle de $${dom}$.`, R`Le degré du dénominateur est plus grand : la limite est $0$.`]; }
      else { ans = (a / b > 0 ? 1 : -1) * INF; s = [R`On factorise par les termes dominants : la limite est celle de $${dom}=${frac(a, b)}\,n$.`, R`Donc la limite est $${limTex(ans)}$.`]; }
      return { tex: R`\lim_{n\to+\infty}\dfrac{${num}}{${den}}`, ask: "Calcule cette limite (tape inf pour +∞ et -inf pour −∞).", ans: [ans], u: "", s };
    } },
    geo: { label: "Suites géométriques", gen() {
      const q = pick([0.5, 0.2, 0.9, -0.5, 1.5, 2, 3, 0.8, 1.2]), c = nz(-5, 5), d = rnd(-6, 6);
      const big = Math.abs(q) > 1, ans = big ? (c > 0 ? INF : -INF) : d;
      return { tex: R`\lim_{n\to+\infty}\left(${c === 1 ? "" : c === -1 ? "-" : T(c) + R`\times`}${PP(q)}^n${d ? sb(d) : ""}\right)`, ask: "Calcule cette limite (tape inf pour +∞).", ans: [ans], u: "",
        s: big ? [R`$${T(q)}>1$ donc $${PP(q)}^n\to+\infty$.`, R`Multiplié par $${T(c)}$ : $${limTex(ans)}$.`] : [R`$-1<${T(q)}<1$ donc $${PP(q)}^n\to0$.`, R`La limite est $${T(d)}$.`] };
    } },
    ag: { label: "Arithmético-géométriques", gen() {
      const a = pick([0.5, 0.2, 0.25, 0.75, 0.8, 0.4, 0.9]), Lm = nz(-20, 40), b = +(Lm * (1 - a)).toFixed(6), u0 = rnd(-10, 20);
      return { tex: R`u_0=${T(u0)}\qquad u_{n+1}=${T(a)}\,u_n${sb(b)}`, ask: "Quelle est la limite de la suite ?", ans: [Lm], u: "ℓ",
        s: [R`Point fixe : $\ell=${T(a)}\ell${sb(b)}\iff\ell=\dfrac{${T(b)}}{1-${T(a)}}=${T(Lm)}$.`, R`$v_n=u_n-${P(Lm)}$ est géométrique de raison $${T(a)}$, avec $-1<${T(a)}<1$ : $v_n\to0$, donc $u_n\to${T(Lm)}$.`] };
    } },
    seuil: { label: "Premier rang", gen() {
      const a = rnd(2, 9), b = rnd(-20, 20), S = pick([100, 500, 1000, 2000, 5000]), n = Math.floor((S - b) / a) + 1;
      return { tex: R`u_n=${lin(a, b, "n")}`, ask: R`Quel est le premier rang $n$ tel que $u_n>${S}$ ?`, ans: [n], u: "n",
        s: [R`$${lin(a, b, "n")}>${S}\iff n>\dfrac{${S - b}}{${a}}\approx${dec((S - b) / a)}$.`, R`Premier entier qui convient : $n=${n}$ ($u_{${n}}=${a * n + b}$).`] };
    } },
    conj: { label: "Quantité conjuguée", gen() {
      const a = nz(-8, 8);
      return { tex: R`\lim_{n\to+\infty}\left(\sqrt{n^2${a < 0 ? "-" : "+"}${Math.abs(a) === 1 ? "" : Math.abs(a)}n}-n\right)`, ask: "Calcule cette limite.", ans: [a / 2], u: "",
        s: [R`Quantité conjuguée : $\sqrt{n^2${a < 0 ? "-" : "+"}${Math.abs(a) === 1 ? "" : Math.abs(a)}n}-n=\dfrac{${T(a)}n}{\sqrt{n^2${a < 0 ? "-" : "+"}${Math.abs(a) === 1 ? "" : Math.abs(a)}n}+n}$.`, R`On factorise par $n$ : $\dfrac{${T(a)}}{\sqrt{1${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{n}}+1}\to\dfrac{${T(a)}}{2}=${frac(a, 2)}$.`] };
    } }
  };

  /* ====================== DÉNOMBREMENT ====================== */
  const WORDS = ["MATHS", "BAC", "LYCEE", "ELEVE", "ANANAS", "RADAR", "PARIS", "TOMATE", "CERISE", "BANANE", "POMME", "CANARD", "SOLEIL", "LIMITE", "SUITE", "ESPACE", "VECTEUR", "COSINUS", "INTEGRALE", "PROBA"];
  G.tdenom = {
    kup: { label: "k-uplets", gen() {
      const n = pick([2, 4, 6, 10, 26]), k = rnd(2, 5), ctx = { 2: "pile ou face", 4: "une réponse parmi A, B, C, D", 6: "la face d'un dé", 10: "un chiffre", 26: "une lettre" }[n];
      return { ask: R`On remplit successivement $${k}$ cases ; dans chaque case on met ${ctx} ($${n}$ possibilités, répétitions permises). Combien de résultats possibles ?`, ans: [Math.pow(n, k)], u: "",
        s: [R`Ordre important, répétitions permises : $${k}$-uplets d'un ensemble à $${n}$ éléments.`, R`$${n}^{${k}}=${Math.pow(n, k)}$.`] };
    } },
    arr: { label: "Arrangements", gen() {
      const n = rnd(6, 15), k = rnd(2, 4); let v = 1; for (let i = 0; i < k; i++) v *= n - i;
      const role = ["président et vice-président", "président, trésorier et secrétaire", "or, argent, bronze et chocolat"][k - 2];
      return { ask: R`Parmi $${n}$ personnes, on désigne ${k === 4 ? "un podium à 4 places (" + role + ")" : role} (personnes différentes). Combien de possibilités ?`, ans: [v], u: "",
        s: [R`L'ordre compte (rôles différents) et pas de répétition : arrangements de $${k}$ parmi $${n}$.`, R`$${Array.from({ length: k }, (_, i) => n - i).join(R`\times`)}=${v}$.`] };
    } },
    perm: { label: "Permutations", gen() {
      const n = rnd(3, 8);
      return { ask: R`De combien de façons peut-on ranger $${n}$ objets différents en ligne ?`, ans: [fact(n)], u: "",
        s: [R`Permutations de $${n}$ objets : $${n}!$.`, R`$${n}!=${Array.from({ length: n }, (_, i) => n - i).join(R`\times`)}=${fact(n)}$.`] };
    } },
    comb: { label: "Combinaisons", gen() {
      const n = rnd(5, 20), k = rnd(2, Math.min(5, n - 1)), v = C(n, k);
      if (Math.random() < 0.4) return { tex: R`\binom{${n}}{${k}}`, ask: "Calcule ce coefficient.", ans: [v], u: "", s: [R`$\dbinom{${n}}{${k}}=\dfrac{${Array.from({ length: k }, (_, i) => n - i).join(R`\times`)}}{${k}!}=${v}$.`] };
      return { ask: R`On choisit simultanément $${k}$ élèves parmi $${n}$ pour former un groupe (sans rôle). Combien de groupes possibles ?`, ans: [v], u: "",
        s: [R`Sans ordre : combinaisons, $\dbinom{${n}}{${k}}$.`, R`$\dfrac{${Array.from({ length: k }, (_, i) => n - i).join(R`\times`)}}{${k}!}=${v}$.`] };
    } },
    ana: { label: "Anagrammes", gen() {
      const w = pick(WORDS), cnt = {}; for (const ch of w) cnt[ch] = (cnt[ch] || 0) + 1;
      const rep = Object.entries(cnt).filter(([, k]) => k > 1);
      let v = fact(w.length); for (const [, k] of rep) v /= fact(k);
      return { ask: R`Combien d'anagrammes du mot ${w} ?`, ans: [v], u: "",
        s: [R`$${w.length}$ lettres${rep.length ? " dont " + rep.map(([c, k]) => c + " " + k + " fois").join(", ") : ", toutes différentes"}.`, R`$${rep.length ? R`\dfrac{${w.length}!}{${rep.map(([, k]) => k + "!").join(R`\,`)}}` : w.length + "!"}=${v}$.`] };
    } },
    union: { label: "Cardinal d'une réunion", gen() {
      const N = pick([30, 50, 60, 100, 120]), a = pick([2, 3, 4]), b = pick([5, 7, 3].filter(x => x !== a)), l = a * b / gcd(a, b);
      const v = Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / l);
      return { ask: R`Combien d'entiers de $1$ à $${N}$ sont multiples de $${a}$ ou de $${b}$ ?`, ans: [v], u: "",
        s: [R`Multiples de $${a}$ : $${Math.floor(N / a)}$ ; de $${b}$ : $${Math.floor(N / b)}$ ; des deux (multiples de $${l}$) : $${Math.floor(N / l)}$.`, R`$${Math.floor(N / a)}+${Math.floor(N / b)}-${Math.floor(N / l)}=${v}$.`] };
    } }
  };

  /* ====================== VECTEURS DE L'ESPACE ====================== */
  const pt3 = (a, b, c) => R`(${T(a)}\,;${T(b)}\,;${T(c)})`;
  const r3 = () => [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)];
  const nzv = () => { let u; do u = r3(); while (!u[0] && !u[1] && !u[2]); return u; };
  M.tle.pt3 = pt3; M.tle.r3 = r3; M.tle.nzv = nzv;
  G.tvect = {
    mil: { label: "Milieu", gen() {
      const A = r3(), B = r3();
      if (Math.random() < 0.5) { const I = A.map((x, i) => (x + B[i]) / 2);
        return { ask: R`$A${pt3(...A)}$ et $B${pt3(...B)}$. Donne les coordonnées du milieu $I$ de $[AB]$.`, ans: I, ord: 1, u: "x ; y ; z", s: [R`$I\left(\dfrac{${A[0]}+${P(B[0])}}{2}\,;\dfrac{${A[1]}+${P(B[1])}}{2}\,;\dfrac{${A[2]}+${P(B[2])}}{2}\right)=${pt3(...I)}$.`] }; }
      const I = r3(), Bs = I.map((x, i) => 2 * x - A[i]);
      return { ask: R`$A${pt3(...A)}$ et $I${pt3(...I)}$ est le milieu de $[AB]$. Donne les coordonnées de $B$.`, ans: Bs, ord: 1, u: "x ; y ; z", s: [R`$x_B=2x_I-x_A$, etc.`, R`$B${pt3(...Bs)}$.`] };
    } },
    col: { label: "Colinéarité", gen() {
      const u = nzv().map(x => x || 1), k = pick([2, -2, 3, -1, 0.5, -3]), w = u.map(x => k * x), i = rnd(1, 2);
      const shown = w.slice(); shown[i] = "a";
      return { ask: R`$\vec u${pt3(...u)}$ et $\vec v(${shown.map((x, j) => j === i ? "a" : T(x)).join(R`\,;`)})$ sont colinéaires. Donne $a$.`, ans: [w[i]], u: "a",
        s: [R`Avec la 1re coordonnée : $k=\dfrac{${T(w[0])}}{${T(u[0])}}=${T(k)}$.`, R`$a=${T(k)}\times${P(u[i])}=${T(w[i])}$.`] };
    } },
    surd: { label: "Point sur une droite", gen() {
      const A = r3(), u = nzv().map(x => x || 2), t = nz(-3, 3), Mx = A.map((x, i) => x + t * u[i]);
      return { ask: R`La droite $d$ passe par $A${pt3(...A)}$ et a pour vecteur directeur $\vec u${pt3(...u)}$. Le point $M(${T(Mx[0])}\,;${T(Mx[1])}\,;m)$ est sur $d$. Donne $m$.`, ans: [Mx[2]], u: "m",
        s: [R`$\overrightarrow{AM}=t\vec u$ : avec $x$, $${T(Mx[0] - A[0])}=${P(u[0])}t$, donc $t=${T(t)}$ (on vérifie avec $y$).`, R`$m=${T(A[2])}+${P(t)}\times${P(u[2])}=${T(Mx[2])}$.`] };
    } },
    copl: { label: "Coplanarité", gen() {
      const u = [1, 0, rnd(-3, 3)], v = [0, 1, rnd(-3, 3)], a = nz(-3, 3), b = nz(-3, 3), w = u.map((x, i) => a * x + b * v[i]);
      return { ask: R`$\vec u${pt3(...u)}$, $\vec v${pt3(...v)}$ et $\vec w(${T(w[0])}\,;${T(w[1])}\,;m)$. Pour quelle valeur de $m$ sont-ils coplanaires ?`, ans: [w[2]], u: "m",
        s: [R`On cherche $\vec w=a\vec u+b\vec v$ : $x$ donne $a=${T(a)}$, $y$ donne $b=${T(b)}$.`, R`$m=${T(a)}\times${P(u[2])}+${P(b)}\times${P(v[2])}=${T(w[2])}$.`] };
    } }
  };

  /* ====================== PRODUIT SCALAIRE DANS L'ESPACE ====================== */
  const QUAD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [2, 10, 11, 15], [6, 6, 7, 11], [1, 12, 12, 17], [3, 4, 12, 13], [2, 4, 4, 6]];
  G.tps = {
    dot: { label: "Produit scalaire", gen() {
      const u = r3(), w = r3(), d = u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
      return { ask: R`Repère orthonormé : $\vec u${pt3(...u)}$ et $\vec v${pt3(...w)}$. Calcule $\vec u\cdot\vec v$.`, ans: [d], u: "",
        s: [R`$\vec u\cdot\vec v=${T(u[0])}\times${P(w[0])}+${P(u[1])}\times${P(w[1])}+${P(u[2])}\times${P(w[2])}=${T(d)}$.`] };
    } },
    norme: { label: "Norme, distance", gen() {
      const q = pick(QUAD), sg = () => pick([1, -1]), c = shuffle([q[0] * sg(), q[1] * sg(), q[2] * sg()]), A = r3(), B = A.map((x, i) => x + c[i]);
      return { ask: R`$A${pt3(...A)}$ et $B${pt3(...B)}$. Calcule la distance $AB$.`, ans: [q[3]], u: "",
        s: [R`$\overrightarrow{AB}${pt3(...c)}$.`, R`$AB=\sqrt{${c.map(x => P(x) + "^2").join("+")}}=\sqrt{${q[3] * q[3]}}=${q[3]}$.`] };
    } },
    orth: { label: "Orthogonalité", gen() {
      const u = r3().map(x => x || 1), w = r3(), i = rnd(0, 2); while (!u[i]) u[i] = nz(-4, 4);
      const rest = u.reduce((a, x, j) => j === i ? a : a + x * w[j], 0); if (rest % u[i] !== 0) return G.tps.orth.gen();
      const m = -rest / u[i]; const shown = w.map((x, j) => j === i ? "m" : T(x));
      return { ask: R`$\vec u${pt3(...u)}$ et $\vec v(${shown.join(R`\,;`)})$ sont orthogonaux. Donne $m$.`, ans: [m], u: "m",
        s: [R`$\vec u\cdot\vec v=${u.map((x, j) => P(x) + R`\times ` + (j === i ? "m" : P(w[j]))).join("+")}=0$.`, R`$${T(rest)}${u[i] < 0 ? "-" : "+"}${Math.abs(u[i]) === 1 ? "" : Math.abs(u[i])}m=0\iff m=${T(m)}$.`] };
    } },
    angle: { label: "Angle", gen() {
      const C = [[[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [0, 1, 1], 60], [[1, 0, 0], [0, 0, 2], 90], [[1, 1, 0], [-1, 0, 1], 120], [[1, 0, 1], [0, 2, 2], 60], [[2, 0, 0], [-1, 1, 0], 135], [[1, 1, 1], [-1, -1, -1], 180], [[0, 3, 0], [0, 1, 1], 45]];
      const [a, b, ang] = pick(C), k = pick([1, 2, 3]), bb = b.map(x => x * k);
      const d = a[0] * bb[0] + a[1] * bb[1] + a[2] * bb[2], sa = a.reduce((t, x) => t + x * x, 0), sbb = bb.reduce((t, x) => t + x * x, 0);
      const rt = n => Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : R`\sqrt{${n}}`;
      const cosT = { 45: R`\dfrac{\sqrt2}{2}`, 60: R`\dfrac12`, 90: "0", 120: R`-\dfrac12`, 135: R`-\dfrac{\sqrt2}{2}`, 180: "-1" }[ang];
      return { ask: R`$\vec u${pt3(...a)}$ et $\vec v${pt3(...bb)}$. Calcule l'angle entre ces vecteurs, en degrés.`, ans: [ang], u: "°",
        s: [R`$\vec u\cdot\vec v=${T(d)}$, $\|\vec u\|=${rt(sa)}$, $\|\vec v\|=${rt(sbb)}$.`, R`$\cos\theta=\dfrac{${T(d)}}{${rt(sa)}\times${rt(sbb)}}=${cosT}$, donc $\theta=${ang}^\circ$.`] };
    } },
    pola: { label: "Polarisation", gen() {
      const a = rnd(2, 6), b = rnd(2, 6), c = rnd(Math.abs(a - b) + 1, a + b - 1), d = (a * a + b * b - c * c) / 2;
      return { ask: R`Triangle $ABC$ : $AB=${a}$, $AC=${b}$, $BC=${c}$. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, ans: [d], u: "",
        s: [R`$\overrightarrow{AB}\cdot\overrightarrow{AC}=\dfrac12\left(AB^2+AC^2-BC^2\right)=\dfrac12(${a * a}+${b * b}-${c * c})=${T(d)}$.`] };
    } }
  };

  /* ====================== DROITES ET PLANS (représentations, équations) ====================== */
  const planeTex = (n, d) => { let t = ""; ["x", "y", "z"].forEach((v, i) => { const c = n[i]; if (!c) return; t += (c < 0 ? "-" : t ? "+" : "") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + v; }); return t + (d ? sb(d) : "") + "=0"; };
  const lineTex = (A, u, p = "t") => R`\begin{cases}x=${A[0] ? T(A[0]) : ""}${u[0] ? (A[0] ? (u[0] < 0 ? "-" : "+") : (u[0] < 0 ? "-" : "")) + (Math.abs(u[0]) === 1 ? "" : Math.abs(u[0])) + p : A[0] ? "" : "0"}\\y=${A[1] ? T(A[1]) : ""}${u[1] ? (A[1] ? (u[1] < 0 ? "-" : "+") : (u[1] < 0 ? "-" : "")) + (Math.abs(u[1]) === 1 ? "" : Math.abs(u[1])) + p : A[1] ? "" : "0"}\\z=${A[2] ? T(A[2]) : ""}${u[2] ? (A[2] ? (u[2] < 0 ? "-" : "+") : (u[2] < 0 ? "-" : "")) + (Math.abs(u[2]) === 1 ? "" : Math.abs(u[2])) + p : A[2] ? "" : "0"}\end{cases}`;
  M.tle.planeTex = planeTex; M.tle.lineTex = lineTex;
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  G.tparam = {
    eqd: { label: "Équation d'un plan", gen() {
      const n = nzv(), A = r3(), d = -dot3(n, A), lead = n.findIndex(x => x);
      return { ask: R`Le plan passe par $A${pt3(...A)}$ et a pour vecteur normal $\vec n${pt3(...n)}$. Son équation s'écrit $${planeTex(n, 0).replace("=0", "")}+d=0$ : donne $d$.`, ans: [d], u: "d",
        s: [R`On remplace par $A$ : $${n.map((c, i) => P(c) + R`\times` + P(A[i])).join("+")}+d=0$.`, R`$${T(dot3(n, A))}+d=0$, donc $d=${T(d)}$.`] };
    } },
    inter: { label: "Intersection droite / plan", gen() {
      let n, u; do { n = nzv(); u = nzv(); } while (dot3(n, u) === 0);
      const A = r3(), t = nz(-3, 3), H = A.map((x, i) => x + t * u[i]), d = -dot3(n, H);
      return { tex: R`\mathcal P:\ ${planeTex(n, d)}\qquad d:\ ${lineTex(A, u)}`, ask: "Donne les coordonnées du point d'intersection de la droite et du plan.", ans: H, ord: 1, u: "x ; y ; z",
        s: [R`On remplace $x$, $y$, $z$ de la droite dans l'équation du plan : $${T(dot3(n, A) + d)}${sb(dot3(n, u))}t=0$, soit $t=${T(t)}$.`, R`Point : $${pt3(...H)}$.`] };
    } },
    proj: { label: "Projeté orthogonal", gen() {
      const n = pick([[1, 1, 1], [1, -2, 2], [2, 1, -2], [1, 2, 2], [2, -1, 2], [1, 0, 1], [0, 1, -1], [1, 2, -2]]), H = r3(), t = nz(-2, 2), A = H.map((x, i) => x - t * n[i]), d = -dot3(n, H);
      return { tex: R`\mathcal P:\ ${planeTex(n, d)}\qquad A${pt3(...A)}`, ask: R`Donne les coordonnées du projeté orthogonal $H$ de $A$ sur $\mathcal P$.`, ans: H, ord: 1, u: "x ; y ; z",
        s: [R`$\Delta$ : droite passant par $A$ de vecteur directeur $\vec n${pt3(...n)}$.`, R`En substituant dans $\mathcal P$ : $${T(dot3(n, A) + d)}${sb(dot3(n, n))}t=0$, donc $t=${T(t)}$.`, R`$H${pt3(...H)}$.`] };
    } },
    dist: { label: "Distance à un plan", gen() {
      const n = pick([[1, 2, 2], [2, 1, -2], [1, -2, 2], [2, -2, 1], [0, 3, 4], [4, 0, 3]]), N = Math.round(Math.hypot(...n)), H = r3(), t = nz(-3, 3), A = H.map((x, i) => x - t * n[i]), d = -dot3(n, H);
      return { tex: R`\mathcal P:\ ${planeTex(n, d)}\qquad A${pt3(...A)}`, ask: R`Calcule la distance du point $A$ au plan $\mathcal P$.`, ans: [Math.abs(t) * N], u: "",
        s: [R`$\Delta=A+t\vec n$ ; en substituant : $t=${T(t)}$.`, R`$AH=|t|\times\|\vec n\|=${Math.abs(t)}\times${N}=${Math.abs(t) * N}$.`] };
    } },
    surd: { label: "Point sur une droite", gen() {
      const A = r3(), u = nzv().map(x => x || 1), t = nz(-3, 3), Mx = A.map((x, i) => x + t * u[i]);
      return { tex: R`d:\ ${lineTex(A, u)}`, ask: R`Le point $M(${T(Mx[0])}\,;${T(Mx[1])}\,;m)$ appartient à $d$. Donne $m$.`, ans: [Mx[2]], u: "m",
        s: [R`Abscisse : $${T(Mx[0])}=${T(A[0])}${sb(u[0])}t$, donc $t=${T(t)}$ (vérifié avec l'ordonnée).`, R`$m=${T(A[2])}${sb(u[2])}\times${P(t)}=${T(Mx[2])}$.`] };
    } }
  };

  /* ====================== LIMITES DE FONCTIONS ====================== */
  G.tlim = {
    rat2: { label: "Limites en ±∞", gen() {
      const a = nz(-6, 6), b = nz(-6, 6), c = rnd(-5, 5), d = rnd(-5, 5), p = rnd(1, 3), q = rnd(1, 3), sg = pick([1, -1]), side = sg > 0 ? "+" : "-";
      const num = poly([a, ...Array(p - 1).fill(0), c], "x"), den = poly([b, ...Array(q - 1).fill(0), d], "x");
      let ans; const dom = R`\dfrac{${a === 1 ? "" : a === -1 ? "-" : a}x${p > 1 ? "^" + p : ""}}{${b === 1 ? "" : b === -1 ? "-" : b}x${q > 1 ? "^" + q : ""}}`;
      if (p === q) ans = a / b; else if (p < q) ans = 0; else ans = (a / b) * Math.pow(sg, p - q) > 0 ? INF : -INF;
      return { tex: R`\lim_{x\to${side}\infty}\dfrac{${num}}{${den}}`, ask: "Calcule cette limite (tape inf pour +∞ et -inf pour −∞).", ans: [ans], u: "",
        s: [R`On factorise par les termes dominants : la limite est celle de $${dom}$.`, p === q ? R`Même degré : limite $${frac(a, b)}$.` : p < q ? R`Le dénominateur l'emporte : limite $0$.` : R`On simplifie en $${frac(a, b)}x${p - q > 1 ? "^" + (p - q) : ""}$, qui tend vers $${limTex(ans)}$ en $${side}\infty$.`] };
    } },
    zz: { label: "Forme 0/0", gen() {
      const r = nz(-5, 5), s2 = rnd(-6, 6), k = pick([1, 1, 2, -1]);
      // k(x−r)(x−s2) / (x−r) → k(r−s2)
      const num = poly([k, -k * (r + s2), k * r * s2], "x"), den = poly([1, -r], "x"), ans = k * (r - s2);
      return { tex: R`\lim_{x\to${T(r)}}\dfrac{${num}}{${den}}`, ask: "Calcule cette limite.", ans: [ans], u: "",
        s: [R`Forme « $\frac00$ » : le numérateur s'annule en $${T(r)}$, on factorise : $${num}=${k === 1 ? "" : k === -1 ? "-" : k}${M.shift(r)}${M.shift(s2)}$.`, R`Pour $x\neq${T(r)}$, la fraction vaut $${k === 1 ? "" : k === -1 ? "-" : k}${M.shift(s2)}$, qui tend vers $${T(ans)}$.`] };
    } },
    asym: { label: "Asymptotes", gen() {
      const a = nz(-5, 6), b = rnd(-6, 6), r = nz(-5, 5); if (a * -r + b === 0) return G.tlim.asym.gen();
      return { tex: R`f(x)=\dfrac{${lin(a, b)}}{${lin(1, -r)}}`, ask: R`La courbe a une asymptote verticale $x=c$ et une asymptote horizontale $y=\ell$. Donne $c$ puis $\ell$.`, ans: [r, a], ord: 1, u: "c ; ℓ",
        s: [R`Valeur interdite : $x=${T(r)}$ (numérateur non nul : $${T(a * r + b)}$), donc asymptote verticale $x=${T(r)}$.`, R`En $\pm\infty$ : $\dfrac{${T(a)}x}{x}\to${T(a)}$, donc $y=${T(a)}$.`] };
    } },
    taux: { label: "Taux d'accroissement", gen() {
      const k = nz(-5, 5), f = pick(["e", "s"]);
      if (f === "e") return { tex: R`\lim_{x\to0}\dfrac{\mathrm e^{${k === 1 ? "" : k === -1 ? "-" : k}x}-1}{x}`, ask: "Calcule cette limite.", ans: [k], u: "", s: [R`C'est le taux d'accroissement en $0$ de $f(x)=\mathrm e^{${k}x}$ : la limite vaut $f'(0)$.`, R`$f'(x)=${T(k)}\mathrm e^{${k}x}$, donc $f'(0)=${T(k)}$.`] };
      const n = rnd(2, 5), a = nz(-2, 3);
      return { tex: R`\lim_{x\to${T(a)}}\dfrac{x^{${n}}-${P(Math.pow(a, n))}}{x-${P(a)}}`, ask: "Calcule cette limite.", ans: [n * Math.pow(a, n - 1)], u: "", s: [R`Taux d'accroissement de $f(x)=x^{${n}}$ en $${T(a)}$ : la limite vaut $f'(${T(a)})$.`, R`$f'(x)=${n}x^{${n - 1}}$, donc $f'(${T(a)})=${T(n * Math.pow(a, n - 1))}$.`] };
    } }
  };

  /* ====================== CONTINUITÉ ====================== */
  G.tcont = {
    param: { label: "Continuité par morceaux", gen() {
      const a = nz(-3, 3), b = rnd(-5, 5), c = rnd(-4, 4), x0 = nz(-3, 3), val = b * x0 * x0 + c; // à droite : b·x² + c ; à gauche : a·x + k
      const k = val - a * x0;
      return { tex: R`f(x)=\begin{cases}${a === 1 ? "" : a === -1 ? "-" : a}x+k & \text{si } x<${x0}\\ ${poly([b, 0, c])} & \text{si } x\geq${x0}\end{cases}`, ask: R`Pour quelle valeur de $k$ la fonction $f$ est-elle continue en $${x0}$ ?`, ans: [k], u: "k",
        s: [R`Limite à gauche : $${T(a)}\times${P(x0)}+k=${T(a * x0)}+k$ ; valeur en $${x0}$ : $${T(val)}$.`, R`$${T(a * x0)}+k=${T(val)}\iff k=${T(k)}$.`] };
    } },
    dicho: { label: "Dichotomie", gen() {
      const len = pick([1, 2, 4, 0.5]), pr = pick([0.1, 0.01, 0.001]); let n = 0; while (len / Math.pow(2, n) > pr + 1e-12) n++;
      return { ask: R`On applique la dichotomie à un intervalle de longueur $${T(len)}$. Combien d'étapes au minimum pour obtenir une amplitude $\leq${T(pr)}$ ?`, ans: [n], u: "étapes",
        s: [R`Après $n$ étapes, l'amplitude vaut $\dfrac{${T(len)}}{2^n}$.`, R`$\dfrac{${T(len)}}{2^{${n - 1}}}=${T(+(len / Math.pow(2, n - 1)).toFixed(5))}>${T(pr)}$ et $\dfrac{${T(len)}}{2^{${n}}}=${T(+(len / Math.pow(2, n)).toFixed(5))}\leq${T(pr)}$ : $n=${n}$.`] };
    } },
    tvi: { label: "Valeurs intermédiaires", gen() {
      const a = rnd(-3, 2), b = a + rnd(2, 4), fa = rnd(-8, 8); let fb; do fb = rnd(-8, 8); while (Math.abs(fb - fa) < 3);
      const lo = Math.min(fa, fb), hi = Math.max(fa, fb), good = rnd(lo + 1, hi - 1), bad = [hi + rnd(1, 4), lo - rnd(1, 4), hi + 10];
      return { ask: R`$f$ est continue sur $[${a}\,;${b}]$, avec $f(${a})=${T(fa)}$ et $f(${b})=${T(fb)}$. Pour quelle équation le théorème des valeurs intermédiaires garantit-il une solution dans $[${a}\,;${b}]$ ?`,
        qcm: qcm(R`$f(x)=${T(good)}$`, bad.map(v => R`$f(x)=${T(v)}$`)), s: [R`Le TVI s'applique pour tout $k$ compris entre $${T(lo)}$ et $${T(hi)}$.`, R`Seul $${T(good)}$ est dans cet intervalle.`] };
    } }
  };

  /* ====================== DÉRIVATION ET CONVEXITÉ ====================== */
  G.tconv = {
    comp: { label: "Dérivée d'une composée", gen() {
      const k = rnd(0, 2);
      if (k === 0) { const a = nz(-4, 4), b = rnd(-5, 5), n = rnd(2, 5), x0 = rnd(-2, 2), u0 = a * x0 + b, v = n * a * Math.pow(u0, n - 1);
        return { tex: R`f(x)=(${lin(a, b)})^{${n}}`, ask: R`Calcule $f'(${x0})$.`, ans: [v], u: "", s: [R`$(u^n)'=nu'u^{n-1}$ : $f'(x)=${n}\times${P(a)}\times(${lin(a, b)})^{${n - 1}}$.`, R`$f'(${x0})=${T(n * a)}\times${P(u0)}^{${n - 1}}=${T(v)}$.`] }; }
      if (k === 1) { const a = nz(-3, 3), b = rnd(-3, 3), x0 = rnd(-2, 2); if (a * x0 + b === 0) return G.tconv.comp.gen(); const u0 = a * x0 + b, v = -a / (u0 * u0);
        return { tex: R`f(x)=\dfrac{1}{${lin(a, b)}}`, ask: R`Calcule $f'(${x0})$.`, ans: [v], u: "", s: [R`$\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}$ : $f'(x)=-\dfrac{${T(a)}}{(${lin(a, b)})^2}$.`, R`$f'(${x0})=-\dfrac{${T(a)}}{${P(u0)}^2}=${frac(-a, u0 * u0)}$.`] }; }
      const c = pick([[3, 2], [5, 3], [8, 3], [12, 4], [-3, 1]]); // √(x²+c) en x0 tel que x0²+c carré parfait
      const opts = { 0: [3, 4, 5], 3: [1], 5: [2], 8: [1], 12: [2], [-3]: [2] }[c[0]]; const x0 = pick(opts), r = Math.sqrt(x0 * x0 + c[0]);
      if (!Number.isInteger(r)) return G.tconv.comp.gen();
      return { tex: R`f(x)=\sqrt{x^2${c[0] ? sb(c[0]) : ""}}`, ask: R`Calcule $f'(${x0})$.`, ans: [x0 / r], u: "", s: [R`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ : $f'(x)=\dfrac{2x}{2\sqrt{x^2${c[0] ? sb(c[0]) : ""}}}=\dfrac{x}{\sqrt{x^2${c[0] ? sb(c[0]) : ""}}}$.`, R`$f'(${x0})=\dfrac{${x0}}{${r}}=${frac(x0, r)}$.`] };
    } },
    tang: { label: "Tangente", gen() {
      const a = nz(-3, 3), b = rnd(-4, 4), c = rnd(-5, 5), x0 = rnd(-2, 2), f0 = a * x0 * x0 + b * x0 + c, d = 2 * a * x0 + b, p = f0 - d * x0;
      return { tex: R`f(x)=${poly([a, b, c])}`, ask: R`La tangente au point d'abscisse $${x0}$ a pour équation $y=mx+p$. Donne $m$ puis $p$.`, ans: [d, p], ord: 1, u: "m ; p",
        s: [R`$f'(x)=${lin(2 * a, b)}$, donc $f'(${x0})=${T(d)}$ et $f(${x0})=${T(f0)}$.`, R`$y=${T(d)}(x${x0 ? sb(-x0) : ""})${sb(f0)}$, soit $y=${lin(d, p)}$.`] };
    } },
    infl: { label: "Point d'inflexion", gen() {
      const a = pick([1, -1, 2]), x0 = nz(-3, 3), c = rnd(-5, 5), d = rnd(-6, 6), b = -3 * a * x0; // f = ax³ + bx² + cx + d ; f'' = 6ax + 2b nul en x0
      const y0 = a * x0 ** 3 + b * x0 ** 2 + c * x0 + d;
      return { tex: R`f(x)=${poly([a, b, c, d])}`, ask: "Donne les coordonnées du point d'inflexion de la courbe.", ans: [x0, y0], ord: 1, u: "x ; y",
        s: [R`$f''(x)=${lin(6 * a, 2 * b)}$, qui s'annule en changeant de signe en $x=${x0}$.`, R`$f(${x0})=${T(y0)}$ : point d'inflexion $(${x0}\,;${T(y0)})$.`] };
    } },
    convq: { label: "Convexe ou concave ?", gen() {
      const C = [[R`f''(x)=x^2+1`, "convexe sur ℝ"], [R`f''(x)=-\mathrm e^{x}`, "concave sur ℝ"], [R`f'(x)=\mathrm e^{x}`, "convexe sur ℝ"], [R`f'(x)=-x^3`, "concave sur ℝ"], [R`f(x)=\mathrm e^{-x}`, "convexe sur ℝ"], [R`f(x)=-x^2+3x`, "concave sur ℝ"], [R`f(x)=\sqrt x`, "concave sur [0 ; +∞["], [R`f(x)=x^4`, "convexe sur ℝ"]];
      const [t, good] = pick(C), all = ["convexe sur ℝ", "concave sur ℝ", "concave sur [0 ; +∞[", "ni convexe ni concave"];
      return { tex: t, ask: "Que peut-on dire de la fonction f ?", qcm: qcm(good, all.filter(x => x !== good)), s: [R`Convexe $\iff f'$ croissante $\iff f''\geq0$ ; concave dans le cas contraire.`, "Réponse : " + good + "."] };
    } }
  };

  /* ====================== LOGARITHME ====================== */
  G.tln = {
    eq: { label: "Équations avec ln", gen() {
      const x0 = rnd(1, 8), a = nz(-3, 4), c = nz(-3, 4); if (a === c) return G.tln.eq.gen();
      const b = rnd(1, 6) - a * x0, d = (a * x0 + b) - c * x0; // a·x0+b = c·x0+d > 0
      return { tex: R`\ln(${lin(a, b)})=\ln(${lin(c, d)})`, ask: "Résous cette équation.", ans: [x0], u: "x",
        s: [R`Il faut $${lin(a, b)}>0$ et $${lin(c, d)}>0$.`, R`$${lin(a, b)}=${lin(c, d)}\iff ${T(a - c)}x=${T(d - b)}\iff x=${T(x0)}$.`, R`Vérification : les deux expressions valent $${a * x0 + b}>0$ : $S=\{${x0}\}$.`] };
    } },
    dec: { label: "Propriétés algébriques", gen() {
      const a = rnd(0, 5), b = rnd(0, 3), c = rnd(0, 2); if (a + b + c < 2) return G.tln.dec.gen();
      const N = Math.pow(2, a) * Math.pow(3, b) * Math.pow(5, c);
      return { ask: R`On écrit $\ln${N}=a\ln2+b\ln3+c\ln5$. Donne $a$, $b$, $c$.`, ans: [a, b, c], ord: 1, u: "a ; b ; c",
        s: [R`$${N}=2^{${a}}\times3^{${b}}\times5^{${c}}$.`, R`$\ln${N}=${a}\ln2+${b}\ln3+${c}\ln5$.`] };
    } },
    seuil: { label: "Seuil d'une suite géométrique", gen() {
      const up = Math.random() < 0.5;
      if (up) { const q = pick([1.02, 1.05, 1.1, 1.5, 2, 3]), A = pick([2, 10, 100, 1000]), n = Math.floor(Math.log(A) / Math.log(q)) + 1;
        return { ask: R`Quel est le plus petit entier $n$ tel que $${D(q)}^n>${A}$ ?`, ans: [n], u: "n", s: [R`$n\ln${D(q)}>\ln${A}$ et $\ln${D(q)}>0$ : $n>\dfrac{\ln${A}}{\ln${D(q)}}\approx${dec(Math.log(A) / Math.log(q))}$.`, R`$n=${n}$.`] }; }
      const q = pick([0.5, 0.8, 0.9, 0.95, 0.99]), A = pick([0.1, 0.01, 0.001]), n = Math.floor(Math.log(A) / Math.log(q)) + 1;
      return { ask: R`Quel est le plus petit entier $n$ tel que $${D(q)}^n<${D(A)}$ ?`, ans: [n], u: "n", s: [R`$n\ln${D(q)}<\ln${D(A)}$ ; on divise par $\ln${D(q)}<0$, le sens change : $n>\dfrac{\ln${D(A)}}{\ln${D(q)}}\approx${dec(Math.log(A) / Math.log(q))}$.`, R`$n=${n}$.`] };
    } },
    der: { label: "Dériver ln u", gen() {
      const a = nz(-3, 3), b = rnd(-4, 4), c = rnd(1, 6), x0 = rnd(-2, 2); const u0 = x0 * x0 + b * x0 + c; if (u0 <= 0) return G.tln.der.gen();
      const du = 2 * x0 + b;
      return { tex: R`f(x)=\ln(${poly([1, b, c])})`, ask: R`Calcule $f'(${x0})$.`, ans: [du / u0], u: "",
        s: [R`$(\ln u)'=\dfrac{u'}{u}$ : $f'(x)=\dfrac{${lin(2, b)}}{${poly([1, b, c])}}$.`, R`$f'(${x0})=\dfrac{${du}}{${u0}}=${frac(du, u0)}$.`] };
    } },
    expeq: { label: "Équations exponentielles", gen() {
      const a = nz(-3, 3), b = rnd(-4, 4), k = pick([2, 3, 5, 10, 0.5]), x = (Math.log(k) - b) / a;
      return { tex: R`\mathrm e^{${lin(a, b)}}=${D(k)}`, ask: "Résous cette équation (valeur approchée à 0,01 acceptée).", ans: [x], u: "x",
        s: [R`On applique $\ln$ : $${lin(a, b)}=\ln${D(k)}$.`, R`$x=\dfrac{\ln${D(k)}${b ? sb(-b) : ""}}{${T(a)}}\approx${dec(x)}$.`] };
    } }
  };

  /* ====================== PRIMITIVES ====================== */
  G.tprim = {
    poly: { label: "Primitive d'un polynôme", gen() {
      const a = rnd(-2, 3) * 3, b = rnd(-3, 3) * 2, c = rnd(-5, 5), x0 = rnd(-1, 1), y0 = rnd(-5, 5), x1 = rnd(-2, 2);
      const F = x => (a / 3) * x ** 3 + (b / 2) * x ** 2 + c * x, C = y0 - F(x0), v = F(x1) + C;
      return { tex: R`f(x)=${poly([a, b, c])}`, ask: R`$F$ est la primitive de $f$ telle que $F(${x0})=${T(y0)}$. Calcule $F(${x1})$.`, ans: [v], u: "",
        s: [R`$F(x)=${poly([a / 3, b / 2, c, 0])}+C$.`, R`$F(${x0})=${T(F(x0))}+C=${T(y0)}$, donc $C=${T(C)}$.`, R`$F(${x1})=${T(F(x1))}${sb(C)}=${T(v)}$.`] };
    } },
    expo: { label: "Avec l'exponentielle", gen() {
      const a = nz(-3, 3), k = nz(-3, 3);
      return { tex: R`f(x)=${k === 1 ? "" : k === -1 ? "-" : k}\mathrm e^{${a === 1 ? "" : a === -1 ? "-" : a}x}`, ask: R`$F$ est la primitive de $f$ qui s'annule en $0$. Calcule $F(0{,}5)$ (arrondi à $0{,}01$).`, ans: [(k / a) * (Math.exp(a * 0.5) - 1)], u: "",
        s: [R`Une primitive de $\mathrm e^{ax}$ est $\frac1a\mathrm e^{ax}$ : $F(x)=${frac(k, a)}\mathrm e^{${a}x}+C$.`, R`$F(0)=${frac(k, a)}+C=0$, donc $C=${frac(-k, a)}$.`, R`$F(0{,}5)=${frac(k, a)}\left(\mathrm e^{${T(a / 2)}}-1\right)\approx${dec((k / a) * (Math.exp(a * 0.5) - 1))}$.`] };
    } },
    forme: { label: "Reconnaître une forme", gen() {
      const C = [
        [R`f(x)=2x\,\mathrm e^{x^2}`, R`$\mathrm e^{x^2}$`, [R`$x^2\mathrm e^{x^2}$`, R`$2\mathrm e^{x^2}$`, R`$\mathrm e^{2x}$`]],
        [R`f(x)=\dfrac{2x}{x^2+3}`, R`$\ln(x^2+3)$`, [R`$\dfrac{1}{x^2+3}$`, R`$-\dfrac{1}{x^2+3}$`, R`$2\ln(x^2+3)$`]],
        [R`f(x)=\dfrac{1}{(x+2)^2}`, R`$-\dfrac{1}{x+2}$`, [R`$\ln(x+2)^2$`, R`$\dfrac{1}{x+2}$`, R`$-\dfrac{2}{(x+2)^3}$`]],
        [R`f(x)=\cos x\,\mathrm e^{\sin x}`, R`$\mathrm e^{\sin x}$`, [R`$\sin x\,\mathrm e^{\sin x}$`, R`$\mathrm e^{\cos x}$`, R`$-\mathrm e^{\sin x}$`]],
        [R`f(x)=\dfrac{\ln x}{x}`, R`$\dfrac{(\ln x)^2}{2}$`, [R`$\ln(\ln x)$`, R`$\dfrac{1}{x^2}$`, R`$(\ln x)^2$`]],
        [R`f(x)=\sin(3x)`, R`$-\dfrac13\cos3x$`, [R`$\dfrac13\cos3x$`, R`$-3\cos3x$`, R`$3\cos3x$`]],
        [R`f(x)=\dfrac{3}{\sqrt{3x+1}}`, R`$2\sqrt{3x+1}$`, [R`$\sqrt{3x+1}$`, R`$6\sqrt{3x+1}$`, R`$\ln(3x+1)$`]],
        [R`f(x)=(2x+1)^3`, R`$\dfrac{(2x+1)^4}{8}$`, [R`$\dfrac{(2x+1)^4}{4}$`, R`$6(2x+1)^2$`, R`$(2x+1)^4$`]],
        [R`f(x)=\dfrac{\mathrm e^x}{\mathrm e^x+1}`, R`$\ln(\mathrm e^x+1)$`, [R`$\mathrm e^x$`, R`$\dfrac{1}{\mathrm e^x+1}$`, R`$x$`]]
      ];
      const [t, good, bad] = pick(C);
      return { tex: t, ask: "Laquelle de ces fonctions est une primitive de f ?", qcm: qcm(good, bad), s: [R`On dérive la proposition : elle doit redonner $f$.`, R`Réponse : ${good}.`] };
    } },
    trig: { label: "Cosinus et sinus", gen() {
      const a = pick([1, 2, 3, 4]), sn = Math.random() < 0.5, x1 = pick([[1, 2], [1, 3], [1, 4], [1, 6]]), X = Math.PI * x1[0] / x1[1];
      const v = sn ? -(Math.cos(a * X) - 1) / a : Math.sin(a * X) / a;
      return { tex: R`f(x)=${sn ? R`\sin` : R`\cos`}(${a === 1 ? "" : a}x)`, ask: R`$F$ est la primitive de $f$ qui s'annule en $0$. Calcule $F\left(\frac{\pi}{${x1[1]}}\right)$ (valeur exacte ou arrondie à $0{,}01$).`, ans: [v], u: "",
        s: [sn ? R`$F(x)=-\dfrac{1}{${a}}\cos(${a}x)+C$ et $F(0)=-\dfrac1{${a}}+C=0$, donc $C=\dfrac1{${a}}$.` : R`$F(x)=\dfrac{1}{${a}}\sin(${a}x)$ (qui s'annule bien en $0$).`, R`$F\left(\frac{\pi}{${x1[1]}}\right)\approx${dec(v)}$.`] };
    } }
  };

  /* ====================== INTÉGRALES ====================== */
  const polyInt = (c, a, b) => { const n = c.length - 1; let s = 0; c.forEach((k, i) => { const p = n - i + 1; s += k * (Math.pow(b, p) - Math.pow(a, p)) / p; }); return s; };
  G.tint = {
    poly: { label: "Intégrale d'un polynôme", gen() {
      const c = [rnd(-2, 2) * 3, rnd(-3, 3) * 2, rnd(-4, 4)], a = rnd(-2, 1), b = a + rnd(1, 3), v = polyInt(c, a, b);
      const Fp = [c[0] / 3, c[1] / 2, c[2], 0];
      return { tex: R`\displaystyle\int_{${a}}^{${b}}\left(${poly(c)}\right)\mathrm dx`, ask: "Calcule cette intégrale.", ans: [v], u: "",
        s: [R`Primitive : $F(x)=${poly(Fp)}$.`, R`$F(${b})-F(${P(a)})=${T(polyInt(c, 0, b))}-${P(polyInt(c, 0, a))}=${T(v)}$.`] };
    } },
    aire: { label: "Aire entre deux courbes", gen() {
      const r1 = rnd(-2, 1), r2 = r1 + rnd(1, 3), k = pick([1, 2, 3]); // f − g = −k(x−r1)(x−r2) ≥ 0 entre r1 et r2
      const c = [-k, k * (r1 + r2), -k * r1 * r2], v = polyInt(c, r1, r2), gB = rnd(-2, 2), gC = rnd(-3, 3);
      const f = [c[0] + 1, c[1] + gB, c[2] + gC], g = [1, gB, gC];
      return { tex: R`f(x)=${poly(f)}\qquad g(x)=${poly(g)}`, ask: R`Sur $[${r1}\,;${r2}]$, la courbe de $f$ est au-dessus de celle de $g$. Calcule l'aire entre les deux courbes.`, ans: [v], u: "u.a.",
        s: [R`$f(x)-g(x)=${poly(c)}$.`, R`$\mathcal A=\displaystyle\int_{${r1}}^{${r2}}\left(${poly(c)}\right)\mathrm dx=${T(v)}$ u.a.`] };
    } },
    moy: { label: "Valeur moyenne", gen() {
      const c = [rnd(-1, 2) * 3, rnd(-2, 2) * 2, rnd(-3, 3)], a = 0, b = pick([1, 2, 3]), v = polyInt(c, a, b) / (b - a);
      return { tex: R`f(x)=${poly(c)}`, ask: R`Calcule la valeur moyenne de $f$ sur $[0\,;${b}]$.`, ans: [v], u: "",
        s: [R`$\displaystyle\int_0^{${b}}f(x)\,\mathrm dx=${T(polyInt(c, a, b))}$.`, R`$\mu=\dfrac{1}{${b}}\times${P(polyInt(c, a, b))}=${T(v)}$.`] };
    } },
    expo: { label: "Avec l'exponentielle", gen() {
      const a = nz(-2, 3), k = nz(-3, 3), b = pick([1, 2]), v = (k / a) * (Math.exp(a * b) - 1);
      return { tex: R`\displaystyle\int_0^{${b}}${k === 1 ? "" : k === -1 ? "-" : k}\mathrm e^{${a === 1 ? "" : a === -1 ? "-" : a}x}\,\mathrm dx`, ask: "Calcule cette intégrale (arrondi à 0,01).", ans: [v], u: "",
        s: [R`Primitive : $${frac(k, a)}\mathrm e^{${a}x}$.`, R`$${frac(k, a)}\left(\mathrm e^{${a * b}}-1\right)\approx${dec(v)}$.`] };
    } },
    ipp: { label: "Intégration par parties", gen() {
      const a = pick([1, 2, -1]), v = a === 1 ? 1 : a === 2 ? (Math.exp(2) + 1) / 4 : 1 - 2 / Math.E;
      return { tex: R`\displaystyle\int_0^1x\,\mathrm e^{${a === 1 ? "" : a === -1 ? "-" : a}x}\,\mathrm dx`, ask: "Calcule cette intégrale par parties (arrondi à 0,01).", ans: [v], u: "",
        s: [R`$u=x$, $u'=1$ ; $v'=\mathrm e^{${a}x}$, $v=${frac(1, a)}\mathrm e^{${a}x}$.`, R`$I=\left[${frac(1, a)}x\mathrm e^{${a}x}\right]_0^1-${frac(1, a)}\displaystyle\int_0^1\mathrm e^{${a}x}\,\mathrm dx=${frac(1, a)}\mathrm e^{${a}}-${frac(1, a * a)}\left(\mathrm e^{${a}}-1\right)\approx${dec(v)}$.`] };
    } }
  };

  /* ====================== ÉQUATIONS DIFFÉRENTIELLES ====================== */
  G.tdiff = {
    ayb: { label: "y′ = ay + b", gen() {
      const a = pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3]), eq = nz(-5, 5), b = -a * eq, y0 = rnd(-4, 6); if (y0 === eq) return G.tdiff.ayb.gen();
      const C = y0 - eq, x1 = pick([1, 0.5, 2]), v = C * Math.exp(a * x1) + eq;
      return { tex: R`y'=${D(a)}y${b ? sb(b) : ""}\qquad y(0)=${y0}`.replace("=1y", "=y").replace("=-1y", "=-y"), ask: R`Calcule $y(${D(x1)})$ (arrondi à $0{,}01$).`, ans: [v], u: "",
        s: [R`Solution constante : $0=${D(a)}k${b ? sb(b) : ""}$, $k=${T(eq)}$. Solutions : $y=C\mathrm e^{${D(a)}x}${sb(eq)}$.`, R`$y(0)=C${sb(eq)}=${y0}$, donc $C=${T(C)}$.`, R`$y(${D(x1)})=${T(C)}\mathrm e^{${D(a * x1)}}${sb(eq)}\approx${dec(v)}$.`] };
    } },
    cst: { label: "Solution constante", gen() {
      const a = nz(-5, 5), eq = nz(-6, 6), b = -a * eq;
      return { tex: R`y'=${a === 1 ? "" : a === -1 ? "-" : a}y${sb(b)}`, ask: "Donne la solution constante de cette équation.", ans: [eq], u: "",
        s: [R`Une constante $k$ a une dérivée nulle : $0=${T(a)}k${sb(b)}$.`, R`$k=${T(eq)}$.`] };
    } },
    aff: { label: "Solution particulière affine", gen() {
      const k = nz(-3, 3), a = nz(-3, 3), b = rnd(-4, 4), m = -k * a, p = a - k * b; // g = ax + b solution de y' = ky + mx + p
      return { tex: R`y'=${k === 1 ? "" : k === -1 ? "-" : k}y${sb(m)}x${p ? sb(p) : ""}`.replace(/([+-])1x/, "$1x"), ask: R`Trouve la solution particulière affine $g(x)=ax+b$ : donne $a$ puis $b$.`, ans: [a, b], ord: 1, u: "a ; b",
        s: [R`$g'(x)=a$ : $a=${T(k)}(ax+b)${sb(m)}x${p ? sb(p) : ""}$ pour tout $x$.`, R`Coefficient de $x$ : $${T(k)}a${sb(m)}=0\Rightarrow a=${T(a)}$ ; constante : $a=${T(k)}b${p ? sb(p) : ""}\Rightarrow b=${T(b)}$.`] };
    } },
    seuil: { label: "Modélisation", gen() {
      const k = pick([0.05, 0.1, 0.2]), Ta = pick([18, 20, 22]), T0 = pick([70, 80, 90]), S = pick([30, 40, 50]), t = Math.log((T0 - Ta) / (S - Ta)) / k;
      return { ask: R`Un liquide à $${T0}$ °C refroidit dans une pièce à $${Ta}$ °C selon $T'=-${D(k)}(T-${Ta})$ ($t$ en minutes). Au bout de combien de minutes atteint-il $${S}$ °C ? (arrondi à $0{,}1$)`, ans: [t], tol: 0.06, u: "min",
        s: [R`$T(t)=${T0 - Ta}\mathrm e^{-${D(k)}t}+${Ta}$.`, R`$${T0 - Ta}\mathrm e^{-${D(k)}t}=${S - Ta}\iff t=\dfrac{\ln\frac{${T0 - Ta}}{${S - Ta}}}{${D(k)}}\approx${dec(t, 1)}$ min.`] };
    } }
  };

  /* ====================== FONCTIONS TRIGONOMÉTRIQUES ====================== */
  const PI = Math.PI;
  const REM = [[1, 3, R`\dfrac12`, R`\dfrac{\sqrt3}{2}`], [1, 4, R`\dfrac{\sqrt2}{2}`, R`\dfrac{\sqrt2}{2}`], [1, 6, R`\dfrac{\sqrt3}{2}`, R`\dfrac12`]]; // [k, n, cos(kπ/n), sin(kπ/n)]
  G.ttrig = {
    per: { label: "Période", gen() {
      const a = pick([2, 3, 4, 5, 0.5]), f = pick(["cos", "sin"]), b = rnd(-3, 3);
      return { tex: R`f(x)=${"\\" + f}(${a === 0.5 ? R`\tfrac{x}{2}` : a + "x"}${b ? sb(b) : ""})`, ask: "Quelle est la période de f ? (valeur exacte comme 2pi/3, ou arrondie)", ans: [2 * PI / a], u: "",
        s: [R`$\cos(ax+b)$ et $\sin(ax+b)$ ont pour période $\dfrac{2\pi}{a}$.`, R`Ici $T=\dfrac{2\pi}{${D(a)}}=${piFrac2(2, a)}$.`] };
    } },
    eqc: { label: "Équations", gen() {
      const [k, n, c, sn] = pick(REM), neg = Math.random() < 0.5, isCos = Math.random() < 0.5;
      const a = PI * k / n; let sol;
      if (isCos) sol = neg ? [PI - a, PI + a] : [a, 2 * PI - a]; else sol = neg ? [PI + a, 2 * PI - a] : [a, PI - a];
      const val = (neg ? "-" : "") + (isCos ? c : sn);
      return { tex: R`${isCos ? "\\cos" : "\\sin"}\,x=${val}\qquad x\in[0\,;2\pi[`, ask: "Résous cette équation (tape par exemple pi/3 ; 5pi/3).", ans: sol, u: "x₁ ; x₂",
        s: [isCos ? R`$\cos x=\cos\alpha\iff x=\pm\alpha+2k\pi$.` : R`$\sin x=\sin\alpha\iff x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$.`, R`Solutions dans $[0;2\pi[$ : $${M.ans(sol[0]).replace("π", R`\pi`)}$ et $${M.ans(sol[1]).replace("π", R`\pi`)}$.`] };
    } },
    der: { label: "Dérivées", gen() {
      const a = pick([1, 2, 3]), f = pick(["cos", "sin"]), [k, n] = pick([[0, 1], [1, 2], [1, 1], [1, 3], [1, 6], [1, 4]]), x0 = PI * k / n;
      const v = f === "sin" ? a * Math.cos(a * x0) : -a * Math.sin(a * x0);
      const xs = k === 0 ? "0" : n === 1 ? R`\pi` : R`\frac{\pi}{${n}}`;
      return { tex: R`f(x)=${"\\" + f}(${a === 1 ? "" : a}x)`, ask: R`Calcule $f'\left(${xs}\right)$ (valeur exacte ou arrondie à $0{,}01$).`, ans: [v], u: "",
        s: [f === "sin" ? R`$f'(x)=${a === 1 ? "" : a}\cos(${a === 1 ? "" : a}x)$.` : R`$f'(x)=-${a === 1 ? "" : a}\sin(${a === 1 ? "" : a}x)$.`, R`$f'\left(${xs}\right)\approx${dec(v)}$.`] };
    } },
    lim0: { label: "Limite en 0", gen() {
      const a = nz(-6, 6), b = pick([1, 2, 3]);
      return { tex: R`\lim_{x\to0}\dfrac{\sin(${a === 1 ? "" : a === -1 ? "-" : a}x)}{${b === 1 ? "" : b}x}`, ask: "Calcule cette limite.", ans: [a / b], u: "",
        s: [R`$\dfrac{\sin(${a}x)}{${b}x}=\dfrac{${a}}{${b}}\times\dfrac{\sin(${a}x)}{${a}x}$ et $\dfrac{\sin X}{X}\to1$ quand $X\to0$.`, R`Limite : $${frac(a, b)}$.`] };
    } },
    par: { label: "Parité", gen() {
      const C = [[R`f(x)=x\sin x`, "paire"], [R`f(x)=x^2\sin x`, "impaire"], [R`f(x)=\cos(3x)`, "paire"], [R`f(x)=\sin x\cos x`, "impaire"], [R`f(x)=x+\cos x`, "ni paire ni impaire"], [R`f(x)=\dfrac{\sin x}{x}`, "paire"], [R`f(x)=x^3-\sin x`, "impaire"], [R`f(x)=\sin^2 x`, "paire"], [R`f(x)=\sin x+1`, "ni paire ni impaire"]];
      const [t, good] = pick(C), all = ["paire", "impaire", "ni paire ni impaire", "paire et impaire"];
      return { tex: t, ask: "La fonction f est :", qcm: qcm(good, all.filter(x => x !== good)), s: [R`On calcule $f(-x)$ avec $\cos(-x)=\cos x$ et $\sin(-x)=-\sin x$.`, "Réponse : " + good + "."] };
    } }
  };
  function piFrac2(num, a) { // 2π/a en LaTeX
    if (a === 0.5) return R`4\pi`; if (a === 2) return R`\pi`; return R`\dfrac{${num === 2 && a % 2 === 0 ? "" : num}\pi}{${a % 2 === 0 ? a / 2 : a}}`;
  }

  /* ====================== LOI BINOMIALE ====================== */
  const bin = (n, p, k) => C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  G.tbinom = {
    pk: { label: "P(X = k)", gen() {
      const n = rnd(3, 8), p = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), k = rnd(0, n), v = bin(n, p, k);
      return { tex: R`X\sim\mathcal B(${n}\,;${D(p)})`, ask: R`Calcule $P(X=${k})$ (arrondi à $0{,}001$).`, ans: [v], tol: 0.0011, u: "",
        s: [R`$P(X=${k})=\dbinom{${n}}{${k}}\times${D(p)}^{${k}}\times${D(+(1 - p).toFixed(2))}^{${n - k}}$.`, R`$=${C(n, k)}\times${D(+Math.pow(p, k).toPrecision(4))}\times${D(+Math.pow(1 - p, n - k).toPrecision(4))}\approx${dec(v, 3)}$.`] };
    } },
    aumoins: { label: "Au moins un succès", gen() {
      const n = rnd(3, 15), p = pick([0.05, 0.1, 0.2, 0.3, 0.5]), v = 1 - Math.pow(1 - p, n);
      return { tex: R`X\sim\mathcal B(${n}\,;${D(p)})`, ask: R`Calcule $P(X\geq1)$ (arrondi à $0{,}001$).`, ans: [v], tol: 0.0011, u: "",
        s: [R`$P(X\geq1)=1-P(X=0)=1-${D(+(1 - p).toFixed(2))}^{${n}}$.`, R`$\approx${dec(v, 3)}$.`] };
    } },
    esp: { label: "Espérance et variance", gen() {
      const n = pick([10, 20, 25, 40, 50, 100, 200]), p = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.05]);
      if (Math.random() < 0.5) return { tex: R`X\sim\mathcal B(${n}\,;${D(p)})`, ask: R`Calcule $E(X)$.`, ans: [n * p], u: "", s: [R`$E(X)=np=${n}\times${D(p)}=${dec(n * p, 3)}$.`] };
      return { tex: R`X\sim\mathcal B(${n}\,;${D(p)})`, ask: R`Calcule $V(X)$.`, ans: [n * p * (1 - p)], u: "", s: [R`$V(X)=np(1-p)=${n}\times${D(p)}\times${D(+(1 - p).toFixed(2))}=${dec(n * p * (1 - p), 3)}$.`] };
    } },
    nmin: { label: "Nombre minimal d'essais", gen() {
      const p = pick([0.05, 0.1, 0.2, 0.3, 0.02]), s2 = pick([0.9, 0.95, 0.99]), n = Math.ceil(Math.log(1 - s2) / Math.log(1 - p) - 1e-12);
      return { ask: R`Chaque essai réussit avec une probabilité $${D(p)}$, indépendamment. Combien d'essais au minimum pour que la probabilité d'au moins un succès dépasse $${D(s2)}$ ?`, ans: [n], u: "essais",
        s: [R`$1-${D(+(1 - p).toFixed(2))}^n\geq${D(s2)}\iff${D(+(1 - p).toFixed(2))}^n\leq${D(+(1 - s2).toFixed(2))}$.`, R`$n\geq\dfrac{\ln${D(+(1 - s2).toFixed(2))}}{\ln${D(+(1 - p).toFixed(2))}}\approx${dec(Math.log(1 - s2) / Math.log(1 - p))}$ (sens changé) : $n=${n}$.`] };
    } },
    trad: { label: "Traduire une phrase", gen() {
      const k = rnd(2, 5), C2 = [["au moins " + k + " succès", R`$1-P(X\leq${k - 1})$`, [R`$1-P(X\leq${k})$`, R`$P(X\leq${k})$`, R`$P(X=${k})$`]], ["au plus " + k + " succès", R`$P(X\leq${k})$`, [R`$1-P(X\leq${k})$`, R`$P(X\leq${k - 1})$`, R`$P(X\geq${k})$`]], ["strictement plus de " + k + " succès", R`$1-P(X\leq${k})$`, [R`$1-P(X\leq${k - 1})$`, R`$P(X\leq${k})$`, R`$P(X=${k + 1})$`]], ["moins de " + k + " succès (strictement)", R`$P(X\leq${k - 1})$`, [R`$P(X\leq${k})$`, R`$1-P(X\leq${k})$`, R`$P(X=${k - 1})$`]]];
      const [ph, good, bad] = pick(C2);
      return { ask: R`$X$ suit une loi binomiale. Comment calculer la probabilité d'obtenir ${ph} ?`, qcm: qcm(good, bad), s: [R`$X$ ne prend que des valeurs entières : $X>k\iff X\geq k+1$ et $X<k\iff X\leq k-1$.`, "Réponse : " + good + "."] };
    } }
  };

  /* ====================== SOMMES DE VARIABLES, GRANDS NOMBRES ====================== */
  G.tlgn = {
    lin: { label: "Espérance d'une somme", gen() {
      const ex = nz(-5, 6), ey = nz(-5, 6), a = nz(-3, 3), b = nz(-3, 3), c = rnd(-5, 5), v = a * ex + b * ey + c;
      return { ask: R`$E(X)=${ex}$ et $E(Y)=${ey}$. Calcule $E(${a === 1 ? "" : a === -1 ? "-" : a}X${b < 0 ? "-" : "+"}${Math.abs(b) === 1 ? "" : Math.abs(b)}Y${c ? sb(c) : ""})$.`, ans: [v], u: "",
        s: [R`Linéarité : $${T(a)}\times${P(ex)}+${P(b)}\times${P(ey)}${c ? sb(c) : ""}=${T(v)}$.`] };
    } },
    var: { label: "Variance d'une somme", gen() {
      const vx = rnd(1, 6), vy = rnd(1, 6), a = nz(-3, 3), b = nz(-3, 3), v = a * a * vx + b * b * vy;
      return { ask: R`$X$ et $Y$ sont indépendantes, $V(X)=${vx}$ et $V(Y)=${vy}$. Calcule $V(${a === 1 ? "" : a === -1 ? "-" : a}X${b < 0 ? "-" : "+"}${Math.abs(b) === 1 ? "" : Math.abs(b)}Y)$.`, ans: [v], u: "",
        s: [R`$V(aX+bY)=a^2V(X)+b^2V(Y)$ (indépendance).`, R`$${a * a}\times${vx}+${b * b}\times${vy}=${v}$.`] };
    } },
    bt: { label: "Bienaymé-Tchebychev", gen() {
      const V = pick([1, 4, 9, 16, 25, 0.25]), d = pick([1, 2, 5, 10, 0.5]), b = V / (d * d); if (b >= 1) return G.tlgn.bt.gen();
      return { ask: R`$V(X)=${D(V)}$. Donne la majoration de $P\big(|X-E(X)|\geq${D(d)}\big)$ fournie par l'inégalité de Bienaymé-Tchebychev.`, ans: [b], u: "",
        s: [R`$P\big(|X-E(X)|\geq\delta\big)\leq\dfrac{V(X)}{\delta^2}=\dfrac{${D(V)}}{${D(d * d)}}=${dec(b, 4)}$.`] };
    } },
    conc: { label: "Taille d'échantillon", gen() {
      const V = pick([0.25, 0.16, 0.09, 1, 4]), d = pick([0.1, 0.05, 0.2, 0.5]), al = pick([0.05, 0.1, 0.01]), n = Math.ceil(V / (al * d * d) - 1e-9);
      return { ask: R`$V(X)=${D(V)}$. Quelle taille minimale $n$ garantit, par l'inégalité de concentration, $P\big(|M_n-E(X)|\geq${D(d)}\big)\leq${D(al)}$ ?`, ans: [n], u: "n",
        s: [R`$\dfrac{V(X)}{n\delta^2}\leq${D(al)}\iff n\geq\dfrac{${D(V)}}{${D(al)}\times${D(d)}^2}=${dec(V / (al * d * d), 2)}$.`, R`$n=${n}$.`] };
    } }
  };
})();
