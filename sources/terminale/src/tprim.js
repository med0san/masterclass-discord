const { R, L } = require("./_h");
module.exports = {
  title: "Primitives",
  short: "Primitives",
  tag: "Définition, primitives usuelles, condition initiale, primitives de u′eᵘ, u′/u, u′uⁿ, u′/√u, cos et sin.",
  intro: "Primitiver, c'est dériver à l'envers : retrouver une fonction connaissant sa dérivée. C'est l'outil indispensable pour calculer des intégrales et résoudre des équations différentielles.",
  goals: [
    "Vérifier qu'une fonction est une primitive d'une autre.",
    "Connaître le tableau des primitives usuelles.",
    "Trouver la primitive qui vérifie une condition initiale.",
    R`Reconnaître les formes $u'\mathrm e^u$, $\dfrac{u'}{u}$, $u'u^n$, $\dfrac{u'}{\sqrt u}$.`,
    "Déterminer une primitive à paramètres par identification."
  ],
  prereq: [
    "Toutes les dérivées usuelles et les dérivées de composées.",
    R`Fonctions $\exp$, $\ln$, $\cos$, $\sin$.`,
    "Identifier les coefficients de deux polynômes égaux."
  ],
  parts: [["A", "Notion de primitive"], ["B", "Primitives usuelles"], ["C", "Fonctions composées"], ["D", "Techniques"]],
  lab: null,
  lessons: [
    L("A", "Introduction aux primitives", "xchZH5hiNW4", {
      idea: R`$F$ est une primitive de $f$ si $f$ est la dérivée de $F$ : on remonte d'un cran dans la chaîne des dérivées.`,
      ess: [
        R`$F$ est une **primitive** de $f$ sur un intervalle $I$ si $F$ est dérivable sur $I$ et $F'=f$.`,
        R`Toute fonction continue sur un intervalle admet des primitives.`,
        R`Si $F$ est une primitive de $f$, les autres sont les fonctions $F+C$, $C$ constante réelle.`,
        R`Une primitive n'est donc pas unique : on dit « **une** primitive ».`
      ],
      f: [R`F'=f\quad\Rightarrow\quad\text{primitives : }F+C`],
      trap: R`Confondre primitive et dérivée : la primitive de $x^2$ est $\dfrac{x^3}{3}$, pas $2x$.`,
      ex: { q: R`Montrer que $F(x)=x^3+5x-1$ est une primitive de $f(x)=3x^2+5$.`, s: [R`$F'(x)=3x^2+5=f(x)$.`, R`Donc $F$ est une primitive de $f$ sur $\mathbb R$ (tout comme $x^3+5x+7$).`] },
      qcm: [
        { q: R`Une primitive de $f(x)=2x$ est :`, o: [R`$x^2+4$`, R`$2$`, R`$2x^2$`, R`$x$`], e: R`$(x^2+4)'=2x$.` },
        { q: R`Deux primitives d'une même fonction sur un intervalle :`, o: ["diffèrent d'une constante", "sont égales", "sont opposées", "n'ont rien à voir"], e: "F et F + C." }
      ],
      pb: { q: R`$F(x)=x^3+5x$ est une primitive d'une fonction $f$. Calcule $f(2)$.`, a: [17], u: "",
        h: R`$f=F'$.`,
        s: [R`$f(x)=F'(x)=3x^2+5$.`, R`$f(2)=12+5=17$.`] },
      kw: "primitive définition F' = f constante"
    }),
    L("A", "Montrer qu'une fonction est une primitive", "m_-N8FAyfag", {
      idea: "Pas besoin de savoir primitiver pour vérifier : il suffit de dériver la fonction proposée et de comparer.",
      ess: [
        R`Pour montrer que $F$ est une primitive de $f$ : on calcule $F'$ et on montre que $F'(x)=f(x)$.`,
        R`On simplifie $F'(x)$ jusqu'à reconnaître exactement $f(x)$ (factoriser par $\mathrm e^x$, réduire au même dénominateur…).`,
        R`Très fréquent au bac : « Vérifier que $F$ est une primitive de $f$ », souvent avant un calcul d'intégrale.`
      ],
      f: [R`F'(x)=f(x)\ \text{pour tout } x\in I`],
      trap: R`Primitiver $f$ au lieu de dériver $F$ : beaucoup plus long et risqué.`,
      ex: { q: R`Montrer que $F(x)=(x-1)\mathrm e^x$ est une primitive de $f(x)=x\mathrm e^x$.`, s: [R`$F'(x)=1\times\mathrm e^x+(x-1)\mathrm e^x=x\mathrm e^x$.`, R`$F'=f$ : c'est une primitive.`] },
      qcm: [
        { q: R`$F(x)=x\ln x-x$ est une primitive de :`, o: [R`$\ln x$`, R`$\dfrac1x$`, R`$x\ln x$`, R`$\ln x-1$`], e: R`$F'(x)=\ln x+1-1$.` },
        { q: R`Pour vérifier que $F$ est une primitive de $f$, on :`, o: [R`dérive $F$`, R`dérive $f$`, R`primitive $F$`, R`calcule $F(0)$`], e: "On compare F′ et f." }
      ],
      pb: { q: R`On cherche une primitive de $f(x)=x\mathrm e^{x}$ de la forme $F(x)=(ax+b)\mathrm e^{x}$. Donne $a$ puis $b$.`, a: [1, -1], ord: 1, u: "a ; b",
        h: R`$F'(x)=(ax+a+b)\mathrm e^x$.`,
        s: [R`$F'(x)=a\mathrm e^x+(ax+b)\mathrm e^x=(ax+a+b)\mathrm e^x$.`, R`On veut $ax+a+b=x$ : $a=1$ et $a+b=0$, donc $b=-1$.`, R`$F(x)=(x-1)\mathrm e^x$.`] },
      kw: "vérifier primitive dériver"
    }),
    L("B", "Primitives usuelles", "JtaZFFOk6l0", {
      idea: R`On lit le tableau des dérivées « à l'envers ». Pour $x^n$ : on augmente l'exposant de $1$ et on divise par le nouvel exposant.`,
      ess: [
        R`$a\to ax$ ; $x^n\to\dfrac{x^{n+1}}{n+1}$ ($n\neq-1$) ; $\dfrac1{x^2}\to-\dfrac1x$ ; $\dfrac{1}{\sqrt x}\to2\sqrt x$.`,
        R`$\dfrac1x\to\ln x$ (sur $]0;+\infty[$) ; $\mathrm e^x\to\mathrm e^x$.`,
        R`$\cos x\to\sin x$ ; $\sin x\to-\cos x$.`,
        R`Linéarité : une primitive de $af+bg$ est $aF+bG$.`
      ],
      f: [R`x^n\to\dfrac{x^{n+1}}{n+1}\qquad\dfrac1x\to\ln x\qquad\mathrm e^x\to\mathrm e^x`, R`\cos\to\sin\qquad\sin\to-\cos`],
      trap: R`Primitiver $\sin$ en $\cos$ : c'est $-\cos$ (car $(\cos)'=-\sin$).`,
      ex: { q: R`Une primitive de $f(x)=4x^3-6x+\dfrac1x$ sur $]0;+\infty[$.`, s: [R`$4x^3\to x^4$ ; $-6x\to-3x^2$ ; $\dfrac1x\to\ln x$.`, R`$F(x)=x^4-3x^2+\ln x$.`] },
      qcm: [
        { q: R`Une primitive de $x^5$ :`, o: [R`$\dfrac{x^6}{6}$`, R`$5x^4$`, R`$x^6$`, R`$\dfrac{x^5}{5}$`], e: "Exposant + 1, divisé par 6." },
        { q: R`Une primitive de $\dfrac{1}{x^2}$ sur $]0;+\infty[$ :`, o: [R`$-\dfrac1x$`, R`$\dfrac1x$`, R`$\ln x^2$`, R`$\dfrac{1}{3x^3}$`], e: R`$\left(-\frac1x\right)'=\frac1{x^2}$.` }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=6x^2-4x+1$ qui vérifie $F(0)=0$. Calcule $F(2)$.`, a: [10], u: "",
        h: R`$F(x)=2x^3-2x^2+x$.`,
        s: [R`$F(x)=2x^3-2x^2+x+C$ et $F(0)=0$ donne $C=0$.`, R`$F(2)=16-8+2=10$.`] },
      kw: "primitives usuelles tableau puissance"
    }),
    L("B", "Trouver la constante d'une primitive", "PYXMOpgET2E", {
      idea: R`Parmi toutes les primitives $F+C$, une seule passe par un point donné : la condition initiale fixe $C$.`,
      ess: [
        R`On écrit la forme générale $F(x)+C$.`,
        R`On utilise la condition $F(x_0)=y_0$ : on obtient une équation en $C$.`,
        R`Il existe une **unique** primitive vérifiant une condition initiale donnée.`
      ],
      f: [R`F(x_0)+C=y_0\Rightarrow C=y_0-F(x_0)`],
      trap: R`Oublier la constante $C$ dans la forme générale avant d'utiliser la condition.`,
      ex: { q: R`Primitive de $f(x)=\mathrm e^x+2x$ qui vaut $3$ en $0$.`, s: [R`$F(x)=\mathrm e^x+x^2+C$.`, R`$F(0)=1+C=3$, donc $C=2$.`, R`$F(x)=\mathrm e^x+x^2+2$.`] },
      qcm: [
        { q: R`Primitive de $f(x)=1$ qui vaut $5$ en $2$ :`, o: [R`$x+3$`, R`$x+5$`, R`$5x$`, R`$x-3$`], e: R`$2+C=5$.` },
        { q: R`Primitive de $\cos x$ qui s'annule en $0$ :`, o: [R`$\sin x$`, R`$\sin x+1$`, R`$-\sin x$`, R`$\cos x-1$`], e: R`$\sin0=0$.` }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=3x^2+2$ telle que $F(1)=5$. On a $F(x)=x^3+2x+C$ : donne $C$.`, a: [2], u: "C",
        h: R`$F(1)=1+2+C$.`,
        s: [R`$F(1)=1+2+C=3+C=5$.`, R`$C=2$ : $F(x)=x^3+2x+2$.`] },
      kw: "condition initiale constante primitive unique"
    }),
    L("B", "Reconnaître graphiquement une primitive", "ZOx7XGiGsao", {
      idea: R`$F'=f$ : le **signe** de $f$ donne les **variations** de $F$. C'est le même lien qu'entre une fonction et sa dérivée.`,
      ess: [
        R`Là où $f>0$, $F$ est croissante ; là où $f<0$, $F$ est décroissante.`,
        R`Là où $f$ s'annule en changeant de signe, $F$ a un extremum.`,
        R`Là où $f$ a un extremum, $F$ a un point d'inflexion (car $F''=f'$).`
      ],
      f: [R`f>0\iff F\nearrow\qquad f<0\iff F\searrow`],
      trap: R`Regarder les variations de $f$ au lieu de son signe pour obtenir les variations de $F$.`,
      ex: { q: R`$f$ est positive sur $]-\infty;2]$ et négative sur $[2;+\infty[$. Que dire de ses primitives ?`, s: [R`$F$ croissante sur $]-\infty;2]$, décroissante ensuite.`, R`$F$ a un maximum en $x=2$.`] },
      qcm: [
        { q: R`La courbe de $f$ est entièrement au-dessus de l'axe des abscisses. Ses primitives sont :`, o: ["croissantes", "décroissantes", "positives", "constantes"], e: "f > 0." },
        { q: R`$f$ admet un maximum en $x=1$. Ses primitives ont en $x=1$ :`, o: ["un point d'inflexion", "un maximum", "un minimum", "une asymptote"], e: "F″ = f′ change de signe." }
      ],
      pb: { q: R`$f$ est positive sur $]-\infty\,;2]$ et négative sur $[2\,;+\infty[$. En quelle abscisse ses primitives atteignent-elles leur maximum ?`, a: [2], u: "x",
        h: R`Variations de $F$ données par le signe de $f$.`,
        s: [R`$F$ croissante puis décroissante.`, R`Maximum en $x=2$.`] },
      kw: "primitive graphique signe variations"
    }),
    L("C", "Primitives avec l'exponentielle", "nHgTlliD3tA", {
      idea: R`On repère la forme $u'\mathrm e^{u}$ : sa primitive est $\mathrm e^u$. S'il manque un coefficient, on l'ajuste.`,
      ess: [
        R`Une primitive de $u'\mathrm e^{u}$ est $\mathrm e^{u}$.`,
        R`Une primitive de $\mathrm e^{ax+b}$ ($a\neq0$) est $\dfrac1a\mathrm e^{ax+b}$.`,
        R`Ajuster : $x\mathrm e^{x^2}=\dfrac12\times2x\mathrm e^{x^2}$, primitive $\dfrac12\mathrm e^{x^2}$.`
      ],
      f: [R`u'\mathrm e^{u}\to\mathrm e^{u}\qquad\mathrm e^{ax+b}\to\tfrac1a\mathrm e^{ax+b}`],
      trap: R`Oublier de diviser par $a$ : la primitive de $\mathrm e^{3x}$ est $\frac13\mathrm e^{3x}$.`,
      ex: { q: R`Primitives de $\mathrm e^{-2x}$ et de $x\mathrm e^{x^2}$.`, s: [R`$\mathrm e^{-2x}\to-\dfrac12\mathrm e^{-2x}$.`, R`$x\mathrm e^{x^2}=\dfrac12(2x)\mathrm e^{x^2}\to\dfrac12\mathrm e^{x^2}$.`] },
      qcm: [
        { q: R`Une primitive de $3\mathrm e^{3x}$ :`, o: [R`$\mathrm e^{3x}$`, R`$9\mathrm e^{3x}$`, R`$\mathrm e^{3x}/3$`, R`$3x\mathrm e^{3x}$`], e: R`Forme $u'\mathrm e^u$.` },
        { q: R`Une primitive de $2x\mathrm e^{x^2+1}$ :`, o: [R`$\mathrm e^{x^2+1}$`, R`$x^2\mathrm e^{x^2+1}$`, R`$2\mathrm e^{x^2+1}$`, R`$\mathrm e^{2x}$`], e: R`$u=x^2+1$.` }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=\mathrm e^{2x}$ telle que $F(0)=1$. Calcule $F(\ln2)$.`, a: [2.5], u: "",
        h: R`$F(x)=\frac12\mathrm e^{2x}+C$.`,
        s: [R`$F(x)=\frac12\mathrm e^{2x}+C$ et $F(0)=\frac12+C=1$, donc $C=\frac12$.`, R`$F(\ln2)=\frac12\mathrm e^{2\ln2}+\frac12=\frac12\times4+\frac12=2{,}5$.`] },
      kw: "primitive exponentielle u'e^u"
    }),
    L("C", "Primitives de u′/u et des inverses", "RUTTQv4aWvs", {
      idea: R`Une fraction dont le numérateur est la dérivée du dénominateur se primitive en logarithme.`,
      ess: [
        R`Si $u>0$, une primitive de $\dfrac{u'}{u}$ est $\ln u$.`,
        R`Une primitive de $\dfrac{1}{ax+b}$ (avec $ax+b>0$) est $\dfrac1a\ln(ax+b)$.`,
        R`Une primitive de $\dfrac{u'}{u^2}$ est $-\dfrac1u$.`
      ],
      f: [R`\dfrac{u'}{u}\to\ln u\ (u>0)\qquad\dfrac{u'}{u^2}\to-\dfrac1u`],
      trap: R`Confondre $\dfrac{u'}{u}$ (→ ln) et $\dfrac{u'}{u^2}$ (→ $-\frac1u$).`,
      ex: { q: R`Primitives de $\dfrac{2x}{x^2+1}$ et de $\dfrac{3}{(3x+1)^2}$ (pour $x>0$).`, s: [R`$\dfrac{u'}{u}$ avec $u=x^2+1>0$ : $\ln(x^2+1)$.`, R`$\dfrac{u'}{u^2}$ avec $u=3x+1$ : $-\dfrac{1}{3x+1}$.`] },
      qcm: [
        { q: R`Une primitive de $\dfrac{1}{2x+4}$ sur $]-2;+\infty[$ :`, o: [R`$\dfrac12\ln(2x+4)$`, R`$\ln(2x+4)$`, R`$2\ln(2x+4)$`, R`$-\dfrac{1}{(2x+4)^2}$`], e: R`$\frac12\times\frac{2}{2x+4}$.` },
        { q: R`Une primitive de $\dfrac{\mathrm e^x}{\mathrm e^x+1}$ :`, o: [R`$\ln(\mathrm e^x+1)$`, R`$\mathrm e^x$`, R`$\ln(\mathrm e^x)$`, R`$-\dfrac{1}{\mathrm e^x+1}$`], e: R`$u=\mathrm e^x+1$, $u'=\mathrm e^x$.` }
      ],
      pb: { q: R`$F$ est la primitive de $\dfrac{2x}{x^2+1}$ qui s'annule en $0$. Calcule $F(1)$ (valeur exacte ou arrondie à $0{,}01$).`, a: [Math.LN2], u: "",
        h: R`$F(x)=\ln(x^2+1)$.`,
        s: [R`$F(x)=\ln(x^2+1)+C$ et $F(0)=\ln1+C=0$, donc $C=0$.`, R`$F(1)=\ln2\approx0{,}69$.`] },
      kw: "primitive u'/u logarithme inverse"
    }),
    L("C", "Primitives de u′uⁿ (puissances)", "-FXbNFwVG8s", {
      idea: R`On reconnaît « dérivée de l'intérieur × intérieur à une puissance » : on augmente la puissance et on divise.`,
      ess: [
        R`Pour $n\neq-1$, une primitive de $u'u^{n}$ est $\dfrac{u^{n+1}}{n+1}$.`,
        R`Exemple : $2x(x^2+1)^3\to\dfrac{(x^2+1)^4}{4}$.`,
        R`On ajuste les constantes : $(3x-1)^2=\frac13\times3(3x-1)^2\to\frac13\times\frac{(3x-1)^3}{3}$.`
      ],
      f: [R`u'u^n\to\dfrac{u^{n+1}}{n+1}\quad(n\neq-1)`],
      trap: R`Oublier le facteur $u'$ : $(x^2+1)^3$ seul n'est pas de la forme $u'u^n$.`,
      ex: { q: R`Primitive de $(2x+1)^4$.`, s: [R`$(2x+1)^4=\dfrac12\times2(2x+1)^4$.`, R`Primitive : $\dfrac12\times\dfrac{(2x+1)^5}{5}=\dfrac{(2x+1)^5}{10}$.`] },
      qcm: [
        { q: R`Une primitive de $\cos x\,\sin^2x$ :`, o: [R`$\dfrac{\sin^3x}{3}$`, R`$\dfrac{\cos^3x}{3}$`, R`$\sin^3x$`, R`$-\dfrac{\sin^3x}{3}$`], e: R`$u=\sin x$, $u'=\cos x$.` },
        { q: R`Une primitive de $\dfrac{\ln x}{x}$ :`, o: [R`$\dfrac{(\ln x)^2}{2}$`, R`$\ln(\ln x)$`, R`$\dfrac{1}{x^2}$`, R`$x\ln x$`], e: R`$u=\ln x$, $u'=\frac1x$ : $u'u^1$.` }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=2x(x^2+1)^3$ telle que $F(0)=\frac14$. Calcule $F(1)$.`, a: [4], u: "",
        h: R`$F(x)=\dfrac{(x^2+1)^4}{4}+C$.`,
        s: [R`$F(x)=\dfrac{(x^2+1)^4}{4}+C$ et $F(0)=\frac14+C=\frac14$, donc $C=0$.`, R`$F(1)=\dfrac{2^4}{4}=4$.`] },
      kw: "primitive puissance u'u^n"
    }),
    L("C", "Primitives avec des racines", "vjZ9p1B7WHs", {
      idea: R`$\dfrac{u'}{2\sqrt u}$ est la dérivée de $\sqrt u$ : on reconnaît cette forme, en ajustant le $2$.`,
      ess: [
        R`Si $u>0$, une primitive de $\dfrac{u'}{2\sqrt u}$ est $\sqrt u$ ; donc une primitive de $\dfrac{u'}{\sqrt u}$ est $2\sqrt u$.`,
        R`$\dfrac{1}{\sqrt x}\to2\sqrt x$.`,
        R`$\sqrt x=x^{1/2}\to\dfrac{2}{3}x\sqrt x$ (vérifie en dérivant).`
      ],
      f: [R`\dfrac{u'}{\sqrt u}\to2\sqrt u\qquad\dfrac{1}{\sqrt x}\to2\sqrt x`],
      trap: R`Oublier le facteur $2$ : $\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$.`,
      ex: { q: R`Primitive de $\dfrac{x}{\sqrt{x^2+4}}$.`, s: [R`$\dfrac{x}{\sqrt{x^2+4}}=\dfrac{2x}{2\sqrt{x^2+4}}=\dfrac{u'}{2\sqrt u}$ avec $u=x^2+4$.`, R`Primitive : $\sqrt{x^2+4}$.`] },
      qcm: [
        { q: R`Une primitive de $\dfrac{3}{\sqrt{3x+1}}$ :`, o: [R`$2\sqrt{3x+1}$`, R`$\sqrt{3x+1}$`, R`$6\sqrt{3x+1}$`, R`$\dfrac{2}{3}\sqrt{3x+1}$`], e: R`$\frac{u'}{\sqrt u}\to2\sqrt u$.` },
        { q: R`Une primitive de $\sqrt x$ :`, o: [R`$\dfrac23x\sqrt x$`, R`$\dfrac{1}{2\sqrt x}$`, R`$2\sqrt x$`, R`$x\sqrt x$`], e: R`$\left(\frac23x^{3/2}\right)'=\sqrt x$.` }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=\dfrac{1}{\sqrt{2x+1}}$ qui vaut $1$ en $0$. Calcule $F(4)$.`, a: [3], u: "",
        h: R`$\left(\sqrt{2x+1}\right)'=\dfrac{2}{2\sqrt{2x+1}}=\dfrac{1}{\sqrt{2x+1}}$.`,
        s: [R`Une primitive est $\sqrt{2x+1}$, qui vaut $1$ en $0$ : c'est $F$.`, R`$F(4)=\sqrt9=3$.`] },
      kw: "primitive racine u'/sqrt u"
    }),
    L("C", "Primitives de cosinus et sinus", "38gGm8TH2_o", {
      idea: R`$\cos\to\sin$ et $\sin\to-\cos$ ; avec $ax+b$ à l'intérieur, on divise par $a$.`,
      ess: [
        R`Une primitive de $\cos x$ est $\sin x$ ; de $\sin x$ est $-\cos x$.`,
        R`$\cos(ax+b)\to\dfrac1a\sin(ax+b)$ ; $\sin(ax+b)\to-\dfrac1a\cos(ax+b)$.`,
        R`$u'\cos u\to\sin u$ ; $u'\sin u\to-\cos u$.`
      ],
      f: [R`\cos(ax+b)\to\tfrac1a\sin(ax+b)\qquad\sin(ax+b)\to-\tfrac1a\cos(ax+b)`],
      trap: R`Oublier le signe moins dans la primitive de $\sin$.`,
      ex: { q: R`Primitives de $\sin(3x)$ et $2\cos\left(2x-\frac\pi4\right)$.`, s: [R`$\sin3x\to-\dfrac13\cos3x$.`, R`$2\cos(2x-\frac\pi4)\to\sin\left(2x-\dfrac\pi4\right)$.`] },
      qcm: [
        { q: R`Une primitive de $-\sin x$ :`, o: [R`$\cos x$`, R`$-\cos x$`, R`$\sin x$`, R`$-\sin x$`], e: R`$(\cos x)'=-\sin x$.` },
        { q: R`Une primitive de $\cos(5x)$ :`, o: [R`$\dfrac15\sin5x$`, R`$5\sin5x$`, R`$\sin5x$`, R`$-\dfrac15\sin5x$`], e: "Diviser par 5." }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=\cos(2x)$ telle que $F(0)=0$. Calcule $F\left(\frac\pi4\right)$.`, a: [0.5], u: "",
        h: R`$F(x)=\frac12\sin2x$.`,
        s: [R`$F(x)=\frac12\sin2x+C$ et $F(0)=0$ donne $C=0$.`, R`$F\left(\frac\pi4\right)=\frac12\sin\frac\pi2=\frac12$.`] },
      kw: "primitive cosinus sinus"
    }),
    L("D", "Décomposer pour primitiver", "3JKvW567Fy0", {
      idea: R`On sépare une expression en morceaux qu'on sait primitiver un par un (linéarité), quitte à développer ou à couper une fraction.`,
      ess: [
        R`Linéarité : une primitive de $af+bg$ est $aF+bG$.`,
        R`On développe les produits simples, on sépare les fractions : $\dfrac{x^2+1}{x}=x+\dfrac1x$.`,
        R`On traite chaque morceau avec le tableau ou les formes composées.`
      ],
      f: [R`\dfrac{x^2+1}{x}=x+\dfrac1x\to\dfrac{x^2}{2}+\ln x`],
      trap: R`Primitiver un produit en multipliant les primitives : c'est faux en général.`,
      ex: { q: R`Primitive de $f(x)=\dfrac{2x^2-3}{x}$ sur $]0;+\infty[$.`, s: [R`$f(x)=2x-\dfrac3x$.`, R`$F(x)=x^2-3\ln x$.`] },
      qcm: [
        { q: R`Une primitive de $(x+1)^2$ :`, o: [R`$\dfrac{(x+1)^3}{3}$`, R`$\dfrac{x^3}{3}+1$`, R`$2(x+1)$`, R`$(x+1)^3$`], e: R`Forme $u'u^2$ avec $u'=1$.` },
        { q: R`Une primitive de $\mathrm e^x-\dfrac{1}{x^2}$ ($x>0$) :`, o: [R`$\mathrm e^x+\dfrac1x$`, R`$\mathrm e^x-\dfrac1x$`, R`$\mathrm e^x+\ln x^2$`, R`$\mathrm e^x-\ln x$`], e: R`$\frac1{x^2}\to-\frac1x$, donc $-\frac1{x^2}\to\frac1x$.` }
      ],
      pb: { q: R`$F$ est la primitive de $f(x)=3x^2+2\mathrm e^{x}$ telle que $F(0)=0$. Calcule $F(1)$ (valeur exacte ou arrondie à $0{,}01$).`, a: [2 * Math.E - 1], u: "",
        h: R`$F(x)=x^3+2\mathrm e^x+C$.`,
        s: [R`$F(x)=x^3+2\mathrm e^x+C$ ; $F(0)=2+C=0$, donc $C=-2$.`, R`$F(1)=1+2\mathrm e-2=2\mathrm e-1\approx4{,}44$.`] },
      kw: "décomposer linéarité primitive"
    }),
    L("D", "Primitives à paramètres", "w_YVp5eWF_E", {
      idea: R`Quand on ne sait pas primitiver directement, on devine la forme ($ax+b$, $ax^2+bx+c$, avec $\mathrm e^{\dots}$) puis on trouve les coefficients en dérivant.`,
      ess: [
        R`On pose $F(x)=(\text{polynôme à coefficients inconnus})\times\mathrm e^{\dots}$.`,
        R`On calcule $F'(x)$ et on l'écrit sous la même forme que $f(x)$.`,
        R`On **identifie** les coefficients des puissances de $x$ : système d'équations.`
      ],
      f: [R`\big(P(x)\,\mathrm e^{-x}\big)'=\big(P'(x)-P(x)\big)\,\mathrm e^{-x}`],
      trap: R`Mal identifier : comparer coefficient de $x^2$ avec coefficient de $x^2$, de $x$ avec $x$, constante avec constante.`,
      ex: { q: R`Primitive de $f(x)=x\mathrm e^{-x}$ de la forme $(ax+b)\mathrm e^{-x}$.`, s: [R`$F'(x)=a\mathrm e^{-x}-(ax+b)\mathrm e^{-x}=(-ax+a-b)\mathrm e^{-x}$.`, R`Identification : $-a=1$ et $a-b=0$ : $a=-1$, $b=-1$.`, R`$F(x)=-(x+1)\mathrm e^{-x}$.`] },
      qcm: [
        { q: R`$F(x)=(ax+b)\mathrm e^{2x}$ a pour dérivée :`, o: [R`$(2ax+a+2b)\mathrm e^{2x}$`, R`$a\mathrm e^{2x}$`, R`$(ax+b+a)\mathrm e^{2x}$`, R`$2(ax+b)\mathrm e^{2x}$`], e: R`$a\mathrm e^{2x}+2(ax+b)\mathrm e^{2x}$.` },
        { q: "Identifier les coefficients, c'est :", o: ["égaler les coefficients des mêmes puissances de x", "remplacer x par 0", "dériver deux fois", "calculer F(0)"], e: "Deux polynômes égaux ont les mêmes coefficients." }
      ],
      pb: { q: R`Une primitive de $f(x)=x^2\mathrm e^{-x}$ s'écrit $F(x)=(ax^2+bx+c)\mathrm e^{-x}$. Donne $a$, $b$ puis $c$.`, a: [-1, -2, -2], ord: 1, u: "a ; b ; c",
        h: R`$F'(x)=\big(-ax^2+(2a-b)x+b-c\big)\mathrm e^{-x}$.`,
        s: [R`$F'(x)=(2ax+b)\mathrm e^{-x}-(ax^2+bx+c)\mathrm e^{-x}=\big(-ax^2+(2a-b)x+(b-c)\big)\mathrm e^{-x}$.`, R`On veut $x^2$ : $-a=1$, $2a-b=0$, $b-c=0$.`, R`$a=-1$, $b=-2$, $c=-2$.`] },
      kw: "primitive paramètres identification"
    })
  ],
  fiche: [
    { t: "Définition", items: [R`$F'=f$ ; toutes les primitives : $F+C$.`, R`Condition initiale $F(x_0)=y_0$ : une seule primitive.`, R`Vérifier : dériver $F$.`] },
    { t: "Tableau des primitives", f: [R`a\to ax\quad x^n\to\dfrac{x^{n+1}}{n+1}\quad\dfrac1{x^2}\to-\dfrac1x`, R`\dfrac1x\to\ln x\quad\dfrac1{\sqrt x}\to2\sqrt x\quad\mathrm e^x\to\mathrm e^x`, R`\cos\to\sin\quad\sin\to-\cos`] },
    { t: "Formes composées", f: [R`u'\mathrm e^u\to\mathrm e^u\qquad\dfrac{u'}{u}\to\ln u`, R`u'u^n\to\dfrac{u^{n+1}}{n+1}\qquad\dfrac{u'}{\sqrt u}\to2\sqrt u`, R`g(ax+b)\to\tfrac1a\,G(ax+b)`], trap: "Ajuster les constantes : multiplier et diviser par le même nombre." }
  ],
  ds: [
    { q: R`Une primitive de $x^3$ :`, o: [R`$\dfrac{x^4}{4}$`, R`$3x^2$`, R`$x^4$`, R`$\dfrac{x^3}{3}$`], e: "Exposant + 1.", pt: 2 },
    { q: R`Une primitive de $\mathrm e^{-x}$ :`, o: [R`$-\mathrm e^{-x}$`, R`$\mathrm e^{-x}$`, R`$-x\mathrm e^{-x}$`, R`$\mathrm e^{x}$`], e: R`$a=-1$.`, pt: 2 },
    { q: R`Une primitive de $\dfrac{1}{x+1}$ sur $]-1;+\infty[$ :`, o: [R`$\ln(x+1)$`, R`$-\dfrac{1}{(x+1)^2}$`, R`$\ln x+1$`, R`$\dfrac{1}{x+1}$`], e: R`$\frac{u'}{u}$.`, pt: 2 },
    { q: R`Primitive de $2x$ qui vaut $3$ en $1$ :`, o: [R`$x^2+2$`, R`$x^2+3$`, R`$2x^2+1$`, R`$x^2$`], e: R`$1+C=3$.`, pt: 3 },
    { q: R`Une primitive de $\sin(2x)$ :`, o: [R`$-\frac12\cos2x$`, R`$\frac12\cos2x$`, R`$-2\cos2x$`, R`$\cos2x$`], e: "Signe moins et division par 2.", pt: 3 },
    { q: R`Une primitive de $3x^2(x^3+1)^4$ :`, o: [R`$\dfrac{(x^3+1)^5}{5}$`, R`$(x^3+1)^5$`, R`$\dfrac{(x^3+1)^4}{4}$`, R`$12x(x^3+1)^3$`], e: R`$u'u^4$.`, pt: 3 },
    { q: R`Si $f<0$ sur $I$, ses primitives sont sur $I$ :`, o: ["décroissantes", "croissantes", "négatives", "constantes"], e: "F′ = f < 0.", pt: 2 },
    { q: R`$F(x)=x\mathrm e^{x}$ est une primitive de :`, o: [R`$(x+1)\mathrm e^x$`, R`$x\mathrm e^x$`, R`$\mathrm e^x$`, R`$(x-1)\mathrm e^x$`], e: "On dérive F.", pt: 2 },
    { q: R`Une primitive de $\dfrac{x}{\sqrt{x^2+1}}$ :`, o: [R`$\sqrt{x^2+1}$`, R`$2\sqrt{x^2+1}$`, R`$\ln(x^2+1)$`, R`$\dfrac12\sqrt{x^2+1}$`], e: R`$\frac{u'}{2\sqrt u}$.`, pt: 3 }
  ]
};
