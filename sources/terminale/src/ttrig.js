const { R, L } = require("./_h");
const PI = Math.PI;
module.exports = {
  title: "Fonctions trigonométriques",
  short: "Fonctions trigo",
  tag: "Parité, périodicité, équations et inéquations trigonométriques, dérivées de cos et sin, limites, variations.",
  intro: "Après le cercle trigonométrique de Première, on étudie cosinus et sinus comme des fonctions : parité, périodicité, dérivées et variations. On résout aussi des équations et inéquations, très utiles en physique (ondes, oscillations).",
  goals: [
    "Étudier la parité et la périodicité d'une fonction.",
    R`Résoudre $\cos x=\cos a$, $\sin x=\sin a$ dans $\mathbb R$ ou sur un intervalle.`,
    "Résoudre des inéquations avec le cercle trigonométrique.",
    R`Dériver $\cos u$ et $\sin u$.`,
    "Calculer des limites et dresser un tableau de variation."
  ],
  prereq: [
    "Cercle trigonométrique, valeurs remarquables (Première).",
    "Dérivées de composées.",
    "Théorème des gendarmes."
  ],
  parts: [["A", "Parité et périodicité"], ["B", "Équations et inéquations"], ["C", "Dérivées, limites et variations"]],
  lab: null,
  lessons: [
    L("A", "Montrer qu'une fonction est paire ou impaire", "2gCMYqqwSrs", {
      idea: R`On remplace $x$ par $-x$ : si rien ne change, la fonction est paire ; si tout change de signe, elle est impaire.`,
      ess: [
        R`Le domaine doit être **symétrique** par rapport à $0$.`,
        R`$f$ **paire** : $f(-x)=f(x)$ pour tout $x$ du domaine.`,
        R`$f$ **impaire** : $f(-x)=-f(x)$ pour tout $x$ du domaine.`,
        R`Une fonction peut n'être ni paire ni impaire ($x^2+x$).`
      ],
      f: [R`f(-x)=f(x)\ \text{(paire)}\qquad f(-x)=-f(x)\ \text{(impaire)}`],
      trap: R`Tester une seule valeur et conclure : il faut le montrer pour tout $x$ (une valeur suffit en revanche pour montrer que ce n'est **pas** pair).`,
      ex: { q: R`Parité de $f(x)=x^3-2x$ et de $g(x)=x\sin x$.`, s: [R`$f(-x)=-x^3+2x=-f(x)$ : $f$ est impaire.`, R`$g(-x)=(-x)\sin(-x)=(-x)(-\sin x)=g(x)$ : $g$ est paire.`] },
      qcm: [
        { q: R`$f(x)=x^4+\cos x$ est :`, o: ["paire", "impaire", "ni paire ni impaire", "périodique"], e: "Somme de fonctions paires." },
        { q: R`$f(x)=x^2+x$ est :`, o: ["ni paire ni impaire", "paire", "impaire", "paire et impaire"], e: R`$f(1)=2$, $f(-1)=0$.` }
      ],
      pb: { q: R`Pour quelle valeur de $k$ la fonction $f(x)=x^3+kx^2-2x$ est-elle impaire ?`, a: [0], u: "k",
        h: R`$f(-x)=-x^3+kx^2+2x$.`,
        s: [R`$f(-x)=-x^3+kx^2+2x$ et $-f(x)=-x^3-kx^2+2x$.`, R`Égalité pour tout $x$ : $kx^2=-kx^2$, donc $k=0$.`] },
      kw: "parité paire impaire"
    }),
    L("A", "Lire la parité sur un graphique", "WhwikimxU7E", {
      idea: "Paire = symétrie par rapport à l'axe des ordonnées ; impaire = symétrie par rapport à l'origine.",
      ess: [
        R`Courbe d'une fonction **paire** : symétrique par rapport à l'axe des ordonnées.`,
        R`Courbe d'une fonction **impaire** : symétrique par rapport à l'origine $O$ ; si $0$ est dans le domaine, $f(0)=0$.`,
        R`On peut donc étudier la fonction sur $[0;+\infty[$ et compléter par symétrie.`
      ],
      f: [R`f\ \text{impaire et }0\in\mathcal D\Rightarrow f(0)=0`],
      trap: R`Croire qu'une courbe qui passe par l'origine est forcément impaire.`,
      ex: { q: R`$f$ est impaire et $f(3)=-2$. Que vaut $f(-3)$ ? Et $f(0)$ ?`, s: [R`$f(-3)=-f(3)=2$.`, R`$f(0)=-f(0)$ donc $f(0)=0$.`] },
      qcm: [
        { q: R`Si $f$ est paire et $f(2)=5$, alors $f(-2)=$`, o: [R`$5$`, R`$-5$`, R`$0$`, R`$2$`], e: "Symétrie axiale." },
        { q: R`La courbe de $\sin$ est symétrique par rapport :`, o: ["à l'origine", "à l'axe des ordonnées", R`à la droite $y=x$`, "à rien"], e: "sin est impaire." }
      ],
      pb: { q: R`$f$ est impaire et $f(2)=5$. Calcule $f(-2)$.`, a: [-5], u: "",
        h: R`$f(-x)=-f(x)$.`,
        s: [R`$f(-2)=-f(2)=-5$.`] },
      kw: "parité graphique symétrie"
    }),
    L("A", "Parité des fonctions cosinus et sinus", "KcOAq1Vh9Q0", {
      idea: R`Sur le cercle, les points d'angles $x$ et $-x$ sont symétriques par rapport à l'axe des abscisses : même abscisse (cos), ordonnées opposées (sin).`,
      ess: [
        R`$\cos(-x)=\cos x$ : cosinus est **paire**.`,
        R`$\sin(-x)=-\sin x$ : sinus est **impaire**.`,
        R`Autres formules utiles : $\cos(\pi-x)=-\cos x$, $\sin(\pi-x)=\sin x$, $\cos(x+\pi)=-\cos x$, $\sin(x+\pi)=-\sin x$.`
      ],
      f: [R`\cos(-x)=\cos x\qquad\sin(-x)=-\sin x`],
      trap: R`Écrire $\sin(-x)=\sin x$.`,
      ex: { q: R`Calculer $\cos\left(-\frac\pi6\right)$ et $\sin\left(-\frac\pi4\right)$.`, s: [R`$\cos\left(-\frac\pi6\right)=\cos\frac\pi6=\frac{\sqrt3}2$.`, R`$\sin\left(-\frac\pi4\right)=-\frac{\sqrt2}2$.`] },
      qcm: [
        { q: R`$\sin\left(-\frac{\pi}{2}\right)=$`, o: [R`$-1$`, R`$1$`, R`$0$`, R`$\frac12$`], e: "Impaire." },
        { q: R`$\cos(\pi-x)=$`, o: [R`$-\cos x$`, R`$\cos x$`, R`$\sin x$`, R`$-\sin x$`], e: "Symétrie par rapport à l'axe des ordonnées sur le cercle." }
      ],
      pb: { q: R`Calcule $\cos\left(-\frac\pi3\right)$.`, a: [0.5], u: "",
        h: "Le cosinus est pair.",
        s: [R`$\cos\left(-\frac\pi3\right)=\cos\frac\pi3=\frac12$.`] },
      kw: "parité cosinus sinus"
    }),
    L("A", "Lire une période sur un graphique", "K9becjFvdQI", {
      idea: R`Une fonction périodique répète le même motif : la période est la longueur du plus petit motif qui se répète.`,
      ess: [
        R`$f$ est **périodique de période $T$** ($T>0$) si $f(x+T)=f(x)$ pour tout $x$.`,
        R`$\cos$ et $\sin$ sont $2\pi$-périodiques.`,
        R`Graphiquement : la courbe est invariante par translation horizontale de $T$.`,
        R`Il suffit d'étudier $f$ sur un intervalle de longueur $T$ (puis par parité, sur une demi-période).`
      ],
      f: [R`f(x+T)=f(x)`],
      trap: R`Confondre période et longueur d'une « bosse » : pour $\sin$, une bosse dure $\pi$ mais la période est $2\pi$.`,
      ex: { q: R`$f$ est $3$-périodique et $f(1)=4$. Que vaut $f(7)$ ?`, s: [R`$7=1+2\times3$.`, R`$f(7)=f(1)=4$.`] },
      qcm: [
        { q: R`$f$ est $2\pi$-périodique. $f(x+4\pi)=$`, o: [R`$f(x)$`, R`$2f(x)$`, R`$f(x)+4\pi$`, R`$-f(x)$`], e: "Deux périodes." },
        { q: R`La période de $\cos$ est :`, o: [R`$2\pi$`, R`$\pi$`, R`$1$`, R`$\frac\pi2$`], e: "Un tour complet." }
      ],
      pb: { q: R`$f$ est périodique de période $4$ et $f(1)=3$. Calcule $f(9)$.`, a: [3], u: "",
        h: R`$9=1+2\times4$.`,
        s: [R`$f(9)=f(1+8)=f(1)=3$.`] },
      kw: "période périodique graphique"
    }),
    L("A", "Montrer qu'une fonction a une période donnée", "z_EeAQ_2S3A", {
      idea: R`On calcule $f(x+T)$ et on montre qu'on retombe sur $f(x)$ grâce à la $2\pi$-périodicité de $\cos$ et $\sin$.`,
      ess: [
        R`Pour montrer que $T$ est une période : $f(x+T)=f(x)$ pour tout $x$.`,
        R`$\cos(ax+b)$ et $\sin(ax+b)$ ($a>0$) sont périodiques de période $\dfrac{2\pi}{a}$.`,
        R`Exemple : $f(x)=\cos(2x)$, $f(x+\pi)=\cos(2x+2\pi)=\cos(2x)$.`
      ],
      f: [R`\cos(ax+b),\ \sin(ax+b):\ T=\dfrac{2\pi}{a}`],
      trap: R`Écrire $f(x+T)=\cos(2x+T)$ au lieu de $\cos(2(x+T))$.`,
      ex: { q: R`Montrer que $f(x)=\sin(3x)$ est $\frac{2\pi}{3}$-périodique.`, s: [R`$f\left(x+\frac{2\pi}3\right)=\sin\left(3x+2\pi\right)=\sin(3x)=f(x)$.`] },
      qcm: [
        { q: R`Période de $\cos(4x)$ :`, o: [R`$\frac\pi2$`, R`$4\pi$`, R`$2\pi$`, R`$\frac\pi4$`], e: R`$\frac{2\pi}4$.` },
        { q: R`Période de $\sin\left(\frac x2\right)$ :`, o: [R`$4\pi$`, R`$\pi$`, R`$2\pi$`, R`$\frac\pi2$`], e: R`$\frac{2\pi}{1/2}$.` }
      ],
      pb: { q: R`Quelle est la période de $f(x)=\sin(3x)$ ? (valeur exacte ou arrondie à $0{,}01$)`, a: [2 * PI / 3], u: "",
        h: R`$T=\dfrac{2\pi}{a}$.`,
        s: [R`$T=\dfrac{2\pi}{3}\approx2{,}09$.`] },
      kw: "période démontrer cos sin"
    }),
    L("B", "Résoudre des équations avec cosinus", "vUkLaQcvX14", {
      idea: R`Deux angles ont le même cosinus quand leurs points sur le cercle ont la même abscisse : ils sont égaux ou opposés, à un tour près.`,
      ess: [
        R`$\cos x=\cos a\iff x=a+2k\pi$ ou $x=-a+2k\pi$, $k\in\mathbb Z$.`,
        R`Méthode : on reconnaît une valeur remarquable ($\frac12=\cos\frac\pi3$…), puis on écrit les deux familles.`,
        R`Sur un intervalle (par exemple $[0;2\pi[$), on ne garde que les solutions qui y sont.`
      ],
      f: [R`\cos x=\cos a\iff x=\pm a+2k\pi`],
      trap: R`Oublier la solution $-a$ : $\cos x=\frac12$ a deux solutions par tour.`,
      ex: { q: R`Résoudre $\cos x=-\frac{\sqrt2}{2}$ dans $]-\pi;\pi]$.`, s: [R`$-\frac{\sqrt2}2=\cos\frac{3\pi}4$.`, R`$x=\frac{3\pi}4$ ou $x=-\frac{3\pi}4$.`] },
      qcm: [
        { q: R`Solutions de $\cos x=1$ dans $\mathbb R$ :`, o: [R`$2k\pi$`, R`$k\pi$`, R`$\frac\pi2+2k\pi$`, R`$\pi+2k\pi$`], e: "Le point (1 ; 0)." },
        { q: R`$\cos x=\frac12$ a combien de solutions dans $[0;2\pi[$ ?`, o: [R`$2$`, R`$1$`, R`$4$`, R`$0$`], e: R`$\frac\pi3$ et $\frac{5\pi}3$.` }
      ],
      pb: { q: R`Résous $\cos x=\frac12$ dans $[0\,;2\pi[$ (tape par exemple pi/3 ; 5pi/3).`, a: [PI / 3, 5 * PI / 3], u: "x₁ ; x₂",
        h: R`$\cos\frac\pi3=\frac12$.`,
        s: [R`$x=\frac\pi3+2k\pi$ ou $x=-\frac\pi3+2k\pi$.`, R`Dans $[0;2\pi[$ : $\frac\pi3$ et $-\frac\pi3+2\pi=\frac{5\pi}3$.`] },
      kw: "équation cosinus"
    }),
    L("B", "Résoudre des équations avec sinus", "7B9Feq0FoNs", {
      idea: R`Même sinus = même ordonnée sur le cercle : les deux angles sont égaux ou « symétriques par rapport à l'axe des ordonnées » ($\pi-a$).`,
      ess: [
        R`$\sin x=\sin a\iff x=a+2k\pi$ ou $x=\pi-a+2k\pi$, $k\in\mathbb Z$.`,
        R`Cas particuliers : $\sin x=0\iff x=k\pi$ ; $\sin x=1\iff x=\frac\pi2+2k\pi$.`,
        R`Pour $\sin(2x)=\dots$, on résout d'abord pour $X=2x$ puis on divise par $2$ (et on trouve plus de solutions par tour).`
      ],
      f: [R`\sin x=\sin a\iff x=a+2k\pi\ \text{ou}\ x=\pi-a+2k\pi`],
      trap: R`Écrire $-a$ comme pour le cosinus : pour le sinus, c'est $\pi-a$.`,
      ex: { q: R`Résoudre $\sin x=\frac12$ dans $[0;2\pi[$.`, s: [R`$\frac12=\sin\frac\pi6$.`, R`$x=\frac\pi6$ ou $x=\pi-\frac\pi6=\frac{5\pi}6$.`] },
      qcm: [
        { q: R`Solutions de $\sin x=0$ :`, o: [R`$k\pi$`, R`$2k\pi$`, R`$\frac\pi2+k\pi$`, R`$\frac\pi2+2k\pi$`], e: "Points (1 ; 0) et (−1 ; 0)." },
        { q: R`$\sin x=-1$ dans $[0;2\pi[$ :`, o: [R`$\frac{3\pi}2$`, R`$\frac\pi2$`, R`$\pi$`, R`$-\frac\pi2$`], e: "Point (0 ; −1)." }
      ],
      pb: { q: R`Résous $\sin x=\frac{\sqrt2}{2}$ dans $[0\,;2\pi[$.`, a: [PI / 4, 3 * PI / 4], u: "x₁ ; x₂",
        h: R`$\sin\frac\pi4=\frac{\sqrt2}2$.`,
        s: [R`$x=\frac\pi4$ ou $x=\pi-\frac\pi4=\frac{3\pi}4$.`] },
      kw: "équation sinus"
    }),
    L("B", "Résoudre des inéquations avec cosinus et sinus", "IXQxys370Qg", {
      idea: R`On repère sur le cercle l'arc où l'abscisse (ou l'ordonnée) dépasse la valeur voulue, puis on lit ses extrémités.`,
      ess: [
        R`On trace le cercle et la droite verticale $x=k$ (pour $\cos$) ou horizontale $y=k$ (pour $\sin$).`,
        R`On colorie l'arc qui vérifie l'inégalité, on lit les angles des extrémités dans l'intervalle demandé.`,
        R`Exemple : $\cos x\geq\frac12$ sur $]-\pi;\pi]$ : $x\in\left[-\frac\pi3;\frac\pi3\right]$.`
      ],
      f: [R`\cos x\geq\tfrac12\ \text{sur}\ ]-\pi;\pi]\iff x\in\left[-\tfrac\pi3;\tfrac\pi3\right]`],
      trap: R`Lire l'arc dans le mauvais sens ou hors de l'intervalle d'étude.`,
      ex: { q: R`Résoudre $\sin x>0$ sur $[0;2\pi[$.`, s: [R`L'ordonnée est positive sur la moitié haute du cercle.`, R`$S=]0;\pi[$.`] },
      qcm: [
        { q: R`$\cos x<0$ sur $[0;2\pi[$ :`, o: [R`$\left]\frac\pi2;\frac{3\pi}2\right[$`, R`$]0;\pi[$`, R`$]\pi;2\pi[$`, R`$\left[0;\frac\pi2\right[$`], e: "Moitié gauche du cercle." },
        { q: R`$\sin x\geq\frac12$ sur $[0;2\pi[$ :`, o: [R`$\left[\frac\pi6;\frac{5\pi}6\right]$`, R`$\left[0;\frac\pi6\right]$`, R`$\left[\frac{5\pi}6;2\pi\right[$`, R`$\left[\frac\pi3;\frac{2\pi}3\right]$`], e: "Arc au-dessus de y = 1/2." }
      ],
      pb: { q: R`Sur $]-\pi\,;\pi]$, l'ensemble des solutions de $\cos x\geq\frac12$ est $[a\,;b]$. Donne $a$ puis $b$.`, a: [-PI / 3, PI / 3], ord: 1, u: "a ; b",
        h: R`Droite $x=\frac12$ sur le cercle.`,
        s: [R`$\cos x=\frac12$ pour $x=\pm\frac\pi3$.`, R`L'abscisse est $\geq\frac12$ sur l'arc de droite : $\left[-\frac\pi3;\frac\pi3\right]$.`] },
      kw: "inéquation cosinus sinus cercle"
    }),
    L("C", "Dériver cosinus et sinus", "KcPv2_HdHdA", {
      idea: R`$\sin'=\cos$ et $\cos'=-\sin$ ; pour une composée, on multiplie par la dérivée de l'intérieur.`,
      ess: [
        R`$(\sin x)'=\cos x$ ; $(\cos x)'=-\sin x$.`,
        R`$(\sin u)'=u'\cos u$ ; $(\cos u)'=-u'\sin u$.`,
        R`$\big(\sin(ax+b)\big)'=a\cos(ax+b)$ ; $\big(\cos(ax+b)\big)'=-a\sin(ax+b)$.`
      ],
      f: [R`(\sin u)'=u'\cos u\qquad(\cos u)'=-u'\sin u`],
      trap: R`Oublier le signe moins de $(\cos)'$.`,
      ex: { q: R`Dériver $f(x)=\cos(3x)$ et $g(x)=x\sin x$.`, s: [R`$f'(x)=-3\sin(3x)$.`, R`$g'(x)=\sin x+x\cos x$.`] },
      qcm: [
        { q: R`$\big(\sin(2x)\big)'=$`, o: [R`$2\cos(2x)$`, R`$\cos(2x)$`, R`$-2\cos(2x)$`, R`$2\sin(2x)$`], e: R`$u'=2$.` },
        { q: R`$\big(\cos^2x\big)'=$`, o: [R`$-2\sin x\cos x$`, R`$2\cos x$`, R`$-\sin^2x$`, R`$2\sin x\cos x$`], e: R`$(u^2)'=2uu'$.` }
      ],
      pb: { q: R`$f(x)=\sin(2x)+\cos x$. Calcule $f'\left(\frac\pi2\right)$.`, a: [-3], u: "",
        h: R`$f'(x)=2\cos(2x)-\sin x$.`,
        s: [R`$f'(x)=2\cos(2x)-\sin x$.`, R`$f'\left(\frac\pi2\right)=2\cos\pi-\sin\frac\pi2=-2-1=-3$.`] },
      kw: "dérivée cosinus sinus composée"
    }),
    L("C", "Limites des fonctions trigonométriques en l'infini", "TQjYTIwtgQk", {
      idea: R`$\cos$ et $\sin$ oscillent sans fin : pas de limite à l'infini. Mais encadrés entre $-1$ et $1$, ils deviennent négligeables face à $x$.`,
      ess: [
        R`$\cos x$ et $\sin x$ n'ont **pas de limite** en $\pm\infty$.`,
        R`On utilise $-1\leq\cos x\leq1$ avec le théorème des gendarmes ou de comparaison.`,
        R`Exemples : $\dfrac{\sin x}{x}\to0$ ; $x+\cos x\to+\infty$ en $+\infty$.`
      ],
      f: [R`-1\leq\sin x\leq1\quad-1\leq\cos x\leq1`],
      trap: R`Écrire $\lim\sin x=0$ ou $1$ en $+\infty$ : elle n'existe pas.`,
      ex: { q: R`$\lim\limits_{x\to+\infty}\dfrac{\cos x}{x^2}$ ?`, s: [R`$-\dfrac1{x^2}\leq\dfrac{\cos x}{x^2}\leq\dfrac1{x^2}$.`, R`Gendarmes : limite $0$.`] },
      qcm: [
        { q: R`$\lim\limits_{x\to+\infty}(x^2+\sin x)$ :`, o: [R`$+\infty$`, "pas de limite", R`$0$`, R`$1$`], e: R`$\geq x^2-1$.` },
        { q: R`$\lim\limits_{x\to+\infty}\cos x$ :`, o: ["n'existe pas", R`$0$`, R`$1$`, R`$-1$`], e: "Oscillations." }
      ],
      pb: { q: R`Calcule $\lim\limits_{x\to+\infty}\dfrac{2x+\sin x}{x}$.`, a: [2], u: "",
        h: R`Encadre $\sin x$.`,
        s: [R`$2-\frac1x\leq\dfrac{2x+\sin x}{x}\leq2+\frac1x$ pour $x>0$.`, R`Gendarmes : $2$.`] },
      kw: "limite trigonométrique infini gendarmes"
    }),
    L("C", "Limites des fonctions trigonométriques en zéro", "E2R7XjD_o90", {
      idea: R`Près de $0$, $\sin x$ ressemble à $x$ : $\dfrac{\sin x}{x}\to1$. C'est un taux d'accroissement déguisé.`,
      ess: [
        R`$\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$ (nombre dérivé de $\sin$ en $0$ : $\cos0=1$).`,
        R`$\lim\limits_{x\to0}\dfrac{\cos x-1}{x}=0$ (nombre dérivé de $\cos$ en $0$ : $-\sin0=0$).`,
        R`Variante : $\dfrac{\sin(ax)}{x}=a\times\dfrac{\sin(ax)}{ax}\to a$.`
      ],
      f: [R`\lim_{x\to0}\dfrac{\sin x}{x}=1\qquad\lim_{x\to0}\dfrac{\cos x-1}{x}=0`],
      trap: R`Remplacer $x$ par $0$ et conclure « $\frac00=1$ » sans justification.`,
      ex: { q: R`$\lim\limits_{x\to0}\dfrac{\sin(5x)}{x}$ ?`, s: [R`$\dfrac{\sin5x}{x}=5\times\dfrac{\sin5x}{5x}$, et $X=5x\to0$.`, R`Limite : $5\times1=5$.`] },
      qcm: [
        { q: R`$\lim\limits_{x\to0}\dfrac{x}{\sin x}$ :`, o: [R`$1$`, R`$0$`, R`$+\infty$`, "pas de limite"], e: "Inverse de sin x / x." },
        { q: R`$\lim\limits_{x\to0}\dfrac{\sin x}{2x}$ :`, o: [R`$\frac12$`, R`$2$`, R`$1$`, R`$0$`], e: R`$\frac12\times1$.` }
      ],
      pb: { q: R`Calcule $\lim\limits_{x\to0}\dfrac{\sin(3x)}{x}$.`, a: [3], u: "",
        h: R`$\dfrac{\sin3x}{x}=3\times\dfrac{\sin3x}{3x}$.`,
        s: [R`$3\times\dfrac{\sin(3x)}{3x}\to3\times1=3$.`] },
      kw: "limite sin x sur x zéro"
    }),
    L("C", "Tableau de variation d'une fonction trigonométrique", "ZpIbctAoZQQ", {
      idea: R`On réduit l'étude à une période (et à une demi-période grâce à la parité), on dérive, et on résout $f'(x)=0$ avec le cercle.`,
      ess: [
        R`Réduire l'intervalle d'étude : période, puis parité.`,
        R`Dériver avec $(\cos u)'$ et $(\sin u)'$, factoriser si possible.`,
        R`Résoudre $f'(x)=0$ et étudier le signe de $f'$ sur l'intervalle (cercle trigonométrique).`,
        R`Compléter avec les valeurs aux bornes et aux extremums.`
      ],
      f: [R`(\cos x)'=-\sin x\qquad(\sin x)'=\cos x`],
      trap: R`Oublier une solution de $f'(x)=0$ dans l'intervalle.`,
      ex: { q: R`Variations de $f(x)=x-\sin x$ sur $\mathbb R$.`, s: [R`$f'(x)=1-\cos x\geq0$ (car $\cos x\leq1$).`, R`$f$ est croissante sur $\mathbb R$ (elle ne s'annule qu'en des points isolés).`] },
      qcm: [
        { q: R`Sur $[0;\pi]$, $\cos$ est :`, o: ["décroissante", "croissante", "constante", "croissante puis décroissante"], e: R`$\cos'=-\sin\leq0$ sur $[0;\pi]$.` },
        { q: R`Sur $\left[0;\frac\pi2\right]$, $\sin$ est :`, o: ["croissante", "décroissante", "constante", "négative"], e: R`$\sin'=\cos\geq0$.` }
      ],
      pb: { q: R`$f(x)=2\cos x+x$ sur $[0\,;\pi]$. Donne la valeur de son maximum (valeur exacte ou arrondie à $0{,}01$).`, a: [Math.sqrt(3) + PI / 6], u: "",
        h: R`$f'(x)=1-2\sin x$ s'annule en $\frac\pi6$ et $\frac{5\pi}6$.`,
        s: [R`$f'(x)=1-2\sin x$ : positive sur $\left[0;\frac\pi6\right]$, négative sur $\left[\frac\pi6;\frac{5\pi}6\right]$, positive ensuite.`, R`Maximum local $f\left(\frac\pi6\right)=\sqrt3+\frac\pi6\approx2{,}26$ ; $f(\pi)=\pi-2\approx1{,}14$ est plus petit.`, R`Maximum : $\sqrt3+\frac\pi6\approx2{,}26$.`] },
      kw: "variations cosinus sinus tableau étude"
    })
  ],
  fiche: [
    { t: "Parité, périodicité", items: [R`Paire : $f(-x)=f(x)$, symétrie / axe des ordonnées. Impaire : $f(-x)=-f(x)$, symétrie / origine.`, R`$\cos$ paire, $\sin$ impaire, toutes deux $2\pi$-périodiques.`], f: [R`\cos(ax+b),\sin(ax+b):\ T=\dfrac{2\pi}a`] },
    { t: "Équations", f: [R`\cos x=\cos a\iff x=\pm a+2k\pi`, R`\sin x=\sin a\iff x=a+2k\pi\ \text{ou}\ \pi-a+2k\pi`], items: [R`Inéquations : lire l'arc sur le cercle.`], trap: R`Sinus : $\pi-a$, pas $-a$.` },
    { t: "Dérivées et limites", f: [R`(\sin u)'=u'\cos u\qquad(\cos u)'=-u'\sin u`, R`\lim_{x\to0}\dfrac{\sin x}{x}=1`], items: [R`Pas de limite en $\pm\infty$ : encadrer entre $-1$ et $1$.`] }
  ],
  ds: [
    { q: R`$f(x)=x^2\cos x$ est :`, o: ["paire", "impaire", "ni l'un ni l'autre", R`$\pi$-périodique`], e: "Produit de fonctions paires.", pt: 2 },
    { q: R`Période de $\sin(2x+1)$ :`, o: [R`$\pi$`, R`$2\pi$`, R`$4\pi$`, R`$\frac\pi2$`], e: R`$\frac{2\pi}2$.`, pt: 2 },
    { q: R`Solutions de $\cos x=0$ :`, o: [R`$\frac\pi2+k\pi$`, R`$k\pi$`, R`$2k\pi$`, R`$\frac\pi2+2k\pi$`], e: "Haut et bas du cercle.", pt: 3 },
    { q: R`$\sin x=\frac{\sqrt3}{2}$ dans $[0;2\pi[$ :`, o: [R`$\frac\pi3$ et $\frac{2\pi}3$`, R`$\frac\pi6$ et $\frac{5\pi}6$`, R`$\frac\pi3$ et $\frac{5\pi}3$`, R`$\frac\pi3$ seulement`], e: R`$\pi-\frac\pi3$.`, pt: 3 },
    { q: R`$\big(\cos(5x)\big)'=$`, o: [R`$-5\sin(5x)$`, R`$5\sin(5x)$`, R`$-\sin(5x)$`, R`$5\cos(5x)$`], e: "Signe moins, facteur 5.", pt: 2 },
    { q: R`$\lim\limits_{x\to0}\dfrac{\sin(4x)}{x}$ :`, o: [R`$4$`, R`$1$`, R`$0$`, R`$\frac14$`], e: R`$4\times1$.`, pt: 3 },
    { q: R`$\lim\limits_{x\to+\infty}\dfrac{\sin x}{x}$ :`, o: [R`$0$`, R`$1$`, "pas de limite", R`$+\infty$`], e: "Gendarmes.", pt: 2 },
    { q: R`$\cos x>0$ sur $]-\pi;\pi]$ :`, o: [R`$\left]-\frac\pi2;\frac\pi2\right[$`, R`$]0;\pi[$`, R`$\left]\frac\pi2;\pi\right]$`, R`$]-\pi;0[$`], e: "Moitié droite du cercle.", pt: 2 }
  ]
};
