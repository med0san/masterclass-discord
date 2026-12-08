const { R, L } = require("./_h");
module.exports = {
  title: "Loi binomiale",
  short: "Loi binomiale",
  tag: "Épreuve et schéma de Bernoulli, loi binomiale, calculs à la main et à la calculatrice, espérance, variance, seuil.",
  intro: "Répéter plusieurs fois la même expérience à deux issues (succès ou échec), de façon indépendante, et compter les succès : c'est la loi binomiale, un incontournable du bac. Tu vas apprendre à la reconnaître, à calculer des probabilités et à interpréter l'espérance.",
  goals: [
    "Reconnaître une épreuve et un schéma de Bernoulli.",
    "Justifier qu'une variable aléatoire suit une loi binomiale et donner ses paramètres.",
    R`Calculer $P(X=k)$, $P(X\leq k)$, $P(X\geq k)$ à la main et à la calculatrice.`,
    "Calculer et interpréter l'espérance, la variance, l'écart type.",
    "Déterminer un nombre minimal d'essais."
  ],
  prereq: [
    "Probabilités conditionnelles, indépendance, arbres (Première).",
    R`Coefficients binomiaux $\binom nk$ (dénombrement).`,
    "Variables aléatoires, espérance (Première)."
  ],
  parts: [["A", "Épreuves et schéma de Bernoulli"], ["B", "Calculer des probabilités"], ["C", "Espérance, variance, seuil"]],
  lab: null,
  lessons: [
    L("A", "Épreuve de Bernoulli : paramètre et espérance", "YfUL4U8xvwI", {
      idea: R`Une épreuve de Bernoulli n'a que deux issues : succès (probabilité $p$) ou échec ($1-p$). C'est la brique de base de tout le chapitre.`,
      ess: [
        R`**Épreuve de Bernoulli** : expérience à deux issues, succès $S$ de probabilité $p$ et échec $\overline S$ de probabilité $1-p$.`,
        R`La variable $X$ qui vaut $1$ en cas de succès et $0$ sinon suit la **loi de Bernoulli** de paramètre $p$.`,
        R`$E(X)=p$ et $V(X)=p(1-p)$.`
      ],
      f: [R`P(X=1)=p\quad P(X=0)=1-p`, R`E(X)=p\qquad V(X)=p(1-p)`],
      trap: R`Mal définir le « succès » : c'est l'issue qui nous intéresse, pas forcément un événement « positif ».`,
      ex: { q: R`On lance un dé ; succès : « obtenir 5 ou 6 ». Paramètre et espérance ?`, s: [R`$p=\frac26=\frac13$.`, R`$E(X)=\frac13$, $V(X)=\frac13\times\frac23=\frac29$.`] },
      qcm: [
        { q: R`Laquelle n'est pas une épreuve de Bernoulli ?`, o: ["noter le chiffre obtenu avec un dé", "pile ou face", "un tir réussi ou raté", "une pièce défectueuse ou non"], e: "Six issues possibles." },
        { q: R`$X$ suit une loi de Bernoulli de paramètre $0{,}3$ : $V(X)=$`, o: [R`$0{,}21$`, R`$0{,}3$`, R`$0{,}09$`, R`$0{,}7$`], e: R`$0{,}3\times0{,}7$.` }
      ],
      pb: { q: R`On lance un dé équilibré ; succès : « obtenir un 6 ». Calcule l'espérance de la variable de Bernoulli associée (fraction ou arrondi à $0{,}001$).`, a: [1 / 6], tol: 0.001, u: "",
        h: R`$E(X)=p$.`,
        s: [R`$p=\frac16$, donc $E(X)=\frac16\approx0{,}167$.`] },
      kw: "épreuve de Bernoulli paramètre espérance"
    }),
    L("A", "Justifier qu'une variable suit une loi binomiale", "3W0vrU844Hw", {
      idea: R`Répéter $n$ fois la **même** épreuve de Bernoulli, de façon **indépendante**, et compter les succès : on obtient une loi binomiale $\mathcal B(n,p)$.`,
      ess: [
        R`**Schéma de Bernoulli** : répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.`,
        R`$X$ = nombre de succès suit la **loi binomiale** $\mathcal B(n,p)$.`,
        R`Rédaction type : « on répète $n$ fois de façon indépendante une épreuve de Bernoulli de succès … de probabilité $p$ ; $X$ compte les succès, donc $X\sim\mathcal B(n,p)$ ».`,
        R`Tirages **avec remise** : indépendants. Sans remise dans une grande population : on assimile à des tirages avec remise.`
      ],
      f: [R`X\sim\mathcal B(n,p)`],
      trap: R`Oublier de justifier l'indépendance et l'identité des épreuves.`,
      ex: { q: R`On tire $5$ fois avec remise une boule dans une urne de $3$ rouges et $7$ noires. $X$ = nombre de rouges. Loi de $X$ ?`, s: [R`Chaque tirage : succès « rouge », $p=\frac3{10}$.`, R`$5$ tirages identiques et indépendants (avec remise).`, R`$X\sim\mathcal B(5\,;0{,}3)$.`] },
      qcm: [
        { q: R`On tire sans remise $3$ cartes parmi $5$. Le nombre d'as suit-il une loi binomiale ?`, o: ["non, les tirages ne sont pas indépendants", "oui", "oui si p = 1/2", "oui car n = 3"], e: "Sans remise sur une petite population." },
        { q: R`$X\sim\mathcal B(n,p)$ prend les valeurs :`, o: [R`$0,1,\dots,n$`, R`$1,\dots,n$`, R`$0$ et $1$`, R`$0,\dots,n-1$`], e: "De 0 à n succès." }
      ],
      pb: { q: R`On lance $10$ fois une pièce truquée telle que $P(\text{pile})=0{,}6$. $X$ compte les piles. Donne les paramètres $n$ puis $p$.`, a: [10, 0.6], ord: 1, u: "n ; p",
        h: "Nombre de répétitions, probabilité du succès.",
        s: [R`$10$ lancers identiques et indépendants, succès « pile » de probabilité $0{,}6$.`, R`$X\sim\mathcal B(10\,;0{,}6)$.`] },
      kw: "justifier loi binomiale schéma de Bernoulli indépendance"
    }),
    L("A", "Traduire une phrase en probabilité", "jHV1WNDDFYs", {
      idea: R`« Au moins », « au plus », « exactement », « plus de » : chaque phrase a sa traduction ; « au moins un » se calcule presque toujours par le contraire.`,
      ess: [
        R`« Exactement $k$ » : $P(X=k)$ ; « au plus $k$ » : $P(X\leq k)$ ; « au moins $k$ » : $P(X\geq k)$.`,
        R`« Plus de $k$ » : $P(X>k)=P(X\geq k+1)$ ; « moins de $k$ » : $P(X<k)=P(X\leq k-1)$.`,
        R`« Au moins un » : $P(X\geq1)=1-P(X=0)=1-(1-p)^n$.`
      ],
      f: [R`P(X\geq1)=1-(1-p)^n`, R`P(X\geq k)=1-P(X\leq k-1)`],
      trap: R`Traduire « au moins 3 » par $1-P(X\leq3)$ : c'est $1-P(X\leq2)$.`,
      ex: { q: R`$X\sim\mathcal B(4\,;0{,}5)$. Probabilité d'obtenir au moins un succès ?`, s: [R`$P(X\geq1)=1-P(X=0)=1-0{,}5^4$.`, R`$=1-0{,}0625=0{,}9375$.`] },
      qcm: [
        { q: R`« Strictement plus de 2 succès » s'écrit :`, o: [R`$P(X\geq3)$`, R`$P(X\geq2)$`, R`$P(X\leq2)$`, R`$P(X=3)$`], e: "X > 2 ⟺ X ≥ 3 (entiers)." },
        { q: R`$P(X\geq4)=$`, o: [R`$1-P(X\leq3)$`, R`$1-P(X\leq4)$`, R`$1-P(X=4)$`, R`$P(X\leq4)$`], e: "Événement contraire." }
      ],
      pb: { q: R`$X\sim\mathcal B(5\,;0{,}2)$. Calcule $P(X\geq1)$ (arrondi à $0{,}001$).`, a: [1 - Math.pow(0.8, 5)], tol: 0.001, u: "",
        h: R`$1-0{,}8^5$.`,
        s: [R`$P(X\geq1)=1-P(X=0)=1-0{,}8^5$.`, R`$=1-0{,}32768\approx0{,}672$.`] },
      kw: "au moins au plus exactement traduire"
    }),
    L("B", "Calculer une probabilité binomiale à la main", "GXWJjjGkubI", {
      idea: R`Pour $k$ succès : on choisit où sont les succès ($\binom nk$ façons), chaque chemin a la même probabilité $p^k(1-p)^{n-k}$.`,
      ess: [
        R`Si $X\sim\mathcal B(n,p)$, pour $k\in\{0,\dots,n\}$ : $P(X=k)=\dbinom nk p^k(1-p)^{n-k}$.`,
        R`$\binom nk$ compte les chemins de l'arbre à $k$ succès.`,
        R`Cas faciles : $P(X=0)=(1-p)^n$, $P(X=n)=p^n$.`
      ],
      f: [R`P(X=k)=\binom nk\,p^k\,(1-p)^{n-k}`],
      trap: R`Oublier le coefficient $\binom nk$ (on ne compterait qu'un seul chemin).`,
      ex: { q: R`$X\sim\mathcal B(3\,;0{,}4)$. Calculer $P(X=2)$.`, s: [R`$\binom32=3$.`, R`$P(X=2)=3\times0{,}4^2\times0{,}6=3\times0{,}16\times0{,}6=0{,}288$.`] },
      qcm: [
        { q: R`$X\sim\mathcal B(5\,;0{,}5)$ : $P(X=5)=$`, o: [R`$0{,}5^5$`, R`$5\times0{,}5^5$`, R`$0{,}5$`, R`$1$`], e: "Tous des succès." },
        { q: R`$X\sim\mathcal B(n,p)$ : $P(X=0)=$`, o: [R`$(1-p)^n$`, R`$p^n$`, R`$1-p^n$`, R`$0$`], e: "Que des échecs." }
      ],
      pb: { q: R`$X\sim\mathcal B(4\,;0{,}5)$. Calcule $P(X=2)$.`, a: [0.375], u: "",
        h: R`$\binom42=6$.`,
        s: [R`$P(X=2)=\binom42\times0{,}5^2\times0{,}5^2=6\times\frac1{16}$.`, R`$=0{,}375$.`] },
      kw: "formule loi binomiale k parmi n calcul"
    }),
    L("B", "Calculer une probabilité binomiale à la calculatrice", "AOezJY2he3Y", {
      idea: R`Pour de grandes valeurs de $n$, on laisse la calculatrice faire : une commande pour $P(X=k)$, une autre pour $P(X\leq k)$.`,
      ess: [
        R`$P(X=k)$ : **BinomFdp**$(n,p,k)$ (TI) ou **Binomiale Densité** (Casio), ou en Python : comb(n, k)*pow(p, k)*pow(1-p, n-k).`,
        R`$P(X\leq k)$ : **BinomFRép**$(n,p,k)$ (TI) ou **Binomiale Cumulée** (Casio).`,
        R`On arrondit à $10^{-3}$ en général, en écrivant le calcul effectué.`
      ],
      f: [R`P(X=k)\ \to\ \text{BinomFdp}\qquad P(X\leq k)\ \to\ \text{BinomFRép}`],
      trap: R`Confondre les deux commandes (probabilité ponctuelle et cumulée).`,
      ex: { q: R`$X\sim\mathcal B(8\,;0{,}25)$ : $P(X=3)$ ?`, s: [R`BinomFdp$(8\,;0{,}25\,;3)\approx0{,}208$.`] },
      qcm: [
        { q: R`Pour calculer $P(X\leq4)$ à la calculatrice, on utilise :`, o: ["la loi binomiale cumulée (FRép)", "la densité (Fdp)", "la loi normale", "aucune commande"], e: "Probabilité cumulée." },
        { q: R`BinomFdp$(10\,;0{,}5\,;10)$ vaut environ :`, o: [R`$0{,}001$`, R`$0{,}5$`, R`$1$`, R`$0{,}1$`], e: R`$0{,}5^{10}\approx0{,}00098$.` }
      ],
      pb: { q: R`$X\sim\mathcal B(20\,;0{,}3)$. Calcule $P(X=5)$ (arrondi à $0{,}001$).`, a: [0.1789], tol: 0.0011, u: "",
        h: R`BinomFdp$(20\,;0{,}3\,;5)$.`,
        s: [R`$P(X=5)=\binom{20}{5}0{,}3^5\times0{,}7^{15}\approx0{,}179$.`] },
      kw: "calculatrice binomFdp binomFRép"
    }),
    L("B", "Probabilité d'être inférieur à une valeur", "jpdQKJGaYMw", {
      idea: R`« Au plus $k$ » se calcule directement avec la fonction cumulée, ou en additionnant $P(X=0)+\dots+P(X=k)$.`,
      ess: [
        R`$P(X\leq k)=P(X=0)+P(X=1)+\dots+P(X=k)$.`,
        R`À la calculatrice : BinomFRép$(n,p,k)$.`,
        R`$P(X<k)=P(X\leq k-1)$ (car $X$ prend des valeurs entières).`
      ],
      f: [R`P(X\leq k)=\sum_{i=0}^{k}P(X=i)`],
      trap: R`Pour « strictement moins de $k$ », utiliser $P(X\leq k)$ au lieu de $P(X\leq k-1)$.`,
      ex: { q: R`$X\sim\mathcal B(15\,;0{,}4)$ : $P(X\leq5)$ ?`, s: [R`BinomFRép$(15\,;0{,}4\,;5)\approx0{,}403$.`] },
      qcm: [
        { q: R`$P(X<3)=$`, o: [R`$P(X\leq2)$`, R`$P(X\leq3)$`, R`$1-P(X\leq3)$`, R`$P(X=3)$`], e: "Valeurs entières." },
        { q: R`$P(X\leq n)$ pour $X\sim\mathcal B(n,p)$ vaut :`, o: [R`$1$`, R`$p^n$`, R`$0$`, R`$np$`], e: "Événement certain." }
      ],
      pb: { q: R`$X\sim\mathcal B(10\,;0{,}2)$. Calcule $P(X\leq2)$ (arrondi à $0{,}001$).`, a: [0.6778], tol: 0.0011, u: "",
        h: R`BinomFRép$(10\,;0{,}2\,;2)$.`,
        s: [R`$P(X\leq2)=P(X=0)+P(X=1)+P(X=2)\approx0{,}107+0{,}268+0{,}302$.`, R`$\approx0{,}678$.`] },
      kw: "au plus inférieur cumulée"
    }),
    L("B", "Probabilité d'être supérieur à une valeur", "jay3Ltir-D8", {
      idea: R`« Au moins $k$ », c'est le contraire de « au plus $k-1$ » : on passe par le complémentaire.`,
      ess: [
        R`$P(X\geq k)=1-P(X\leq k-1)$.`,
        R`$P(X>k)=1-P(X\leq k)$.`,
        R`Pour un intervalle : $P(a\leq X\leq b)=P(X\leq b)-P(X\leq a-1)$.`
      ],
      f: [R`P(X\geq k)=1-P(X\leq k-1)`, R`P(a\leq X\leq b)=P(X\leq b)-P(X\leq a-1)`],
      trap: R`Écrire $P(X\geq k)=1-P(X\leq k)$ : on enlèverait $P(X=k)$ à tort.`,
      ex: { q: R`$X\sim\mathcal B(30\,;0{,}1)$ : $P(X\geq2)$ ?`, s: [R`$P(X\geq2)=1-P(X\leq1)$.`, R`$\approx1-0{,}184=0{,}816$.`] },
      qcm: [
        { q: R`$P(2\leq X\leq5)=$`, o: [R`$P(X\leq5)-P(X\leq1)$`, R`$P(X\leq5)-P(X\leq2)$`, R`$P(X\leq5)+P(X\leq2)$`, R`$1-P(X\leq5)$`], e: "On enlève X ≤ 1." },
        { q: R`$P(X>3)=$`, o: [R`$1-P(X\leq3)$`, R`$1-P(X\leq2)$`, R`$P(X\geq3)$`, R`$1-P(X=3)$`], e: "X > 3 contraire de X ≤ 3." }
      ],
      pb: { q: R`$X\sim\mathcal B(10\,;0{,}2)$. Calcule $P(X\geq3)$ (arrondi à $0{,}001$).`, a: [0.3222], tol: 0.0011, u: "",
        h: R`$1-P(X\leq2)$.`,
        s: [R`$P(X\geq3)=1-P(X\leq2)\approx1-0{,}678$.`, R`$\approx0{,}322$.`] },
      kw: "au moins supérieur complémentaire"
    }),
    L("C", "Espérance d'une loi binomiale", "k2fSEFZjePk", {
      idea: R`En moyenne, sur $n$ essais avec une chance $p$ à chaque fois, on obtient $np$ succès.`,
      ess: [
        R`Si $X\sim\mathcal B(n,p)$ : $E(X)=np$.`,
        R`Interprétation : en répétant un grand nombre de fois l'expérience, le nombre moyen de succès est proche de $np$.`,
        R`Avec un gain par succès : $E(aX+b)=aE(X)+b$.`
      ],
      f: [R`E(X)=np`],
      trap: R`Croire que $E(X)$ est forcément une valeur prise par $X$ : $E(X)=2{,}5$ est possible.`,
      ex: { q: R`Un QCM de $20$ questions à $4$ réponses, répondu au hasard. Nombre moyen de bonnes réponses ?`, s: [R`$X\sim\mathcal B(20\,;0{,}25)$.`, R`$E(X)=20\times0{,}25=5$.`] },
      qcm: [
        { q: R`$X\sim\mathcal B(40\,;0{,}05)$ : $E(X)=$`, o: [R`$2$`, R`$0{,}05$`, R`$40$`, R`$1{,}9$`], e: R`$40\times0{,}05$.` },
        { q: R`Chaque succès rapporte $3$ € ; $X\sim\mathcal B(10\,;0{,}5)$. Gain moyen :`, o: [R`$15$ €`, R`$5$ €`, R`$30$ €`, R`$1{,}5$ €`], e: R`$3\times5$.` }
      ],
      pb: { q: R`$X\sim\mathcal B(50\,;0{,}12)$. Calcule $E(X)$.`, a: [6], u: "",
        h: R`$E(X)=np$.`,
        s: [R`$E(X)=50\times0{,}12=6$.`] },
      kw: "espérance loi binomiale np"
    }),
    L("C", "Variance et écart type d'une loi binomiale", "dC-yXFdMvoI", {
      idea: R`La variance mesure la dispersion autour de la moyenne $np$ ; elle vaut $np(1-p)$, et l'écart type est sa racine.`,
      ess: [
        R`Si $X\sim\mathcal B(n,p)$ : $V(X)=np(1-p)$ et $\sigma(X)=\sqrt{np(1-p)}$.`,
        R`Plus l'écart type est petit (relativement à $n$), plus les résultats sont concentrés autour de $np$.`,
        R`$V(aX+b)=a^2V(X)$.`
      ],
      f: [R`V(X)=np(1-p)\qquad\sigma(X)=\sqrt{np(1-p)}`],
      trap: R`Oublier la racine carrée pour l'écart type.`,
      ex: { q: R`$X\sim\mathcal B(25\,;0{,}2)$ : variance et écart type.`, s: [R`$V(X)=25\times0{,}2\times0{,}8=4$.`, R`$\sigma(X)=2$.`] },
      qcm: [
        { q: R`Pour $n$ fixé, $V(X)$ est maximale pour :`, o: [R`$p=0{,}5$`, R`$p=1$`, R`$p=0$`, R`$p=0{,}1$`], e: R`$p(1-p)$ maximal en $\frac12$.` },
        { q: R`$V(2X)=$`, o: [R`$4V(X)$`, R`$2V(X)$`, R`$V(X)$`, R`$\sqrt2V(X)$`], e: R`$a^2V$.` }
      ],
      pb: { q: R`$X\sim\mathcal B(100\,;0{,}3)$. Calcule $V(X)$.`, a: [21], u: "",
        h: R`$np(1-p)$.`,
        s: [R`$V(X)=100\times0{,}3\times0{,}7=21$.`, R`(Écart type $\sqrt{21}\approx4{,}58$.)`] },
      kw: "variance écart type loi binomiale"
    }),
    L("C", "Nombre minimal d'essais", "2gwHLp4G9hc", {
      idea: R`Combien de fois faut-il jouer pour avoir au moins $99\,\%$ de chances de gagner au moins une fois ? On résout une inéquation avec $\ln$.`,
      ess: [
        R`$P(X\geq1)=1-(1-p)^n\geq s$ $\iff(1-p)^n\leq1-s$.`,
        R`On applique $\ln$ : $n\ln(1-p)\leq\ln(1-s)$, puis on divise par $\ln(1-p)<0$ : **le sens change**.`,
        R`$n\geq\dfrac{\ln(1-s)}{\ln(1-p)}$ : on prend le premier entier.`,
        R`On peut aussi tester les valeurs à la calculatrice (tableau de valeurs).`
      ],
      f: [R`1-(1-p)^n\geq s\iff n\geq\dfrac{\ln(1-s)}{\ln(1-p)}`],
      trap: R`Ne pas changer le sens de l'inégalité en divisant par un logarithme négatif.`,
      ex: { q: R`$p=0{,}05$. Nombre minimal d'essais pour $P(X\geq1)\geq0{,}9$ ?`, s: [R`$0{,}95^n\leq0{,}1\iff n\geq\dfrac{\ln0{,}1}{\ln0{,}95}\approx44{,}9$.`, R`$n=45$.`] },
      qcm: [
        { q: R`Pour résoudre $0{,}8^n\leq0{,}01$, on obtient :`, o: [R`$n\geq\dfrac{\ln0{,}01}{\ln0{,}8}$`, R`$n\leq\dfrac{\ln0{,}01}{\ln0{,}8}$`, R`$n\geq\dfrac{0{,}01}{0{,}8}$`, R`$n\geq\ln0{,}01-\ln0{,}8$`], e: "Division par un négatif." },
        { q: R`Plus $p$ est petit, le nombre minimal d'essais est :`, o: ["plus grand", "plus petit", "le même", "nul"], e: "Il faut plus d'essais." }
      ],
      pb: { q: R`Chaque ticket gagne avec probabilité $0{,}1$, de façon indépendante. Combien de tickets faut-il au minimum acheter pour avoir au moins $99\,\%$ de chances d'en avoir au moins un gagnant ?`, a: [44], u: "tickets",
        h: R`$1-0{,}9^n\geq0{,}99$.`,
        s: [R`$1-0{,}9^n\geq0{,}99\iff0{,}9^n\leq0{,}01$.`, R`$n\geq\dfrac{\ln0{,}01}{\ln0{,}9}\approx43{,}7$.`, R`Il faut $44$ tickets.`] },
      kw: "nombre minimal essais seuil au moins un"
    })
  ],
  fiche: [
    { t: "Reconnaître", items: [R`Épreuve de Bernoulli : 2 issues, succès de probabilité $p$.`, R`Schéma : $n$ épreuves identiques et **indépendantes** ; $X$ = nombre de succès $\sim\mathcal B(n,p)$.`] },
    { t: "Probabilités", f: [R`P(X=k)=\binom nkp^k(1-p)^{n-k}`, R`P(X\geq k)=1-P(X\leq k-1)`, R`P(X\geq1)=1-(1-p)^n`], items: [R`Calculatrice : Fdp pour $=k$, FRép pour $\leq k$.`], trap: R`« Au moins 3 » : $1-P(X\leq2)$.` },
    { t: "Paramètres", f: [R`E(X)=np\qquad V(X)=np(1-p)\qquad\sigma=\sqrt{np(1-p)}`] },
    { t: "Seuil", items: [R`$(1-p)^n\leq1-s\iff n\geq\frac{\ln(1-s)}{\ln(1-p)}$ (sens changé).`] }
  ],
  ds: [
    { q: R`$X\sim\mathcal B(6\,;0{,}5)$ : $P(X=0)=$`, o: [R`$\frac{1}{64}$`, R`$0$`, R`$\frac12$`, R`$\frac16$`], e: R`$0{,}5^6$.`, pt: 2 },
    { q: R`$X\sim\mathcal B(3\,;0{,}5)$ : $P(X=1)=$`, o: [R`$0{,}375$`, R`$0{,}125$`, R`$0{,}5$`, R`$0{,}25$`], e: R`$3\times0{,}5^3$.`, pt: 3 },
    { q: R`$E(X)$ pour $X\sim\mathcal B(30\,;0{,}2)$ :`, o: [R`$6$`, R`$0{,}2$`, R`$4{,}8$`, R`$30$`], e: "np.", pt: 2 },
    { q: R`$V(X)$ pour $X\sim\mathcal B(30\,;0{,}2)$ :`, o: [R`$4{,}8$`, R`$6$`, R`$0{,}16$`, R`$24$`], e: R`$30\times0{,}2\times0{,}8$.`, pt: 2 },
    { q: R`« Au moins 2 succès » :`, o: [R`$1-P(X\leq1)$`, R`$1-P(X\leq2)$`, R`$P(X\leq2)$`, R`$P(X=2)$`], e: "Complémentaire.", pt: 2 },
    { q: R`Tirages sans remise de $2$ boules parmi $4$ : loi binomiale ?`, o: ["non", "oui", "oui si p = 0,5", "toujours"], e: "Pas d'indépendance.", pt: 2 },
    { q: R`$P(X\geq1)$ pour $X\sim\mathcal B(10\,;0{,}1)$ :`, o: [R`$1-0{,}9^{10}$`, R`$0{,}1^{10}$`, R`$1-0{,}1^{10}$`, R`$0{,}9^{10}$`], e: "Au moins un.", pt: 3 },
    { q: R`Plus petit $n$ tel que $0{,}5^n\leq0{,}01$ :`, o: [R`$7$`, R`$6$`, R`$100$`, R`$50$`], e: R`$\frac{\ln0{,}01}{\ln0{,}5}\approx6{,}6$.`, pt: 3 }
  ]
};
