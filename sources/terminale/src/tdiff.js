const { R, L } = require("./_h");
module.exports = {
  title: "Équations différentielles",
  short: "Équations diff.",
  tag: "Vérifier une solution, y′ = ay, y′ = ay + b, condition initiale, y′ = ay + f, solution particulière, modélisation.",
  intro: "Une équation différentielle relie une fonction inconnue à sa dérivée : « la vitesse de refroidissement est proportionnelle à l'écart de température », « une population croît proportionnellement à sa taille »… Tu vas résoudre les équations du programme et les utiliser pour modéliser.",
  goals: [
    "Vérifier qu'une fonction est solution d'une équation différentielle.",
    R`Résoudre $y'=ay$ et $y'=ay+b$.`,
    "Trouver la solution qui vérifie une condition initiale.",
    R`Résoudre $y'=ay+f$ avec une solution particulière.`,
    "Modéliser une situation concrète et interpréter."
  ],
  prereq: [
    "Fonction exponentielle et logarithme.",
    "Primitives.",
    "Identifier des coefficients."
  ],
  parts: [["A", "Notion d'équation différentielle"], ["B", "y′ = ay et y′ = ay + b"], ["C", "y′ = ay + f"], ["D", "Modélisation"]],
  lab: null,
  lessons: [
    L("A", "Introduction aux équations différentielles", "x8-i8xzGsAw", {
      idea: R`Dans une équation différentielle, l'inconnue n'est pas un nombre mais une **fonction** $y$, liée à sa dérivée $y'$.`,
      ess: [
        R`Une **équation différentielle** du premier ordre relie une fonction $y$, sa dérivée $y'$ et la variable $x$ (ou $t$).`,
        R`Une **solution** sur un intervalle $I$ est une fonction dérivable $f$ telle que l'égalité est vraie pour tout $x\in I$.`,
        R`Exemple : $y'=2y$ a pour solution $x\mapsto\mathrm e^{2x}$ (et toutes les $x\mapsto C\mathrm e^{2x}$).`,
        R`Une équation différentielle a en général une **infinité** de solutions.`
      ],
      f: [R`y'=ay\quad\to\quad y=C\,\mathrm e^{ax}`],
      trap: R`Chercher un nombre $y$ au lieu d'une fonction.`,
      ex: { q: R`Montrer que $f(x)=3\mathrm e^{-x}$ est solution de $y'+y=0$.`, s: [R`$f'(x)=-3\mathrm e^{-x}$.`, R`$f'(x)+f(x)=-3\mathrm e^{-x}+3\mathrm e^{-x}=0$ pour tout $x$ : c'est une solution.`] },
      qcm: [
        { q: R`Laquelle est solution de $y'=y$ ?`, o: [R`$5\mathrm e^x$`, R`$x^2$`, R`$\mathrm e^{2x}$`, R`$x\mathrm e^x$`], e: R`$(5\mathrm e^x)'=5\mathrm e^x$.` },
        { q: R`La fonction nulle est-elle solution de $y'=4y$ ?`, o: ["oui", "non", "seulement en 0", "on ne peut pas savoir"], e: R`$0=4\times0$.` }
      ],
      pb: { q: R`Pour quelle valeur de $k$ la fonction $x\mapsto\mathrm e^{kx}$ est-elle solution de $y'=-3y$ ?`, a: [-3], u: "k",
        h: R`$(\mathrm e^{kx})'=k\mathrm e^{kx}$.`,
        s: [R`$k\mathrm e^{kx}=-3\mathrm e^{kx}$ pour tout $x$.`, R`Comme $\mathrm e^{kx}\neq0$ : $k=-3$.`] },
      kw: "équation différentielle définition solution"
    }),
    L("A", "Vérifier qu'une fonction est solution", "jsemxlCskrM", {
      idea: R`On remplace $y$ par la fonction et $y'$ par sa dérivée, puis on vérifie que l'égalité est vraie pour tout $x$.`,
      ess: [
        R`On calcule $f'(x)$.`,
        R`On remplace dans l'équation et on simplifie un membre jusqu'à obtenir l'autre.`,
        R`Pour trouver des coefficients (forme $ax+b$, $(ax+b)\mathrm e^{x}$…), on identifie les coefficients.`
      ],
      f: [R`f\ \text{solution}\iff f'(x)=a f(x)+g(x)\ \ \forall x`],
      trap: R`Vérifier pour une seule valeur de $x$ : il faut que ce soit vrai pour tout $x$.`,
      ex: { q: R`Vérifier que $f(x)=x^2+1$ est solution de $xy'-2y=-2$ sur $\mathbb R$.`, s: [R`$f'(x)=2x$.`, R`$x\times2x-2(x^2+1)=2x^2-2x^2-2=-2$ ✓.`] },
      qcm: [
        { q: R`$f(x)=2$ est solution de :`, o: [R`$y'=3y-6$`, R`$y'=3y$`, R`$y'=y+2$`, R`$y'=2$`], e: R`$0=6-6$.` },
        { q: R`$f(x)=\mathrm e^{2x}+1$ est solution de $y'=2y+b$ pour :`, o: [R`$b=-2$`, R`$b=2$`, R`$b=1$`, R`$b=0$`], e: R`$2\mathrm e^{2x}=2\mathrm e^{2x}+2+b$.` }
      ],
      pb: { q: R`La fonction $f(x)=ax+b$ est solution de $y'+y=x$. Donne $a$ puis $b$.`, a: [1, -1], ord: 1, u: "a ; b",
        h: R`$a+ax+b=x$ pour tout $x$.`,
        s: [R`$f'(x)+f(x)=a+ax+b=ax+(a+b)$.`, R`Identification avec $x$ : $a=1$ et $a+b=0$, donc $b=-1$.`] },
      kw: "vérifier solution équation différentielle"
    }),
    L("B", "Résoudre y′ = ay", "u1Jlg2DS5DA", {
      idea: R`« La variation est proportionnelle à la quantité » : la réponse est toujours une exponentielle, $C\mathrm e^{ax}$.`,
      ess: [
        R`Les solutions de $y'=ay$ ($a$ réel) sur $\mathbb R$ sont les fonctions $x\mapsto C\,\mathrm e^{ax}$, $C\in\mathbb R$.`,
        R`Avec une condition initiale $y(x_0)=y_0$, il existe une **unique** solution.`,
        R`Si $y(0)=y_0$ : $y(x)=y_0\,\mathrm e^{ax}$.`,
        R`Attention à la forme : $y'+3y=0$ s'écrit $y'=-3y$, donc $a=-3$.`
      ],
      f: [R`y'=ay\iff y=C\,\mathrm e^{ax}`],
      trap: R`Lire $a$ sans mettre l'équation sous la forme $y'=ay$ : dans $2y'=y$, $a=\frac12$.`,
      ex: { q: R`Résoudre $2y'-y=0$ avec $y(0)=3$.`, s: [R`$y'=\frac12y$ : solutions $C\mathrm e^{x/2}$.`, R`$y(0)=C=3$ : $y(x)=3\mathrm e^{x/2}$.`] },
      qcm: [
        { q: R`Solutions de $y'=-y$ :`, o: [R`$C\mathrm e^{-x}$`, R`$C\mathrm e^{x}$`, R`$-C\mathrm e^x$`, R`$C-x$`], e: R`$a=-1$.` },
        { q: R`Solution de $y'=5y$ avec $y(0)=2$ :`, o: [R`$2\mathrm e^{5x}$`, R`$5\mathrm e^{2x}$`, R`$\mathrm e^{5x}+1$`, R`$2\mathrm e^{x}$`], e: "C = y(0)." }
      ],
      pb: { q: R`$f$ est la solution de $y'=0{,}5y$ telle que $f(0)=4$. Calcule $f(2)$ (valeur exacte ou arrondie à $0{,}01$).`, a: [4 * Math.E], u: "",
        h: R`$f(x)=4\mathrm e^{0{,}5x}$.`,
        s: [R`$f(x)=4\mathrm e^{0{,}5x}$.`, R`$f(2)=4\mathrm e\approx10{,}87$.`] },
      kw: "y'=ay exponentielle solution"
    }),
    L("B", "Résoudre y′ = ay + b", "u2tMKRR8YHk", {
      idea: R`On ajoute une constante : les solutions sont « exponentielle + valeur d'équilibre », l'équilibre étant la solution constante $-\frac ba$.`,
      ess: [
        R`Pour $a\neq0$, les solutions de $y'=ay+b$ sont $x\mapsto C\,\mathrm e^{ax}-\dfrac ba$, $C\in\mathbb R$.`,
        R`La fonction constante $x\mapsto-\dfrac ba$ est la **solution particulière** (équilibre).`,
        R`Si $a<0$, toutes les solutions tendent vers $-\dfrac ba$ en $+\infty$.`
      ],
      f: [R`y'=ay+b\iff y=C\,\mathrm e^{ax}-\dfrac ba`],
      trap: R`Écrire $+\frac ba$ : la constante est $-\frac ba$ (on la trouve en résolvant $0=ay+b$).`,
      ex: { q: R`Résoudre $y'=-2y+6$.`, s: [R`Solution constante : $0=-2y+6$, $y=3$.`, R`Solutions : $y(x)=C\mathrm e^{-2x}+3$.`, R`Toutes tendent vers $3$ en $+\infty$.`] },
      qcm: [
        { q: R`Solution constante de $y'=4y-8$ :`, o: [R`$2$`, R`$-2$`, R`$8$`, R`$\frac12$`], e: R`$4y-8=0$.` },
        { q: R`Solutions de $y'=y+1$ :`, o: [R`$C\mathrm e^x-1$`, R`$C\mathrm e^x+1$`, R`$C\mathrm e^{x+1}$`, R`$\mathrm e^x+C$`], e: R`$-\frac ba=-1$.` }
      ],
      pb: { q: R`$f$ est la solution de $y'=-2y+6$ telle que $f(0)=1$. Calcule $f(1)$ (arrondi à $0{,}01$).`, a: [3 - 2 * Math.exp(-2)], u: "",
        h: R`$f(x)=C\mathrm e^{-2x}+3$ avec $C+3=1$.`,
        s: [R`$f(x)=C\mathrm e^{-2x}+3$ ; $f(0)=C+3=1$, donc $C=-2$.`, R`$f(1)=3-2\mathrm e^{-2}\approx2{,}73$.`] },
      kw: "y'=ay+b solution constante équilibre"
    }),
    L("B", "Trouver la constante avec une condition initiale", "C-BG3LKzCwc", {
      idea: R`La condition $y(x_0)=y_0$ sélectionne une seule courbe parmi toutes les solutions : on remplace et on résout pour $C$.`,
      ess: [
        R`On écrit la forme générale (avec $C$).`,
        R`On remplace $x$ par $x_0$ : équation $C\mathrm e^{ax_0}+\dots=y_0$.`,
        R`On isole $C$ : si $x_0\neq0$, on multiplie par $\mathrm e^{-ax_0}$.`
      ],
      f: [R`C\,\mathrm e^{ax_0}=y_0\iff C=y_0\,\mathrm e^{-ax_0}`],
      trap: R`Croire que $C=y_0$ toujours : ce n'est vrai que si la condition est en $0$ (et sans constante ajoutée).`,
      ex: { q: R`$y'=2y$ et $y(1)=\mathrm e$.`, s: [R`$y=C\mathrm e^{2x}$ ; $C\mathrm e^2=\mathrm e$, donc $C=\mathrm e^{-1}$.`, R`$y(x)=\mathrm e^{-1}\mathrm e^{2x}=\mathrm e^{2x-1}$.`] },
      qcm: [
        { q: R`$y=C\mathrm e^{x}+2$ et $y(0)=5$ :`, o: [R`$C=3$`, R`$C=5$`, R`$C=7$`, R`$C=-3$`], e: R`$C+2=5$.` },
        { q: R`Combien de solutions vérifient une condition initiale donnée ?`, o: ["une seule", "deux", "une infinité", "aucune"], e: "Unicité." }
      ],
      pb: { q: R`$f$ est la solution de $y'=3y$ telle que $f(1)=2$. On a $f(x)=C\mathrm e^{3x}$ : donne $C$ (arrondi à $0{,}001$).`, a: [2 * Math.exp(-3)], tol: 0.001, u: "C",
        h: R`$C\mathrm e^3=2$.`,
        s: [R`$C\mathrm e^3=2\iff C=2\mathrm e^{-3}\approx0{,}0996$.`] },
      kw: "condition initiale constante unique solution"
    }),
    L("C", "Résoudre y′ = ay + f (cas simple)", "1OrLNUY5C3A", {
      idea: R`Toute solution = une solution particulière + une solution de l'équation « sans second membre » $y'=ay$.`,
      ess: [
        R`Si $g$ est une solution particulière de $(E)$ : $y'=ay+f$, alors les solutions de $(E)$ sont $x\mapsto g(x)+C\mathrm e^{ax}$.`,
        R`L'énoncé donne souvent la forme de $g$ (affine, polynôme, $k\mathrm e^{bx}$…) : on trouve ses coefficients par identification.`,
        R`Puis on applique la condition initiale à la solution générale (pas à $g$ seule).`
      ],
      f: [R`y=g+C\,\mathrm e^{ax}`],
      trap: R`Appliquer la condition initiale à la solution particulière $g$ au lieu de la solution générale.`,
      ex: { q: R`Résoudre $y'=y+x$ (on cherche $g(x)=ax+b$).`, s: [R`$a=ax+b+x$ pour tout $x$ : $a+1=0$ et $b=a$, donc $a=b=-1$.`, R`$g(x)=-x-1$.`, R`Solutions : $y=-x-1+C\mathrm e^x$.`] },
      qcm: [
        { q: R`$g$ est solution particulière de $y'=2y+f$. Les solutions sont :`, o: [R`$g+C\mathrm e^{2x}$`, R`$C\,g$`, R`$g\,\mathrm e^{2x}$`, R`$C\mathrm e^{2x}$`], e: "Théorème." },
        { q: R`Pour $y'=-y+3$, une solution particulière est :`, o: [R`$3$`, R`$-3$`, R`$3\mathrm e^{-x}$`, R`$\mathrm e^{-x}$`], e: "Solution constante." }
      ],
      pb: { q: R`L'équation $y'=2y+4x$ admet une solution particulière de la forme $g(x)=ax+b$. Donne $a$ puis $b$.`, a: [-2, -1], ord: 1, u: "a ; b",
        h: R`$a=2(ax+b)+4x$ pour tout $x$.`,
        s: [R`$a=(2a+4)x+2b$ pour tout $x$.`, R`$2a+4=0\Rightarrow a=-2$ ; $2b=a\Rightarrow b=-1$.`, R`$g(x)=-2x-1$.`] },
      kw: "y'=ay+f solution particulière générale"
    }),
    L("C", "Retrouver la formule de y′ = ay + b", "rZRD9IUE5QU", {
      idea: R`$y'=ay+b$ est un cas particulier de $y'=ay+f$ avec $f$ constante : la solution particulière est la solution constante.`,
      ess: [
        R`On cherche une solution constante $g(x)=k$ : $0=ak+b$, donc $k=-\dfrac ba$.`,
        R`D'après le théorème, les solutions sont $-\dfrac ba+C\mathrm e^{ax}$.`,
        R`On retrouve la formule du cours : c'est souvent demandé comme question de démonstration.`
      ],
      f: [R`g=-\dfrac ba\ \Rightarrow\ y=C\mathrm e^{ax}-\dfrac ba`],
      trap: R`Oublier de vérifier que $a\neq0$ (sinon $y'=b$ et $y=bx+C$).`,
      ex: { q: R`Démontrer la forme des solutions de $y'=3y-6$.`, s: [R`Solution constante : $0=3k-6$, $k=2$.`, R`$f$ solution $\iff f-2$ solution de $y'=3y\iff f-2=C\mathrm e^{3x}$.`, R`Solutions : $C\mathrm e^{3x}+2$.`] },
      qcm: [
        { q: R`Si $a=0$, $y'=b$ a pour solutions :`, o: [R`$bx+C$`, R`$C\mathrm e^{bx}$`, R`$b$`, R`$C\mathrm e^{x}+b$`], e: "On primitive b." },
        { q: R`Solution constante de $y'=-0{,}5y+10$ :`, o: [R`$20$`, R`$-20$`, R`$10$`, R`$5$`], e: R`$0=-0{,}5k+10$.` }
      ],
      pb: { q: R`Quelle est la solution constante de $y'=4y-8$ ?`, a: [2], u: "",
        h: R`$0=4k-8$.`,
        s: [R`$y'=0$ pour une constante : $4k-8=0$, $k=2$.`] },
      kw: "y'=ay+b démonstration solution constante"
    }),
    L("C", "Le théorème « si et seulement si » pour y′ = ay + f", "mgu4fu8338Q", {
      idea: R`$f$ est solution de l'équation complète exactement quand $f-g$ (l'écart avec la solution particulière) est solution de l'équation sans second membre.`,
      ess: [
        R`Soit $g$ une solution particulière de $(E)$ : $y'=ay+u$.`,
        R`$f$ est solution de $(E)\iff f-g$ est solution de $(E_0)$ : $y'=ay$.`,
        R`Preuve : $(f-g)'=f'-g'=(af+u)-(ag+u)=a(f-g)$ (et réciproquement).`,
        R`Conséquence : $f=g+C\mathrm e^{ax}$.`
      ],
      f: [R`f\ \text{sol. de }(E)\iff f-g\ \text{sol. de }y'=ay`],
      trap: R`Rédiger seulement un sens de l'équivalence quand on demande une démonstration complète.`,
      ex: { q: R`$(E)$ : $y'=-y+2\mathrm e^{x}$. Vérifier que $g(x)=\mathrm e^x$ est solution et résoudre.`, s: [R`$g'=\mathrm e^x$ et $-g+2\mathrm e^x=\mathrm e^x$ ✓.`, R`Solutions : $y=\mathrm e^x+C\mathrm e^{-x}$.`] },
      qcm: [
        { q: R`Si $f$ et $g$ sont deux solutions de $y'=ay+u$, alors $f-g$ est solution de :`, o: [R`$y'=ay$`, R`$y'=ay+u$`, R`$y'=u$`, R`$y'=0$`], e: "Le second membre disparaît." },
        { q: R`$g(x)=\mathrm e^{2x}$ est solution de $y'=y+u(x)$ pour $u(x)=$`, o: [R`$\mathrm e^{2x}$`, R`$2\mathrm e^{2x}$`, R`$0$`, R`$-\mathrm e^{2x}$`], e: R`$2\mathrm e^{2x}=\mathrm e^{2x}+u$.` }
      ],
      pb: { q: R`$(E)$ : $y'=-y+2\mathrm e^{x}$ a pour solutions $y=\mathrm e^x+C\mathrm e^{-x}$. Quelle valeur de $C$ donne $y(0)=3$ ?`, a: [2], u: "C",
        h: R`$y(0)=1+C$.`,
        s: [R`$y(0)=\mathrm e^0+C\mathrm e^0=1+C=3$.`, R`$C=2$.`] },
      kw: "théorème équivalence solution particulière"
    }),
    L("C", "Trouver une solution particulière affine", "zMmYmcBfd9M", {
      idea: R`Quand le second membre est affine, on cherche une solution particulière affine $ax+b$ et on identifie.`,
      ess: [
        R`Pour $y'=ky+(mx+p)$, on cherche $g(x)=ax+b$.`,
        R`$g'(x)=a$ ; on remplace : $a=k(ax+b)+mx+p$ pour tout $x$.`,
        R`Coefficient de $x$ : $ka+m=0$ ; constante : $a=kb+p$.`
      ],
      f: [R`a=(ka+m)x+(kb+p)\ \ \forall x`],
      trap: R`Oublier que $g'(x)=a$ est une constante (pas $ax$).`,
      ex: { q: R`Solution particulière affine de $y'=2y-2x+3$.`, s: [R`$a=2(ax+b)-2x+3=(2a-2)x+2b+3$.`, R`$2a-2=0\Rightarrow a=1$ ; $1=2b+3\Rightarrow b=-1$.`, R`$g(x)=x-1$.`] },
      qcm: [
        { q: R`Pour $y'=y-x$, la solution particulière affine est :`, o: [R`$x+1$`, R`$x-1$`, R`$-x$`, R`$1$`], e: R`$1=(x+1)-x$ ✓.` },
        { q: R`$g(x)=ax+b$ donne $g'(x)=$`, o: [R`$a$`, R`$ax$`, R`$b$`, R`$a+b$`], e: "Dérivée d'une fonction affine." }
      ],
      pb: { q: R`Trouve la solution particulière affine $g(x)=ax+b$ de $y'=3y+6x-1$ : donne $a$ puis $b$ (fractions acceptées).`, a: [-2, -1 / 3], ord: 1, u: "a ; b",
        h: R`$a=3(ax+b)+6x-1$.`,
        s: [R`$a=(3a+6)x+3b-1$ pour tout $x$.`, R`$3a+6=0\Rightarrow a=-2$ ; $-2=3b-1\Rightarrow b=-\frac13$.`, R`$g(x)=-2x-\frac13$.`] },
      kw: "solution particulière affine identification"
    }),
    L("D", "Modéliser avec une équation différentielle", "3X1m6triQzA", {
      idea: R`« La vitesse de variation est proportionnelle à… » se traduit par $y'=ay+b$ : on résout, puis on interprète (limite, temps pour atteindre un seuil).`,
      ess: [
        R`**Refroidissement** (loi de Newton) : $T'=-k(T-T_{\text{amb}})$, solutions $T(t)=C\mathrm e^{-kt}+T_{\text{amb}}$.`,
        R`**Croissance / décroissance** : $N'=aN$, $N(t)=N_0\mathrm e^{at}$ (radioactivité, population…).`,
        R`On utilise $\ln$ pour trouver l'instant où une grandeur atteint une valeur.`,
        R`On interprète la limite en $+\infty$ (température finale, équilibre).`
      ],
      f: [R`T'=-k(T-T_a)\ \Rightarrow\ T(t)=(T_0-T_a)\mathrm e^{-kt}+T_a`],
      trap: R`Oublier l'unité de temps dans la réponse.`,
      ex: { q: R`Une population vérifie $N'=0{,}03N$ (en années), $N(0)=1000$. Quand double-t-elle ?`, s: [R`$N(t)=1000\mathrm e^{0{,}03t}$.`, R`$\mathrm e^{0{,}03t}=2\iff t=\dfrac{\ln2}{0{,}03}\approx23{,}1$ ans.`] },
      qcm: [
        { q: R`Café : $T'=-0{,}1(T-20)$. La température tend vers :`, o: [R`$20$ °C`, R`$0$ °C`, R`$-20$ °C`, "l'infini"], e: "Température ambiante." },
        { q: R`Désintégration : $N'=-\lambda N$. Le nombre de noyaux :`, o: ["décroît exponentiellement", "croît", "reste constant", "décroît linéairement"], e: R`$N_0\mathrm e^{-\lambda t}$.` }
      ],
      pb: { q: R`Un café à $80$ °C refroidit dans une pièce à $20$ °C : $T'=-0{,}1(T-20)$ ($t$ en minutes). Au bout de combien de minutes atteint-il $40$ °C ? (arrondi à $0{,}01$)`, a: [10 * Math.log(3)], u: "min",
        h: R`$T(t)=60\mathrm e^{-0{,}1t}+20$.`,
        s: [R`$T(t)=C\mathrm e^{-0{,}1t}+20$ avec $T(0)=80$ : $C=60$.`, R`$60\mathrm e^{-0{,}1t}+20=40\iff\mathrm e^{-0{,}1t}=\frac13\iff t=10\ln3$.`, R`$t\approx10{,}99$ min.`] },
      kw: "modélisation refroidissement population Newton"
    })
  ],
  fiche: [
    { t: "Vocabulaire", items: [R`Solution : fonction dérivable vérifiant l'égalité pour tout $x$.`, R`Condition initiale : une seule solution.`] },
    { t: "Résolutions", f: [R`y'=ay\iff y=C\mathrm e^{ax}`, R`y'=ay+b\iff y=C\mathrm e^{ax}-\dfrac ba`, R`y'=ay+f:\ y=g+C\mathrm e^{ax}`], items: [R`$g$ : solution particulière (constante, affine, donnée par l'énoncé).`], trap: R`Mettre sous la forme $y'=\dots$ avant de lire $a$.` },
    { t: "Modélisation", items: [R`Newton : $T'=-k(T-T_a)$.`, R`Croissance/décroissance : $N'=aN$.`, R`Seuil : résoudre avec $\ln$.`] }
  ],
  ds: [
    { q: R`Solutions de $y'=-4y$ :`, o: [R`$C\mathrm e^{-4x}$`, R`$C\mathrm e^{4x}$`, R`$-4C\mathrm e^x$`, R`$C-4x$`], e: "a = −4.", pt: 2 },
    { q: R`Solutions de $y'=2y+6$ :`, o: [R`$C\mathrm e^{2x}-3$`, R`$C\mathrm e^{2x}+3$`, R`$C\mathrm e^{2x}+6$`, R`$C\mathrm e^{6x}+2$`], e: R`$-\frac62=-3$.`, pt: 3 },
    { q: R`Solution de $y'=y$, $y(0)=-2$ :`, o: [R`$-2\mathrm e^x$`, R`$\mathrm e^{-2x}$`, R`$\mathrm e^x-2$`, R`$-\mathrm e^{2x}$`], e: "C = −2.", pt: 2 },
    { q: R`$y'+3y=0$ s'écrit :`, o: [R`$y'=-3y$`, R`$y'=3y$`, R`$y=3y'$`, R`$y'=\frac13y$`], e: "On isole y′.", pt: 2 },
    { q: R`$f(x)=x$ est solution de :`, o: [R`$y'=y-x+1$`, R`$y'=y$`, R`$y'=2y$`, R`$y'=x$`], e: R`$1=x-x+1$.`, pt: 3 },
    { q: R`$T'=-0{,}2(T-18)$ : limite de $T$ en $+\infty$ :`, o: [R`$18$`, R`$0$`, R`$-18$`, R`$+\infty$`], e: "Équilibre.", pt: 2 },
    { q: R`$y'=2y+\mathrm e^{x}$ admet une solution de la forme $k\mathrm e^x$ avec $k=$`, o: [R`$-1$`, R`$1$`, R`$2$`, R`$\frac12$`], e: R`$k=2k+1$.`, pt: 3 },
    { q: R`Temps de doublement pour $N'=0{,}05N$ :`, o: [R`$\frac{\ln2}{0{,}05}\approx13{,}9$`, R`$\frac{2}{0{,}05}=40$`, R`$0{,}05\ln2$`, R`$20$`], e: R`$\mathrm e^{0{,}05t}=2$.`, pt: 3 }
  ]
};
