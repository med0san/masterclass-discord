const { R, L } = require("./_h");
module.exports = {
  title: "Sommes de variables aléatoires et loi des grands nombres",
  short: "Grands nombres",
  tag: "Linéarité de l'espérance, variance d'une somme, échantillon, Bienaymé-Tchebychev, inégalité de concentration, loi des grands nombres.",
  intro: "Pourquoi la fréquence des « pile » se rapproche-t-elle de 1/2 quand on lance une pièce des milliers de fois ? Ce chapitre, au programme du bac, donne les outils pour additionner des variables aléatoires et mesurer à quel point une moyenne se concentre autour de l'espérance.",
  goals: [
    R`Utiliser la linéarité de l'espérance : $E(X+Y)$, $E(aX+b)$.`,
    "Calculer la variance d'une somme de variables indépendantes.",
    "Étudier la somme et la moyenne d'un échantillon.",
    "Appliquer l'inégalité de Bienaymé-Tchebychev et l'inégalité de concentration.",
    "Énoncer et interpréter la loi faible des grands nombres."
  ],
  prereq: [
    "Variables aléatoires, espérance, variance (Première).",
    "Loi binomiale (chapitre précédent).",
    "Valeur absolue et inéquations."
  ],
  parts: [["A", "Sommes de variables aléatoires"], ["B", "Concentration et loi des grands nombres"]],
  lab: null,
  lessons: [
    L("A", "Linéarité de l'espérance", "", {
      idea: "La moyenne d'une somme est la somme des moyennes, toujours, même si les variables dépendent l'une de l'autre.",
      ess: [
        R`Pour toutes variables aléatoires $X$ et $Y$ : $E(X+Y)=E(X)+E(Y)$.`,
        R`Pour tous réels $a$, $b$ : $E(aX+b)=aE(X)+b$.`,
        R`Ces formules ne demandent **aucune** hypothèse d'indépendance.`
      ],
      f: [R`E(X+Y)=E(X)+E(Y)\qquad E(aX+b)=aE(X)+b`],
      trap: R`Croire qu'il faut l'indépendance pour additionner les espérances : c'est pour la variance qu'on en a besoin.`,
      ex: { q: R`Un jeu : $X$ gain du premier lancer ($E(X)=2$), $Y$ du second ($E(Y)=-1$). On paie $3$ € pour jouer. Gain moyen net ?`, s: [R`Gain net $G=X+Y-3$.`, R`$E(G)=2-1-3=-2$ € : défavorable au joueur.`] },
      qcm: [
        { q: R`$E(X)=4$ : $E(3X-5)=$`, o: [R`$7$`, R`$12$`, R`$-5$`, R`$17$`], e: R`$3\times4-5$.` },
        { q: R`La formule $E(X+Y)=E(X)+E(Y)$ exige que :`, o: ["rien de particulier", "X et Y soient indépendantes", "X et Y aient la même loi", "X et Y soient positives"], e: "Toujours vraie." }
      ],
      pb: { q: R`$E(X)=3$ et $E(Y)=5$. Calcule $E(2X-Y+4)$.`, a: [5], u: "",
        h: "Linéarité.",
        s: [R`$E(2X-Y+4)=2E(X)-E(Y)+4=6-5+4=5$.`] },
      kw: "linéarité espérance somme"
    }),
    L("A", "Variance d'une somme de variables indépendantes", "", {
      idea: R`Les dispersions s'ajoutent quand les variables sont indépendantes ; un facteur $a$ devant $X$ multiplie la variance par $a^2$.`,
      ess: [
        R`Si $X$ et $Y$ sont **indépendantes** : $V(X+Y)=V(X)+V(Y)$.`,
        R`$V(aX+b)=a^2V(X)$ (ajouter une constante ne change pas la dispersion).`,
        R`Conséquence : $V(X-Y)=V(X)+V(Y)$ si indépendantes (car $(-1)^2=1$).`
      ],
      f: [R`V(X+Y)=V(X)+V(Y)\ \ (\text{indépendantes})`, R`V(aX+b)=a^2V(X)`],
      trap: R`Écrire $V(X-Y)=V(X)-V(Y)$ : les variances s'ajoutent toujours.`,
      ex: { q: R`$X$, $Y$ indépendantes, $V(X)=1$, $V(Y)=4$. $V(3X+Y)$ ?`, s: [R`$V(3X)=9V(X)=9$.`, R`$V(3X+Y)=9+4=13$.`] },
      qcm: [
        { q: R`$V(X)=5$ : $V(-2X+7)=$`, o: [R`$20$`, R`$-10$`, R`$-3$`, R`$10$`], e: R`$(-2)^2\times5$.` },
        { q: R`Pour additionner les variances, il faut :`, o: ["l'indépendance", "rien", "des variables positives", "la même espérance"], e: "Hypothèse indispensable." }
      ],
      pb: { q: R`$X$ et $Y$ sont indépendantes, $V(X)=2$ et $V(Y)=3$. Calcule $V(X-2Y)$.`, a: [14], u: "",
        h: R`$V(-2Y)=4V(Y)$.`,
        s: [R`$V(X-2Y)=V(X)+(-2)^2V(Y)=2+12=14$.`] },
      kw: "variance somme indépendantes"
    }),
    L("A", "Somme et moyenne d'un échantillon", "", {
      idea: R`Répéter $n$ fois une même expérience indépendante : la somme a une espérance $n$ fois plus grande, et la moyenne est de moins en moins dispersée.`,
      ess: [
        R`Un **échantillon** de taille $n$ : $X_1,\dots,X_n$ indépendantes, de même loi que $X$.`,
        R`Somme $S_n=X_1+\dots+X_n$ : $E(S_n)=nE(X)$, $V(S_n)=nV(X)$.`,
        R`Moyenne $M_n=\dfrac{S_n}{n}$ : $E(M_n)=E(X)$, $V(M_n)=\dfrac{V(X)}{n}$, $\sigma(M_n)=\dfrac{\sigma(X)}{\sqrt n}$.`,
        R`Une loi binomiale $\mathcal B(n,p)$ est la somme de $n$ variables de Bernoulli indépendantes : $E=np$, $V=np(1-p)$.`
      ],
      f: [R`E(M_n)=E(X)\qquad V(M_n)=\dfrac{V(X)}{n}`],
      trap: R`Écrire $V(M_n)=V(X)$ : la moyenne est moins dispersée que $X$.`,
      ex: { q: R`$X$ : résultat d'un dé ($E=3{,}5$, $V\approx2{,}92$). Moyenne de $100$ lancers ?`, s: [R`$E(M_{100})=3{,}5$.`, R`$V(M_{100})\approx0{,}0292$, $\sigma\approx0{,}17$ : la moyenne est très concentrée autour de $3{,}5$.`] },
      qcm: [
        { q: R`$E(X)=2$ : $E(S_{50})=$`, o: [R`$100$`, R`$2$`, R`$52$`, R`$25$`], e: R`$50\times2$.` },
        { q: R`Quand $n$ est multiplié par $4$, $\sigma(M_n)$ est :`, o: ["divisé par 2", "divisé par 4", "multiplié par 2", "inchangé"], e: R`$\frac{\sigma}{\sqrt n}$.` }
      ],
      pb: { q: R`$V(X)=4$. On prend un échantillon de taille $n=100$. Calcule l'écart type de la moyenne $M_{100}$.`, a: [0.2], u: "",
        h: R`$V(M_n)=\frac{V(X)}{n}$.`,
        s: [R`$V(M_{100})=\frac{4}{100}=0{,}04$.`, R`$\sigma(M_{100})=\sqrt{0{,}04}=0{,}2$.`] },
      kw: "échantillon somme moyenne variance"
    }),
    L("B", "Inégalité de Bienaymé-Tchebychev", "", {
      idea: R`La variance contrôle les grands écarts : plus $V(X)$ est petite, moins $X$ a de chances de s'éloigner beaucoup de son espérance.`,
      ess: [
        R`Pour tout $\delta>0$ : $P\big(|X-E(X)|\geq\delta\big)\leq\dfrac{V(X)}{\delta^2}$.`,
        R`Version « intervalle » : $P\big(E(X)-\delta<X<E(X)+\delta\big)\geq1-\dfrac{V(X)}{\delta^2}$.`,
        R`Avec $\delta=k\sigma$ : $P(|X-E(X)|\geq k\sigma)\leq\dfrac1{k^2}$.`,
        R`C'est une majoration souvent large, mais valable pour **toute** loi.`
      ],
      f: [R`P\big(|X-E(X)|\geq\delta\big)\leq\dfrac{V(X)}{\delta^2}`],
      trap: R`Oublier le carré de $\delta$ au dénominateur.`,
      ex: { q: R`$E(X)=50$, $V(X)=25$. Minorer $P(40<X<60)$.`, s: [R`$\delta=10$ : $P(|X-50|\geq10)\leq\frac{25}{100}=0{,}25$.`, R`Donc $P(40<X<60)\geq1-0{,}25=0{,}75$.`] },
      qcm: [
        { q: R`D'après l'inégalité avec $\delta=2\sigma$, $P(|X-E(X)|\geq2\sigma)\leq$`, o: [R`$\frac14$`, R`$\frac12$`, R`$\frac1{2\sigma}$`, R`$0{,}05$`], e: R`$\frac{\sigma^2}{4\sigma^2}$.` },
        { q: R`La borne $\frac{V}{\delta^2}$ peut-elle dépasser $1$ ?`, o: ["oui, et l'inégalité n'apporte alors rien", "non, jamais", "seulement si V = 0", "seulement pour la loi binomiale"], e: "Pour δ petit, c'est le cas." }
      ],
      pb: { q: R`$E(X)=50$ et $V(X)=25$. Donne la majoration de $P(|X-50|\geq10)$ fournie par l'inégalité de Bienaymé-Tchebychev.`, a: [0.25], u: "",
        h: R`$\dfrac{V(X)}{\delta^2}$ avec $\delta=10$.`,
        s: [R`$P(|X-50|\geq10)\leq\dfrac{25}{10^2}=0{,}25$.`] },
      kw: "Bienaymé-Tchebychev inégalité variance écart"
    }),
    L("B", "Inégalité de concentration", "", {
      idea: R`Appliquée à la moyenne d'un échantillon, l'inégalité de Bienaymé-Tchebychev dit que $M_n$ se concentre autour de $E(X)$ quand $n$ grandit.`,
      ess: [
        R`Pour un échantillon de taille $n$ de $X$ : $P\big(|M_n-E(X)|\geq\delta\big)\leq\dfrac{V(X)}{n\delta^2}$.`,
        R`Application classique : trouver la taille $n$ pour que cette probabilité soit inférieure à un seuil $\alpha$ : $\dfrac{V(X)}{n\delta^2}\leq\alpha\iff n\geq\dfrac{V(X)}{\alpha\delta^2}$.`,
        R`Pour une fréquence (Bernoulli de paramètre $p$) : $V(X)=p(1-p)\leq\frac14$.`
      ],
      f: [R`P\big(|M_n-E(X)|\geq\delta\big)\leq\dfrac{V(X)}{n\delta^2}`],
      trap: R`Oublier le facteur $n$ : c'est lui qui fait tendre la borne vers $0$.`,
      ex: { q: R`$X$ de Bernoulli $p=0{,}5$, $\delta=0{,}1$. Pour quelle taille $n$ la probabilité d'un écart $\geq0{,}1$ est-elle $\leq0{,}05$ ?`, s: [R`$V(X)=0{,}25$ : borne $\dfrac{0{,}25}{n\times0{,}01}=\dfrac{25}{n}$.`, R`$\dfrac{25}{n}\leq0{,}05\iff n\geq500$.`] },
      qcm: [
        { q: R`Si on multiplie $n$ par $10$, la borne de concentration est :`, o: ["divisée par 10", "divisée par 100", "multipliée par 10", "inchangée"], e: R`$\frac{V}{n\delta^2}$.` },
        { q: R`Pour $X$ de Bernoulli, $V(X)$ est au plus :`, o: [R`$\frac14$`, R`$\frac12$`, R`$1$`, R`$p$`], e: R`$p(1-p)\leq\frac14$.` }
      ],
      pb: { q: R`$V(X)=0{,}25$ et $\delta=0{,}05$. Quelle taille minimale $n$ d'échantillon garantit, par l'inégalité de concentration, $P\big(|M_n-E(X)|\geq0{,}05\big)\leq0{,}05$ ?`, a: [2000], u: "n",
        h: R`$\dfrac{0{,}25}{n\times0{,}0025}\leq0{,}05$.`,
        s: [R`Borne : $\dfrac{0{,}25}{n\times0{,}05^2}=\dfrac{100}{n}$.`, R`$\dfrac{100}{n}\leq0{,}05\iff n\geq2000$.`] },
      kw: "inégalité de concentration taille échantillon"
    }),
    L("B", "Loi faible des grands nombres", "", {
      idea: R`Quand on répète une expérience un très grand nombre de fois, la moyenne observée finit par coller à l'espérance : c'est ce qui justifie les simulations et les sondages.`,
      ess: [
        R`**Loi faible des grands nombres** : pour tout $\delta>0$, $\lim\limits_{n\to+\infty}P\big(|M_n-E(X)|\geq\delta\big)=0$.`,
        R`Elle découle de l'inégalité de concentration : la borne $\dfrac{V(X)}{n\delta^2}$ tend vers $0$.`,
        R`Pour une épreuve de Bernoulli, $M_n$ est la **fréquence** des succès : elle se rapproche de $p$.`,
        R`Elle ne dit pas que les écarts « se compensent » à court terme : chaque lancer reste indépendant des précédents.`
      ],
      f: [R`\lim_{n\to+\infty}P\big(|M_n-E(X)|\geq\delta\big)=0`],
      trap: R`Croire qu'après 10 « pile » d'affilée, « face » devient plus probable : la pièce n'a pas de mémoire.`,
      ex: { q: R`On lance une pièce équilibrée $10\,000$ fois. Majorer la probabilité que la fréquence de « pile » s'écarte de $0{,}5$ d'au moins $0{,}02$.`, s: [R`$V(X)=0{,}25$, $n=10\,000$, $\delta=0{,}02$.`, R`$P\leq\dfrac{0{,}25}{10\,000\times0{,}0004}=0{,}0625$.`] },
      qcm: [
        { q: "La loi des grands nombres dit que la fréquence des succès :", o: ["se rapproche de p quand n devient grand", "vaut exactement p pour n grand", "compense les écarts passés", "s'éloigne de p"], e: "Convergence en probabilité." },
        { q: R`Après $5$ « face » de suite avec une pièce équilibrée, $P(\text{pile au 6e lancer})=$`, o: [R`$0{,}5$`, R`plus de $0{,}5$`, R`moins de $0{,}5$`, R`$1$`], e: "Indépendance." }
      ],
      pb: { q: R`Avec $V(X)=0{,}25$, $n=1000$ et $\delta=0{,}1$, calcule la majoration de $P\big(|M_n-E(X)|\geq\delta\big)$ donnée par l'inégalité de concentration.`, a: [0.025], u: "",
        h: R`$\dfrac{V(X)}{n\delta^2}$.`,
        s: [R`$\dfrac{0{,}25}{1000\times0{,}01}=\dfrac{0{,}25}{10}=0{,}025$.`] },
      kw: "loi des grands nombres fréquence convergence"
    })
  ],
  fiche: [
    { t: "Sommes", f: [R`E(X+Y)=E(X)+E(Y)\quad E(aX+b)=aE(X)+b`, R`V(X+Y)=V(X)+V(Y)\ (\text{indép.})\quad V(aX+b)=a^2V(X)`] },
    { t: "Échantillon", f: [R`E(S_n)=nE(X)\quad V(S_n)=nV(X)`, R`E(M_n)=E(X)\quad V(M_n)=\dfrac{V(X)}n`] },
    { t: "Inégalités", f: [R`P(|X-E(X)|\geq\delta)\leq\dfrac{V(X)}{\delta^2}`, R`P(|M_n-E(X)|\geq\delta)\leq\dfrac{V(X)}{n\delta^2}`], items: [R`Loi des grands nombres : cette probabilité tend vers $0$.`], trap: R`$V(X-Y)=V(X)+V(Y)$, pas une différence.` }
  ],
  ds: [
    { q: R`$E(X)=1$, $E(Y)=2$ : $E(X+3Y)=$`, o: [R`$7$`, R`$9$`, R`$3$`, R`$6$`], e: "1 + 6.", pt: 2 },
    { q: R`$V(X)=2$ : $V(3X+1)=$`, o: [R`$18$`, R`$7$`, R`$6$`, R`$19$`], e: R`$9\times2$.`, pt: 2 },
    { q: R`$X,Y$ indépendantes, $V(X)=V(Y)=1$ : $V(X-Y)=$`, o: [R`$2$`, R`$0$`, R`$1$`, R`$-2$`], e: "Les variances s'ajoutent.", pt: 3 },
    { q: R`Échantillon de taille $25$, $V(X)=9$ : $\sigma(M_{25})=$`, o: [R`$0{,}6$`, R`$0{,}36$`, R`$3$`, R`$1{,}8$`], e: R`$\frac{3}{5}$.`, pt: 3 },
    { q: R`Bienaymé-Tchebychev avec $V=4$, $\delta=4$ :`, o: [R`$P(|X-E|\geq4)\leq0{,}25$`, R`$P(|X-E|\geq4)\leq1$`, R`$P(|X-E|\geq4)\geq0{,}25$`, R`$P(|X-E|\geq4)=0{,}25$`], e: R`$\frac{4}{16}$.`, pt: 2 },
    { q: R`La loi des grands nombres concerne :`, o: ["la moyenne d'un grand échantillon", "un seul tirage", "la variance d'une somme", "les probabilités conditionnelles"], e: "Mₙ → E(X).", pt: 2 },
    { q: R`$S_n$ somme de $n$ Bernoulli($p$) indépendantes suit :`, o: [R`$\mathcal B(n,p)$`, R`Bernoulli($np$)`, R`$\mathcal B(p,n)$`, "aucune loi connue"], e: "Définition de la binomiale.", pt: 2 }
  ]
};
