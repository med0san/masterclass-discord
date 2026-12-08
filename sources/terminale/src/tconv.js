const { R, L } = require("./_h");
module.exports = {
  title: "Dérivation, composées et convexité",
  short: "Convexité",
  tag: "Dérivée d'une composée, tangentes, études de variations, dérivée seconde, convexité, points d'inflexion.",
  intro: "On complète la boîte à outils de la dérivation avec les fonctions composées, puis on va plus loin avec la dérivée seconde : elle dit si une courbe est « en creux » ou « en bosse » (convexité), et où elle change de courbure (point d'inflexion).",
  goals: [
    R`Dériver $\mathrm e^{u}$, $\sqrt u$, $u^n$, $\dfrac1u$ et plus généralement $g(ax+b)$.`,
    "Écrire une tangente et étudier la position d'une courbe par rapport à elle.",
    "Dresser des tableaux de variation avec ces fonctions.",
    "Lire et démontrer la convexité d'une fonction (avec f′ ou f″).",
    "Trouver un point d'inflexion."
  ],
  prereq: [
    "Dérivées usuelles et règles de dérivation (Première).",
    R`Équation de tangente $y=f'(a)(x-a)+f(a)$.`,
    "Signe d'un produit, d'un trinôme."
  ],
  parts: [["A", "Dérivées des fonctions composées"], ["B", "Tangentes"], ["C", "Études de variations"], ["D", "Convexité"]],
  lab: null,
  lessons: [
    L("A", "Dérivée d'une composée avec l'exponentielle", "-iiJQtrqXlw", {
      idea: R`On dérive « l'extérieur » en gardant l'intérieur, puis on multiplie par la dérivée de l'intérieur : $(\mathrm e^u)'=u'\mathrm e^u$.`,
      ess: [
        R`Si $u$ est dérivable, $(\mathrm e^{u})'=u'\,\mathrm e^{u}$.`,
        R`Plus généralement : $\big(g(u(x))\big)'=u'(x)\times g'(u(x))$.`,
        R`Cas particulier : $(\mathrm e^{ax+b})'=a\,\mathrm e^{ax+b}$.`,
        R`Comme $\mathrm e^u>0$, le signe de $(\mathrm e^u)'$ est celui de $u'$.`
      ],
      f: [R`(\mathrm e^{u})'=u'\,\mathrm e^{u}`, R`\big(g\circ u\big)'=u'\times g'\circ u`],
      trap: R`Oublier de multiplier par $u'$ : $(\mathrm e^{x^2})'=2x\,\mathrm e^{x^2}$, pas $\mathrm e^{x^2}$.`,
      ex: { q: R`Dériver $f(x)=\mathrm e^{-x^2+3x}$.`, s: [R`$u(x)=-x^2+3x$, $u'(x)=-2x+3$.`, R`$f'(x)=(-2x+3)\,\mathrm e^{-x^2+3x}$.`] },
      qcm: [
        { q: R`$(\mathrm e^{-3x})'=$`, o: [R`$-3\mathrm e^{-3x}$`, R`$\mathrm e^{-3x}$`, R`$-3x\mathrm e^{-3x}$`, R`$3\mathrm e^{-3x}$`], e: R`$u'=-3$.` },
        { q: R`$(\mathrm e^{x^2})'=$`, o: [R`$2x\mathrm e^{x^2}$`, R`$\mathrm e^{2x}$`, R`$x^2\mathrm e^{x^2-1}$`, R`$\mathrm e^{x^2}$`], e: R`$u'=2x$.` }
      ],
      pb: { q: R`$f(x)=\mathrm e^{x^2-3x}$. Calcule $f'(1)$ (valeur exacte ou arrondie à $0{,}001$).`, a: [-Math.exp(-2)], tol: 0.002, u: "",
        h: R`$f'(x)=(2x-3)\mathrm e^{x^2-3x}$.`,
        s: [R`$f'(x)=(2x-3)\,\mathrm e^{x^2-3x}$.`, R`$f'(1)=(2-3)\,\mathrm e^{1-3}=-\mathrm e^{-2}\approx-0{,}135$.`] },
      kw: "dérivée composée exponentielle e^u"
    }),
    L("A", "Dérivée d'une composée avec la racine carrée", "DDggHd9m51A", {
      idea: R`Même principe : dérivée de la racine (au point $u$), multipliée par $u'$.`,
      ess: [
        R`Si $u$ est dérivable et **strictement positive**, $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.`,
        R`Le signe de $(\sqrt u)'$ est celui de $u'$.`,
        R`Attention : $\sqrt u$ n'est pas dérivable là où $u=0$.`
      ],
      f: [R`(\sqrt u)'=\dfrac{u'}{2\sqrt u}`],
      trap: R`Oublier le $2$ au dénominateur ou le $u'$ au numérateur.`,
      ex: { q: R`Dériver $f(x)=\sqrt{x^2+5}$.`, s: [R`$u=x^2+5>0$, $u'=2x$.`, R`$f'(x)=\dfrac{2x}{2\sqrt{x^2+5}}=\dfrac{x}{\sqrt{x^2+5}}$.`] },
      qcm: [
        { q: R`$(\sqrt{3x+1})'=$`, o: [R`$\dfrac{3}{2\sqrt{3x+1}}$`, R`$\dfrac{1}{2\sqrt{3x+1}}$`, R`$3\sqrt{3x+1}$`, R`$\dfrac{3}{\sqrt{3x+1}}$`], e: R`$u'=3$.` },
        { q: R`$\sqrt{x^2}$ est-elle dérivable en $0$ ?`, o: [R`non (c'est $|x|$)`, "oui", R`oui, dérivée $0$`, R`oui, dérivée $1$`], e: R`$u(0)=0$.` }
      ],
      pb: { q: R`$f(x)=\sqrt{x^2+5}$. Calcule $f'(2)$.`, a: [2 / 3], u: "",
        h: R`$f'(x)=\dfrac{x}{\sqrt{x^2+5}}$.`,
        s: [R`$f'(2)=\dfrac{2}{\sqrt{9}}=\dfrac23$.`] },
      kw: "dérivée racine composée"
    }),
    L("A", "Dérivée d'une puissance de fonction", "fLkLzovxz9Q", {
      idea: R`On dérive comme $x^n$ (l'exposant descend) puis on multiplie par la dérivée de l'intérieur.`,
      ess: [
        R`Pour $n$ entier, $(u^n)'=n\,u'\,u^{n-1}$.`,
        R`Exemple : $\big((2x+1)^3\big)'=3\times2\times(2x+1)^2=6(2x+1)^2$.`,
        R`Ne développe pas : la forme factorisée donne directement le signe.`
      ],
      f: [R`(u^n)'=n\,u'\,u^{n-1}`],
      trap: R`Développer $(3x-1)^4$ avant de dériver : long et source d'erreurs.`,
      ex: { q: R`Dériver $f(x)=(x^2-1)^3$.`, s: [R`$u=x^2-1$, $u'=2x$.`, R`$f'(x)=3\times2x\times(x^2-1)^2=6x(x^2-1)^2$.`] },
      qcm: [
        { q: R`$\big((1-x)^5\big)'=$`, o: [R`$-5(1-x)^4$`, R`$5(1-x)^4$`, R`$(1-x)^4$`, R`$-5(1-x)^5$`], e: R`$u'=-1$.` },
        { q: R`$\big((x^2+1)^2\big)'=$`, o: [R`$4x(x^2+1)$`, R`$2(x^2+1)$`, R`$2x(x^2+1)^2$`, R`$4x$`], e: R`$2\times2x\times(x^2+1)$.` }
      ],
      pb: { q: R`$f(x)=(3x-1)^4$. Calcule $f'(1)$.`, a: [96], u: "",
        h: R`$f'(x)=4\times3\times(3x-1)^3$.`,
        s: [R`$f'(x)=12(3x-1)^3$.`, R`$f'(1)=12\times2^3=96$.`] },
      kw: "dérivée puissance u^n composée"
    }),
    L("A", "Dérivée de l'inverse d'une fonction", "fVcxSan8b4s", {
      idea: R`L'inverse d'une fonction se dérive avec un signe moins et le carré au dénominateur.`,
      ess: [
        R`Si $u$ ne s'annule pas, $\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}$.`,
        R`Le signe de $\left(\dfrac1u\right)'$ est l'opposé de celui de $u'$ (car $u^2>0$).`,
        R`Variante : $\left(\dfrac{k}{u}\right)'=-\dfrac{k\,u'}{u^2}$.`
      ],
      f: [R`\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}`],
      trap: R`Oublier le signe moins.`,
      ex: { q: R`Dériver $f(x)=\dfrac{1}{x^2+1}$.`, s: [R`$u=x^2+1$, $u'=2x$.`, R`$f'(x)=-\dfrac{2x}{(x^2+1)^2}$.`] },
      qcm: [
        { q: R`$\left(\dfrac{1}{2x+3}\right)'=$`, o: [R`$-\dfrac{2}{(2x+3)^2}$`, R`$\dfrac{2}{(2x+3)^2}$`, R`$-\dfrac{1}{(2x+3)^2}$`, R`$\dfrac{1}{2}$`], e: R`$u'=2$.` },
        { q: R`Si $u$ est croissante et ne s'annule pas, $\dfrac1u$ est :`, o: ["décroissante (sur chaque intervalle où u garde un signe)", "croissante", "constante", "positive"], e: "Signe opposé à u′." }
      ],
      pb: { q: R`$f(x)=\dfrac{1}{x^2+1}$. Calcule $f'(1)$.`, a: [-0.5], u: "",
        h: R`$f'(x)=-\dfrac{2x}{(x^2+1)^2}$.`,
        s: [R`$f'(1)=-\dfrac{2}{2^2}=-\dfrac12$.`] },
      kw: "dérivée inverse 1/u"
    }),
    L("B", "Équation de la tangente", "irJKOaRq5g0", {
      idea: R`La tangente en $a$, c'est la droite qui « colle » le mieux à la courbe en ce point : même hauteur $f(a)$, même pente $f'(a)$.`,
      ess: [
        R`Tangente à $\mathcal C_f$ au point d'abscisse $a$ : $y=f'(a)(x-a)+f(a)$.`,
        R`Méthode : calculer $f(a)$, $f'(x)$, $f'(a)$, remplacer, développer.`,
        R`Tangente horizontale : $f'(a)=0$.`
      ],
      f: [R`y=f'(a)(x-a)+f(a)`],
      trap: R`Remplacer $x$ par $a$ dans tout, y compris dans $(x-a)$ : on garderait $y=f(a)$.`,
      ex: { q: R`Tangente à $f(x)=\mathrm e^{2x}$ en $0$.`, s: [R`$f(0)=1$, $f'(x)=2\mathrm e^{2x}$, $f'(0)=2$.`, R`$y=2(x-0)+1=2x+1$.`] },
      qcm: [
        { q: R`Tangente à $f(x)=x^2$ en $1$ :`, o: [R`$y=2x-1$`, R`$y=2x+1$`, R`$y=x$`, R`$y=2x$`], e: R`$f(1)=1$, $f'(1)=2$ : $y=2(x-1)+1$.` },
        { q: R`La tangente est horizontale en $a$ si :`, o: [R`$f'(a)=0$`, R`$f(a)=0$`, R`$f''(a)=0$`, R`$a=0$`], e: "Pente nulle." }
      ],
      pb: { q: R`La tangente à $f(x)=\mathrm e^{2x}$ au point d'abscisse $0$ a pour équation $y=mx+p$. Donne $m$ puis $p$.`, a: [2, 1], ord: 1, u: "m ; p",
        h: R`$f'(0)=2$ et $f(0)=1$.`,
        s: [R`$y=2(x-0)+1=2x+1$ : $m=2$, $p=1$.`] },
      kw: "tangente équation nombre dérivé"
    }),
    L("B", "Position d'une courbe par rapport à sa tangente", "uZwemoNVtVU", {
      idea: R`Pour savoir si la courbe est au-dessus de sa tangente, on étudie le signe de la différence $f(x)-(\text{tangente})$… ou on utilise la convexité.`,
      ess: [
        R`On étudie le signe de $d(x)=f(x)-\big(f'(a)(x-a)+f(a)\big)$.`,
        R`$d(x)\geq0$ : courbe au-dessus de la tangente ; $d(x)\leq0$ : au-dessous.`,
        R`Raccourci (partie D) : une fonction **convexe** est au-dessus de toutes ses tangentes. Exemple : $\mathrm e^x\geq x+1$.`
      ],
      f: [R`d(x)=f(x)-\big(f'(a)(x-a)+f(a)\big)`],
      trap: R`Étudier le signe de $f(x)$ au lieu de la différence.`,
      ex: { q: R`Position de $\mathcal C$ : $y=x^3$ par rapport à sa tangente en $1$, $y=3x-2$.`, s: [R`$d(x)=x^3-3x+2=(x-1)^2(x+2)$.`, R`$(x-1)^2\geq0$ : $d$ a le signe de $x+2$.`, R`Courbe au-dessus pour $x\geq-2$, au-dessous pour $x<-2$.`] },
      qcm: [
        { q: R`$\mathrm e^x$ par rapport à $y=x+1$ :`, o: ["toujours au-dessus (ou sur)", "toujours au-dessous", "au-dessus pour x > 0 seulement", "croise en deux points"], e: R`$\exp$ est convexe : au-dessus de sa tangente en $0$.` },
        { q: R`$d(x)=-(x-2)^2$ : la courbe est :`, o: ["au-dessous de la tangente", "au-dessus", "confondue", "au-dessus puis au-dessous"], e: "d ≤ 0 partout." }
      ],
      pb: { q: R`$f(x)=x^3$ et sa tangente en $1$ : $y=3x-2$. On a $f(x)-(3x-2)=(x-1)^2(x+c)$. Donne $c$.`, a: [2], u: "c",
        h: R`Développe $(x-1)^2(x+c)$ et identifie avec $x^3-3x+2$.`,
        s: [R`$(x-1)^2(x+c)=x^3+(c-2)x^2+(1-2c)x+c$.`, R`Identification avec $x^3-3x+2$ : $c-2=0$, donc $c=2$ (et $1-4=-3$ ✓, $c=2$ ✓).`] },
      kw: "position courbe tangente signe différence"
    }),
    L("C", "Variations avec une exponentielle", "z6WFsAo2aeE", {
      idea: R`Avec $\mathrm e^{\dots}$, on factorise toujours par l'exponentielle : elle est strictement positive, seul l'autre facteur décide du signe.`,
      ess: [
        R`$(u\,\mathrm e^{v})'=(u'+uv')\,\mathrm e^{v}$ : on factorise par $\mathrm e^{v}$.`,
        R`Le signe de $f'$ est celui du facteur restant (souvent affine ou du second degré).`,
        R`On termine avec les limites (croissances comparées) pour un tableau complet.`
      ],
      f: [R`\big((ax+b)\mathrm e^x\big)'=(ax+a+b)\,\mathrm e^x`],
      trap: R`Ne pas factoriser par l'exponentielle et se perdre dans le signe.`,
      ex: { q: R`Variations de $f(x)=(2x-1)\mathrm e^{x}$.`, s: [R`$f'(x)=2\mathrm e^x+(2x-1)\mathrm e^x=(2x+1)\mathrm e^x$.`, R`Signe de $2x+1$ : $f$ décroissante sur $]-\infty;-\frac12]$, croissante ensuite.`, R`Minimum : $f\left(-\frac12\right)=-2\mathrm e^{-1/2}$.`] },
      qcm: [
        { q: R`$f(x)=x\mathrm e^{-x}$ : $f'(x)=$`, o: [R`$(1-x)\mathrm e^{-x}$`, R`$\mathrm e^{-x}$`, R`$-x\mathrm e^{-x}$`, R`$(1+x)\mathrm e^{-x}$`], e: R`$\mathrm e^{-x}-x\mathrm e^{-x}$.` },
        { q: R`Le signe de $(x-3)\mathrm e^{2x}$ est celui de :`, o: [R`$x-3$`, R`$\mathrm e^{2x}$`, R`$2x$`, "toujours positif"], e: "L'exponentielle est positive." }
      ],
      pb: { q: R`$f(x)=(2x-1)\mathrm e^{x}$. Donne la valeur de son minimum (valeur exacte ou arrondie à $0{,}01$).`, a: [-2 * Math.exp(-0.5)], u: "",
        h: R`Minimum en $x=-\frac12$.`,
        s: [R`$f'(x)=(2x+1)\mathrm e^x$ s'annule en $-\frac12$ en changeant de signe (de $-$ à $+$).`, R`$f\left(-\frac12\right)=(-1-1)\mathrm e^{-1/2}=-2\mathrm e^{-1/2}\approx-1{,}21$.`] },
      kw: "variations exponentielle factoriser signe"
    }),
    L("C", "Variations avec une puissance", "b6DBQLZuvPQ", {
      idea: R`Avec $(u^n)'=nu'u^{n-1}$, la dérivée est déjà factorisée : on fait un tableau de signes de chaque facteur.`,
      ess: [
        R`On dérive avec $(u^n)'=n\,u'\,u^{n-1}$ sans développer.`,
        R`Si $n-1$ est pair, $u^{n-1}\geq0$ : le signe vient de $u'$.`,
        R`Si $n-1$ est impair, on fait un tableau de signes de $u'$ et de $u$.`
      ],
      f: [R`(u^n)'=n\,u'\,u^{n-1}`],
      trap: R`Oublier que $u^{n-1}$ s'annule aussi (aux racines de $u$), sans forcément changer de signe.`,
      ex: { q: R`Variations de $f(x)=(x^2-4)^3$.`, s: [R`$f'(x)=3\times2x\times(x^2-4)^2=6x(x^2-4)^2$.`, R`$(x^2-4)^2\geq0$ : $f'$ a le signe de $x$.`, R`$f$ décroissante sur $]-\infty;0]$, croissante sur $[0;+\infty[$, minimum $f(0)=-64$.`] },
      qcm: [
        { q: R`$f(x)=(x-1)^4$ : sur quel intervalle $f$ est-elle croissante ?`, o: [R`$[1;+\infty[$`, R`$]-\infty;1]$`, R`$\mathbb R$`, R`$[0;+\infty[$`], e: R`$f'=4(x-1)^3$ du signe de $x-1$.` },
        { q: R`$f(x)=(2-x)^3$ est :`, o: ["décroissante sur R", "croissante sur R", "décroissante puis croissante", "constante"], e: R`$f'=-3(2-x)^2\leq0$.` }
      ],
      pb: { q: R`$f(x)=(x^2-4)^3$. Quelle est la valeur de son minimum sur $\mathbb R$ ?`, a: [-64], u: "",
        h: R`Minimum en $x=0$.`,
        s: [R`$f'(x)=6x(x^2-4)^2$ change de signe en $0$ (de $-$ à $+$).`, R`$f(0)=(-4)^3=-64$.`] },
      kw: "variations puissance u^n"
    }),
    L("C", "Variations avec l'inverse d'une fonction", "Cj_XJFZbJ2I", {
      idea: R`$\dfrac1u$ varie dans le sens contraire de $u$ (là où $u$ garde un signe) : le maximum de $\dfrac1u$ est au minimum de $u$.`,
      ess: [
        R`$\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}$ : signe opposé à $u'$.`,
        R`Si $u>0$ a un minimum $m$ en $a$, alors $\dfrac1u$ a un maximum $\dfrac1m$ en $a$.`,
        R`On vérifie que $u$ ne s'annule pas sur l'intervalle étudié.`
      ],
      f: [R`\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}`],
      trap: R`Croire que $\frac1u$ a le même sens de variation que $u$.`,
      ex: { q: R`Variations de $f(x)=\dfrac{1}{x^2-2x+3}$.`, s: [R`$u=x^2-2x+3=(x-1)^2+2>0$, $u'=2x-2$.`, R`$f'(x)=-\dfrac{2x-2}{u^2}$ : positif pour $x<1$, négatif pour $x>1$.`, R`$f$ croissante puis décroissante, maximum $f(1)=\frac12$.`] },
      qcm: [
        { q: R`$u$ est strictement décroissante et positive. $\dfrac1u$ est :`, o: ["strictement croissante", "strictement décroissante", "constante", "négative"], e: "Sens contraire." },
        { q: R`Maximum de $\dfrac{1}{x^2+4}$ :`, o: [R`$\frac14$ en $0$`, R`$4$ en $0$`, R`$\frac12$ en $2$`, "pas de maximum"], e: R`$x^2+4$ minimal en $0$.` }
      ],
      pb: { q: R`$f(x)=\dfrac{1}{x^2-2x+3}$. Donne la valeur de son maximum.`, a: [0.5], u: "",
        h: R`$x^2-2x+3=(x-1)^2+2$.`,
        s: [R`Le dénominateur est minimal en $x=1$ et vaut $2$.`, R`Maximum : $f(1)=\dfrac12$.`] },
      kw: "variations inverse 1/u maximum"
    }),
    L("C", "Variations avec une racine carrée", "mJe_4FnVrdw", {
      idea: R`$\sqrt u$ varie dans le même sens que $u$ : on étudie d'abord ce qu'il y a sous la racine.`,
      ess: [
        R`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ : même signe que $u'$.`,
        R`On détermine d'abord le domaine : $u(x)\geq0$ (et $u(x)>0$ pour la dérivabilité).`,
        R`Le minimum de $\sqrt u$ est atteint au minimum de $u$.`
      ],
      f: [R`(\sqrt u)'=\dfrac{u'}{2\sqrt u}`],
      trap: R`Oublier le domaine de définition.`,
      ex: { q: R`Variations de $f(x)=\sqrt{x^2-2x+5}$.`, s: [R`$u=(x-1)^2+4>0$ : $f$ est définie et dérivable sur $\mathbb R$.`, R`$f'(x)=\dfrac{2x-2}{2\sqrt u}=\dfrac{x-1}{\sqrt u}$ : signe de $x-1$.`, R`Décroissante puis croissante, minimum $f(1)=2$.`] },
      qcm: [
        { q: R`$f(x)=\sqrt{4-x^2}$ est définie sur :`, o: [R`$[-2;2]$`, R`$\mathbb R$`, R`$[0;2]$`, R`$]-2;2[$ seulement`], e: R`$4-x^2\geq0$.` },
        { q: R`$f(x)=\sqrt{4-x^2}$ a pour maximum :`, o: [R`$2$ en $0$`, R`$4$ en $0$`, R`$0$ en $2$`, "aucun"], e: R`$4-x^2$ maximal en $0$.` }
      ],
      pb: { q: R`$f(x)=\sqrt{x^2-2x+5}$. Quelle est la valeur de son minimum ?`, a: [2], u: "",
        h: R`Minimum de $x^2-2x+5$ en $x=1$.`,
        s: [R`$x^2-2x+5$ est minimal en $1$ et vaut $4$.`, R`Minimum de $f$ : $\sqrt4=2$.`] },
      kw: "variations racine sqrt u"
    }),
    L("D", "Lire graphiquement la convexité et les points d'inflexion", "Me3O_KPd3Pc", {
      idea: R`Convexe = en forme de creux (la courbe est au-dessus de ses tangentes) ; concave = en forme de bosse. Le point d'inflexion est là où la courbure change.`,
      ess: [
        R`$f$ est **convexe** sur $I$ si sa courbe est au-dessus de toutes ses tangentes (et au-dessous de ses cordes).`,
        R`$f$ est **concave** si elle est au-dessous de ses tangentes.`,
        R`Un **point d'inflexion** est un point où la courbe traverse sa tangente : la convexité change.`,
        R`Exemples : $x^2$ et $\mathrm e^x$ convexes ; $\sqrt x$ concave ; $x^3$ a un point d'inflexion en $0$.`
      ],
      f: [R`\text{convexe}:\ \mathcal C_f\ \text{au-dessus de ses tangentes}`],
      trap: R`Confondre convexité et croissance : $\mathrm e^{-x}$ est décroissante et convexe.`,
      ex: { q: R`Convexité de $f(x)=x^3$ ?`, s: [R`Sur $]-\infty;0]$ la courbe est en bosse : concave.`, R`Sur $[0;+\infty[$ elle est en creux : convexe.`, R`Point d'inflexion en $(0;0)$, où la tangente $y=0$ traverse la courbe.`] },
      qcm: [
        { q: R`La fonction $\sqrt x$ est :`, o: [R`concave sur $[0;+\infty[$`, "convexe", "affine", "ni l'un ni l'autre"], e: "En forme de bosse." },
        { q: R`Si $f'$ est croissante sur $[1;+\infty[$ et décroissante avant, la courbe a :`, o: [R`un point d'inflexion en $x=1$`, R`un maximum en $1$`, R`une tangente horizontale en $1$`, "rien de particulier"], e: "Changement de convexité." }
      ],
      pb: { q: R`La dérivée $f'$ est croissante sur $]-\infty\,;1]$ puis décroissante sur $[1\,;+\infty[$. Donne l'abscisse du point d'inflexion de la courbe de $f$.`, a: [1], u: "x",
        h: R`$f$ convexe quand $f'$ croît, concave quand $f'$ décroît.`,
        s: [R`$f$ est convexe sur $]-\infty;1]$ et concave sur $[1;+\infty[$.`, R`La convexité change en $x=1$ : point d'inflexion d'abscisse $1$.`] },
      kw: "convexe concave point d'inflexion graphique"
    }),
    L("D", "Convexité avec la dérivée", "7x2Uwa8wmt8", {
      idea: R`Une courbe est en creux quand sa pente augmente : $f$ est convexe exactement quand $f'$ est croissante.`,
      ess: [
        R`$f$ dérivable est convexe sur $I$ si et seulement si $f'$ est **croissante** sur $I$.`,
        R`$f$ est concave si et seulement si $f'$ est décroissante.`,
        R`Lecture graphique : sur le graphe de $f'$, on regarde où $f'$ monte ou descend.`
      ],
      f: [R`f\ \text{convexe}\iff f'\ \text{croissante}`],
      trap: R`Regarder le **signe** de $f'$ (qui donne les variations de $f$) au lieu de ses **variations** (qui donnent la convexité).`,
      ex: { q: R`$f'(x)=x^2-4x$. Sur quel intervalle $f$ est-elle convexe ?`, s: [R`$f'$ est un trinôme de sommet en $x=2$ (car $-\frac{b}{2a}=2$), décroissant puis croissant.`, R`$f'$ croissante sur $[2;+\infty[$ : $f$ convexe sur $[2;+\infty[$, concave sur $]-\infty;2]$.`] },
      qcm: [
        { q: R`Si $f'$ est décroissante sur $\mathbb R$, $f$ est :`, o: ["concave", "convexe", "décroissante", "croissante"], e: "Pente qui diminue : bosse." },
        { q: R`$f'(x)=\mathrm e^x$. Alors $f$ est :`, o: ["convexe", "concave", "décroissante", "ni convexe ni concave"], e: R`$f'$ croissante.` }
      ],
      pb: { q: R`$f'(x)=x^2-4x$. $f$ est convexe sur $[a\,;+\infty[$ : donne $a$.`, a: [2], u: "a",
        h: R`Variations du trinôme $x^2-4x$.`,
        s: [R`$f'$ est décroissante sur $]-\infty;2]$ et croissante sur $[2;+\infty[$.`, R`$f$ est convexe sur $[2;+\infty[$ : $a=2$.`] },
      kw: "convexité dérivée croissante"
    }),
    L("D", "Convexité et points d'inflexion avec la dérivée seconde", "J4D2JNQMTt4", {
      idea: R`Dériver deux fois : le **signe** de $f''$ donne la convexité ; un changement de signe de $f''$ donne un point d'inflexion.`,
      ess: [
        R`$f''$ est la dérivée de $f'$.`,
        R`$f''\geq0$ sur $I$ : $f$ convexe ; $f''\leq0$ : $f$ concave.`,
        R`Si $f''$ **s'annule en changeant de signe** en $a$, la courbe a un point d'inflexion d'abscisse $a$.`,
        R`Application : une fonction convexe est au-dessus de ses tangentes, ce qui donne des inégalités ($\mathrm e^x\geq1+x$).`
      ],
      f: [R`f''\geq0\Rightarrow\text{convexe}\qquad f''\leq0\Rightarrow\text{concave}`],
      trap: R`Conclure « inflexion » dès que $f''(a)=0$ : il faut un changement de signe ($x^4$ : $f''(0)=0$ mais pas d'inflexion).`,
      ex: { q: R`Convexité de $f(x)=x\mathrm e^{x}$.`, s: [R`$f'(x)=(x+1)\mathrm e^x$, $f''(x)=(x+2)\mathrm e^x$.`, R`$f''$ du signe de $x+2$ : concave sur $]-\infty;-2]$, convexe sur $[-2;+\infty[$.`, R`Point d'inflexion d'abscisse $-2$ : $\left(-2;-2\mathrm e^{-2}\right)$.`] },
      qcm: [
        { q: R`$f(x)=x^4$ : en $0$, $f''(0)=0$. Y a-t-il un point d'inflexion ?`, o: [R`non, $f''\geq0$ ne change pas de signe`, "oui", R`oui car $f'(0)=0$`, "on ne peut pas savoir"], e: R`$f''(x)=12x^2\geq0$.` },
        { q: R`$f''(x)=6x-12$. Point d'inflexion d'abscisse :`, o: [R`$2$`, R`$-2$`, R`$12$`, R`$6$`], e: R`$6x-12$ change de signe en $2$.` }
      ],
      pb: { q: R`$f(x)=x^3-6x^2+1$. Donne les coordonnées de son point d'inflexion.`, a: [2, -15], ord: 1, u: "x ; y",
        h: R`$f''(x)=6x-12$.`,
        s: [R`$f'(x)=3x^2-12x$, $f''(x)=6x-12$, qui change de signe en $x=2$.`, R`$f(2)=8-24+1=-15$.`, R`Point d'inflexion $(2\,;-15)$.`] },
      kw: "dérivée seconde convexité point d'inflexion"
    })
  ],
  fiche: [
    { t: "Dérivées de composées", items: [R`Règle générale : $(g\circ u)'=u'\times(g'\circ u)$.`, R`$(g(ax+b))'=a\,g'(ax+b)$.`], f: [R`(\mathrm e^u)'=u'\mathrm e^u`, R`(\sqrt u)'=\dfrac{u'}{2\sqrt u}`, R`(u^n)'=nu'u^{n-1}`, R`\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}`] },
    { t: "Tangente", items: [R`$y=f'(a)(x-a)+f(a)$.`, R`Position : signe de $f(x)-$ tangente, ou convexité.`] },
    { t: "Convexité", items: [R`Convexe : au-dessus des tangentes, $f'$ croissante, $f''\geq0$.`, R`Concave : au-dessous, $f'$ décroissante, $f''\leq0$.`, R`Inflexion : $f''$ s'annule **en changeant de signe**.`], trap: R`$f''(a)=0$ ne suffit pas.` }
  ],
  ds: [
    { q: R`$(\mathrm e^{5x-1})'=$`, o: [R`$5\mathrm e^{5x-1}$`, R`$\mathrm e^{5x-1}$`, R`$(5x-1)\mathrm e^{5x-2}$`, R`$5x\mathrm e^{5x-1}$`], e: R`$u'=5$.`, pt: 2 },
    { q: R`$(\sqrt{2x+6})'=$`, o: [R`$\dfrac{1}{\sqrt{2x+6}}$`, R`$\dfrac{2}{\sqrt{2x+6}}$`, R`$\dfrac{1}{2\sqrt{2x+6}}$`, R`$2\sqrt{2x+6}$`], e: R`$\frac{2}{2\sqrt u}$.`, pt: 3 },
    { q: R`$((x+3)^5)'=$`, o: [R`$5(x+3)^4$`, R`$(x+3)^4$`, R`$5(x+3)^5$`, R`$5x^4$`], e: R`$u'=1$.`, pt: 2 },
    { q: R`Tangente à $\mathrm e^x$ en $0$ :`, o: [R`$y=x+1$`, R`$y=x$`, R`$y=\mathrm e x$`, R`$y=1$`], e: "f(0) = f′(0) = 1.", pt: 2 },
    { q: R`$f''(x)=x^2+1$. Alors $f$ est :`, o: ["convexe sur R", "concave sur R", "décroissante", "affine"], e: "f″ > 0.", pt: 2 },
    { q: R`$f''(x)=(x-1)\mathrm e^{x}$. Point d'inflexion d'abscisse :`, o: [R`$1$`, R`$0$`, R`$-1$`, "aucun"], e: "Changement de signe en 1.", pt: 3 },
    { q: R`Une fonction convexe est :`, o: ["au-dessus de ses tangentes", "au-dessous de ses tangentes", "croissante", "positive"], e: "Définition.", pt: 2 },
    { q: R`$\left(\dfrac{1}{x^2+x+1}\right)'$ s'annule en :`, o: [R`$-\frac12$`, R`$0$`, R`$1$`, "jamais"], e: R`$u'=2x+1$.`, pt: 3 },
    { q: R`Sur $[0;+\infty[$, la fonction $\sqrt x$ est :`, o: ["concave", "convexe", "décroissante", "affine"], e: "En forme de bosse.", pt: 2 }
  ]
};
