/* Générateurs d'exercices infinis de physique-chimie Première (même format que gens-phy.js). */
(function () {
  const { rnd, pick } = M;
  const G = window.GENS || (window.GENS = {});
  // nombre à 3 chiffres significatifs, en LaTeX (virgule, puissance de 10 si besoin)
  const N = x => { if (x === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e <= 4) return String(+x.toPrecision(3)).replace(".", "{,}"); const m = +(x / Math.pow(10, e)).toPrecision(3); return String(m).replace(".", "{,}") + "\\times10^{" + e + "}"; };
  const Z = (ask, ans, u, s) => ({ ask, ans: [ans], u, tol: Math.abs(ans) * 0.02 || 0.01, s });
  const MOL = [["d'eau", "H_2O", 18], ["de dioxyde de carbone", "CO_2", 44], ["de glucose", "C_6H_{12}O_6", 180], ["d'éthanol", "C_2H_6O", 46], ["de chlorure de sodium", "NaCl", 58.5], ["de méthane", "CH_4", 16]];

  G.qmat = {
    nm: { label: "Quantité de matière à partir d'une masse", gen() { const [nom, f, M0] = pick(MOL), m = rnd(10, 500) / 10, n = m / M0;
      return Z(`Quantité de matière contenue dans $m=${N(m)}$ g ${nom} ($\\mathrm{${f}}$, $M=${N(M0)}$ g/mol), en mol ?`, n, "mol", ["$n=m/M$.", `$n=${N(m)}/${N(M0)}\\approx${N(n)}$ mol.`]); } },
    dil: { label: "Dilution", gen() { const c0 = pick([0.1, 0.2, 0.5, 1]), F0 = pick([2, 4, 5, 10, 20, 25, 50]), v1 = pick([50, 100, 200, 250, 500]), v0 = v1 / F0;
      return Z(`On veut préparer $${v1}$ mL de solution à $${N(c0 / F0)}$ mol/L à partir d'une solution mère à $${N(c0)}$ mol/L. Volume à prélever en mL ?`, v0, "mL", ["$c_0V_0=c_1V_1$ donc $V_0=c_1V_1/c_0$.", `$V_0=${N(c0 / F0)}\\times${v1}/${N(c0)}=${N(v0)}$ mL.`]); } }
  };
  G.qavan = {
    xmax: { label: "Avancement maximal", gen() { const a = pick([1, 2, 3]), b = pick([1, 2, 3]), na = rnd(2, 30) / 10, nb = rnd(2, 30) / 10, x = Math.min(na / a, nb / b);
      return Z(`Réaction $${a > 1 ? a : ""}\\,\\mathrm A+${b > 1 ? b : ""}\\,\\mathrm B\\to\\mathrm C$ avec $n_A=${N(na)}$ mol et $n_B=${N(nb)}$ mol. Calcule $x_{\\max}$ en mol.`, x, "mol", [`A : $${N(na)}/${a}=${N(na / a)}$ ; B : $${N(nb)}/${b}=${N(nb / b)}$.`, `$x_{\\max}=${N(x)}$ mol (réactif ${na / a <= nb / b ? "A" : "B"} limitant).`]); } },
    reste: { label: "Réactif en excès restant", gen() { const b = pick([2, 3]), na = rnd(1, 10) / 10, nb = +(na * b + rnd(1, 20) / 10).toFixed(2), r = nb - b * na;
      return Z(`Réaction $\\mathrm A+${b}\\,\\mathrm B\\to\\mathrm C$, totale, avec $n_A=${N(na)}$ mol et $n_B=${N(nb)}$ mol. Quantité de B restante à la fin, en mol ?`, r, "mol", [`$x_{\\max}=${N(na)}$ mol (A limitant, car $${N(nb)}/${b}>${N(na)}$).`, `$n_B=${N(nb)}-${b}\\times${N(na)}=${N(r)}$ mol.`]); } }
  };
  G.qredox = {
    elec: { label: "Électrons échangés", gen() { const [ox, red, n] = pick([["Fe^{3+}", "Fe^{2+}", 1], ["Cu^{2+}", "Cu", 2], ["Al^{3+}", "Al", 3], ["Ag^{+}", "Ag", 1], ["Zn^{2+}", "Zn", 2], ["I_2", "2\\,I^-", 2], ["MnO_4^-", "Mn^{2+}", 5]]), q = rnd(1, 9) / 100, ne = q * n;
      return Z(`Couple $\\mathrm{${ox}}/\\mathrm{${red.replace("2\\,", "")}}$. Quantité d'électrons (mol) captés par $${N(q)}$ mol de $\\mathrm{${ox}}$ ?`, ne, "mol", [`Demi-équation : $\\mathrm{${ox}}+${n > 1 ? n : ""}e^-=\\mathrm{${red}}$.`, `$n(e^-)=${n}\\times${N(q)}=${N(ne)}$ mol.`]); } },
    h2: { label: "Métal et acide", gen() { const [nom, M0] = pick([["fer", 55.8], ["zinc", 65.4], ["magnésium", 24.3]]), m = rnd(5, 60) / 10, n = m / M0, V = n * 24;
      return Z(`$${N(m)}$ g de ${nom} ($M=${N(M0)}$ g/mol) réagit totalement avec un acide en excès selon $\\mathrm{M}+2\\,\\mathrm H^+\\to\\mathrm M^{2+}+\\mathrm H_2$. Volume de dihydrogène en L ($V_m=24$ L/mol) ?`, V, "L", [`$n(\\mathrm{H_2})=n(\\mathrm M)=${N(m)}/${N(M0)}=${N(n)}$ mol.`, `$V=n\\,V_m=${N(V)}$ L.`]); } }
  };
  G.qdos = {
    beer: { label: "Concentration par Beer-Lambert", gen() { const k = pick([120, 250, 400, 800, 1500]), A = rnd(10, 150) / 100, c = A / k;
      return Z(`Droite d'étalonnage : $A=k\\,c$ avec $k=${k}$ L/mol. On mesure $A=${N(A)}$. Concentration en mol/L ?`, c, "mol/L", ["$c=A/k$.", `$c=${N(A)}/${k}\\approx${N(c)}$ mol/L.`]); } },
    titr: { label: "Titrage : concentration", gen() { const [a, b, eq] = pick([[1, 1, "A+B"], [1, 2, "A+2\\,B"], [2, 5, "2\\,A+5\\,B"], [5, 2, "5\\,A+2\\,B"]]), cb = pick([0.01, 0.02, 0.05, 0.1]), va = pick([10, 20, 25]), ve = rnd(60, 240) / 10, ca = a / b * cb * ve / va;
      return Z(`Titrage de $V_A=${va}$ mL de A par B à $c_B=${N(cb)}$ mol/L, réaction $\\mathrm{${eq}}\\to\\ldots$ ; $V_E=${N(ve)}$ mL. Calcule $c_A$ en mol/L.`, ca, "mol/L", [`À l'équivalence : $\\dfrac{c_AV_A}{${a}}=\\dfrac{c_BV_E}{${b}}$.`, `$c_A=\\dfrac{${a}}{${b}}\\times\\dfrac{${N(cb)}\\times${N(ve)}}{${va}}\\approx${N(ca)}$ mol/L.`]); } }
  };
  G.qlewis = {
    val: { label: "Électrons de valence d'une molécule", gen() { const [f, n] = pick([["H_2O", 8], ["NH_3", 8], ["CH_4", 8], ["CO_2", 16], ["HCl", 8], ["C_2H_6", 14], ["CH_2O", 12], ["HCN", 10], ["N_2", 10], ["O_2", 12], ["C_2H_4", 12], ["CH_4O", 14]]);
      return Z(`Combien de doublets (liants et non liants) dans le schéma de Lewis de $\\mathrm{${f}}$ ? (H : 1, C : 4, N : 5, O : 6, Cl : 7 électrons de valence)`, n / 2, "", ["Additionne les électrons de valence.", `${n} électrons, soit $${n / 2}$ doublets.`]); } },
    dchi: { label: "Écart d'électronégativité", gen() { const X = { H: 2.2, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Cl: 3.16, S: 2.58 }, a = pick(["H", "C"]), b = pick(["N", "O", "F", "Cl", "S"]), d = X[b] - X[a];
      return Z(`$\\chi(\\mathrm{${a}})=${N(X[a])}$ et $\\chi(\\mathrm{${b}})=${N(X[b])}$. Calcule l'écart $\\Delta\\chi$ pour la liaison ${a}–${b}.`, d, "", ["$\\Delta\\chi=|\\chi_1-\\chi_2|$.", `$\\Delta\\chi=${N(d)}$ : liaison ${d > 0.4 ? "polarisée" : "peu polarisée"}.`]); } }
  };
  G.qcohe = {
    ions: { label: "Concentration d'un ion après dissolution", gen() { const [f, ion, k] = pick([["CaCl_2", "Cl^-", 2], ["Na_2SO_4", "Na^+", 2], ["AlCl_3", "Cl^-", 3], ["FeCl_3", "Cl^-", 3], ["K_3PO_4", "K^+", 3], ["MgCl_2", "Cl^-", 2], ["NaCl", "Na^+", 1]]), c = pick([0.01, 0.02, 0.05, 0.1, 0.2]), r = k * c;
      return Z(`On dissout $\\mathrm{${f}}$ à $c=${N(c)}$ mol/L. Concentration en ions $\\mathrm{${ion}}$ en mol/L ?`, r, "mol/L", [`Un $\\mathrm{${f}}$ libère ${k} ion${k > 1 ? "s" : ""} $\\mathrm{${ion}}$.`, `$[\\mathrm{${ion}}]=${k}\\times${N(c)}=${N(r)}$ mol/L.`]); } },
    sol: { label: "Solubilité", gen() { const s = pick([36, 120, 200, 360, 2000]), V = pick([50, 100, 150, 250, 400]), m = s * V / 1000;
      return Z(`Solubilité d'un composé : $${s}$ g/L. Masse maximale dissoute dans $${V}$ mL d'eau, en g ?`, m, "g", ["$m=s\\times V$ (V en L).", `$m=${s}\\times${N(V / 1000)}=${N(m)}$ g.`]); } }
  };
  G.qorga = {
    alc: { label: "Formule brute d'un alcane", gen() { const n = rnd(1, 10), h = 2 * n + 2;
      return Z(`Combien d'atomes d'hydrogène dans un alcane à ${n} atome${n > 1 ? "s" : ""} de carbone ?`, h, "", ["Alcane : $\\mathrm C_n\\mathrm H_{2n+2}$.", `$2\\times${n}+2=${h}$.`]); } },
    rdt: { label: "Rendement d'une synthèse", gen() { const nm = pick([0.05, 0.1, 0.2, 0.25, 0.5]), M0 = pick([88, 102, 130, 138, 180]), r = rnd(40, 95) / 100, m = +(nm * M0 * r).toPrecision(3), eta = m / (nm * M0);
      return Z(`On attend au maximum $${N(nm)}$ mol de produit ($M=${M0}$ g/mol) et on en obtient $${N(m)}$ g. Rendement (nombre décimal) ?`, eta, "", [`$m_{\\max}=${N(nm)}\\times${M0}=${N(nm * M0)}$ g.`, `$\\eta=${N(m)}/${N(nm * M0)}\\approx${N(eta)}$.`]); } }
  };
  G.qcomb = {
    q: { label: "Énergie libérée par une combustion", gen() { const [nom, M0, E] = pick([["méthane", 16, 890], ["propane", 44, 2220], ["butane", 58, 2880], ["éthanol", 46, 1370], ["octane", 114, 5470]]), m = rnd(10, 200), Q = m / M0 * E;
      return Z(`Énergie libérée (kJ) par la combustion de $${m}$ g de ${nom} ($M=${M0}$ g/mol, $E_{\\text{comb}}=${E}$ kJ/mol) ?`, Q, "kJ", [`$n=${m}/${M0}=${N(m / M0)}$ mol.`, `$Q=n\\,E_{\\text{comb}}\\approx${N(Q)}$ kJ.`]); } },
    liaison: { label: "Énergie de réaction (liaisons)", gen() { const r = rnd(150, 300) * 10, f = rnd(150, 300) * 10, d = r - f;
      if (d === 0) return this.gen();
      return Z(`Somme des énergies des liaisons rompues : $${r}$ kJ/mol ; formées : $${f}$ kJ/mol. Calcule $\\Delta E$ en kJ/mol.`, d, "kJ/mol", ["$\\Delta E=\\sum D_{\\text{rompues}}-\\sum D_{\\text{formées}}$.", `$\\Delta E=${r}-${f}=${d}$ kJ/mol (${d < 0 ? "énergie libérée" : "énergie absorbée"}).`]); } }
  };
  G.qchamp = {
    coul: { label: "Loi de Coulomb", gen() { const q1 = rnd(1, 9), q2 = rnd(1, 9), d = pick([0.05, 0.1, 0.2, 0.3, 0.5]), F = 9e9 * q1 * 1e-6 * q2 * 1e-6 / (d * d);
      return Z(`Deux charges de $${q1}$ µC et $${q2}$ µC sont à $${N(d)}$ m l'une de l'autre. Force électrique en N ($k=9{,}0\\times10^9$ SI) ?`, F, "N", ["$F=k|q_Aq_B|/d^2$, charges en C.", `$F=9{,}0\\times10^9\\times\\dfrac{${N(q1 * 1e-6)}\\times${N(q2 * 1e-6)}}{${N(d * d)}}\\approx${N(F)}$ N.`]); } },
    cond: { label: "Champ dans un condensateur", gen() { const U = pick([50, 100, 200, 500, 1000, 2000]), d = pick([1, 2, 4, 5, 10]), E = U / (d * 1e-3);
      return Z(`Condensateur plan : $U=${U}$ V, plaques distantes de $${d}$ mm. Champ électrostatique en V/m ?`, E, "V/m", ["$E=U/d$ avec $d$ en m.", `$E=${U}/${N(d * 1e-3)}=${N(E)}$ V/m.`]); } }
  };
  G.qflu = {
    prof: { label: "Pression en profondeur", gen() { const h = rnd(2, 60), rho = pick([1000, 1030]), P = 1.013e5 + rho * 9.81 * h;
      return Z(`Pression à $${h}$ m sous la surface d'un liquide de masse volumique $${rho}$ kg/m³ ($P_{\\text{atm}}=1{,}013\\times10^5$ Pa, $g=9{,}81$), en Pa ?`, P, "Pa", ["$P=P_{\\text{atm}}+\\rho g h$.", `$P=1{,}013\\times10^5+${rho}\\times9{,}81\\times${h}\\approx${N(P)}$ Pa.`]); } },
    mar: { label: "Loi de Mariotte", gen() { const p1 = pick([1, 1.5, 2, 3]), v1 = pick([0.5, 1, 2, 3, 5]), p2 = pick([0.5, 1, 2.5, 4, 6]), v2 = p1 * v1 / p2;
      if (p2 === p1) return this.gen();
      return Z(`Un gaz occupe $${N(v1)}$ L sous $${N(p1)}\\times10^5$ Pa. À température constante, la pression devient $${N(p2)}\\times10^5$ Pa. Nouveau volume en L ?`, v2, "L", ["$P_1V_1=P_2V_2$.", `$V_2=${N(p1)}\\times${N(v1)}/${N(p2)}\\approx${N(v2)}$ L.`]); } }
  };
  G.qmvt = {
    newt: { label: "Variation de vitesse et force", gen() { const m = pick([0.5, 2, 5, 60, 800, 1200]), F = pick([2, 5, 10, 50, 600, 2400, 3000]), dt = pick([0.5, 1, 2, 4, 5]), dv = F * dt / m;
      return Z(`Un système de masse $${N(m)}$ kg subit une force résultante constante de $${F}$ N pendant $${N(dt)}$ s. Variation de sa vitesse en m/s ?`, dv, "m/s", ["$\\sum F\\approx m\\,\\Delta v/\\Delta t$ donc $\\Delta v=\\sum F\\,\\Delta t/m$.", `$\\Delta v=${F}\\times${N(dt)}/${N(m)}\\approx${N(dv)}$ m/s.`]); } },
    chute: { label: "Vitesse en chute libre", gen() { const t = rnd(5, 40) / 10, v = 9.81 * t;
      return Z(`Un objet est lâché sans vitesse et tombe en chute libre pendant $${N(t)}$ s ($g=9{,}81$ m/s²). Vitesse atteinte en m/s ?`, v, "m/s", ["$v=g\\,t$.", `$v=9{,}81\\times${N(t)}\\approx${N(v)}$ m/s.`]); } }
  };
  G.qelec = {
    gen: { label: "Tension d'un générateur réel", gen() { const E = pick([1.5, 4.5, 6, 9, 12]), r = pick([0.2, 0.5, 1, 1.5, 2]), I = rnd(1, 20) / 10, U = E - r * I;
      if (U <= 0) return this.gen();
      return Z(`Générateur : $E=${N(E)}$ V, $r=${N(r)}$ Ω, il débite $I=${N(I)}$ A. Tension à ses bornes en V ?`, U, "V", ["$U=E-rI$.", `$U=${N(E)}-${N(r)}\\times${N(I)}=${N(U)}$ V.`]); } },
    joule: { label: "Effet Joule", gen() { const R = pick([10, 22, 47, 100, 220, 470]), I = rnd(5, 50) / 100, P = R * I * I;
      return Z(`Puissance dissipée par effet Joule dans un résistor de $${R}$ Ω parcouru par $${N(I)}$ A, en W ?`, P, "W", ["$P=RI^2$.", `$P=${R}\\times${N(I)}^2\\approx${N(P)}$ W.`]); } }
  };
  G.qener = {
    ec: { label: "Énergie cinétique", gen() { const m = pick([0.06, 0.45, 2, 70, 1000, 1500]), kmh = pick([18, 36, 54, 72, 90, 108, 130]), v = kmh / 3.6, E = 0.5 * m * v * v;
      return Z(`Énergie cinétique d'un objet de $${N(m)}$ kg lancé à $${kmh}$ km/h, en J ?`, E, "J", [`$v=${kmh}/3{,}6=${N(v)}$ m/s.`, `$E_c=\\tfrac12\\times${N(m)}\\times${N(v)}^2\\approx${N(E)}$ J.`]); } },
    vit: { label: "Vitesse par conservation de l'énergie", gen() { const h = rnd(2, 80), v = Math.sqrt(2 * 9.81 * h);
      return Z(`Un objet part sans vitesse d'une hauteur de $${h}$ m et descend sans frottements ($g=9{,}81$). Vitesse en bas, en m/s ?`, v, "m/s", ["$mgh=\\tfrac12mv^2$ donc $v=\\sqrt{2gh}$.", `$v=\\sqrt{2\\times9{,}81\\times${h}}\\approx${N(v)}$ m/s.`]); } }
  };
  G.qondes = {
    lam: { label: "Longueur d'onde", gen() { const [m, v] = pick([["l'air", 340], ["l'eau", 1500], ["l'acier", 5000]]), f = pick([100, 220, 440, 1000, 2000, 5000, 20000]), l = v / f;
      return Z(`Un son de fréquence $${f}$ Hz se propage dans ${m} ($v=${v}$ m/s). Longueur d'onde en m ?`, l, "m", ["$\\lambda=v/f$.", `$\\lambda=${v}/${f}\\approx${N(l)}$ m.`]); } },
    ret: { label: "Retard d'une onde", gen() { const v = pick([340, 1500, 2, 5]), d = v > 100 ? rnd(10, 300) * 10 : rnd(2, 40), t = d / v;
      return Z(`Une onde se propage à $${v}$ m/s. Retard (en s) entre deux points distants de $${d}$ m ?`, t, "s", ["$\\tau=d/v$.", `$\\tau=${d}/${v}\\approx${N(t)}$ s.`]); } }
  };
  G.qlent = {
    conj: { label: "Relation de conjugaison", gen() { const f = pick([5, 10, 12.5, 20, 25, 50]), k = pick([1.5, 2, 3, 4, 5]), oa = -k * f, oa2 = 1 / (1 / f + 1 / oa);
      return Z(`Lentille convergente $f'=${N(f)}$ cm, objet à $\\overline{OA}=${N(oa)}$ cm. Calcule $\\overline{OA'}$ en cm.`, oa2, "cm", ["$\\dfrac{1}{\\overline{OA'}}=\\dfrac1{f'}+\\dfrac{1}{\\overline{OA}}$.", `$\\overline{OA'}\\approx${N(oa2)}$ cm.`]); } },
    verg: { label: "Vergence", gen() { const f = pick([2, 4, 5, 8, 10, 12.5, 20, 25, 50, 100]), C = 100 / f;
      return Z(`Vergence (en δ) d'une lentille de distance focale $f'=${N(f)}$ cm ?`, C, "δ", ["$C=1/f'$ avec $f'$ en m.", `$C=1/${N(f / 100)}=${N(C)}$ δ.`]); } }
  };
  G.qcoul = {
    prim: { label: "Primaires transmises", gen() { const S = { blanc: ["R", "V", "B"], jaune: ["R", "V"], cyan: ["V", "B"], magenta: ["R", "B"], rouge: ["R"], vert: ["V"], bleu: ["B"] };
      const F2 = { jaune: ["R", "V"], cyan: ["V", "B"], magenta: ["R", "B"], rouge: ["R"], vert: ["V"], bleu: ["B"] }, l = pick(["blanc", "jaune", "cyan", "magenta"]), f = pick(Object.keys(F2)), n = S[l].filter(x => F2[f].includes(x)).length;
      return Z(`Une lumière ${l} traverse un filtre ${f}. Combien de couleurs primaires (rouge, vert, bleu) sont transmises ?`, n, "", [`Lumière ${l} : ${S[l].join(", ")} ; filtre ${f} : laisse passer ${F2[f].join(", ")}.`, `Primaires communes : ${n} (${n ? "la lumière transmise contient " + S[l].filter(x => F2[f].includes(x)).join(", ") : "noir"}).`]); } },
    pix: { label: "Couleurs d'un écran", gen() { const b = pick([1, 2, 4, 6, 8]), n = Math.pow(2, 3 * b);
      return Z(`Chaque sous-pixel R, V, B d'un écran peut prendre $2^{${b}}$ niveaux. Combien de couleurs différentes au total ?`, n, "couleurs", [`$(2^{${b}})^3=2^{${3 * b}}$.`, `$2^{${3 * b}}=${n}$ couleurs.`]); } }
  };
  G.qphot = {
    ev: { label: "Énergie d'un photon en eV", gen() { const lam = rnd(25, 90) * 10, E = 6.63e-34 * 3e8 / (lam * 1e-9) / 1.6e-19;
      return Z(`Énergie en eV d'un photon de $\\lambda=${lam}$ nm ($h=6{,}63\\times10^{-34}$ J·s, $c=3{,}00\\times10^8$ m/s, $1$ eV $=1{,}60\\times10^{-19}$ J) ?`, E, "eV", ["$E=hc/\\lambda$ en J, puis divise par $1{,}60\\times10^{-19}$.", `$E\\approx${N(E * 1.6e-19)}$ J $\\approx${N(E)}$ eV.`]); } },
    trans: { label: "Raie émise par l'hydrogène", gen() { const En = n => -13.6 / (n * n), p = rnd(3, 6), n = 2, dE = En(p) - En(n), lam = 6.63e-34 * 3e8 / (dE * 1.6e-19) * 1e9;
      return Z(`Hydrogène : $E_n=-13{,}6/n^2$ eV. Longueur d'onde (nm) émise lors de la transition $n=${p}\\to n=2$ ?`, lam, "nm", [`$\\Delta E=${N(En(p))}-(${N(En(n))})=${N(dE)}$ eV.`, `$\\lambda=\\dfrac{hc}{\\Delta E}\\approx${N(lam)}$ nm.`]); } }
  };
})();
