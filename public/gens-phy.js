/* Générateurs d'exercices infinis de physique-chimie Terminale (même format que gens.js). */
(function () {
  const { rnd, pick } = M;
  const G = window.GENS || (window.GENS = {});
  // nombre à 3 chiffres significatifs, en LaTeX (virgule, puissance de 10 si besoin)
  const N = x => { if (x === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e <= 4) return String(+x.toPrecision(3)).replace(".", "{,}"); const m = +(x / Math.pow(10, e)).toPrecision(3); return String(m).replace(".", "{,}") + "\\times10^{" + e + "}"; };
  const Z = (ask, ans, u, s, tex) => ({ tex, ask, ans: [ans], u, tol: Math.abs(ans) * 0.02 || undefined, s });
  const L10 = Math.log10;

  G.pacide = {
    ph: { label: "pH à partir de [H₃O⁺]", gen() { const m = pick([1.5, 2, 2.5, 3, 4, 5, 6.3, 8]), e = rnd(2, 11), c = m * Math.pow(10, -e), p = -L10(c);
      return Z(`Calcule le pH d'une solution où $[H_3O^+]=${N(c)}$ mol/L.`, p, "", [`$\\mathrm{pH}=-\\log(${N(c)})$.`, `$\\mathrm{pH}\\approx${N(p)}$.`]); } },
    pred: { label: "pH d'une solution tampon", gen() { const pka = pick([3.8, 4.2, 4.8, 6.4, 7.2, 9.2]), r = pick([0.1, 0.5, 2, 5, 10]), p = pka + L10(r);
      return Z(`Un couple a $\\mathrm{p}K_A=${N(pka)}$ et $\\dfrac{[A^-]}{[AH]}=${N(r)}$. Calcule le pH.`, p, "", [`$\\mathrm{pH}=\\mathrm{p}K_A+\\log\\dfrac{[A^-]}{[AH]}$.`, `$\\mathrm{pH}=${N(pka)}+\\log(${N(r)})\\approx${N(p)}$.`]); } }
  };
  G.ptitr = {
    equiv: { label: "Concentration par titrage", gen() { const cb = pick([0.01, 0.02, 0.05, 0.1, 0.2]), va = pick([10, 20, 25]), ve = rnd(60, 240) / 10, ca = cb * ve / va;
      return Z(`$V_A=${va}$ mL de solution sont titrés par un réactif à $c_B=${N(cb)}$ mol/L (réaction mole à mole) ; $V_E=${N(ve)}$ mL. Calcule $c_A$ en mol/L.`, ca, "mol/L", ["À l'équivalence : $c_AV_A=c_BV_E$.", `$c_A=\\dfrac{${N(cb)}\\times${N(ve)}}{${va}}\\approx${N(ca)}$ mol/L.`]); } },
    beer: { label: "Loi de Beer-Lambert", gen() { const k = pick([120, 150, 200, 250, 400]), A = rnd(10, 150) / 100, c = A / k;
      return Z(`Pour une espèce colorée, $A=k\\,c$ avec $k=${k}$ L/mol. On mesure $A=${N(A)}$. Calcule $c$ en mol/L.`, c, "mol/L", ["$c=A/k$.", `$c=${N(A)}/${k}\\approx${N(c)}$ mol/L.`]); } }
  };
  G.pcin = {
    ordre1: { label: "Concentration (ordre 1)", gen() { const c0 = pick([0.1, 0.2, 0.5, 1]), k = pick([0.005, 0.01, 0.02, 0.05]), t = pick([20, 50, 100, 150]), c = c0 * Math.exp(-k * t);
      return Z(`Réaction d'ordre 1 : $[A]_0=${N(c0)}$ mol/L, $k=${N(k)}$ s⁻¹. Calcule $[A]$ à $t=${t}$ s en mol/L.`, c, "mol/L", ["$[A]=[A]_0\\,\\mathrm e^{-kt}$.", `$[A]=${N(c0)}\\,\\mathrm e^{-${N(k * t)}}\\approx${N(c)}$ mol/L.`]); } },
    demi: { label: "Temps de demi-réaction", gen() { const k = pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05]), t = Math.LN2 / k;
      return Z(`Réaction d'ordre 1 avec $k=${N(k)}$ s⁻¹. Calcule $t_{1/2}$ en s.`, t, "s", ["$t_{1/2}=\\dfrac{\\ln2}{k}$.", `$t_{1/2}=0{,}693/${N(k)}\\approx${N(t)}$ s.`]); } }
  };
  G.pnuc = {
    reste: { label: "Noyaux restants", gen() { const n = rnd(1, 5), th = pick([5, 8, 12, 30, 5730]), N0 = pick([1000, 8000, 64000, 100000]), r = N0 / Math.pow(2, n);
      return Z(`Demi-vie $${th}$ (même unité que $t$). $N_0=${N0}$ noyaux. Combien en reste-t-il à $t=${n * th}$ ?`, r, "noyaux", [`$t=${n}\\,t_{1/2}$ : on divise ${n} fois par 2.`, `$N=${N0}/2^{${n}}=${N(r)}$.`]); } },
    age: { label: "Datation au carbone 14", gen() { const f = pick([0.8, 0.6, 0.4, 0.3, 0.2, 0.1]), t = 5730 / Math.LN2 * Math.log(1 / f);
      return Z(`Un échantillon contient ${Math.round(f * 100)} % de son carbone 14 initial ($t_{1/2}=5730$ ans). Calcule son âge en années.`, t, "ans", ["$t=\\dfrac{t_{1/2}}{\\ln2}\\ln\\dfrac{N_0}{N}$.", `$t=\\dfrac{5730}{\\ln2}\\ln\\dfrac{1}{${N(f)}}\\approx${N(t)}$ ans.`]); } }
  };
  G.peq = {
    qr: { label: "Quotient de réaction", gen() { const a = pick([0.1, 0.2, 0.05]), b = pick([0.1, 0.3, 0.02]), c = pick([0.01, 0.05, 0.2]), q = c * c / (a * b);
      return Z(`Pour $A+B=C+D$ en solution : $[A]=${N(a)}$, $[B]=${N(b)}$, $[C]=[D]=${N(c)}$ mol/L. Calcule $Q_r$.`, q, "", ["$Q_r=\\dfrac{[C][D]}{[A][B]}$.", `$Q_r\\approx${N(q)}$.`]); } },
    charge: { label: "Charge d'une pile", gen() { const i = pick([0.05, 0.1, 0.2, 0.5, 1.5]), h = pick([0.5, 1, 2, 3, 5]), q = i * h * 3600;
      return Z(`Une pile débite $I=${N(i)}$ A pendant $${N(h)}$ h. Calcule la charge $Q$ en C.`, q, "C", ["$Q=I\\,\\Delta t$ avec $\\Delta t$ en s.", `$Q=${N(i)}\\times${N(h * 3600)}=${N(q)}$ C.`]); } }
  };
  G.psyn = {
    rdt: { label: "Rendement", gen() { const nm = pick([0.1, 0.2, 0.25, 0.4, 0.5]), r = rnd(40, 95) / 100, no = +(nm * r).toPrecision(3);
      return Z(`Quantité maximale attendue $${N(nm)}$ mol ; quantité obtenue $${N(no)}$ mol. Calcule le rendement (nombre décimal).`, no / nm, "", ["$\\eta=n_{obt}/n_{max}$.", `$\\eta=${N(no)}/${N(nm)}\\approx${N(no / nm)}$.`]); } },
    mole: { label: "Quantité de matière", gen() { const M0 = pick([46, 60, 88, 102, 130]), m = rnd(20, 200) / 10, n = m / M0;
      return Z(`On pèse $m=${N(m)}$ g d'une espèce de masse molaire $M=${M0}$ g/mol. Calcule $n$ en mol.`, n, "mol", ["$n=m/M$.", `$n=${N(m)}/${M0}\\approx${N(n)}$ mol.`]); } }
  };
  G.pmvt = {
    acc: { label: "Accélération moyenne", gen() { const v = rnd(10, 40), t = rnd(4, 15), a = v / t;
      return Z(`Un véhicule passe de $0$ à $${v}$ m/s en $${t}$ s. Accélération moyenne en m/s² ?`, a, "m/s²", ["$a=\\Delta v/\\Delta t$.", `$a=${v}/${t}\\approx${N(a)}$ m/s².`]); } },
    circ: { label: "Mouvement circulaire", gen() { const v = rnd(5, 30), r = pick([20, 50, 80, 100, 200]), a = v * v / r;
      return Z(`Mouvement circulaire uniforme : $v=${v}$ m/s, $R=${r}$ m. Calcule l'accélération en m/s².`, a, "m/s²", ["$a=v^2/R$.", `$a=${v * v}/${r}\\approx${N(a)}$ m/s².`]); } }
  };
  G.pnewt = {
    chute: { label: "Durée de chute libre", gen() { const h = rnd(5, 80), t = Math.sqrt(2 * h / 9.81);
      return Z(`Un objet est lâché sans vitesse d'une hauteur $h=${h}$ m ($g=9{,}81$ m/s²). Durée de chute en s ?`, t, "s", ["$h=\\tfrac12gt^2$ donc $t=\\sqrt{2h/g}$.", `$t=\\sqrt{${2 * h}/9{,}81}\\approx${N(t)}$ s.`]); } },
    newton: { label: "Deuxième loi de Newton", gen() { const m = pick([0.5, 2, 5, 70, 800, 1200, 1500]), a = rnd(5, 40) / 10, f = m * a;
      return Z(`Un système de masse $${N(m)}$ kg a une accélération de $${N(a)}$ m/s². Norme de la force résultante en N ?`, f, "N", ["$\\sum F=ma$.", `$F=${N(m)}\\times${N(a)}=${N(f)}$ N.`]); } }
  };
  G.pgrav = {
    vit: { label: "Vitesse d'un satellite", gen() { const h = pick([300, 400, 600, 800, 1000, 20000]), r = 6.37e6 + h * 1e3, v = Math.sqrt(3.98e14 / r);
      return Z(`Satellite à $${h}$ km d'altitude ($R_T=6370$ km, $GM=3{,}98\\times10^{14}$ SI). Vitesse en m/s ?`, v, "m/s", [`$r=R_T+h=${N(r)}$ m.`, `$v=\\sqrt{GM/r}\\approx${N(v)}$ m/s.`]); } },
    g: { label: "Champ de gravitation", gen() { const h = pick([0, 400, 1000, 6370]), r = 6.37e6 + h * 1e3, g = 3.98e14 / (r * r);
      return Z(`Calcule le champ de gravitation terrestre à $${h}$ km d'altitude ($R_T=6370$ km, $GM=3{,}98\\times10^{14}$ SI), en N/kg.`, g, "N/kg", ["$g=GM/r^2$ avec $r=R_T+h$.", `$g\\approx${N(g)}$ N/kg.`]); } }
  };
  G.pflu = {
    arch: { label: "Poussée d'Archimède", gen() { const V = rnd(5, 50) / 10, rho = pick([1000, 1030, 800]), p = rho * V * 1e-3 * 9.81;
      return Z(`Un objet de volume $${N(V)}$ L est totalement immergé dans un liquide de masse volumique $${rho}$ kg/m³ ($g=9{,}81$). Poussée en N ?`, p, "N", ["$\\Pi=\\rho\\,V\\,g$ avec $V$ en m³.", `$\\Pi=${rho}\\times${N(V * 1e-3)}\\times9{,}81\\approx${N(p)}$ N.`]); } },
    debit: { label: "Conservation du débit", gen() { const s1 = rnd(2, 12), s2 = rnd(1, s1 - 1), v1 = rnd(5, 30) / 10, v2 = s1 * v1 / s2;
      return Z(`$S_1=${s1}$ cm², $v_1=${N(v1)}$ m/s, $S_2=${s2}$ cm². Calcule $v_2$ en m/s.`, v2, "m/s", ["$S_1v_1=S_2v_2$.", `$v_2=${s1}\\times${N(v1)}/${s2}\\approx${N(v2)}$ m/s.`]); } }
  };
  G.pthermo = {
    q: { label: "Énergie pour chauffer de l'eau", gen() { const m = rnd(2, 30) / 10, d = rnd(10, 80), q = m * 4180 * d;
      return Z(`On chauffe $${N(m)}$ kg d'eau de $${d}$ °C ($c=4180$ J·kg⁻¹·K⁻¹). Énergie en J ?`, q, "J", ["$Q=mc\\Delta T$.", `$Q=${N(m)}\\times4180\\times${d}\\approx${N(q)}$ J.`]); } },
    gp: { label: "Gaz parfait", gen() { const n = pick([0.5, 1, 2, 0.1]), T = rnd(270, 400), V = pick([0.01, 0.02, 0.025, 0.05]), p = n * 8.314 * T / V;
      return Z(`Gaz parfait : $n=${N(n)}$ mol, $T=${T}$ K, $V=${N(V)}$ m³. Pression en Pa ?`, p, "Pa", ["$p=nRT/V$.", `$p=${N(n)}\\times8{,}314\\times${T}/${N(V)}\\approx${N(p)}$ Pa.`]); } }
  };
  G.pondes = {
    db: { label: "Niveau d'intensité sonore", gen() { const m = pick([1, 2, 3, 5]), e = rnd(3, 10), I = m * Math.pow(10, -e), l = 10 * L10(I / 1e-12);
      return Z(`$I=${N(I)}$ W/m² ($I_0=10^{-12}$ W/m²). Niveau sonore en dB ?`, l, "dB", ["$L=10\\log(I/I_0)$.", `$L\\approx${N(l)}$ dB.`]); } },
    young: { label: "Interfrange", gen() { const lam = pick([450, 532, 633, 650]), D = pick([1, 1.5, 2, 3]), b = pick([0.2, 0.3, 0.5, 1]), i = lam * 1e-9 * D / (b * 1e-3) * 1e3;
      return Z(`Fentes d'Young : $\\lambda=${lam}$ nm, $D=${N(D)}$ m, $b=${N(b)}$ mm. Interfrange en mm ?`, i, "mm", ["$i=\\lambda D/b$ (en m).", `$i\\approx${N(i)}$ mm.`]); } }
  };
  G.popt = {
    photon: { label: "Énergie d'un photon", gen() { const lam = rnd(30, 80) * 10, E = 6.63e-34 * 3e8 / (lam * 1e-9);
      return Z(`Énergie d'un photon de $\\lambda=${lam}$ nm, en J ($h=6{,}63\\times10^{-34}$, $c=3{,}00\\times10^8$) ?`, E, "J", ["$E=hc/\\lambda$, λ en m.", `$E\\approx${N(E)}$ J.`]); } },
    gross: { label: "Grossissement d'une lunette", gen() { const f1 = pick([500, 700, 900, 1000, 1200]), f2 = pick([10, 20, 25, 40]), g = f1 / f2;
      return Z(`Lunette afocale : objectif $f'_1=${f1}$ mm, oculaire $f'_2=${f2}$ mm. Grossissement ?`, g, "", ["$G=f'_1/f'_2$.", `$G=${f1}/${f2}=${N(g)}$.`]); } }
  };
  G.prc = {
    tau: { label: "Constante de temps", gen() { const R = pick([1, 2.2, 4.7, 10, 47]), C = pick([10, 22, 47, 100, 470]), t = R * 1e3 * C * 1e-6;
      return Z(`$R=${N(R)}$ kΩ et $C=${C}$ µF. Calcule $\\tau=RC$ en s.`, t, "s", ["Convertis : kΩ → Ω, µF → F.", `$\\tau=${N(R * 1e3)}\\times${N(C * 1e-6)}\\approx${N(t)}$ s.`]); } },
    charge: { label: "Tension pendant la charge", gen() { const E = pick([5, 6, 9, 12]), k = pick([0.5, 1, 2, 3]), u = E * (1 - Math.exp(-k));
      return Z(`Charge d'un condensateur sous $E=${E}$ V. Tension à $t=${N(k)}\\,\\tau$ en V ?`, u, "V", ["$u=E(1-\\mathrm e^{-t/\\tau})$.", `$u=${E}(1-\\mathrm e^{-${N(k)}})\\approx${N(u)}$ V.`]); } }
  };
})();
