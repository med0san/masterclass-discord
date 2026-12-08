const { R, L } = require("./_h");
module.exports = {
  title: "Continuité et théorème des valeurs intermédiaires",
  short: "Continuité",
  tag: "Continuité en un point et sur un intervalle, fonctions définies par morceaux, TVI et son corollaire, dichotomie.",
  intro: "Une fonction continue se trace « sans lever le crayon ». Cette idée simple donne un théorème très puissant, le théorème des valeurs intermédiaires, qui garantit qu'une équation a des solutions et permet de les encadrer : c'est une question classique du bac.",
  goals: [
    "Étudier la continuité d'une fonction en un point, notamment définie par morceaux.",
    "Justifier qu'une fonction est continue sur un intervalle.",
    "Appliquer le théorème des valeurs intermédiaires.",
    "Utiliser le corollaire (stricte monotonie) pour prouver l'unicité d'une solution.",
    "Encadrer une solution par balayage ou par dichotomie."
  ],
  prereq: [
    "Limites de fonctions (chapitre précédent).",
    "Tableaux de variation et dérivées.",
    "Lecture d'un algorithme simple (boucle tant que)."
  ],
  parts: [["A", "Continuité"], ["B", "Théorème des valeurs intermédiaires"]],
  lab: null,
  lessons: [
    L("A", "Continuité d'une fonction en un point", "EQPL-1B2gn0", {
      idea: R`Être continue en $a$, c'est arriver en $a$ exactement à la hauteur $f(a)$, sans saut, que l'on vienne de gauche ou de droite.`,
      ess: [
        R`$f$ est **continue en $a$** si $\lim\limits_{x\to a}f(x)=f(a)$.`,
        R`Pour une fonction définie par morceaux, on compare la limite à gauche, la limite à droite et $f(a)$ : les trois doivent être égales.`,
        R`Graphiquement : pas de « saut » de la courbe au point d'abscisse $a$.`
      ],
      f: [R`\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)`],
      trap: R`Vérifier seulement une des deux limites pour une fonction définie par morceaux.`,
      ex: { q: R`$f(x)=x^2$ si $x<1$ et $f(x)=2x-1$ si $x\geq1$. $f$ est-elle continue en $1$ ?`, s: [
        R`À gauche : $\lim\limits_{x\to1^-}x^2=1$.`,
        R`À droite et en $1$ : $2\times1-1=1=f(1)$.`,
        R`Les trois valeurs sont égales : $f$ est continue en $1$.`
      ] },
      qcm: [
        { q: R`La fonction partie entière (plus grand entier $\leq x$) en $x=2$ :`, o: ["n'est pas continue (saut)", "est continue", "n'est pas définie", "est dérivable"], e: R`Limite à gauche $1$, valeur en $2$ : $2$.` },
        { q: R`$f$ est continue en $a$ si :`, o: [R`$\lim_{x\to a}f(x)=f(a)$`, R`$f(a)=0$`, R`$f$ est définie en $a$`, R`$f'(a)=0$`], e: "Définition." }
      ],
      pb: { q: R`$f(x)=x+k$ si $x<2$ et $f(x)=x^2$ si $x\geq2$. Pour quelle valeur de $k$ la fonction est-elle continue en $2$ ?`, a: [2], u: "k",
        h: R`Limite à gauche $2+k$, valeur en $2$ : $4$.`,
        s: [R`$\lim\limits_{x\to2^-}f(x)=2+k$ et $f(2)=4$.`, R`Continuité : $2+k=4\iff k=2$.`] },
      kw: "continuité en un point morceaux saut"
    }),
    L("A", "Justifier qu'une fonction est continue sur un intervalle", "6Cn3wjFH52M", {
      idea: "On ne refait pas la définition à chaque fois : on reconnaît des fonctions continues et des opérations qui conservent la continuité.",
      ess: [
        R`Sont continues sur leur ensemble de définition : polynômes, fonctions rationnelles, racine carrée, valeur absolue, exponentielle, logarithme, sinus, cosinus.`,
        R`Sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues sont continues.`,
        R`Une fonction **dérivable** sur un intervalle y est **continue** (la réciproque est fausse : $|x|$ en $0$).`,
        R`Rédaction : « $f$ est continue sur $I$ comme somme / produit / composée de fonctions continues ».`
      ],
      f: [R`\text{dérivable}\Rightarrow\text{continue}`],
      trap: R`Croire que continue implique dérivable : $x\mapsto|x|$ est continue en $0$ mais pas dérivable.`,
      ex: { q: R`Justifier que $f(x)=\dfrac{\mathrm e^x}{x^2+1}$ est continue sur $\mathbb R$.`, s: [
        R`$\exp$ et $x\mapsto x^2+1$ sont continues sur $\mathbb R$, et $x^2+1\neq0$.`,
        R`$f$ est continue sur $\mathbb R$ comme quotient de fonctions continues dont le dénominateur ne s'annule pas.`
      ] },
      qcm: [
        { q: R`$x\mapsto\sqrt{x-2}$ est continue sur :`, o: [R`$[2;+\infty[$`, R`$\mathbb R$`, R`$]-\infty;2]$`, R`$]0;+\infty[$`], e: "Là où elle est définie." },
        { q: "Une fonction continue en a est forcément dérivable en a :", o: ["faux", "vrai", "vrai si a = 0", "vrai pour les polynômes seulement"], e: R`Contre-exemple : $|x|$ en $0$.` }
      ],
      pb: { q: R`$f(x)=ax+1$ si $x\leq1$ et $f(x)=x^2+3$ si $x>1$. Pour quelle valeur de $a$ la fonction est-elle continue sur $\mathbb R$ ?`, a: [3], u: "a",
        h: R`Chaque morceau est continu ; il reste le raccord en $1$.`,
        s: [R`Les deux morceaux sont des polynômes, continus.`, R`En $1$ : $f(1)=a+1$ et $\lim\limits_{x\to1^+}f(x)=4$.`, R`$a+1=4\iff a=3$.`] },
      kw: "continue intervalle opérations dérivable"
    }),
    L("A", "Exercice complet : prolonger une fonction par continuité", "FwqVFFgegqM", {
      idea: R`Quand une formule n'est pas définie en $a$ mais a une limite finie $\ell$ en $a$, on peut « boucher le trou » en posant $f(a)=\ell$.`,
      ess: [
        R`Si $f$ n'est pas définie en $a$ mais $\lim\limits_{x\to a}f(x)=\ell$ (finie), on définit $f(a)=\ell$ : $f$ devient continue en $a$.`,
        R`On calcule la limite (souvent une forme « $\frac00$ » à lever).`,
        R`Exemple : $\dfrac{\mathrm e^x-1}{x}$ se prolonge par $1$ en $0$.`
      ],
      f: [R`f(a)=\lim_{x\to a}f(x)`],
      trap: R`Choisir $f(a)=0$ « par défaut » : la seule valeur qui rend $f$ continue est la limite.`,
      ex: { q: R`$f(x)=\dfrac{\sin x}{x}$ pour $x\neq0$. Quelle valeur donner à $f(0)$ ?`, s: [
        R`$\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$ (nombre dérivé de $\sin$ en $0$).`,
        R`On pose $f(0)=1$ : $f$ est alors continue en $0$.`
      ] },
      qcm: [
        { q: R`$f(x)=\dfrac{x^2-1}{x-1}$ se prolonge par continuité en $1$ par :`, o: [R`$2$`, R`$0$`, R`$1$`, "impossible"], e: R`$x+1\to2$.` },
        { q: R`$f(x)=\dfrac1x$ se prolonge-t-elle par continuité en $0$ ?`, o: ["non, la limite est infinie", R`oui, par $0$`, R`oui, par $1$`, R`oui, par $+\infty$`], e: "Il faut une limite finie." }
      ],
      pb: { q: R`$f(x)=\dfrac{x^2-9}{x-3}$ pour $x\neq3$, et $f(3)=a$. Pour quelle valeur de $a$ la fonction est-elle continue en $3$ ?`, a: [6], u: "a",
        h: R`$x^2-9=(x-3)(x+3)$.`,
        s: [R`Pour $x\neq3$ : $f(x)=x+3$.`, R`$\lim\limits_{x\to3}f(x)=6$.`, R`$a=6$.`] },
      kw: "prolonger par continuité exercice"
    }),
    L("B", "Le théorème des valeurs intermédiaires", "CRM67G_mRWk", {
      idea: R`Pour passer d'en dessous à au-dessus d'une hauteur $k$ sans lever le crayon, la courbe doit forcément traverser $y=k$.`,
      ess: [
        R`**TVI** : si $f$ est continue sur $[a\,;b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ a **au moins une** solution dans $[a\,;b]$.`,
        R`Cas fréquent : $f(a)$ et $f(b)$ de signes contraires ⇒ $f$ s'annule au moins une fois.`,
        R`Le théorème prouve l'**existence**, pas l'unicité, et ne donne pas la valeur.`
      ],
      f: [R`f\ \text{continue},\ f(a)<k<f(b)\Rightarrow\exists c\in[a;b],\ f(c)=k`],
      trap: R`Oublier l'hypothèse de continuité : sans elle, la courbe peut « sauter » par-dessus $k$.`,
      ex: { q: R`Montrer que $x^3+x-1=0$ a une solution dans $[0\,;1]$.`, s: [
        R`$f(x)=x^3+x-1$ est continue sur $[0;1]$ (polynôme).`,
        R`$f(0)=-1<0$ et $f(1)=1>0$.`,
        R`$0$ est compris entre $f(0)$ et $f(1)$ : d'après le TVI, l'équation a au moins une solution dans $[0;1]$.`
      ] },
      qcm: [
        { q: R`$f$ continue sur $[1;4]$, $f(1)=5$, $f(4)=-2$. Alors :`, o: [R`$f(x)=0$ a au moins une solution dans $[1;4]$`, R`$f(x)=0$ a exactement une solution`, R`$f(x)=6$ a une solution`, R`$f$ est décroissante`], e: R`$0$ est entre $-2$ et $5$ (existence seulement).` },
        { q: "Le TVI garantit :", o: ["l'existence d'au moins une solution", "l'unicité de la solution", "la valeur exacte de la solution", "que f est monotone"], e: "Existence uniquement." }
      ],
      pb: { q: R`L'équation $x^3+x-1=0$ a une solution $\alpha$ dans $[0\,;1]$. Donne une valeur approchée de $\alpha$ à $0{,}01$ près (calculatrice, balayage).`, a: [0.68], tol: 0.01, u: "α",
        h: R`$f(0{,}68)<0<f(0{,}69)$.`,
        s: [R`Par balayage avec un pas de $0{,}01$ : $f(0{,}68)\approx-0{,}0056<0$ et $f(0{,}69)\approx0{,}0185>0$.`, R`Donc $0{,}68<\alpha<0{,}69$ ; $\alpha\approx0{,}68$.`] },
      kw: "théorème des valeurs intermédiaires TVI existence solution"
    }),
    L("B", "Corollaire : une solution unique", "QybNss9dwso", {
      idea: R`Si en plus la fonction ne fait que monter (ou que descendre), elle ne peut traverser la hauteur $k$ qu'une seule fois.`,
      ess: [
        R`**Corollaire du TVI** : si $f$ est continue et **strictement monotone** sur $[a\,;b]$, et si $k$ est entre $f(a)$ et $f(b)$, alors $f(x)=k$ a une **unique** solution dans $[a\,;b]$.`,
        R`Ça marche aussi sur un intervalle ouvert ou infini, avec les limites aux bornes.`,
        R`Méthode bac : tableau de variation, puis appliquer le corollaire sur chaque intervalle où $f$ est strictement monotone, pour compter les solutions.`
      ],
      f: [R`f\ \text{continue, strictement monotone}\Rightarrow\text{solution unique}`],
      trap: R`Écrire « continue et monotone » : il faut **strictement** monotone pour l'unicité.`,
      ex: { q: R`Montrer que $\mathrm e^x=2-x$ a une unique solution sur $\mathbb R$.`, s: [
        R`On pose $g(x)=\mathrm e^x+x-2$ : continue et strictement croissante (somme de fonctions strictement croissantes).`,
        R`$\lim\limits_{-\infty}g=-\infty$ et $\lim\limits_{+\infty}g=+\infty$ ; $0$ est entre les deux.`,
        R`Corollaire du TVI : $g(x)=0$ a une unique solution, donc $\mathrm e^x=2-x$ aussi.`
      ] },
      qcm: [
        { q: R`$f$ est continue, strictement croissante sur $[0;3]$, $f(0)=-1$, $f(3)=4$. L'équation $f(x)=2$ a :`, o: ["exactement une solution dans [0;3]", "aucune solution", "deux solutions", "une infinité de solutions"], e: "Corollaire du TVI." },
        { q: R`Pour l'unicité, il faut que $f$ soit :`, o: ["strictement monotone", "positive", "dérivable deux fois", "paire"], e: "Sinon elle pourrait traverser plusieurs fois." }
      ],
      pb: { q: R`Combien de solutions réelles l'équation $x^3-3x+1=0$ possède-t-elle ? (Étudie les variations de $f(x)=x^3-3x+1$.)`, a: [3], u: "solutions",
        h: R`$f'(x)=3x^2-3$ ; calcule $f(-1)$ et $f(1)$.`,
        s: [R`$f'(x)=3(x-1)(x+1)$ : $f$ croissante sur $]-\infty;-1]$, décroissante sur $[-1;1]$, croissante sur $[1;+\infty[$.`, R`$f(-1)=3>0$, $f(1)=-1<0$, limites $-\infty$ et $+\infty$.`, R`Le corollaire s'applique sur chacun des trois intervalles : $3$ solutions.`] },
      kw: "corollaire TVI unique solution strictement monotone bijection"
    }),
    L("B", "Encadrer une solution par dichotomie", "", {
      idea: R`On coupe l'intervalle en deux, on garde la moitié où la fonction change de signe, et on recommence : à chaque étape la précision double.`,
      ess: [
        R`Départ : $f(a)$ et $f(b)$ de signes contraires, $f$ continue.`,
        R`On calcule $m=\dfrac{a+b}{2}$. Si $f(a)$ et $f(m)$ sont de signes contraires, la solution est dans $[a;m]$ : $b\leftarrow m$ ; sinon $a\leftarrow m$.`,
        R`On répète tant que $b-a>$ précision voulue. Après $n$ étapes, la longueur est $\dfrac{b-a}{2^n}$.`,
        R`En Python : une boucle while (b - a) > p, avec le test f(a)*f(m) <= 0.`
      ],
      f: [R`\text{longueur après }n\text{ étapes}=\dfrac{b-a}{2^n}`],
      trap: R`Inverser les affectations : si le changement de signe est entre $a$ et $m$, c'est $b$ qu'on remplace par $m$.`,
      ex: { q: R`Encadrer la solution de $x^2-2=0$ dans $[1;2]$ par trois étapes de dichotomie.`, s: [
        R`$m=1{,}5$ : $f(1{,}5)=0{,}25>0$ et $f(1)<0$ : $[1\,;1{,}5]$.`,
        R`$m=1{,}25$ : $f(1{,}25)<0$ : $[1{,}25\,;1{,}5]$.`,
        R`$m=1{,}375$ : $f(1{,}375)<0$ : $[1{,}375\,;1{,}5]$. On a $\sqrt2\in[1{,}375\,;1{,}5]$.`
      ] },
      qcm: [
        { q: R`Après $5$ étapes de dichotomie sur un intervalle de longueur $1$, la longueur est :`, o: [R`$\frac1{32}$`, R`$\frac15$`, R`$\frac1{10}$`, R`$\frac1{25}$`], e: R`$\frac{1}{2^5}$.` },
        { q: R`Si $f(a)\times f(m)\leq0$, la solution est dans :`, o: [R`$[a;m]$`, R`$[m;b]$`, R`$[a;b]$ entier`, "aucun des deux"], e: "Changement de signe entre a et m." }
      ],
      pb: { q: R`On part d'un intervalle de longueur $1$. Combien d'étapes de dichotomie faut-il au minimum pour obtenir un encadrement d'amplitude inférieure ou égale à $10^{-3}$ ?`, a: [10], u: "étapes",
        h: R`Cherche le plus petit $n$ tel que $\dfrac1{2^n}\leq10^{-3}$.`,
        s: [R`$\dfrac{1}{2^n}\leq0{,}001\iff2^n\geq1000$.`, R`$2^9=512<1000$ et $2^{10}=1024\geq1000$.`, R`Il faut $10$ étapes.`] },
      kw: "dichotomie algorithme encadrement python"
    })
  ],
  fiche: [
    { t: "Continuité", items: [R`$f$ continue en $a$ : $\lim_{x\to a}f(x)=f(a)$.`, R`Par morceaux : limite à gauche = limite à droite = valeur.`, R`Fonctions usuelles continues sur leur domaine ; opérations et composition conservent la continuité.`, R`Dérivable ⇒ continue (réciproque fausse).`] },
    { t: "TVI et corollaire", items: [R`$f$ continue sur $[a;b]$, $k$ entre $f(a)$ et $f(b)$ : au moins une solution de $f(x)=k$.`, R`Si en plus $f$ strictement monotone : solution unique.`, R`Compter les solutions : un corollaire par intervalle de monotonie.`], trap: "« Strictement » monotone pour l'unicité." },
    { t: "Encadrer une solution", items: [R`Balayage à la calculatrice (pas $0{,}1$ puis $0{,}01$).`, R`Dichotomie : longueur $\frac{b-a}{2^n}$ après $n$ étapes.`] }
  ],
  ds: [
    { q: R`$f(x)=x+1$ si $x<0$, $f(x)=\mathrm e^x$ si $x\geq0$. En $0$, $f$ est :`, o: ["continue", "discontinue", "non définie", "nulle"], e: R`Limite à gauche $1$, $f(0)=1$.`, pt: 3 },
    { q: R`$f$ continue sur $[0;2]$, $f(0)=3$, $f(2)=-1$ : l'équation $f(x)=1$ a :`, o: ["au moins une solution", "exactement une solution", "aucune solution", "deux solutions"], e: "TVI (existence).", pt: 2 },
    { q: R`Pour l'unicité de la solution, on ajoute l'hypothèse :`, o: ["f strictement monotone", "f positive", "f(a) = 0", "f dérivable deux fois"], e: "Corollaire.", pt: 2 },
    { q: R`$\dfrac{\mathrm e^{x}-1}{x}$ se prolonge par continuité en $0$ par :`, o: [R`$1$`, R`$0$`, R`$\mathrm e$`, "impossible"], e: "Limite remarquable.", pt: 3 },
    { q: R`Combien de solutions a $x^3+x+1=0$ sur $\mathbb R$ ?`, o: [R`$1$`, R`$0$`, R`$2$`, R`$3$`], e: R`$f'(x)=3x^2+1>0$ : strictement croissante de $-\infty$ à $+\infty$.`, pt: 3 },
    { q: R`Laquelle est continue mais non dérivable en $0$ ?`, o: [R`$|x|$`, R`$x^2$`, R`$\mathrm e^x$`, R`$\frac1x$`], e: "Pointe en 0.", pt: 2 },
    { q: R`Après $4$ étapes de dichotomie sur $[0;2]$, l'amplitude est :`, o: [R`$0{,}125$`, R`$0{,}5$`, R`$0{,}25$`, R`$0{,}0625$`], e: R`$\frac{2}{16}$.`, pt: 2 },
    { q: R`$f$ continue sur $[1;3]$ avec $f(1)=2$, $f(3)=5$ : on ne peut pas conclure pour :`, o: [R`$f(x)=0$`, R`$f(x)=3$`, R`$f(x)=4{,}9$`, R`$f(x)=2{,}5$`], e: R`$0$ n'est pas entre $2$ et $5$.`, pt: 2 }
  ]
};
