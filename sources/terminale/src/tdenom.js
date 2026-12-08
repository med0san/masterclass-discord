const { R, L } = require("./_h");
module.exports = {
  title: "Dénombrement",
  short: "Dénombrement",
  tag: "Principes additif et multiplicatif, k-uplets, arrangements, permutations, factorielles, combinaisons.",
  intro: "Compter sans tout écrire : combien de codes, de podiums, de mains de cartes, d'anagrammes ? Le dénombrement donne les bons outils et prépare les probabilités et la loi binomiale.",
  goals: [
    "Calculer le cardinal d'une réunion, d'un produit cartésien.",
    "Reconnaître la bonne situation : k-uplet, arrangement, permutation ou combinaison.",
    R`Calculer et simplifier des factorielles et des coefficients $\binom nk$.`,
    R`Utiliser les propriétés des combinaisons (symétrie, relation de Pascal).`,
    "Compter des anagrammes et des rangements avec répétitions."
  ],
  prereq: [
    "Arbres et tableaux à double entrée (Seconde, Première).",
    "Puissances et calcul littéral.",
    "Notions d'ensemble : réunion, intersection."
  ],
  parts: [["A", "Cardinal et principes de base"], ["B", "k-uplets, arrangements, permutations"], ["C", "Combinaisons"]],
  lab: null,
  lessons: [
    L("A", "Déterminer le cardinal d'un ensemble", "qqh0xK7rUko", {
      idea: R`Le cardinal, c'est simplement le nombre d'éléments. Pour une réunion, attention à ne pas compter deux fois ce qui est en commun.`,
      ess: [
        R`Le **cardinal** d'un ensemble fini $E$, noté $\operatorname{card}(E)$ ou $|E|$, est son nombre d'éléments.`,
        R`Pour deux ensembles : $\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)$.`,
        R`Produit cartésien : $\operatorname{card}(A\times B)=\operatorname{card}(A)\times\operatorname{card}(B)$.`,
        R`Un ensemble à $n$ éléments a $2^n$ parties (sous-ensembles).`
      ],
      f: [R`\operatorname{card}(A\cup B)=\operatorname{card}A+\operatorname{card}B-\operatorname{card}(A\cap B)`, R`\operatorname{card}(A\times B)=\operatorname{card}A\times\operatorname{card}B`],
      trap: R`Additionner les cardinaux de deux ensembles qui se chevauchent : les éléments communs seraient comptés deux fois.`,
      ex: { q: R`Dans $E=\{1,2,\dots,20\}$, combien d'entiers sont multiples de $2$ ou de $3$ ?`, s: [
        R`$A$ : multiples de $2$, $\operatorname{card}A=10$. $B$ : multiples de $3$, $\operatorname{card}B=6$.`,
        R`$A\cap B$ : multiples de $6$ ($6$, $12$, $18$), $\operatorname{card}(A\cap B)=3$.`,
        R`$\operatorname{card}(A\cup B)=10+6-3=13$.`
      ] },
      qcm: [
        { q: R`Combien de parties possède un ensemble à $5$ éléments ?`, o: [R`$32$`, R`$25$`, R`$10$`, R`$120$`], e: R`$2^5=32$ (chaque élément est dedans ou pas).` },
        { q: R`$\operatorname{card}(A)=4$ et $\operatorname{card}(B)=3$. $\operatorname{card}(A\times B)$ vaut :`, o: [R`$12$`, R`$7$`, R`$64$`, R`$81$`], e: R`$4\times3=12$ couples.` }
      ],
      pb: { q: R`Combien d'entiers de $1$ à $100$ sont multiples de $3$ ou de $5$ ?`, a: [47], u: "entiers",
        h: R`Multiples de $3$ : $33$ ; de $5$ : $20$ ; de $15$ : ?`,
        s: [R`Multiples de $3$ : $33$ ; multiples de $5$ : $20$.`, R`Multiples de $15$ (les deux à la fois) : $6$.`, R`$33+20-6=47$.`] },
      kw: "cardinal réunion intersection parties produit cartésien"
    }),
    L("A", "Dénombrer avec le principe additif", "HJpGCbRzTPQ", {
      idea: "Quand les cas sont séparés (on fait l'un OU l'autre, sans recouvrement), on additionne.",
      ess: [
        R`Si un ensemble est découpé en parties **disjointes** (sans élément commun), son cardinal est la somme des cardinaux des parties.`,
        R`On l'utilise pour « soit…, soit… » : on découpe en cas qui ne se recoupent pas.`,
        R`On compte chaque cas avec la méthode adaptée, puis on additionne.`
      ],
      f: [R`A\cap B=\varnothing\ \Rightarrow\ \operatorname{card}(A\cup B)=\operatorname{card}A+\operatorname{card}B`],
      trap: R`Additionner des cas qui se recoupent : il faut vérifier qu'ils sont disjoints.`,
      ex: { q: R`Un menu propose $3$ entrées chaudes et $4$ entrées froides. On prend une seule entrée. Combien de choix ?`, s: [
        "Une entrée est soit chaude, soit froide : deux cas disjoints.",
        R`$3+4=7$ choix.`
      ] },
      qcm: [
        { q: R`Combien de nombres entiers s'écrivent avec exactement $1$ ou $2$ chiffres (de $0$ à $99$) ?`, o: [R`$100$`, R`$90$`, R`$110$`, R`$19$`], e: R`$10$ nombres à un chiffre ($0$ à $9$) et $90$ à deux chiffres ($10$ à $99$) : $10+90=100$.` },
        { q: "Le principe additif s'applique quand les cas sont :", o: ["disjoints (sans élément commun)", "successifs (on fait l'un puis l'autre)", "ordonnés", "avec répétition"], e: "Cas séparés : on additionne. Choix successifs : on multiplie." }
      ],
      pb: { q: R`Combien de « mots » de longueur $1$, $2$ ou $3$ peut-on écrire avec les lettres $a$ et $b$ (répétitions permises) ?`, a: [14], u: "mots",
        h: R`Il y a $2^1$ mots de longueur $1$, $2^2$ de longueur $2$…`,
        s: [R`Longueur $1$ : $2$ ; longueur $2$ : $2^2=4$ ; longueur $3$ : $2^3=8$.`, R`Les longueurs sont des cas disjoints : $2+4+8=14$.`] },
      kw: "principe additif disjoints somme ou"
    }),
    L("A", "Dénombrer avec le principe multiplicatif", "Hibb2SmJrxE", {
      idea: "Pour des choix successifs indépendants, chaque choix multiplie le nombre de possibilités : c'est un arbre dont on compte les feuilles.",
      ess: [
        R`Si une situation se décompose en choix successifs, avec $n_1$ possibilités pour le 1er, $n_2$ pour le 2e, etc., le nombre total est $n_1\times n_2\times\dots$`,
        R`C'est le principe de l'arbre : on compte les branches.`,
        R`Le nombre de possibilités d'une étape peut dépendre des choix précédents (sans remise), mais pas son **nombre**.`
      ],
      f: [R`N=n_1\times n_2\times\dots\times n_p`],
      trap: R`Additionner au lieu de multiplier : « une entrée ET un plat » se multiplie.`,
      ex: { q: R`Un menu : $3$ entrées, $5$ plats, $2$ desserts. Combien de menus complets différents ?`, s: [
        "On choisit une entrée, puis un plat, puis un dessert : choix successifs.",
        R`$3\times5\times2=30$ menus.`
      ] },
      qcm: [
        { q: R`Un mot de passe : une lettre ($26$ choix) suivie d'un chiffre. Combien de mots de passe ?`, o: [R`$260$`, R`$36$`, R`$26^{10}$`, R`$10^{26}$`], e: R`$26\times10=260$.` },
        { q: R`On lance un dé à $6$ faces puis une pièce. Nombre d'issues ?`, o: [R`$12$`, R`$8$`, R`$36$`, R`$64$`], e: R`$6\times2=12$.` }
      ],
      pb: { q: R`Une plaque est formée de $2$ lettres (parmi $26$, répétitions permises) suivies de $3$ chiffres. Combien de plaques différentes ?`, a: [676000], u: "plaques",
        h: R`$26\times26$ pour les lettres, $10\times10\times10$ pour les chiffres.`,
        s: [R`Lettres : $26^2=676$.`, R`Chiffres : $10^3=1000$.`, R`Total : $676\times1000=676\,000$.`] },
      kw: "principe multiplicatif arbre choix successifs"
    }),
    L("B", "Dénombrer les k-uplets (avec répétition)", "wQWTjcCKP4I", {
      idea: R`Une liste ordonnée où l'on peut répéter les éléments : $k$ cases, $n$ choix à chaque case.`,
      ess: [
        R`Un **$k$-uplet** (ou $k$-liste) d'un ensemble $E$ est une liste ordonnée $(x_1,\dots,x_k)$ d'éléments de $E$, avec répétitions possibles.`,
        R`Si $\operatorname{card}(E)=n$, il y a $n^k$ $k$-uplets : $\operatorname{card}(E^k)=n^k$.`,
        R`Situations typiques : codes, mots de passe, tirages **avec remise** en tenant compte de l'ordre.`
      ],
      f: [R`\operatorname{card}(E^k)=n^k`],
      trap: R`Écrire $k^n$ au lieu de $n^k$ : l'exposant est le nombre de cases à remplir.`,
      ex: { q: R`Combien de codes à $4$ chiffres (de $0000$ à $9999$) ?`, s: [
        R`Chaque chiffre est choisi parmi $10$, répétitions permises : $4$-uplets de $\{0,\dots,9\}$.`,
        R`$10^4=10\,000$ codes.`
      ] },
      qcm: [
        { q: R`On tire $3$ fois une boule, avec remise, dans une urne de $5$ boules numérotées. Nombre de tirages ordonnés ?`, o: [R`$125$`, R`$15$`, R`$60$`, R`$243$`], e: R`$5^3=125$.` },
        { q: R`Combien de mots de $5$ lettres (avec ou sans sens) sur l'alphabet $\{A,B\}$ ?`, o: [R`$32$`, R`$25$`, R`$10$`, R`$120$`], e: R`$2^5=32$.` }
      ],
      pb: { q: R`Un QCM a $10$ questions, chacune avec $4$ réponses possibles (une seule cochée). Combien de façons de remplir la grille ?`, a: [1048576], u: "grilles",
        h: R`Une grille est un $10$-uplet de $\{A,B,C,D\}$.`,
        s: [R`$4$ choix pour chacune des $10$ questions.`, R`$4^{10}=1\,048\,576$ grilles.`] },
      kw: "k-uplet liste avec remise puissance code"
    }),
    L("B", "Dénombrer avec des arrangements", "yI-DbKgvqFU", {
      idea: "On remplit k places dans l'ordre, sans pouvoir réutiliser un élément : n choix, puis n−1, puis n−2…",
      ess: [
        R`Un **arrangement** de $k$ éléments parmi $n$ est un $k$-uplet d'éléments **distincts** (ordre important, sans répétition).`,
        R`Nombre d'arrangements : $n\times(n-1)\times\dots\times(n-k+1)=\dfrac{n!}{(n-k)!}$.`,
        R`Situations typiques : podium, tirage **sans remise** où l'ordre compte, attribution de rôles différents.`
      ],
      f: [R`A_n^k=n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!}`],
      trap: R`Confondre avec les combinaisons : dans un podium, (Ana, Bob, Céa) et (Bob, Ana, Céa) sont différents.`,
      ex: { q: R`$8$ coureurs. Combien de podiums (or, argent, bronze) possibles ?`, s: [
        R`L'ordre compte et un coureur ne peut pas avoir deux médailles : arrangements de $3$ parmi $8$.`,
        R`$8\times7\times6=336$ podiums.`
      ] },
      qcm: [
        { q: R`Nombre d'arrangements de $2$ éléments parmi $5$ :`, o: [R`$20$`, R`$10$`, R`$25$`, R`$120$`], e: R`$5\times4=20$.` },
        { q: R`On tire successivement et **sans remise** $3$ cartes d'un jeu de $32$ (ordre noté). Nombre de tirages ?`, o: [R`$32\times31\times30$`, R`$32^3$`, R`$\binom{32}{3}$`, R`$3^{32}$`], e: "Sans remise et ordonné : arrangements." }
      ],
      pb: { q: R`Dans une classe de $12$ élèves, on élit un président, un trésorier et un secrétaire (trois personnes différentes). Combien de bureaux possibles ?`, a: [1320], u: "bureaux",
        h: "Les rôles sont différents : l'ordre compte.",
        s: [R`Arrangements de $3$ parmi $12$.`, R`$12\times11\times10=1320$.`] },
      kw: "arrangement sans remise ordre podium"
    }),
    L("B", "Dénombrer avec des permutations", "IoT6lWt2YeQ", {
      idea: R`Ranger tous les éléments dans un ordre : c'est un arrangement de $n$ parmi $n$, donc $n!$.`,
      ess: [
        R`Une **permutation** d'un ensemble à $n$ éléments est une façon de les ranger tous dans un ordre.`,
        R`Il y en a $n!=n\times(n-1)\times\dots\times2\times1$ (factorielle $n$).`,
        R`Par convention $0!=1$.`,
        R`Valeurs utiles : $3!=6$, $4!=24$, $5!=120$, $6!=720$, $7!=5040$.`
      ],
      f: [R`n!=n\times(n-1)\times\dots\times1\qquad 0!=1`],
      trap: R`La factorielle grandit très vite : $10!=3\,628\,800$. Ne pas confondre $n!$ et $n^n$.`,
      ex: { q: R`De combien de façons peut-on ranger $5$ livres différents sur une étagère ?`, s: [
        R`On range les $5$ livres : $5$ choix pour la 1re place, $4$ pour la 2e, …`,
        R`$5!=120$ rangements.`
      ] },
      qcm: [
        { q: R`$4!$ vaut :`, o: [R`$24$`, R`$16$`, R`$10$`, R`$256$`], e: R`$4\times3\times2\times1=24$.` },
        { q: R`Combien d'ordres de passage pour $3$ candidats ?`, o: [R`$6$`, R`$3$`, R`$9$`, R`$27$`], e: R`$3!=6$.` }
      ],
      pb: { q: R`De combien de façons peut-on placer $6$ élèves en file indienne ?`, a: [720], u: "façons",
        h: R`C'est $6!$.`,
        s: [R`Permutations de $6$ élèves.`, R`$6!=6\times5\times4\times3\times2\times1=720$.`] },
      kw: "permutation factorielle ranger ordre"
    }),
    L("B", "Factoriser et simplifier des factorielles", "WQYsrs1HQZE", {
      idea: R`$n!$ contient $(n-1)!$ : on « déroule » la plus grande factorielle jusqu'à retrouver la plus petite, et on simplifie.`,
      ess: [
        R`$n!=n\times(n-1)!$, et plus généralement $n!=n(n-1)\cdots(k+1)\times k!$ pour $k\leq n$.`,
        R`$\dfrac{(n+1)!}{n!}=n+1$ ; $\dfrac{n!}{(n-2)!}=n(n-1)$.`,
        R`Pour une somme, on factorise par la plus petite factorielle : $(n+1)!-n!=n!\,(n+1-1)=n\cdot n!$.`
      ],
      f: [R`n!=n\times(n-1)!`, R`\dfrac{(n+1)!}{n!}=n+1`],
      trap: R`Simplifier $\dfrac{n!}{2!}$ en $\left(\dfrac n2\right)!$ : c'est faux.`,
      ex: { q: R`Simplifier $\dfrac{(n+2)!}{n!}$ et calculer $\dfrac{9!}{7!}$.`, s: [
        R`$(n+2)!=(n+2)(n+1)\times n!$, donc $\dfrac{(n+2)!}{n!}=(n+2)(n+1)$.`,
        R`$\dfrac{9!}{7!}=9\times8=72$.`
      ] },
      qcm: [
        { q: R`$\dfrac{n!}{(n-1)!}$ vaut :`, o: [R`$n$`, R`$n-1$`, R`$1$`, R`$n!$`], e: R`$n!=n\times(n-1)!$.` },
        { q: R`$\dfrac{100!}{98!}$ vaut :`, o: [R`$9900$`, R`$2$`, R`$200$`, R`$100$`], e: R`$100\times99=9900$.` }
      ],
      pb: { q: R`Calcule $\dfrac{10!}{8!\times2!}$.`, a: [45], u: "",
        h: R`$\dfrac{10!}{8!}=10\times9$.`,
        s: [R`$\dfrac{10!}{8!}=10\times9=90$.`, R`$\dfrac{90}{2!}=\dfrac{90}{2}=45$ (c'est $\binom{10}{2}$).`] },
      kw: "factorielle simplifier quotient"
    }),
    L("C", "Dénombrer avec des combinaisons", "KsZycUZZgyw", {
      idea: R`On choisit un groupe de $k$ éléments, sans ordre : une main de cartes, une équipe, un comité.`,
      ess: [
        R`Une **combinaison** de $k$ éléments parmi $n$ est une partie à $k$ éléments (pas d'ordre, pas de répétition).`,
        R`Leur nombre est $\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$ (« $k$ parmi $n$ »).`,
        R`Lien avec les arrangements : $\dbinom nk=\dfrac{\text{nombre d'arrangements}}{k!}$ (on divise par le nombre d'ordres possibles).`,
        R`Situations typiques : tirage **simultané**, choix d'un groupe, d'une main.`
      ],
      f: [R`\binom nk=\dfrac{n!}{k!\,(n-k)!}`],
      trap: "Utiliser les combinaisons quand l'ordre compte (rôles différents, podium) : dans ce cas ce sont des arrangements.",
      ex: { q: R`Combien de mains de $5$ cartes dans un jeu de $32$ cartes ?`, s: [
        R`Une main est un ensemble de cartes : l'ordre ne compte pas.`,
        R`$\dbinom{32}{5}=\dfrac{32\times31\times30\times29\times28}{5!}=201\,376$.`
      ] },
      qcm: [
        { q: R`$\dbinom52$ vaut :`, o: [R`$10$`, R`$20$`, R`$25$`, R`$5$`], e: R`$\dfrac{5\times4}{2}=10$.` },
        { q: R`On forme une équipe de $4$ joueurs (sans poste précis) parmi $10$. Nombre d'équipes ?`, o: [R`$\binom{10}{4}=210$`, R`$10\times9\times8\times7=5040$`, R`$10^4$`, R`$4^{10}$`], e: "L'ordre ne compte pas : combinaisons." }
      ],
      pb: { q: R`Combien de façons de choisir $3$ délégués (sans rôle particulier) dans une classe de $25$ élèves ?`, a: [2300], u: "façons",
        h: R`$\dbinom{25}{3}=\dfrac{25\times24\times23}{3!}$.`,
        s: [R`Pas d'ordre : $\dbinom{25}{3}$.`, R`$\dfrac{25\times24\times23}{6}=\dfrac{13\,800}{6}=2300$.`] },
      kw: "combinaison k parmi n binomial équipe main"
    }),
    L("C", "Calculer des combinaisons : propriétés et triangle de Pascal", "YsdMiaWjW94", {
      idea: R`Choisir $k$ éléments à garder, c'est choisir les $n-k$ à laisser : d'où la symétrie. Et la relation de Pascal construit tous les $\binom nk$ de proche en proche.`,
      ess: [
        R`$\dbinom n0=\dbinom nn=1$ et $\dbinom n1=n$.`,
        R`**Symétrie** : $\dbinom nk=\dbinom n{n-k}$.`,
        R`**Relation de Pascal** : $\dbinom nk+\dbinom n{k+1}=\dbinom{n+1}{k+1}$.`,
        R`Somme d'une ligne : $\displaystyle\sum_{k=0}^n\binom nk=2^n$ (nombre de parties).`
      ],
      f: [R`\binom nk=\binom n{n-k}`, R`\binom nk+\binom n{k+1}=\binom{n+1}{k+1}`, R`\sum_{k=0}^{n}\binom nk=2^n`],
      trap: R`Calculer $\dbinom{20}{18}$ en développant tout : utilise la symétrie, $\dbinom{20}{18}=\dbinom{20}{2}=190$.`,
      ex: { q: R`Calculer $\dbinom{10}{8}$ et $\dbinom{4}{1}+\dbinom{4}{2}$.`, s: [
        R`Symétrie : $\dbinom{10}{8}=\dbinom{10}{2}=\dfrac{10\times9}{2}=45$.`,
        R`Pascal : $\dbinom41+\dbinom42=\dbinom52=10$ (vérification : $4+6=10$).`
      ] },
      qcm: [
        { q: R`$\dbinom{50}{49}$ vaut :`, o: [R`$50$`, R`$1$`, R`$49$`, R`$2450$`], e: R`$\dbinom{50}{49}=\dbinom{50}{1}=50$.` },
        { q: R`$\dbinom50+\dbinom51+\dots+\dbinom55$ vaut :`, o: [R`$32$`, R`$25$`, R`$120$`, R`$31$`], e: R`La somme d'une ligne vaut $2^5=32$.` }
      ],
      pb: { q: R`Calcule $\dbinom62+\dbinom63$ (utilise la relation de Pascal).`, a: [35], u: "",
        h: R`$\dbinom nk+\dbinom n{k+1}=\dbinom{n+1}{k+1}$.`,
        s: [R`Pascal : $\dbinom62+\dbinom63=\dbinom73$.`, R`$\dbinom73=\dfrac{7\times6\times5}{6}=35$ (vérification : $15+20=35$).`] },
      kw: "Pascal symétrie propriétés coefficients binomiaux"
    }),
    L("C", "Permutations avec des éléments identiques", "BuNH2DTLkQk", {
      idea: R`Si des objets sont identiques, échanger deux d'entre eux ne change rien : on divise $n!$ par les permutations « invisibles ».`,
      ess: [
        R`On range $n$ objets dont $a$ identiques d'un type, $b$ d'un autre, $c$ d'un autre… ($a+b+c+\dots=n$).`,
        R`Nombre de rangements distincts : $\dfrac{n!}{a!\,b!\,c!\cdots}$.`,
        R`Avec deux types seulement, c'est une combinaison : $\dfrac{n!}{a!\,(n-a)!}=\dbinom na$ (on choisit les places des objets du 1er type).`
      ],
      f: [R`\dfrac{n!}{a!\,b!\,c!}\qquad(a+b+c=n)`],
      trap: R`Diviser par $a+b+c$ au lieu de $a!\,b!\,c!$.`,
      ex: { q: R`De combien de façons peut-on aligner $3$ boules rouges et $2$ boules bleues (boules de même couleur identiques) ?`, s: [
        R`$5$ boules dont $3$ identiques et $2$ identiques.`,
        R`$\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$ (c'est aussi $\dbinom52$ : on choisit les places des bleues).`
      ] },
      qcm: [
        { q: R`Nombre de suites de $6$ lancers de pièce comportant exactement $2$ « Pile » :`, o: [R`$15$`, R`$30$`, R`$64$`, R`$12$`], e: R`$\dfrac{6!}{2!\,4!}=\dbinom62=15$.` },
        { q: R`On aligne $4$ jetons identiques blancs et $4$ noirs. Nombre d'alignements :`, o: [R`$\dbinom84=70$`, R`$8!=40\,320$`, R`$2^8=256$`, R`$16$`], e: R`$\dfrac{8!}{4!\,4!}=70$.` }
      ],
      pb: { q: R`On aligne $2$ boules rouges, $2$ bleues et $1$ verte (même couleur = indiscernables). Combien d'alignements différents ?`, a: [30], u: "alignements",
        h: R`$\dfrac{5!}{2!\,2!\,1!}$.`,
        s: [R`$5$ boules : $2$ identiques, $2$ identiques, $1$ seule.`, R`$\dfrac{120}{2\times2\times1}=30$.`] },
      kw: "permutation éléments identiques répétition multinomial"
    }),
    L("C", "Tout sur les anagrammes", "4p1791_HReA", {
      idea: "Une anagramme est une permutation des lettres d'un mot : si des lettres se répètent, on divise par les échanges de lettres identiques.",
      ess: [
        R`Une **anagramme** d'un mot est un mot (avec ou sans sens) formé avec exactement les mêmes lettres.`,
        R`Si les $n$ lettres sont toutes différentes : $n!$ anagrammes (le mot lui-même compris).`,
        R`Si des lettres se répètent ($a$ fois, $b$ fois…) : $\dfrac{n!}{a!\,b!\cdots}$.`,
        R`Pour imposer une contrainte (commencer par une voyelle…), on combine avec le principe multiplicatif.`
      ],
      f: [R`\text{ANANAS}:\ \dfrac{6!}{3!\,2!\,1!}=60`],
      trap: R`Oublier une lettre répétée : dans « ELEVE », le E apparaît $3$ fois.`,
      ex: { q: R`Combien d'anagrammes du mot ELEVE ?`, s: [
        R`$5$ lettres : E ($3$ fois), L ($1$), V ($1$).`,
        R`$\dfrac{5!}{3!}=\dfrac{120}{6}=20$ anagrammes.`
      ] },
      qcm: [
        { q: R`Nombre d'anagrammes de MATHS :`, o: [R`$120$`, R`$60$`, R`$25$`, R`$3125$`], e: R`$5$ lettres distinctes : $5!=120$.` },
        { q: R`Nombre d'anagrammes de ANANAS :`, o: [R`$60$`, R`$720$`, R`$120$`, R`$36$`], e: R`A ($3$), N ($2$), S ($1$) : $\dfrac{720}{6\times2}=60$.` }
      ],
      pb: { q: R`Combien d'anagrammes du mot BACCALAUREAT ?`, a: [9979200], u: "anagrammes",
        h: R`Compte chaque lettre : $12$ lettres, le A apparaît $4$ fois, le C $2$ fois.`,
        s: [R`B ($1$), A ($4$), C ($2$), L ($1$), U ($1$), R ($1$), E ($1$), T ($1$) : $12$ lettres.`, R`$\dfrac{12!}{4!\,2!}=\dfrac{479\,001\,600}{48}=9\,979\,200$.`] },
      kw: "anagramme mot lettres répétées"
    })
  ],
  fiche: [
    { t: "Cardinaux", items: [R`Réunion : $|A\cup B|=|A|+|B|-|A\cap B|$.`, R`Produit : $|A\times B|=|A|\times|B|$ ; parties d'un ensemble à $n$ éléments : $2^n$.`, R`Cas disjoints : on additionne ; choix successifs : on multiplie.`] },
    { t: "Quel outil choisir ?", items: [R`Ordre + répétition (avec remise) : $k$-uplets, $n^k$.`, R`Ordre, sans répétition : arrangements, $\dfrac{n!}{(n-k)!}$.`, R`Tous rangés : permutations, $n!$.`, R`Sans ordre (groupe, main, tirage simultané) : combinaisons, $\binom nk$.`], trap: "Toujours se demander : l'ordre compte-t-il ? Peut-on répéter ?" },
    { t: "Combinaisons", items: [R`$\binom n0=\binom nn=1$, $\binom n1=n$.`], f: [R`\binom nk=\dfrac{n!}{k!(n-k)!}`, R`\binom nk=\binom n{n-k}`, R`\binom nk+\binom n{k+1}=\binom{n+1}{k+1}`, R`\sum_{k=0}^n\binom nk=2^n`] },
    { t: "Objets identiques, anagrammes", items: [R`$n$ objets dont $a$, $b$, $c$… identiques : $\dfrac{n!}{a!\,b!\,c!}$.`] }
  ],
  ds: [
    { q: R`Nombre de codes de $3$ chiffres (répétitions permises) :`, o: [R`$1000$`, R`$720$`, R`$120$`, R`$30$`], e: R`$10^3$.`, pt: 2 },
    { q: R`Nombre de podiums parmi $10$ coureurs :`, o: [R`$720$`, R`$120$`, R`$1000$`, R`$30$`], e: R`$10\times9\times8$.`, pt: 2 },
    { q: R`$\binom{8}{3}$ vaut :`, o: [R`$56$`, R`$336$`, R`$24$`, R`$40$`], e: R`$\dfrac{8\times7\times6}{6}=56$.`, pt: 2 },
    { q: R`Nombre de façons de ranger $7$ livres différents :`, o: [R`$5040$`, R`$49$`, R`$720$`, R`$823\,543$`], e: R`$7!$.`, pt: 2 },
    { q: R`$\dfrac{(n+1)!}{(n-1)!}$ vaut :`, o: [R`$n(n+1)$`, R`$n+1$`, R`$2$`, R`$(n+1)^2$`], e: R`$(n+1)!=(n+1)n\,(n-1)!$.`, pt: 3 },
    { q: R`On tire simultanément $2$ boules dans une urne de $9$. Nombre de tirages :`, o: [R`$36$`, R`$72$`, R`$81$`, R`$18$`], e: R`Simultané : $\binom92=36$.`, pt: 2 },
    { q: R`$\binom{12}{10}$ vaut :`, o: [R`$66$`, R`$132$`, R`$12$`, R`$120$`], e: R`$=\binom{12}{2}=66$.`, pt: 3 },
    { q: R`Nombre d'anagrammes de RADAR :`, o: [R`$30$`, R`$120$`, R`$60$`, R`$20$`], e: R`R ($2$), A ($2$), D ($1$) : $\dfrac{120}{4}=30$.`, pt: 3 },
    { q: R`Dans $\{1,\dots,30\}$, nombre de multiples de $2$ ou de $5$ :`, o: [R`$18$`, R`$21$`, R`$15$`, R`$3$`], e: R`$15+6-3=18$.`, pt: 3 },
    { q: R`Nombre de parties d'un ensemble à $8$ éléments :`, o: [R`$256$`, R`$64$`, R`$40\,320$`, R`$16$`], e: R`$2^8$.`, pt: 2 }
  ]
};
