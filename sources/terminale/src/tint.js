const { R, L } = require("./_h");
const I = (a, b, f) => R`\displaystyle\int_{${a}}^{${b}}${f}\,\mathrm dx`;
module.exports = {
  title: "Calcul intégral",
  short: "Intégrales",
  tag: "Intégrale et aire, primitives, Chasles, aire entre deux courbes, valeur moyenne, inégalités, intégration par parties.",
  intro: "L'intégrale mesure une aire sous une courbe, et se calcule avec une primitive. Tu vas apprendre à calculer des aires (même quand la fonction est négative), des valeurs moyennes, à encadrer une intégrale et à utiliser l'intégration par parties.",
  goals: [
    R`Interpréter $\int_a^bf$ comme une aire et la calculer avec une primitive.`,
    "Calculer une aire quand la fonction change de signe, ou entre deux courbes.",
    "Calculer la valeur moyenne d'une fonction.",
    "Utiliser la positivité et la croissance de l'intégrale pour encadrer.",
    "Intégrer par parties."
  ],
  prereq: [
    "Primitives (chapitre précédent).",
    R`Fonctions $\exp$ et $\ln$.`,
    "Étudier le signe d'une fonction."
  ],
  parts: [["A", "Intégrale et aire"], ["B", "Valeur moyenne et inégalités"], ["C", "Intégration par parties"]],
  lab: null,
  lessons: [
    L("A", "Introduction aux intégrales", "_oHJ4-4doJI", {
      idea: R`Pour une fonction positive, $\int_a^bf(x)\,\mathrm dx$ est l'aire sous la courbe entre $a$ et $b$ ; on la calcule avec une primitive : $F(b)-F(a)$.`,
      ess: [
        R`Pour $f$ continue et positive sur $[a;b]$, $\int_a^bf(x)\,\mathrm dx$ est l'aire du domaine entre la courbe, l'axe des abscisses et les droites $x=a$, $x=b$, en **unités d'aire** (u.a.).`,
        R`Si $F$ est une primitive de $f$ : $\int_a^bf(x)\,\mathrm dx=\big[F(x)\big]_a^b=F(b)-F(a)$.`,
        R`$\int_a^af=0$ et $\int_b^af=-\int_a^bf$.`,
        R`La fonction $x\mapsto\int_a^xf(t)\,\mathrm dt$ est la primitive de $f$ qui s'annule en $a$.`
      ],
      f: [R`\int_a^bf(x)\,\mathrm dx=F(b)-F(a)`],
      trap: R`Faire $F(a)-F(b)$ : c'est toujours « borne du haut moins borne du bas ».`,
      ex: { q: R`Calculer $${I(1, 3, "(2x+1)")}$.`, s: [R`Primitive : $F(x)=x^2+x$.`, R`$F(3)-F(1)=12-2=10$.`] },
      qcm: [
        { q: R`$${I(0, 1, "x^2")}$ vaut :`, o: [R`$\dfrac13$`, R`$1$`, R`$\dfrac12$`, R`$2$`], e: R`$\left[\frac{x^3}{3}\right]_0^1$.` },
        { q: R`$\int_2^2f(x)\,\mathrm dx=$`, o: [R`$0$`, R`$f(2)$`, R`$2$`, "on ne peut pas savoir"], e: "Bornes égales." }
      ],
      pb: { q: R`Calcule $${I(0, 2, "3x^2")}$.`, a: [8], u: "",
        h: R`Primitive : $x^3$.`,
        s: [R`$\big[x^3\big]_0^2=8-0=8$.`] },
      kw: "intégrale aire primitive crochet"
    }),
    L("A", "Encadrer graphiquement une intégrale", "dqy0V3o5Qb4", {
      idea: "Sans primitive, on peut estimer une aire en la coinçant entre deux sommes de rectangles (ou en comptant les carreaux).",
      ess: [
        R`On découpe $[a;b]$ en $n$ intervalles de même largeur $h=\dfrac{b-a}{n}$.`,
        R`Pour $f$ croissante : les rectangles « à gauche » donnent une valeur par défaut, ceux « à droite » une valeur par excès.`,
        R`Plus $n$ est grand, plus l'encadrement est précis (méthode des rectangles, programmable en Python).`,
        R`On peut aussi compter les carreaux entièrement sous la courbe et ceux qui la touchent.`
      ],
      f: [R`h\sum_{k=0}^{n-1}f(a+kh)\leq\int_a^bf\leq h\sum_{k=1}^{n}f(a+kh)\ (f\nearrow)`],
      trap: R`Inverser par défaut et par excès quand $f$ est décroissante.`,
      ex: { q: R`Encadrer $\int_0^2x^2\,\mathrm dx$ avec $2$ rectangles.`, s: [R`$h=1$. À gauche : $1\times(0+1)=1$. À droite : $1\times(1+4)=5$.`, R`$1\leq\int_0^2x^2\,\mathrm dx\leq5$ (valeur exacte : $\frac83$).`] },
      qcm: [
        { q: R`Si on double le nombre de rectangles, l'encadrement devient :`, o: ["plus précis", "moins précis", "identique", "faux"], e: "Les rectangles collent mieux à la courbe." },
        { q: R`Pour $f$ croissante, les rectangles à gauche donnent :`, o: ["une valeur par défaut", "une valeur par excès", "la valeur exacte", "une valeur négative"], e: "Ils sont sous la courbe." }
      ],
      pb: { q: R`On encadre $\int_0^2x^2\,\mathrm dx$ avec $4$ rectangles de largeur $0{,}5$. Calcule la somme des rectangles « à gauche » (valeur par défaut).`, a: [1.75], u: "",
        h: R`$0{,}5\times\big(f(0)+f(0{,}5)+f(1)+f(1{,}5)\big)$.`,
        s: [R`$0{,}5\times(0+0{,}25+1+2{,}25)=0{,}5\times3{,}5=1{,}75$.`, R`(La valeur exacte est $\frac83\approx2{,}67$.)`] },
      kw: "encadrer intégrale rectangles méthode graphique"
    }),
    L("A", "Calculer une aire avec une intégrale", "-8AAm4I6110", {
      idea: R`Aire sous une courbe positive = intégrale. On vérifie d'abord le signe, puis on calcule $F(b)-F(a)$ et on n'oublie pas l'unité.`,
      ess: [
        R`Si $f\geq0$ sur $[a;b]$, l'aire sous la courbe vaut $\int_a^bf(x)\,\mathrm dx$ u.a.`,
        R`Si le repère a des unités ($1$ u = $2$ cm en abscisse et en ordonnée), $1$ u.a. = $4$ cm².`,
        R`Rédaction : signe de $f$, primitive, calcul, unité.`
      ],
      f: [R`\mathcal A=\int_a^bf(x)\,\mathrm dx\ \text{u.a.}\quad(f\geq0)`],
      trap: R`Oublier de convertir en cm² quand le repère a des unités graphiques.`,
      ex: { q: R`Aire sous $f(x)=\dfrac1x$ entre $1$ et $\mathrm e$.`, s: [R`$f>0$ sur $[1;\mathrm e]$.`, R`$\mathcal A=\big[\ln x\big]_1^{\mathrm e}=1-0=1$ u.a.`] },
      qcm: [
        { q: R`Aire sous $\mathrm e^x$ entre $0$ et $1$ :`, o: [R`$\mathrm e-1$`, R`$\mathrm e$`, R`$1$`, R`$\mathrm e+1$`], e: R`$\big[\mathrm e^x\big]_0^1$.` },
        { q: R`$1$ unité vaut $3$ cm sur chaque axe : $1$ u.a. vaut :`, o: [R`$9$ cm²`, R`$3$ cm²`, R`$6$ cm²`, R`$1$ cm²`], e: R`$3\times3$.` }
      ],
      pb: { q: R`Calcule l'aire sous la courbe de $f(x)=\mathrm e^{x}$ entre $0$ et $\ln3$ (en u.a.).`, a: [2], u: "u.a.",
        h: R`$\mathrm e^{\ln3}=3$.`,
        s: [R`$\mathrm e^x>0$ ; $\mathcal A=\big[\mathrm e^x\big]_0^{\ln3}=3-1=2$ u.a.`] },
      kw: "aire intégrale unité d'aire"
    }),
    L("A", "Aire quand la fonction est négative", "d9H-9rqYsD4", {
      idea: R`Quand la courbe est sous l'axe, l'intégrale est négative : l'aire est son opposé.`,
      ess: [
        R`Si $f\leq0$ sur $[a;b]$, alors $\int_a^bf\leq0$ et l'aire vaut $-\int_a^bf(x)\,\mathrm dx$.`,
        R`Une aire est toujours positive ; une intégrale peut être négative.`,
        R`On étudie d'abord le signe de $f$ sur l'intervalle.`
      ],
      f: [R`\mathcal A=-\int_a^bf(x)\,\mathrm dx\quad(f\leq0)`],
      trap: R`Donner une aire négative.`,
      ex: { q: R`Aire entre la courbe de $f(x)=x^2-1$ et l'axe, sur $[-1;1]$.`, s: [R`$f\leq0$ sur $[-1;1]$.`, R`$\int_{-1}^1(x^2-1)\,\mathrm dx=\left[\frac{x^3}{3}-x\right]_{-1}^1=-\frac23-\frac23=-\frac43$.`, R`Aire : $\frac43$ u.a.`] },
      qcm: [
        { q: R`$\int_0^1(-2)\,\mathrm dx$ vaut :`, o: [R`$-2$`, R`$2$`, R`$0$`, R`$-1$`], e: R`$[-2x]_0^1$.` },
        { q: R`Si $\int_a^bf=-5$ et $f\leq0$, l'aire vaut :`, o: [R`$5$ u.a.`, R`$-5$ u.a.`, R`$0$`, R`$25$ u.a.`], e: "Opposé." }
      ],
      pb: { q: R`Calcule l'aire du domaine entre la courbe de $f(x)=x^2-4$ et l'axe des abscisses sur $[-2\,;2]$ (valeur exacte ou arrondie à $0{,}01$).`, a: [32 / 3], u: "u.a.",
        h: R`$f\leq0$ sur $[-2;2]$.`,
        s: [R`$\int_{-2}^2(x^2-4)\,\mathrm dx=\left[\frac{x^3}{3}-4x\right]_{-2}^2=\left(\frac83-8\right)-\left(-\frac83+8\right)=-\frac{32}{3}$.`, R`Aire : $\frac{32}{3}\approx10{,}67$ u.a.`] },
      kw: "aire fonction négative opposé intégrale"
    }),
    L("A", "Relation de Chasles et aire d'une fonction qui change de signe", "VXL6-nHqL1g", {
      idea: R`On coupe l'intervalle là où $f$ change de signe, et on ajoute les aires morceau par morceau.`,
      ess: [
        R`**Chasles** : $\int_a^cf=\int_a^bf+\int_b^cf$.`,
        R`Si $f$ change de signe en $b$, l'aire totale est $\left|\int_a^bf\right|+\left|\int_b^cf\right|$.`,
        R`L'intégrale sur $[a;c]$, elle, compte les parties sous l'axe négativement.`
      ],
      f: [R`\int_a^cf=\int_a^bf+\int_b^cf`],
      trap: R`Calculer $\int_a^cf$ d'un seul bloc pour une aire alors que $f$ change de signe : les aires se compensent.`,
      ex: { q: R`$f(x)=x$ sur $[-1;2]$ : intégrale et aire.`, s: [R`$\int_{-1}^2x\,\mathrm dx=\left[\frac{x^2}{2}\right]_{-1}^2=2-\frac12=\frac32$.`, R`Aire : $\frac12+2=\frac52$ u.a. (la partie de $[-1;0]$ compte positivement).`] },
      qcm: [
        { q: R`$\int_0^{2\pi}\sin x\,\mathrm dx$ vaut :`, o: [R`$0$`, R`$4$`, R`$2$`, R`$-2$`], e: "Les deux arches se compensent." },
        { q: R`L'aire entre $\sin$ et l'axe sur $[0;2\pi]$ :`, o: [R`$4$ u.a.`, R`$0$`, R`$2$ u.a.`, R`$2\pi$ u.a.`], e: R`$2+2$.` }
      ],
      pb: { q: R`Calcule l'aire entre la courbe de $f(x)=x^3$ et l'axe des abscisses sur $[-1\,;2]$.`, a: [4.25], u: "u.a.",
        h: R`Coupe en $0$.`,
        s: [R`Sur $[-1;0]$ : $\int x^3=\left[\frac{x^4}{4}\right]_{-1}^0=-\frac14$ : aire $\frac14$.`, R`Sur $[0;2]$ : $\left[\frac{x^4}{4}\right]_0^2=4$.`, R`Aire totale : $\frac14+4=4{,}25$ u.a.`] },
      kw: "Chasles aire change de signe"
    }),
    L("A", "Aire entre deux courbes", "AwrCJoBw7I4", {
      idea: R`L'aire entre deux courbes, c'est l'intégrale de « celle du dessus moins celle du dessous ».`,
      ess: [
        R`Si $f\geq g$ sur $[a;b]$, l'aire entre les courbes vaut $\int_a^b\big(f(x)-g(x)\big)\,\mathrm dx$.`,
        R`On étudie d'abord le signe de $f-g$ (position relative), et on trouve les points d'intersection.`,
        R`Si les courbes se croisent, on coupe avec Chasles.`
      ],
      f: [R`\mathcal A=\int_a^b(f-g)\quad(f\geq g)`],
      trap: R`Faire $g-f$ : on obtient l'opposé de l'aire.`,
      ex: { q: R`Aire entre $y=x$ et $y=x^2$ sur $[0;1]$.`, s: [R`Sur $[0;1]$, $x\geq x^2$.`, R`$\int_0^1(x-x^2)\,\mathrm dx=\frac12-\frac13=\frac16$ u.a.`] },
      qcm: [
        { q: R`Aire entre $y=2$ et $y=1$ sur $[0;3]$ :`, o: [R`$3$`, R`$6$`, R`$1$`, R`$9$`], e: R`$\int_0^3 1$.` },
        { q: R`Pour l'aire entre $\mathcal C_f$ et $\mathcal C_g$, on étudie d'abord :`, o: [R`le signe de $f-g$`, R`le signe de $f$`, R`$f'$`, R`$f\times g$`], e: "Qui est au-dessus ?" }
      ],
      pb: { q: R`Calcule l'aire entre les courbes de $f(x)=x$ et $g(x)=x^2$ sur $[0\,;1]$ (valeur exacte ou arrondie à $0{,}001$).`, a: [1 / 6], tol: 0.002, u: "u.a.",
        h: R`$\int_0^1(x-x^2)\,\mathrm dx$.`,
        s: [R`$x\geq x^2$ sur $[0;1]$.`, R`$\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac16\approx0{,}167$ u.a.`] },
      kw: "aire entre deux courbes"
    }),
    L("B", "Valeur moyenne d'une fonction", "VfUZym7WDnQ", {
      idea: R`La valeur moyenne, c'est la hauteur du rectangle qui a la même aire que le domaine sous la courbe.`,
      ess: [
        R`La **valeur moyenne** de $f$ sur $[a;b]$ ($a<b$) est $\mu=\dfrac{1}{b-a}\int_a^bf(x)\,\mathrm dx$.`,
        R`Interprétation : $\mu\times(b-a)=\int_a^bf$ (rectangle de même aire).`,
        R`Utile en physique (vitesse moyenne, température moyenne).`
      ],
      f: [R`\mu=\dfrac{1}{b-a}\int_a^bf(x)\,\mathrm dx`],
      trap: R`Oublier de diviser par la longueur $b-a$.`,
      ex: { q: R`Valeur moyenne de $f(x)=2x+1$ sur $[0;4]$.`, s: [R`$\int_0^4(2x+1)\,\mathrm dx=\big[x^2+x\big]_0^4=20$.`, R`$\mu=\frac{20}{4}=5$.`] },
      qcm: [
        { q: R`Valeur moyenne de $\cos$ sur $[0;2\pi]$ :`, o: [R`$0$`, R`$1$`, R`$\frac12$`, R`$\frac1{2\pi}$`], e: "Intégrale nulle." },
        { q: R`$\int_1^5f=12$. Valeur moyenne de $f$ sur $[1;5]$ :`, o: [R`$3$`, R`$12$`, R`$2{,}4$`, R`$48$`], e: R`$\frac{12}{4}$.` }
      ],
      pb: { q: R`Calcule la valeur moyenne de $f(x)=x^2$ sur $[0\,;3]$.`, a: [3], u: "",
        h: R`$\int_0^3x^2\,\mathrm dx=9$.`,
        s: [R`$\int_0^3x^2\,\mathrm dx=\left[\frac{x^3}{3}\right]_0^3=9$.`, R`$\mu=\frac{9}{3}=3$.`] },
      kw: "valeur moyenne intégrale"
    }),
    L("B", "Démontrer une inégalité avec des intégrales", "XEgvYDXDfx4", {
      idea: R`L'intégrale respecte l'ordre : si une fonction est au-dessous d'une autre, son intégrale aussi (avec $a\leq b$).`,
      ess: [
        R`**Positivité** : si $f\geq0$ sur $[a;b]$ ($a\leq b$), alors $\int_a^bf\geq0$.`,
        R`**Croissance** : si $f\leq g$ sur $[a;b]$, alors $\int_a^bf\leq\int_a^bg$.`,
        R`Méthode : encadrer $f(x)$ pour tout $x$ de $[a;b]$, puis intégrer l'encadrement.`,
        R`Classique avec les suites d'intégrales $I_n=\int_0^1x^n\mathrm e^x\,\mathrm dx$.`
      ],
      f: [R`m\leq f\leq M\ \text{sur}\ [a;b]\Rightarrow m(b-a)\leq\int_a^bf\leq M(b-a)`],
      trap: R`Appliquer la croissance avec des bornes dans le mauvais ordre ($a>b$).`,
      ex: { q: R`Montrer que $0\leq\int_0^1x^n\mathrm e^x\,\mathrm dx\leq\dfrac{\mathrm e}{n+1}$.`, s: [R`Sur $[0;1]$ : $0\leq x^n\mathrm e^x\leq x^n\mathrm e$ (car $\mathrm e^x\leq\mathrm e$).`, R`On intègre : $0\leq I_n\leq\mathrm e\int_0^1x^n\,\mathrm dx=\dfrac{\mathrm e}{n+1}$.`, R`Conséquence : $I_n\to0$ (gendarmes).`] },
      qcm: [
        { q: R`Si $f(x)\geq2$ sur $[0;3]$, alors $\int_0^3f$ est :`, o: [R`$\geq6$`, R`$\leq6$`, R`$\geq2$ seulement`, R`$=6$`], e: R`$2\times3$.` },
        { q: R`$\int_1^2\dfrac{1}{x}\,\mathrm dx$ est compris entre :`, o: [R`$\frac12$ et $1$`, R`$1$ et $2$`, R`$0$ et $\frac12$`, R`$2$ et $3$`], e: R`$\frac12\leq\frac1x\leq1$ sur $[1;2]$ (et $\ln2\approx0{,}69$).` }
      ],
      pb: { q: R`Sur $[0\,;1]$, $1\leq\mathrm e^{x^2}\leq\mathrm e$. On en déduit $m\leq\int_0^1\mathrm e^{x^2}\,\mathrm dx\leq M$. Donne $M$ (valeur exacte ou arrondie à $0{,}01$).`, a: [Math.E], u: "M",
        h: R`On intègre l'encadrement sur un intervalle de longueur $1$.`,
        s: [R`$\int_0^11\,\mathrm dx\leq\int_0^1\mathrm e^{x^2}\,\mathrm dx\leq\int_0^1\mathrm e\,\mathrm dx$.`, R`$1\leq I\leq\mathrm e$ : $M=\mathrm e\approx2{,}72$.`] },
      kw: "inégalité intégrale positivité croissance encadrement"
    }),
    L("C", "Intégration par parties avec l'exponentielle", "exREWaZdAfQ", {
      idea: R`Pour intégrer un produit, on dérive un facteur et on primitive l'autre : l'intégrale restante doit être plus simple.`,
      ess: [
        R`**IPP** : $\int_a^bu(x)v'(x)\,\mathrm dx=\big[u(x)v(x)\big]_a^b-\int_a^bu'(x)v(x)\,\mathrm dx$ ($u$, $v$ dérivables à dérivées continues).`,
        R`Avec $x\,\mathrm e^x$ : on pose $u=x$ (qui devient $1$ en dérivant) et $v'=\mathrm e^x$.`,
        R`On écrit clairement : $u=\dots$, $u'=\dots$, $v'=\dots$, $v=\dots$.`
      ],
      f: [R`\int_a^buv'=\big[uv\big]_a^b-\int_a^bu'v`],
      trap: R`Choisir $u=\mathrm e^x$ et $v'=x$ : l'intégrale restante devient plus compliquée ($x^2\mathrm e^x$).`,
      ex: { q: R`Calculer $${I(0, 1, "x\\,\\mathrm e^{x}")}$.`, s: [R`$u=x$, $u'=1$ ; $v'=\mathrm e^x$, $v=\mathrm e^x$.`, R`$I=\big[x\mathrm e^x\big]_0^1-\int_0^1\mathrm e^x\,\mathrm dx=\mathrm e-(\mathrm e-1)=1$.`] },
      qcm: [
        { q: R`Pour $\int x\mathrm e^{2x}\,\mathrm dx$, on pose :`, o: [R`$u=x$, $v'=\mathrm e^{2x}$`, R`$u=\mathrm e^{2x}$, $v'=x$`, R`$u=x\mathrm e^{2x}$, $v'=1$`, "pas d'IPP possible"], e: R`$u'=1$ simplifie.` },
        { q: R`Dans l'IPP, le terme entre crochets est :`, o: [R`$\big[uv\big]_a^b$`, R`$\big[u'v\big]_a^b$`, R`$\big[uv'\big]_a^b$`, R`$\big[u'v'\big]_a^b$`], e: "Formule." }
      ],
      pb: { q: R`Calcule $${I(0, 1, "(x+1)\\,\\mathrm e^{x}")}$ (valeur exacte ou arrondie à $0{,}01$).`, a: [Math.E], u: "",
        h: R`$u=x+1$, $v'=\mathrm e^x$.`,
        s: [R`$u=x+1$, $u'=1$, $v=\mathrm e^x$.`, R`$I=\big[(x+1)\mathrm e^x\big]_0^1-\int_0^1\mathrm e^x\,\mathrm dx=(2\mathrm e-1)-(\mathrm e-1)$.`, R`$I=\mathrm e\approx2{,}72$.`] },
      kw: "intégration par parties IPP exponentielle"
    }),
    L("C", "IPP avec un quotient de puissances et ln", "DA32tByI3ZY", {
      idea: R`Avec $\ln$, on choisit toujours $u=\ln x$ : sa dérivée $\dfrac1x$ se simplifie avec les puissances de $x$.`,
      ess: [
        R`Pour $\int\dfrac{\ln x}{x^2}\,\mathrm dx$ : $u=\ln x$, $u'=\dfrac1x$ ; $v'=\dfrac1{x^2}$, $v=-\dfrac1x$.`,
        R`L'intégrale restante est $\int\dfrac{1}{x^2}$, facile.`,
        R`$\ln1=0$ et $\ln\mathrm e=1$ simplifient les crochets.`
      ],
      f: [R`u=\ln x\Rightarrow u'=\dfrac1x`],
      trap: R`Poser $v'=\ln x$ : on ne connaît pas (encore) de primitive simple de $\ln x$ sans IPP.`,
      ex: { q: R`Calculer $${I(1, "\\mathrm e", "\\dfrac{\\ln x}{x^2}")}$.`, s: [R`$u=\ln x$, $v=-\dfrac1x$.`, R`$I=\left[-\dfrac{\ln x}{x}\right]_1^{\mathrm e}+\int_1^{\mathrm e}\dfrac1{x^2}\,\mathrm dx=-\dfrac1{\mathrm e}+\left(1-\dfrac1{\mathrm e}\right)$.`, R`$I=1-\dfrac2{\mathrm e}\approx0{,}26$.`] },
      qcm: [
        { q: R`Avec $u=\ln x$ et $v'=\frac{1}{x^3}$, on a $v=$`, o: [R`$-\dfrac{1}{2x^2}$`, R`$-\dfrac{3}{x^4}$`, R`$\ln x^3$`, R`$\dfrac{1}{2x^2}$`], e: R`$\left(-\frac12x^{-2}\right)'=x^{-3}$.` },
        { q: R`$\big[x\ln x\big]_1^{\mathrm e}$ vaut :`, o: [R`$\mathrm e$`, R`$0$`, R`$1$`, R`$\mathrm e-1$`], e: R`$\mathrm e\times1-1\times0$.` }
      ],
      pb: { q: R`Calcule $${I(1, "\\mathrm e", "\\dfrac{\\ln x}{x^2}")}$ (valeur exacte ou arrondie à $0{,}01$).`, a: [1 - 2 / Math.E], u: "",
        h: R`$u=\ln x$, $v'=\frac1{x^2}$, $v=-\frac1x$.`,
        s: [R`$I=\left[-\dfrac{\ln x}{x}\right]_1^{\mathrm e}+\int_1^{\mathrm e}\dfrac{\mathrm dx}{x^2}$.`, R`$=-\dfrac1{\mathrm e}+\left[-\dfrac1x\right]_1^{\mathrm e}=-\dfrac1{\mathrm e}-\dfrac1{\mathrm e}+1$.`, R`$I=1-\dfrac{2}{\mathrm e}\approx0{,}26$.`] },
      kw: "IPP ln quotient puissance"
    }),
    L("C", "IPP avec des puissances et ln", "NKufL4-cIeA", {
      idea: R`Pour $\int x^n\ln x$, ou même $\int\ln x$ (avec $v'=1$), on dérive le logarithme et on primitive la puissance.`,
      ess: [
        R`$\int\ln x\,\mathrm dx$ : $u=\ln x$, $v'=1$, $v=x$. Une primitive de $\ln x$ est $x\ln x-x$.`,
        R`$\int x\ln x\,\mathrm dx$ : $u=\ln x$, $v'=x$, $v=\dfrac{x^2}{2}$.`,
        R`L'intégrale restante est celle d'une puissance.`
      ],
      f: [R`\int\ln x\,\mathrm dx=x\ln x-x+C`],
      trap: R`Oublier le « $-x$ » dans la primitive de $\ln x$.`,
      ex: { q: R`Calculer $${I(1, "\\mathrm e", "x\\ln x")}$.`, s: [R`$u=\ln x$, $v=\frac{x^2}{2}$.`, R`$I=\left[\frac{x^2}{2}\ln x\right]_1^{\mathrm e}-\int_1^{\mathrm e}\frac{x}{2}\,\mathrm dx=\frac{\mathrm e^2}{2}-\left[\frac{x^2}{4}\right]_1^{\mathrm e}$.`, R`$I=\frac{\mathrm e^2}{2}-\frac{\mathrm e^2}{4}+\frac14=\frac{\mathrm e^2+1}{4}\approx2{,}10$.`] },
      qcm: [
        { q: R`Une primitive de $\ln x$ est :`, o: [R`$x\ln x-x$`, R`$\dfrac1x$`, R`$x\ln x$`, R`$\dfrac{(\ln x)^2}{2}$`], e: R`$(x\ln x-x)'=\ln x+1-1$.` },
        { q: R`Pour $\int x^2\ln x$, on pose $v'=$`, o: [R`$x^2$`, R`$\ln x$`, R`$1$`, R`$\dfrac1x$`], e: R`On dérive $\ln$.` }
      ],
      pb: { q: R`Calcule $${I(1, "\\mathrm e", "\\ln x")}$.`, a: [1], u: "",
        h: R`$u=\ln x$, $v'=1$.`,
        s: [R`$I=\big[x\ln x\big]_1^{\mathrm e}-\int_1^{\mathrm e}1\,\mathrm dx=\mathrm e-(\mathrm e-1)=1$.`] },
      kw: "IPP ln puissance primitive de ln"
    }),
    L("C", "IPP avec des racines", "ty7yAviuF0s", {
      idea: R`Même stratégie : on dérive le facteur qui se simplifie ($x$ ou $\ln x$) et on primitive la racine.`,
      ess: [
        R`$\dfrac{1}{\sqrt{x+1}}$ a pour primitive $2\sqrt{x+1}$ ; $\sqrt{x+1}$ a pour primitive $\dfrac23(x+1)\sqrt{x+1}$.`,
        R`Pour $\int\dfrac{x}{\sqrt{x+1}}$ : $u=x$, $v'=\dfrac1{\sqrt{x+1}}$, $v=2\sqrt{x+1}$.`,
        R`On termine en primitivant la racine restante.`
      ],
      f: [R`(x+1)^{3/2}=(x+1)\sqrt{x+1}`],
      trap: R`Se tromper dans la primitive de $\sqrt{x+1}$ : $\left(\frac23(x+1)^{3/2}\right)'=\sqrt{x+1}$.`,
      ex: { q: R`Primitive de $\sqrt{x}$ ?`, s: [R`$\sqrt x=x^{1/2}\to\dfrac{x^{3/2}}{3/2}=\dfrac23x\sqrt x$.`] },
      qcm: [
        { q: R`Une primitive de $\dfrac{1}{\sqrt{x+3}}$ :`, o: [R`$2\sqrt{x+3}$`, R`$\sqrt{x+3}$`, R`$\dfrac{1}{2\sqrt{x+3}}$`, R`$\ln(x+3)$`], e: R`$\frac{u'}{\sqrt u}\to2\sqrt u$.` },
        { q: R`$\int_0^3\sqrt{x+1}\,\mathrm dx$ vaut :`, o: [R`$\dfrac{14}{3}$`, R`$2$`, R`$\dfrac{16}{3}$`, R`$7$`], e: R`$\frac23\left(8-1\right)$.` }
      ],
      pb: { q: R`Calcule $${I(0, 3, "\\dfrac{x}{\\sqrt{x+1}}")}$ par parties (valeur exacte ou arrondie à $0{,}01$).`, a: [8 / 3], u: "",
        h: R`$u=x$, $v=2\sqrt{x+1}$.`,
        s: [R`$I=\big[2x\sqrt{x+1}\big]_0^3-\int_0^32\sqrt{x+1}\,\mathrm dx=12-2\times\dfrac23\big[(x+1)\sqrt{x+1}\big]_0^3$.`, R`$=12-\dfrac43(8-1)=12-\dfrac{28}{3}=\dfrac83\approx2{,}67$.`] },
      kw: "IPP racine carrée"
    })
  ],
  fiche: [
    { t: "Définition", items: [R`$\int_a^bf=F(b)-F(a)$, $F$ primitive de $f$.`, R`$f\geq0$ : aire sous la courbe en u.a.`, R`$x\mapsto\int_a^xf(t)\mathrm dt$ : primitive de $f$ nulle en $a$.`], f: [R`\int_a^bf(x)\,\mathrm dx=\big[F(x)\big]_a^b`] },
    { t: "Aires", items: [R`$f\leq0$ : aire $=-\int f$.`, R`Change de signe : couper avec Chasles.`, R`Entre deux courbes : $\int(f-g)$ avec $f\geq g$.`] },
    { t: "Propriétés", items: [R`Linéarité, Chasles.`, R`Positivité et croissance (bornes dans l'ordre).`], f: [R`\mu=\dfrac1{b-a}\int_a^bf`] },
    { t: "IPP", f: [R`\int_a^buv'=\big[uv\big]_a^b-\int_a^bu'v`], items: [R`$u$ = ce qui se simplifie en dérivant ($x$, $\ln x$).`] }
  ],
  ds: [
    { q: R`$\int_0^1(3x^2+1)\,\mathrm dx$ :`, o: [R`$2$`, R`$4$`, R`$1$`, R`$3$`], e: R`$[x^3+x]_0^1$.`, pt: 2 },
    { q: R`$\int_1^{\mathrm e}\dfrac{2}{x}\,\mathrm dx$ :`, o: [R`$2$`, R`$1$`, R`$2\mathrm e$`, R`$\ln2$`], e: R`$2[\ln x]_1^{\mathrm e}$.`, pt: 2 },
    { q: R`$\int_0^{\pi}\sin x\,\mathrm dx$ :`, o: [R`$2$`, R`$0$`, R`$1$`, R`$-2$`], e: R`$[-\cos x]_0^\pi=1+1$.`, pt: 3 },
    { q: R`Aire entre $x^2-1$ et l'axe sur $[-1;1]$ :`, o: [R`$\frac43$`, R`$-\frac43$`, R`$\frac23$`, R`$0$`], e: "Opposé de l'intégrale.", pt: 3 },
    { q: R`Valeur moyenne de $4x^3$ sur $[0;2]$ :`, o: [R`$8$`, R`$16$`, R`$4$`, R`$32$`], e: R`$\frac{16}{2}$.`, pt: 2 },
    { q: R`Si $f\leq g$ sur $[0;1]$ :`, o: [R`$\int_0^1f\leq\int_0^1g$`, R`$\int_0^1f\geq\int_0^1g$`, R`$\int_0^1f=\int_0^1g$`, "rien"], e: "Croissance.", pt: 2 },
    { q: R`$\int_0^1x\mathrm e^x\,\mathrm dx$ :`, o: [R`$1$`, R`$\mathrm e$`, R`$\mathrm e-1$`, R`$0$`], e: "IPP.", pt: 3 },
    { q: R`Une primitive de $\ln x$ :`, o: [R`$x\ln x-x$`, R`$\frac1x$`, R`$x\ln x$`, R`$\ln x^2$`], e: "IPP avec v′ = 1.", pt: 3 },
    { q: R`$\int_{-1}^1x^3\,\mathrm dx$ :`, o: [R`$0$`, R`$\frac12$`, R`$2$`, R`$-\frac12$`], e: "Fonction impaire.", pt: 2 }
  ]
};
