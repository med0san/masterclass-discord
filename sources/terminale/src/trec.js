const { R, L } = require("./_h");
module.exports = {
  title: "Raisonnement par récurrence",
  short: "Récurrence",
  tag: "Initialisation, hérédité, conclusion : suites bornées, monotones, formules explicites, inégalités.",
  intro: "La récurrence est l'outil de démonstration de la Terminale : on prouve qu'une propriété est vraie pour tous les entiers, comme une file de dominos qui tombent l'un après l'autre. Tu vas apprendre à la rédiger proprement, puis à l'utiliser sur les suites et les fonctions.",
  goals: [
    "Rédiger une récurrence complète : initialisation, hérédité, conclusion.",
    R`Écrire correctement une propriété au rang $n+1$.`,
    "Démontrer qu'une suite est bornée, de signe constant ou monotone.",
    "Démontrer une formule explicite, une égalité ou une inégalité.",
    "Utiliser une fonction croissante dans l'hérédité."
  ],
  prereq: [
    R`Suites définies par $u_{n+1}=f(u_n)$ : calculer les premiers termes.`,
    "Manipuler les inégalités (multiplier par un nombre positif ou négatif).",
    "Dériver une fonction et étudier ses variations (Première)."
  ],
  parts: [["A", "Le principe de récurrence"], ["B", "Récurrence et suites"], ["C", "Égalités, inégalités et fonctions"]],
  lab: null,
  lessons: [
    L("A", "Comprendre et rédiger le raisonnement par récurrence", "XvBQdCWQQmc", {
      idea: "Si le premier domino tombe, et si chaque domino qui tombe fait tomber le suivant, alors tous les dominos tombent.",
      ess: [
        R`On veut démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n\geq n_0$.`,
        R`**Initialisation** : on vérifie que $P(n_0)$ est vraie.`,
        R`**Hérédité** : on fixe un entier $n\geq n_0$, on suppose $P(n)$ vraie (c'est l'hypothèse de récurrence) et on démontre que $P(n+1)$ est vraie.`,
        R`**Conclusion** : par récurrence, $P(n)$ est vraie pour tout entier $n\geq n_0$.`
      ],
      f: [R`P(n_0)\ \text{vraie}\quad\text{et}\quad P(n)\Rightarrow P(n+1)`, R`\Longrightarrow\ P(n)\ \text{vraie pour tout } n\geq n_0`],
      trap: R`L'initialisation n'est pas une formalité : la propriété « $2^n$ est un multiple de $3$ » est héréditaire (si $2^n=3k$ alors $2^{n+1}=3\times 2k$), mais elle n'est vraie pour aucun $n$.`,
      ex: { q: R`Montrer que pour tout entier naturel $n$, $4^n-1$ est divisible par $3$.`, s: [
        R`Soit $P(n)$ : « $4^n-1$ est divisible par $3$ ».`,
        R`Initialisation : $4^0-1=0=3\times 0$, donc $P(0)$ est vraie.`,
        R`Hérédité : on suppose $4^n-1=3k$ avec $k$ entier, donc $4^n=3k+1$.`,
        R`Alors $4^{n+1}-1=4\times 4^n-1=4(3k+1)-1=12k+3=3(4k+1)$ : c'est un multiple de $3$, donc $P(n+1)$ est vraie.`,
        R`Conclusion : par récurrence, $4^n-1$ est divisible par $3$ pour tout $n\in\mathbb N$.`
      ] },
      qcm: [
        { q: "Dans une démonstration par récurrence, l'hypothèse de récurrence consiste à :", o: [R`supposer $P(n)$ vraie pour un entier $n\geq n_0$ fixé`, R`supposer $P(n)$ vraie pour tout entier $n$`, R`vérifier que $P(n_0)$ est vraie`, R`démontrer $P(n+1)$ pour tout $n$`], e: R`On fixe un $n$ et on suppose $P(n)$ vraie pour ce $n$ seulement : supposer « pour tout $n$ » reviendrait à admettre ce qu'on veut démontrer.` },
        { q: R`La propriété « $2^n$ est un multiple de $3$ » est héréditaire. Est-elle vraie pour tout $n$ ?`, o: ["Non : l'initialisation n'est vérifiée pour aucun entier", "Oui, puisqu'elle est héréditaire", R`Oui, à partir de $n=3$`, "On ne peut pas savoir"], e: R`$2^0=1$, $2^1=2$, $2^2=4$… ne sont pas des multiples de $3$. Sans initialisation, l'hérédité ne prouve rien.` }
      ],
      pb: { q: R`On veut montrer par récurrence que $7^n-1$ est divisible par $6$. Dans l'hérédité, on suppose $7^n-1=6k$. Écris $7^{n+1}-1$ sous la forme $6(ak+b)$ et donne $a$ puis $b$.`, a: [7, 1], ord: 1, u: "a ; b",
        h: R`$7^n=6k+1$, et $7^{n+1}=7\times 7^n$.`,
        s: [R`D'après l'hypothèse de récurrence, $7^n=6k+1$.`, R`$7^{n+1}-1=7\times 7^n-1=7(6k+1)-1=42k+6$.`, R`$42k+6=6(7k+1)$ : $a=7$ et $b=1$, et $7^{n+1}-1$ est bien divisible par $6$.`] },
      kw: "récurrence initialisation hérédité conclusion dominos"
    }),
    L("A", "Écrire une propriété au rang n+1", "XzRngm64izw", {
      idea: R`Avant de démarrer l'hérédité, écris $P(n+1)$ : c'est l'arrivée de ton calcul. Il suffit de remplacer chaque $n$ par $(n+1)$.`,
      ess: [
        R`Pour écrire $P(n+1)$, on remplace **chaque** $n$ de l'énoncé par $(n+1)$, avec des parenthèses.`,
        R`Exemple : si $P(n)$ est « $u_n=2n+1$ », alors $P(n+1)$ est « $u_{n+1}=2(n+1)+1=2n+3$ ».`,
        R`Exemple : si $P(n)$ est « $2^n\geq n+1$ », alors $P(n+1)$ est « $2^{n+1}\geq n+2$ ».`,
        R`On simplifie l'écriture obtenue : c'est la forme qu'on cherche à atteindre dans l'hérédité.`
      ],
      f: [R`n\ \longrightarrow\ (n+1)`, R`(n+1)^2=n^2+2n+1`],
      trap: R`Remplacer $n$ par $n+1$ « à moitié » : au rang $n+1$, $n^2$ devient $(n+1)^2=n^2+2n+1$, et non $n^2+1$.`,
      ex: { q: R`Écrire $P(n+1)$ lorsque $P(n)$ est : « $u_n=\dfrac{3n-1}{n+2}$ ».`, s: [
        R`On remplace chaque $n$ par $(n+1)$ : $u_{n+1}=\dfrac{3(n+1)-1}{(n+1)+2}$.`,
        R`On simplifie : $u_{n+1}=\dfrac{3n+2}{n+3}$.`,
        R`C'est cette égalité qu'il faudra obtenir à la fin de l'hérédité.`
      ] },
      qcm: [
        { q: R`$P(n)$ : « $3^n\geq 2n+1$ ». Quelle est la propriété $P(n+1)$ ?`, o: [R`$3^{n+1}\geq 2n+3$`, R`$3^{n+1}\geq 2n+2$`, R`$3^n+1\geq 2n+2$`, R`$3^{n+1}\geq 2n+1$`], e: R`$2(n+1)+1=2n+3$, et $3^n$ devient $3^{n+1}$.` },
        { q: R`$P(n)$ : « $1+2+\dots+n=\dfrac{n(n+1)}{2}$ ». Quelle est $P(n+1)$ ?`, o: [R`$1+2+\dots+(n+1)=\dfrac{(n+1)(n+2)}{2}$`, R`$1+2+\dots+n+1=\dfrac{n(n+1)}{2}+1$`, R`$1+2+\dots+(n+1)=\dfrac{(n+1)n}{2}$`, R`$1+2+\dots+(n+1)=\dfrac{n(n+2)}{2}$`], e: R`Chaque $n$ devient $(n+1)$ : $\dfrac{(n+1)\big((n+1)+1\big)}{2}=\dfrac{(n+1)(n+2)}{2}$.` }
      ],
      pb: { q: R`$P(n)$ : « $u_n=\dfrac{2n+5}{n+1}$ ». Au rang $n+1$, on obtient $u_{n+1}=\dfrac{an+b}{n+c}$. Donne $a$, $b$ puis $c$.`, a: [2, 7, 2], ord: 1, u: "a ; b ; c",
        h: R`Remplace $n$ par $(n+1)$ au numérateur et au dénominateur.`,
        s: [R`$u_{n+1}=\dfrac{2(n+1)+5}{(n+1)+1}$.`, R`$u_{n+1}=\dfrac{2n+7}{n+2}$.`, R`Donc $a=2$, $b=7$ et $c=2$.`] },
      kw: "rang n+1 écrire propriété"
    }),
    L("B", "Montrer par récurrence qu'une suite est majorée ou minorée", "9MN73QZP_cA", {
      idea: R`On part de l'hypothèse $u_n\leq M$ et on « reconstruit » $u_{n+1}$ par des opérations qui respectent l'ordre.`,
      ess: [
        R`On pose $P(n)$ : « $u_n\leq M$ » (ou « $m\leq u_n\leq M$ » pour un encadrement).`,
        R`Dans l'hérédité, on part de $u_n\leq M$ et on applique, étape par étape, les opérations qui donnent $u_{n+1}$.`,
        R`Ajouter un nombre ou multiplier par un nombre **positif** conserve le sens de l'inégalité ; multiplier par un nombre **négatif** l'inverse.`,
        R`Si $u_{n+1}=f(u_n)$ avec $f$ **croissante** sur un intervalle $I$, alors $a\leq u_n\leq b$ donne $f(a)\leq u_{n+1}\leq f(b)$.`
      ],
      f: [R`a\leq u_n\leq b\ \Rightarrow\ f(a)\leq f(u_n)\leq f(b)\quad(f\ \text{croissante})`],
      trap: R`Multiplier par un nombre négatif sans changer le sens : si $u_n\leq 4$, alors $-2u_n\geq -8$.`,
      ex: { q: R`$u_0=0$ et $u_{n+1}=0{,}5\,u_n+3$. Montrer que $u_n\leq 6$ pour tout $n\in\mathbb N$.`, s: [
        R`$P(n)$ : « $u_n\leq 6$ ». Initialisation : $u_0=0\leq 6$.`,
        R`Hérédité : on suppose $u_n\leq 6$. En multipliant par $0{,}5>0$ : $0{,}5\,u_n\leq 3$.`,
        R`En ajoutant $3$ : $0{,}5\,u_n+3\leq 6$, c'est-à-dire $u_{n+1}\leq 6$.`,
        R`Conclusion : pour tout $n$, $u_n\leq 6$ ; la suite est majorée par $6$.`
      ] },
      qcm: [
        { q: R`On sait que $u_n\leq 4$. Que peut-on dire de $-2u_n+1$ ?`, o: [R`$-2u_n+1\geq -7$`, R`$-2u_n+1\leq -7$`, R`$-2u_n+1\leq 9$`, R`$-2u_n+1\geq 9$`], e: R`Multiplier par $-2<0$ change le sens : $-2u_n\geq -8$, puis $-2u_n+1\geq -7$.` },
        { q: R`$u_0=1$ et $u_{n+1}=\sqrt{u_n+6}$. Pour montrer que $0\leq u_n\leq 3$, l'argument clé de l'hérédité est :`, o: [R`la fonction $x\mapsto\sqrt{x+6}$ est croissante sur $[-6\,;+\infty[$`, "une racine carrée est toujours positive", R`$u_n$ est un nombre entier`, R`$\sqrt9=3$, sans autre argument`], e: R`$f$ croissante donne $f(0)\leq f(u_n)\leq f(3)$, soit $\sqrt6\leq u_{n+1}\leq 3$, donc $0\leq u_{n+1}\leq 3$.` }
      ],
      pb: { q: R`$u_0=2$ et $u_{n+1}=\dfrac13u_n+4$. On veut montrer $u_n\leq M$ par récurrence, avec le nombre $M$ qui vérifie $\dfrac13M+4=M$. Calcule $M$.`, a: [6], u: "M",
        h: R`Résous l'équation $\dfrac13M+4=M$.`,
        s: [R`$\dfrac13M+4=M\iff 4=\dfrac23M\iff M=6$.`, R`Initialisation : $u_0=2\leq 6$.`, R`Hérédité : $u_n\leq 6\Rightarrow \dfrac13u_n\leq 2\Rightarrow \dfrac13u_n+4\leq 6$, soit $u_{n+1}\leq 6$.`, R`Donc $M=6$ convient.`] },
      kw: "majorée minorée bornée encadrement"
    }),
    L("B", "Montrer par récurrence qu'une suite est positive ou négative", "TeRTbJxu25A", {
      idea: "Le signe se transmet d'un terme au suivant si chaque opération de la formule de récurrence garde le signe.",
      ess: [
        R`On pose $P(n)$ : « $u_n>0$ » (ou $u_n\geq 0$, ou $u_n<0$).`,
        R`Somme et produit de nombres positifs sont positifs ; un quotient de deux nombres strictement positifs est strictement positif.`,
        R`Une racine carrée, un carré, une exponentielle sont positifs : on le dit en une phrase.`,
        R`Savoir que $u_n>0$ sert souvent à justifier qu'un dénominateur ne s'annule pas.`
      ],
      f: [R`u_n>0\ \Rightarrow\ \dfrac{3u_n}{u_n+1}>0`],
      trap: R`Écrire « $u_{n+1}>0$ car $u_n>0$ » sans montrer comment : il faut détailler le signe du numérateur et du dénominateur.`,
      ex: { q: R`$u_0=2$ et $u_{n+1}=\dfrac{3u_n}{u_n+1}$. Montrer que $u_n>0$ pour tout $n$.`, s: [
        R`$P(n)$ : « $u_n>0$ ». Initialisation : $u_0=2>0$.`,
        R`Hérédité : on suppose $u_n>0$. Alors $3u_n>0$ et $u_n+1>1>0$.`,
        R`Un quotient de deux nombres strictement positifs est strictement positif : $u_{n+1}>0$.`,
        R`Conclusion : $u_n>0$ pour tout $n\in\mathbb N$ (et la suite est bien définie).`
      ] },
      qcm: [
        { q: R`$u_0=1$ et $u_{n+1}=u_n^2+\mathrm e^{-n}$. Pour l'hérédité de « $u_n>0$ », l'argument est :`, o: [R`$u_n^2\geq 0$ et $\mathrm e^{-n}>0$, donc la somme est strictement positive`, R`$u_n^2>u_n$`, R`$\mathrm e^{-n}$ tend vers $0$`, R`$u_n$ est croissante`], e: R`Un carré est positif et une exponentielle strictement positive : la somme est strictement positive.` },
        { q: R`$u_0=-1$ et $u_{n+1}=\dfrac{u_n}{2}$. Que peut-on montrer par récurrence ?`, o: [R`$u_n<0$ pour tout $n$`, R`$u_n>0$ pour tout $n$`, R`$u_n=0$ à partir d'un certain rang`, R`$u_n\leq -1$ pour tout $n$`], e: R`$u_0<0$, et si $u_n<0$ alors $\dfrac{u_n}{2}<0$. (Elle n'est pas $\leq -1$ : $u_1=-0{,}5$.)` }
      ],
      pb: { q: R`$u_0=5$ et $u_{n+1}=\dfrac{u_n}{2u_n+1}$. On admet que $u_n>0$ pour tout $n$ (le dénominateur ne s'annule donc jamais). Calcule $u_2$.`, a: [5 / 21], u: "u₂",
        h: R`Calcule d'abord $u_1=\dfrac{5}{11}$.`,
        s: [R`$u_1=\dfrac{5}{2\times5+1}=\dfrac{5}{11}$.`, R`$u_2=\dfrac{5/11}{2\times\frac{5}{11}+1}=\dfrac{5/11}{21/11}=\dfrac{5}{21}$.`, R`$u_2=\dfrac{5}{21}>0$, cohérent avec la propriété.`] },
      kw: "positive négative signe suite"
    }),
    L("B", "Montrer par récurrence qu'une suite est croissante ou décroissante", "U6xLEFED-Ps", {
      idea: R`On démontre « $u_n\leq u_{n+1}$ » pour tout $n$ : une fonction croissante appliquée des deux côtés garde l'ordre, et décale tout d'un rang.`,
      ess: [
        R`Pour la croissance, on pose $P(n)$ : « $u_n\leq u_{n+1}$ ».`,
        R`Initialisation : on calcule $u_1$ et on compare avec $u_0$.`,
        R`Hérédité avec $u_{n+1}=f(u_n)$ et $f$ croissante : $u_n\leq u_{n+1}\Rightarrow f(u_n)\leq f(u_{n+1})$, c'est-à-dire $u_{n+1}\leq u_{n+2}$.`,
        R`Pour la décroissance, même chose avec « $u_{n+1}\leq u_n$ ».`
      ],
      f: [R`u_n\leq u_{n+1}\ \Rightarrow\ f(u_n)\leq f(u_{n+1})\iff u_{n+1}\leq u_{n+2}`],
      trap: R`Croire que « $f$ croissante » rend la suite croissante : avec $f$ croissante, la suite est monotone, mais son sens dépend de la comparaison de $u_0$ et $u_1$.`,
      ex: { q: R`$u_0=1$ et $u_{n+1}=\sqrt{2u_n+3}$. Montrer que $(u_n)$ est croissante.`, s: [
        R`$f(x)=\sqrt{2x+3}$ est croissante sur $[-1{,}5\,;+\infty[$ (composée de $x\mapsto 2x+3$ croissante et de la racine croissante).`,
        R`Initialisation : $u_1=\sqrt5\approx 2{,}24\geq 1=u_0$.`,
        R`Hérédité : si $u_n\leq u_{n+1}$ (deux nombres de $[-1{,}5\,;+\infty[$), alors $f(u_n)\leq f(u_{n+1})$, soit $u_{n+1}\leq u_{n+2}$.`,
        R`Conclusion : $u_n\leq u_{n+1}$ pour tout $n$ : la suite est croissante.`
      ] },
      qcm: [
        { q: R`$u_{n+1}=f(u_n)$ avec $f$ croissante, $u_0=5$ et $u_1=3$. Alors la suite $(u_n)$ est :`, o: ["décroissante", "croissante", "constante", "ni croissante ni décroissante"], e: R`$u_1\leq u_0$ et $f$ croissante : par récurrence, $u_{n+1}\leq u_n$ pour tout $n$.` },
        { q: R`Pour démontrer qu'une suite est croissante, quelle propriété $P(n)$ choisir ?`, o: [R`« $u_n\leq u_{n+1}$ »`, R`« $u_n\geq 0$ »`, R`« $u_{n+1}=f(u_n)$ »`, R`« $u_n\leq u_0$ »`], e: R`Une suite est croissante si $u_n\leq u_{n+1}$ pour tout $n$.` }
      ],
      pb: { q: R`$u_0=1$ et $u_{n+1}=\sqrt{2u_n+3}$. La suite est croissante et majorée par $3$. Calcule $u_2$ (arrondi à $0{,}01$).`, a: [2.73], tol: 0.006, u: "u₂",
        h: R`$u_1=\sqrt5$, puis $u_2=\sqrt{2\sqrt5+3}$.`,
        s: [R`$u_1=\sqrt{2\times1+3}=\sqrt5\approx2{,}236$.`, R`$u_2=\sqrt{2\sqrt5+3}\approx\sqrt{7{,}472}\approx 2{,}73$.`, R`On a bien $u_0\leq u_1\leq u_2\leq 3$.`] },
      kw: "croissante décroissante monotone sens de variation"
    }),
    L("B", "Démontrer l'expression explicite d'une suite", "BsF5ReQC9pY", {
      idea: "On devine une formule en calculant les premiers termes, puis la récurrence la prouve pour tous les rangs.",
      ess: [
        R`On calcule $u_0$, $u_1$, $u_2$, $u_3$ et on **conjecture** une formule $u_n=g(n)$.`,
        R`On pose $P(n)$ : « $u_n=g(n)$ ». Initialisation : $u_0=g(0)$.`,
        R`Hérédité : on part de la relation de récurrence, on remplace $u_n$ par $g(n)$ et on simplifie jusqu'à obtenir $g(n+1)$.`,
        R`La formule explicite permet ensuite de calculer directement n'importe quel terme.`
      ],
      f: [R`u_{n+1}=2u_n+1,\ u_0=1\ \Rightarrow\ u_n=2^{n+1}-1`],
      trap: R`S'arrêter à la conjecture : quelques termes ne prouvent rien, seule la récurrence démontre la formule.`,
      ex: { q: R`$u_0=1$ et $u_{n+1}=2u_n+1$. Montrer que $u_n=2^{n+1}-1$ pour tout $n$.`, s: [
        R`Initialisation : $2^{0+1}-1=1=u_0$.`,
        R`Hérédité : on suppose $u_n=2^{n+1}-1$.`,
        R`$u_{n+1}=2u_n+1=2(2^{n+1}-1)+1=2^{n+2}-2+1=2^{n+2}-1$.`,
        R`C'est la formule au rang $n+1$. Conclusion : $u_n=2^{n+1}-1$ pour tout $n$.`
      ] },
      qcm: [
        { q: R`$u_0=3$ et $u_{n+1}=u_n+4$. Quelle formule explicite démontre-t-on par récurrence ?`, o: [R`$u_n=3+4n$`, R`$u_n=4+3n$`, R`$u_n=3\times4^n$`, R`$u_n=4n$`], e: R`On ajoute $4$ à chaque rang : $u_n=3+4n$ (suite arithmétique).` },
        { q: R`Dans l'hérédité de « $u_n=3\times2^n$ » pour $u_{n+1}=2u_n$, on écrit :`, o: [R`$u_{n+1}=2\times3\times2^n=3\times2^{n+1}$`, R`$u_{n+1}=3\times2^n+1$`, R`$u_{n+1}=6^{n+1}$`, R`$u_{n+1}=3\times2^{n}\times(n+1)$`], e: R`On remplace $u_n$ par l'hypothèse de récurrence : $2\times3\times2^n=3\times2^{n+1}$.` }
      ],
      pb: { q: R`$u_0=2$ et $u_{n+1}=u_n+2n+3$. Calcule $u_1$, $u_2$, $u_3$, conjecture $u_n=n^2+bn+c$ (que l'on démontrerait par récurrence), puis donne $u_{10}$.`, a: [122], u: "u₁₀",
        h: R`$u_1=5$, $u_2=10$, $u_3=17$ : compare avec $n^2$.`,
        s: [R`$u_1=2+3=5$, $u_2=5+5=10$, $u_3=10+7=17$.`, R`On remarque $u_n=n^2+2n+2$ ($2$, $5$, $10$, $17$).`, R`Hérédité : $u_{n+1}=n^2+2n+2+2n+3=n^2+4n+5=(n+1)^2+2(n+1)+2$.`, R`$u_{10}=100+20+2=122$.`] },
      kw: "formule explicite conjecture expression"
    }),
    L("C", "Démontrer par récurrence une inégalité", "M4cABnXrGVY", {
      idea: "Dans l'hérédité d'une inégalité, on utilise l'hypothèse puis on « perd un peu » pour retomber sur ce qu'on veut.",
      ess: [
        R`On pose $P(n)$ : l'inégalité au rang $n$, et on écrit $P(n+1)$ pour savoir où aller.`,
        R`Hérédité : on fait apparaître le terme du rang $n$ dans le rang $n+1$ (par exemple $3^{n+1}=3\times3^n$), puis on utilise l'hypothèse.`,
        R`On termine par une comparaison simple (souvent « $6n\geq 2n$ car $n\geq0$ »).`,
        R`Résultat classique (inégalité de Bernoulli) : pour $a>0$, $(1+a)^n\geq 1+na$.`
      ],
      f: [R`(1+a)^n\geq 1+na\quad(a>0,\ n\in\mathbb N)`],
      trap: R`Démarrer de $P(n+1)$ et « remonter » : on doit partir de l'hypothèse $P(n)$ et arriver à $P(n+1)$.`,
      ex: { q: R`Montrer que pour tout $n\in\mathbb N$, $3^n\geq 1+2n$.`, s: [
        R`Initialisation : $3^0=1\geq 1+0$.`,
        R`Hérédité : on suppose $3^n\geq 1+2n$. Alors $3^{n+1}=3\times3^n\geq 3(1+2n)=3+6n$.`,
        R`Or $3+6n\geq 3+2n=1+2(n+1)$ car $6n\geq 2n$ pour $n\geq 0$.`,
        R`Donc $3^{n+1}\geq 1+2(n+1)$. Conclusion : l'inégalité est vraie pour tout $n$.`
      ] },
      qcm: [
        { q: R`Avec l'inégalité de Bernoulli pour $a=0{,}1$, on obtient pour $n=30$ :`, o: [R`$1{,}1^{30}\geq 4$`, R`$1{,}1^{30}\leq 4$`, R`$1{,}1^{30}\geq 31$`, R`$1{,}1^{30}=4$`], e: R`$(1+0{,}1)^{30}\geq 1+30\times0{,}1=4$.` },
        { q: R`Dans l'hérédité de « $2^n\geq n+1$ », on écrit $2^{n+1}=2\times2^n\geq 2(n+1)$. Pour conclure, il reste à voir que :`, o: [R`$2n+2\geq n+2$`, R`$2n+2\leq n+2$`, R`$2^n\geq 1$`, R`$n+1\geq 0$`], e: R`$2n+2\geq n+2$ car $n\geq 0$ : donc $2^{n+1}\geq (n+1)+1$.` }
      ],
      pb: { q: R`Quel est le plus petit entier $n_0$ tel que $2^n\geq n^2$ pour **tout** entier $n\geq n_0$ ? (Teste les premiers entiers, l'hérédité marche à partir de $3$.)`, a: [4], u: "n₀",
        h: R`Compare $2^n$ et $n^2$ pour $n=2,3,4,5$.`,
        s: [R`$n=2$ : $4\geq4$ ; $n=3$ : $8<9$ (faux) ; $n=4$ : $16\geq16$ ; $n=5$ : $32\geq25$.`, R`Hérédité pour $n\geq3$ : $2^{n+1}=2\times2^n\geq 2n^2\geq (n+1)^2$ car $n^2-2n-1\geq0$ pour $n\geq3$.`, R`Comme c'est faux pour $n=3$ et vrai à partir de $4$ : $n_0=4$.`] },
      kw: "inégalité Bernoulli puissance"
    }),
    L("C", "Démontrer par récurrence une égalité avec une somme", "3rNNyqJTf24", {
      idea: R`La somme jusqu'au rang $n+1$, c'est la somme jusqu'au rang $n$ plus le dernier terme : l'hypothèse de récurrence remplace tout le début.`,
      ess: [
        R`On découpe : $S_{n+1}=S_n+(\text{terme de rang } n+1)$.`,
        R`On remplace $S_n$ par la formule supposée vraie, puis on factorise (souvent par $n+1$).`,
        R`Formules à connaître : $1+2+\dots+n=\dfrac{n(n+1)}{2}$ et $1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}$.`,
        R`Factoriser plutôt que tout développer : le résultat attendu est souvent sous forme factorisée.`
      ],
      f: [R`\sum_{k=1}^{n}k=\dfrac{n(n+1)}{2}`, R`\sum_{k=1}^{n}k^2=\dfrac{n(n+1)(2n+1)}{6}`],
      trap: R`Oublier le dernier terme : $S_{n+1}=S_n+(n+1)^2$, pas $S_n+n^2$.`,
      ex: { q: R`Montrer que $1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}$ pour tout $n\geq1$.`, s: [
        R`Initialisation : $1^2=1$ et $\dfrac{1\times2\times3}{6}=1$.`,
        R`Hérédité : $S_{n+1}=S_n+(n+1)^2=\dfrac{n(n+1)(2n+1)}{6}+(n+1)^2$.`,
        R`$=\dfrac{(n+1)\big[n(2n+1)+6(n+1)\big]}{6}=\dfrac{(n+1)(2n^2+7n+6)}{6}$.`,
        R`Or $2n^2+7n+6=(n+2)(2n+3)$, donc $S_{n+1}=\dfrac{(n+1)(n+2)(2(n+1)+1)}{6}$ : c'est $P(n+1)$.`
      ] },
      qcm: [
        { q: R`$S_n=1+3+5+\dots+(2n-1)$ (somme des $n$ premiers impairs). Que vaut $S_n$ ?`, o: [R`$n^2$`, R`$2n^2$`, R`$\dfrac{n(n+1)}{2}$`, R`$2n-1$`], e: R`$S_1=1$, $S_2=4$, $S_3=9$ ; hérédité : $n^2+(2n+1)=(n+1)^2$.` },
        { q: R`Dans l'hérédité, $S_{n+1}$ s'écrit :`, o: [R`$S_n$ + le terme de rang $n+1$`, R`$S_n+1$`, R`$S_n\times(n+1)$`, R`$S_{n}$ + le terme de rang $n$`], e: "On ajoute exactement un terme : celui de rang $n+1$." }
      ],
      pb: { q: R`Calcule $1^2+2^2+3^2+\dots+20^2$ grâce à la formule démontrée par récurrence.`, a: [2870], u: "",
        h: R`$\dfrac{n(n+1)(2n+1)}{6}$ avec $n=20$.`,
        s: [R`$\dfrac{20\times21\times41}{6}=\dfrac{17\,220}{6}=2870$.`] },
      kw: "somme égalité carrés formule"
    }),
    L("C", "Récurrence et dérivée n-ième", "JhsFEcMZWQc", {
      idea: R`On dérive deux ou trois fois, on repère la forme qui se répète, puis on la démontre par récurrence en dérivant une fois de plus.`,
      ess: [
        R`$f^{(n)}$ désigne la dérivée $n$-ième : $f^{(0)}=f$, $f^{(1)}=f'$, $f^{(n+1)}=\big(f^{(n)}\big)'$.`,
        R`On calcule $f'$, $f''$, $f'''$ et on conjecture une formule pour $f^{(n)}(x)$.`,
        R`Hérédité : on dérive l'expression supposée de $f^{(n)}$ et on retrouve la formule au rang $n+1$.`,
        R`Rappel : $(u\,\mathrm e^{x})'=(u+u')\,\mathrm e^x$ et $(\mathrm e^{-x})'=-\mathrm e^{-x}$.`
      ],
      f: [R`f(x)=x\,\mathrm e^x\ \Rightarrow\ f^{(n)}(x)=(x+n)\,\mathrm e^x`],
      trap: R`Confondre $f^{(n)}$ (dérivée $n$-ième) et $f^n$ (puissance) : ce n'est pas la même chose.`,
      ex: { q: R`$f(x)=x\,\mathrm e^x$. Montrer que $f^{(n)}(x)=(x+n)\,\mathrm e^x$ pour tout $n\in\mathbb N$.`, s: [
        R`Initialisation : $f^{(0)}(x)=x\,\mathrm e^x=(x+0)\,\mathrm e^x$.`,
        R`Hérédité : on suppose $f^{(n)}(x)=(x+n)\,\mathrm e^x$.`,
        R`$f^{(n+1)}(x)=\big((x+n)\,\mathrm e^x\big)'=1\times\mathrm e^x+(x+n)\,\mathrm e^x=(x+n+1)\,\mathrm e^x$.`,
        R`C'est la formule au rang $n+1$ : elle est vraie pour tout $n$.`
      ] },
      qcm: [
        { q: R`$f(x)=\mathrm e^{2x}$. Que vaut $f^{(n)}(x)$ ?`, o: [R`$2^n\,\mathrm e^{2x}$`, R`$2n\,\mathrm e^{2x}$`, R`$\mathrm e^{2x}$`, R`$2\,\mathrm e^{2nx}$`], e: R`Chaque dérivation multiplie par $2$ : $f^{(n)}(x)=2^n\mathrm e^{2x}$.` },
        { q: R`$f(x)=x\,\mathrm e^x$. Que vaut $f^{(5)}(0)$ ?`, o: [R`$5$`, R`$0$`, R`$5\,\mathrm e$`, R`$120$`], e: R`$f^{(5)}(x)=(x+5)\,\mathrm e^x$, donc $f^{(5)}(0)=5$.` }
      ],
      pb: { q: R`$f(x)=x\,\mathrm e^{-x}$. On démontre par récurrence que $f^{(n)}(x)=(-1)^n(x-n)\,\mathrm e^{-x}$. Calcule $f^{(3)}(0)$.`, a: [3], u: "",
        h: R`Remplace $n$ par $3$ et $x$ par $0$.`,
        s: [R`Vérification : $f'(x)=\mathrm e^{-x}-x\,\mathrm e^{-x}=-(x-1)\,\mathrm e^{-x}$ : la formule marche pour $n=1$.`, R`$f^{(3)}(x)=(-1)^3(x-3)\,\mathrm e^{-x}=(3-x)\,\mathrm e^{-x}$.`, R`$f^{(3)}(0)=3$.`] },
      kw: "dérivée n-ième énième exponentielle"
    }),
    L("C", "Récurrence et étude de fonction", "QLBDwAHWF0o", {
      idea: R`Quand $u_{n+1}=f(u_n)$, l'étude de $f$ (variations, image d'un intervalle) fait tout le travail dans l'hérédité.`,
      ess: [
        R`On étudie $f$ sur un intervalle $[a\,;b]$ : on montre qu'elle y est croissante, avec $f(a)\geq a$ et $f(b)\leq b$ par exemple.`,
        R`On démontre en une seule récurrence : $P(n)$ : « $a\leq u_n\leq u_{n+1}\leq b$ ».`,
        R`Hérédité : on applique $f$ croissante à toute la chaîne : $f(a)\leq u_{n+1}\leq u_{n+2}\leq f(b)$, puis on compare avec $a$ et $b$.`,
        R`On obtient d'un coup : la suite est croissante et bornée.`
      ],
      f: [R`a\leq u_n\leq u_{n+1}\leq b\ \Rightarrow\ f(a)\leq u_{n+1}\leq u_{n+2}\leq f(b)`],
      trap: R`Oublier de vérifier que $u_n$ reste dans l'intervalle où $f$ est croissante : c'est justement pour ça qu'on démontre l'encadrement dans la même récurrence.`,
      ex: { q: R`$f(x)=\dfrac{4x}{x+1}$, $u_0=1$ et $u_{n+1}=f(u_n)$. Montrer que $1\leq u_n\leq u_{n+1}\leq 3$.`, s: [
        R`$f'(x)=\dfrac{4(x+1)-4x}{(x+1)^2}=\dfrac{4}{(x+1)^2}>0$ : $f$ est croissante sur $[1\,;3]$.`,
        R`Initialisation : $u_0=1$, $u_1=f(1)=2$ : $1\leq1\leq2\leq3$.`,
        R`Hérédité : $1\leq u_n\leq u_{n+1}\leq3\Rightarrow f(1)\leq u_{n+1}\leq u_{n+2}\leq f(3)$, soit $2\leq u_{n+1}\leq u_{n+2}\leq 3$, donc $1\leq u_{n+1}\leq u_{n+2}\leq 3$.`,
        R`Conclusion : la suite est croissante et comprise entre $1$ et $3$.`
      ] },
      qcm: [
        { q: R`$f$ est croissante sur $[0\,;2]$, $f(0)=1$ et $f(2)=2$. Si $0\leq u_n\leq 2$, alors :`, o: [R`$1\leq u_{n+1}\leq 2$`, R`$0\leq u_{n+1}\leq 1$`, R`$u_{n+1}\geq 2$`, "on ne peut rien dire"], e: R`$f$ croissante : $f(0)\leq f(u_n)\leq f(2)$.` },
        { q: R`$f$ est croissante et $u_1\geq u_0$. La propriété « $u_n\leq u_{n+1}$ » est alors :`, o: ["vraie pour tout $n$, par récurrence", R`vraie seulement pour $n=0$`, "fausse en général", R`vraie seulement si $f(0)=0$`], e: R`Initialisation $u_0\leq u_1$, et l'hérédité vient de la croissance de $f$.` }
      ],
      pb: { q: R`Avec $f(x)=\dfrac{4x}{x+1}$ et $u_{n+1}=f(u_n)$, $u_0=1$ : on admet que $(u_n)$ converge vers un nombre $\ell>0$ tel que $f(\ell)=\ell$. Calcule $\ell$.`, a: [3], u: "ℓ",
        h: R`Résous $\dfrac{4\ell}{\ell+1}=\ell$ avec $\ell\neq0$.`,
        s: [R`$\dfrac{4\ell}{\ell+1}=\ell\iff 4\ell=\ell^2+\ell\iff \ell(\ell-3)=0$.`, R`$\ell=0$ ou $\ell=3$ ; or $u_n\geq1$, donc $\ell=3$.`, R`C'est cohérent avec $u_n\leq 3$ démontré par récurrence.`] },
      kw: "fonction croissante point fixe suite récurrente"
    })
  ],
  fiche: [
    { t: "Le principe", items: [R`**Initialisation** : $P(n_0)$ vraie.`, R`**Hérédité** : pour un $n\geq n_0$ fixé, $P(n)\Rightarrow P(n+1)$.`, R`**Conclusion** : $P(n)$ vraie pour tout $n\geq n_0$.`], f: [R`P(n_0)\ \text{et}\ \big(P(n)\Rightarrow P(n+1)\big)`], trap: "Sans initialisation, l'hérédité ne prouve rien." },
    { t: "Suites bornées, signe, sens de variation", items: [R`Partir de l'hypothèse ($u_n\leq M$, $u_n>0$, $u_n\leq u_{n+1}$) et reconstruire $u_{n+1}$.`, R`Multiplier par un négatif inverse l'inégalité.`, R`Si $u_{n+1}=f(u_n)$ avec $f$ croissante : on applique $f$ à toute l'inégalité.`], f: [R`a\leq u_n\leq b\Rightarrow f(a)\leq u_{n+1}\leq f(b)`] },
    { t: "Formules et sommes", items: [R`Conjecturer avec $u_0,u_1,u_2,u_3$, puis démontrer.`, R`$S_{n+1}=S_n+$ terme de rang $n+1$.`], f: [R`\sum_{k=1}^{n}k=\dfrac{n(n+1)}{2}`, R`\sum_{k=1}^{n}k^2=\dfrac{n(n+1)(2n+1)}{6}`, R`(1+a)^n\geq1+na\ (a>0)`] },
    { t: "Dérivée n-ième", items: [R`Dériver 2 ou 3 fois, conjecturer, puis dériver une fois de plus dans l'hérédité.`], f: [R`(x\,\mathrm e^x)^{(n)}=(x+n)\,\mathrm e^x`], trap: R`$f^{(n)}$ est une dérivée, pas une puissance.` }
  ],
  ds: [
    { q: R`Dans une récurrence, l'hérédité consiste à montrer :`, o: [R`$P(n)\Rightarrow P(n+1)$ pour tout $n\geq n_0$`, R`$P(n_0)$`, R`$P(n+1)\Rightarrow P(n)$`, R`$P(n)$ pour tout $n$`], e: "On suppose $P(n)$ pour un $n$ fixé et on en déduit $P(n+1)$.", pt: 2 },
    { q: R`$P(n)$ : « $u_n=5-2^n$ ». $P(n+1)$ s'écrit :`, o: [R`$u_{n+1}=5-2^{n+1}$`, R`$u_{n+1}=6-2^{n}$`, R`$u_{n+1}=5-2^n+1$`, R`$u_{n+1}=5-2^{n}\times2n$`], e: R`On remplace $n$ par $n+1$ dans l'exposant.`, pt: 2 },
    { q: R`Si $u_n\geq 2$, alors $\dfrac{1}{2}u_n-3$ est :`, o: [R`$\geq -2$`, R`$\leq -2$`, R`$\geq 1$`, R`$\geq -3{,}5$ seulement`], e: R`$\tfrac12u_n\geq1$, puis $\tfrac12u_n-3\geq-2$.`, pt: 2 },
    { q: R`$u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. On démontre que pour tout $n$ :`, o: [R`$0\leq u_n\leq 2$`, R`$u_n\geq 2$`, R`$u_n<0$`, R`$u_n=\sqrt2$`], e: R`$x\mapsto\sqrt{x+2}$ est croissante, $f(0)=\sqrt2$ et $f(2)=2$.`, pt: 3 },
    { q: R`$u_0=1$ et $u_{n+1}=3u_n$. Quelle formule se démontre par récurrence ?`, o: [R`$u_n=3^n$`, R`$u_n=3n$`, R`$u_n=3^{n+1}$`, R`$u_n=1+3n$`], e: R`$u_0=1=3^0$ et $3\times3^n=3^{n+1}$.`, pt: 2 },
    { q: R`$1+2+\dots+100$ vaut :`, o: [R`$5050$`, R`$5000$`, R`$10\,100$`, R`$4950$`], e: R`$\dfrac{100\times101}{2}=5050$.`, pt: 2 },
    { q: R`$f(x)=\mathrm e^{-x}$. Que vaut $f^{(n)}(x)$ ?`, o: [R`$(-1)^n\,\mathrm e^{-x}$`, R`$-\mathrm e^{-x}$`, R`$\mathrm e^{-x}$`, R`$(-n)\,\mathrm e^{-x}$`], e: "Chaque dérivation multiplie par $-1$.", pt: 3 },
    { q: R`$f$ croissante, $u_{n+1}=f(u_n)$, $u_0=2$ et $u_1=1$. Alors :`, o: ["la suite est décroissante", "la suite est croissante", "la suite est constante", "on ne peut rien dire"], e: R`$u_1\leq u_0$ et $f$ croissante : $u_{n+1}\leq u_n$ pour tout $n$.`, pt: 2 },
    { q: R`L'inégalité $(1+a)^n\geq 1+na$ ($a>0$) donne, pour $a=1$ et $n=10$ :`, o: [R`$2^{10}\geq 11$`, R`$2^{10}\leq 11$`, R`$2^{10}\geq 20$`, R`$10^2\geq 11$`], e: R`$(1+1)^{10}\geq 1+10$.`, pt: 2 }
  ]
};
