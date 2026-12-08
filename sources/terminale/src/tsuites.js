const { R, L } = require("./_h");
const INF = Infinity;
module.exports = {
  title: "Limites de suites",
  short: "Limites de suites",
  tag: "Limites de référence, opérations, formes indéterminées, comparaison, gendarmes, limite monotone, suites géométriques.",
  intro: "Que deviennent les termes d'une suite quand n devient très grand ? Tu vas apprendre les limites de référence, les règles de calcul, les astuces pour lever les formes indéterminées et les grands théorèmes (comparaison, gendarmes, limite monotone) qui tombent à chaque bac.",
  goals: [
    R`Connaître les limites de $n$, $n^2$, $\sqrt n$, $\dfrac1n$ et de $q^n$.`,
    "Calculer une limite de somme, produit, quotient, et repérer les formes indéterminées.",
    "Lever une indétermination : factorisation par le terme dominant, quantité conjuguée.",
    "Utiliser les théorèmes de comparaison, des gendarmes et de la limite monotone.",
    "Étudier une suite arithmético-géométrique à l'aide d'une suite auxiliaire."
  ],
  prereq: [
    "Suites arithmétiques et géométriques (Première).",
    "Raisonnement par récurrence (chapitre précédent).",
    "Factoriser, manipuler les puissances et les racines carrées."
  ],
  parts: [["A", "Définitions et limites de référence"], ["B", "Opérations et formes indéterminées"], ["C", "Théorèmes de comparaison et de convergence"], ["D", "Suites arithmético-géométriques"]],
  lab: null,
  lessons: [
    L("A", "Limites de suites de référence", "KurzKQ_dwuU", {
      idea: R`Quand $n$ devient immense, $n^2$ explose et $\dfrac1n$ s'écrase vers $0$ : toutes les limites du chapitre se ramènent à ces quelques cas.`,
      ess: [
        R`$\lim n=+\infty$, $\lim n^2=+\infty$, $\lim n^k=+\infty$ ($k\geq1$), $\lim\sqrt n=+\infty$.`,
        R`$\lim\dfrac1n=0$, $\lim\dfrac1{n^2}=0$, $\lim\dfrac1{\sqrt n}=0$.`,
        R`Une suite **converge** vers $\ell$ si ses termes s'approchent autant qu'on veut de $\ell$ ; sinon elle **diverge** (vers $\pm\infty$, ou sans limite comme $(-1)^n$).`,
        R`La limite d'une suite, si elle existe, est unique.`
      ],
      f: [R`\lim_{n\to+\infty}n^k=+\infty\qquad \lim_{n\to+\infty}\dfrac{1}{n^k}=0`, R`\lim_{n\to+\infty}\sqrt n=+\infty\qquad \lim_{n\to+\infty}\dfrac1{\sqrt n}=0`],
      trap: R`$(-1)^n$ n'a pas de limite : elle vaut alternativement $1$ et $-1$. « Diverger » ne veut pas forcément dire « tendre vers l'infini ».`,
      ex: { q: R`Déterminer $\lim\left(3+\dfrac{2}{n}\right)$ et $\lim\left(n^2+\sqrt n\right)$.`, s: [
        R`$\lim\dfrac2n=0$, donc $\lim\left(3+\dfrac2n\right)=3$ : la suite converge vers $3$.`,
        R`$\lim n^2=+\infty$ et $\lim\sqrt n=+\infty$, donc $\lim\left(n^2+\sqrt n\right)=+\infty$.`
      ] },
      qcm: [
        { q: R`Quelle est la limite de $\dfrac{1}{\sqrt n}$ ?`, o: [R`$0$`, R`$+\infty$`, R`$1$`, "Elle n'a pas de limite"], e: R`$\sqrt n\to+\infty$, donc son inverse tend vers $0$.` },
        { q: R`La suite $u_n=(-1)^n$ :`, o: ["n'a pas de limite", R`tend vers $0$`, R`tend vers $1$`, R`tend vers $+\infty$`], e: R`Elle prend alternativement les valeurs $1$ et $-1$ : elle diverge sans limite.` }
      ],
      pb: { q: R`Calcule $\lim\left(5-\dfrac{2}{n^2}\right)$.`, a: [5], u: "",
        h: R`Que devient $\dfrac{2}{n^2}$ ?`,
        s: [R`$\lim n^2=+\infty$ donc $\lim\dfrac{2}{n^2}=0$.`, R`Donc $\lim\left(5-\dfrac2{n^2}\right)=5$.`] },
      kw: "limite référence converge diverge"
    }),
    L("A", "Démontrer qu'une suite tend vers l'infini", "-h_k60ZC37w", {
      idea: R`« Tendre vers $+\infty$ », c'est dépasser n'importe quel seuil $A$, aussi grand soit-il, et ne plus jamais redescendre en dessous.`,
      ess: [
        R`Définition : $\lim u_n=+\infty$ si, pour tout réel $A$, tous les termes $u_n$ sont supérieurs à $A$ à partir d'un certain rang.`,
        R`Pour le démontrer, on résout l'inéquation $u_n>A$ et on trouve un rang $n_0$ (qui dépend de $A$).`,
        R`En pratique, on l'utilise surtout pour trouver le **premier rang** où la suite dépasse un seuil (souvent avec un algorithme).`,
        R`$\lim u_n=-\infty$ : pour tout $A$, $u_n<A$ à partir d'un certain rang.`
      ],
      f: [R`\forall A\in\mathbb R,\ \exists n_0,\ n\geq n_0\Rightarrow u_n>A`],
      trap: R`Confondre « dépasser $A$ une fois » et « rester au-dessus de $A$ » : une suite qui oscille peut dépasser tout seuil sans tendre vers $+\infty$.`,
      ex: { q: R`Montrer que $u_n=n^2+1$ tend vers $+\infty$.`, s: [
        R`Soit $A>1$. $u_n>A\iff n^2>A-1\iff n>\sqrt{A-1}$ (car $n\geq0$).`,
        R`Donc dès que $n$ dépasse $\sqrt{A-1}$, on a $u_n>A$ : c'est vrai à partir d'un certain rang.`,
        R`Ceci pour tout $A$ : $\lim u_n=+\infty$.`
      ] },
      qcm: [
        { q: R`$u_n=2n-5$. À partir de quel rang a-t-on $u_n>100$ ?`, o: [R`$n=53$`, R`$n=52$`, R`$n=50$`, R`$n=105$`], e: R`$2n-5>100\iff n>52{,}5$ : premier entier $53$.` },
        { q: R`Laquelle de ces suites dépasse tout réel $A$ sans tendre vers $+\infty$ ?`, o: [R`$u_n=n\,(-1)^n$`, R`$u_n=n^2$`, R`$u_n=\sqrt n$`, R`$u_n=n+(-1)^n$`], e: R`Elle prend des valeurs négatives arbitrairement grandes une fois sur deux : elle n'a pas de limite.` }
      ],
      pb: { q: R`$u_n=3n+2$. Quel est le premier rang $n$ pour lequel $u_n>1000$ ?`, a: [333], u: "n",
        h: R`Résous $3n+2>1000$, puis prends le premier entier qui convient.`,
        s: [R`$3n+2>1000\iff 3n>998\iff n>332{,}67$.`, R`Le premier entier qui convient est $n=333$ ($u_{333}=1001$).`] },
      kw: "tend vers infini seuil rang définition A"
    }),
    L("A", "Démontrer qu'une suite converge (définition avec ε)", "KvQV7GLeE4A", {
      idea: R`Converger vers $\ell$, c'est finir par rester dans n'importe quelle petite bande autour de $\ell$, même de largeur $0{,}001$.`,
      ess: [
        R`Définition : $\lim u_n=\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes à partir d'un certain rang.`,
        R`Avec un écart $\varepsilon>0$ : à partir d'un certain rang, $|u_n-\ell|<\varepsilon$, c'est-à-dire $\ell-\varepsilon<u_n<\ell+\varepsilon$.`,
        R`Pour trouver le rang, on résout l'inéquation $|u_n-\ell|<\varepsilon$.`,
        R`Une suite convergente est bornée (mais une suite bornée ne converge pas forcément).`
      ],
      f: [R`|u_n-\ell|<\varepsilon\iff \ell-\varepsilon<u_n<\ell+\varepsilon`],
      trap: R`Oublier la valeur absolue : il faut contrôler l'écart des deux côtés de $\ell$.`,
      ex: { q: R`$u_n=2+\dfrac1n$ ($n\geq1$). À partir de quel rang $|u_n-2|<0{,}01$ ?`, s: [
        R`$|u_n-2|=\dfrac1n$ (positif).`,
        R`$\dfrac1n<0{,}01\iff n>100$.`,
        R`À partir du rang $101$, tous les termes sont dans $]1{,}99\,;\,2{,}01[$.`
      ] },
      qcm: [
        { q: R`$u_n=1-\dfrac{1}{n^2}$. À partir de quel rang $|u_n-1|<0{,}0001$ ?`, o: [R`$n=101$`, R`$n=100$`, R`$n=10\,001$`, R`$n=11$`], e: R`$\dfrac1{n^2}<10^{-4}\iff n^2>10^4\iff n>100$ : premier rang $101$.` },
        { q: R`Une suite bornée :`, o: ["peut ne pas converger", "converge toujours", "tend vers l'infini", "est constante"], e: R`$(-1)^n$ est bornée mais n'a pas de limite.` }
      ],
      pb: { q: R`$u_n=1+\dfrac{3}{n}$ ($n\geq1$). Quel est le premier rang à partir duquel $u_n<1{,}001$ ?`, a: [3001], u: "n",
        h: R`Résous $\dfrac3n<0{,}001$.`,
        s: [R`$u_n<1{,}001\iff\dfrac3n<0{,}001\iff n>3000$.`, R`Le premier rang est $n=3001$.`] },
      kw: "convergence epsilon définition intervalle"
    }),
    L("B", "Limite d'une somme de suites", "PKWUSluy0yw", {
      idea: R`On additionne les limites, sauf dans un seul cas piège : $+\infty$ et $-\infty$ qui se battent.`,
      ess: [
        R`Si $u_n\to\ell$ et $v_n\to\ell'$, alors $u_n+v_n\to\ell+\ell'$.`,
        R`Si l'une tend vers $+\infty$ et l'autre vers un réel ou vers $+\infty$ : la somme tend vers $+\infty$ (idem avec $-\infty$).`,
        R`Le cas « $+\infty-\infty$ » est une **forme indéterminée** : on ne peut pas conclure directement, il faut transformer l'écriture.`
      ],
      f: [R`\ell+\ell'\qquad \ell+(+\infty)=+\infty\qquad (+\infty)+(+\infty)=+\infty`, R`(+\infty)+(-\infty):\ \text{forme indéterminée}`],
      trap: R`Écrire « $+\infty-\infty=0$ » : c'est faux ! $n^2-n\to+\infty$, $n-n^2\to-\infty$ et $(n+3)-n\to3$.`,
      ex: { q: R`Déterminer $\lim\left(n^2+\dfrac1n\right)$ et $\lim\left(-3n+5-\dfrac{2}{\sqrt n}\right)$.`, s: [
        R`$n^2\to+\infty$ et $\dfrac1n\to0$ : la somme tend vers $+\infty$.`,
        R`$-3n\to-\infty$, $5\to5$ et $\dfrac2{\sqrt n}\to0$ : la somme tend vers $-\infty$.`
      ] },
      qcm: [
        { q: R`$\lim(n^3+n)$ vaut :`, o: [R`$+\infty$`, R`$0$`, "forme indéterminée", R`$-\infty$`], e: R`$(+\infty)+(+\infty)=+\infty$ : pas d'indétermination.` },
        { q: R`Laquelle est une forme indéterminée ?`, o: [R`$\lim(n^2-n)$ sans transformation`, R`$\lim(n^2+n)$`, R`$\lim(-n-n^2)$`, R`$\lim\left(n+\dfrac1n\right)$`], e: R`$n^2\to+\infty$ et $-n\to-\infty$ : « $+\infty-\infty$ ».` }
      ],
      pb: { q: R`Calcule $\lim\left[\left(2+\dfrac1n\right)+\left(5-\dfrac{3}{\sqrt n}\right)\right]$.`, a: [7], u: "",
        h: R`Chaque parenthèse a une limite finie.`,
        s: [R`$2+\dfrac1n\to2$ et $5-\dfrac3{\sqrt n}\to5$.`, R`Par somme, la limite est $7$.`] },
      kw: "somme limites forme indéterminée"
    }),
    L("B", "Limite d'un produit de suites", "Ga5x8IR_oKo", {
      idea: R`On multiplie les limites avec la règle des signes ; le seul piège est « $0\times\infty$ ».`,
      ess: [
        R`Si $u_n\to\ell$ et $v_n\to\ell'$, alors $u_nv_n\to\ell\ell'$.`,
        R`Un réel non nul fois l'infini donne l'infini, avec la règle des signes : $(-2)\times(+\infty)=-\infty$.`,
        R`$\infty\times\infty=\infty$ (règle des signes).`,
        R`Le cas « $0\times\infty$ » est une **forme indéterminée**.`
      ],
      f: [R`\ell\times(\pm\infty)=\pm\infty\ (\ell\neq0,\ \text{règle des signes})`, R`0\times\infty:\ \text{forme indéterminée}`],
      trap: R`Oublier le signe : $\lim(-3n^2)=-\infty$, pas $+\infty$.`,
      ex: { q: R`Déterminer $\lim\left(2+\dfrac1n\right)n^2$ et $\lim(-3)\sqrt n$.`, s: [
        R`$2+\dfrac1n\to2>0$ et $n^2\to+\infty$ : le produit tend vers $+\infty$.`,
        R`$-3<0$ et $\sqrt n\to+\infty$ : le produit tend vers $-\infty$.`
      ] },
      qcm: [
        { q: R`$\lim\dfrac1n\times n^2$ :`, o: ["se calcule après simplification et vaut $+\\infty$", R`vaut $0$ car $\dfrac1n\to0$`, R`vaut $1$`, "n'existe pas"], e: R`C'est « $0\times\infty$ » au départ, mais $\dfrac1n\times n^2=n\to+\infty$.` },
        { q: R`$\lim\left(1-\dfrac1n\right)(-n^3)$ vaut :`, o: [R`$-\infty$`, R`$+\infty$`, R`$1$`, R`$0$`], e: R`$1\times(-\infty)=-\infty$.` }
      ],
      pb: { q: R`Calcule $\lim\left(4-\dfrac1n\right)\left(\dfrac12+\dfrac{1}{n^2}\right)$.`, a: [2], u: "",
        h: R`Chaque facteur a une limite finie.`,
        s: [R`$4-\dfrac1n\to4$ et $\dfrac12+\dfrac1{n^2}\to\dfrac12$.`, R`Par produit : $4\times\dfrac12=2$.`] },
      kw: "produit limites règle des signes"
    }),
    L("B", "Limite d'un quotient de suites", "_2XIz5MOZig", {
      idea: R`Diviser par un nombre énorme écrase vers $0$ ; diviser par un nombre minuscule fait exploser. Les pièges : « $\dfrac{\infty}{\infty}$ » et « $\dfrac00$ ».`,
      ess: [
        R`Si $v_n\to\ell'\neq0$ : $\dfrac{u_n}{v_n}\to\dfrac{\ell}{\ell'}$.`,
        R`Un réel divisé par $\pm\infty$ tend vers $0$.`,
        R`Un réel non nul divisé par une suite qui tend vers $0$ **en restant positive** ($0^+$) tend vers $\pm\infty$ (règle des signes).`,
        R`« $\dfrac{\infty}{\infty}$ » et « $\dfrac00$ » sont des **formes indéterminées**.`
      ],
      f: [R`\dfrac{\ell}{\pm\infty}=0\qquad \dfrac{\ell}{0^+}=\pm\infty\ (\ell\neq0)`, R`\dfrac{\infty}{\infty},\ \dfrac00:\ \text{formes indéterminées}`],
      trap: R`Diviser par une suite qui tend vers $0$ sans connaître son signe : il faut savoir si c'est $0^+$ ou $0^-$.`,
      ex: { q: R`Déterminer $\lim\dfrac{5}{n+1}$ et $\lim\dfrac{2+\frac1n}{\frac1n}$.`, s: [
        R`$n+1\to+\infty$ : $\dfrac5{n+1}\to0$.`,
        R`Numérateur $\to2$, dénominateur $\dfrac1n\to0$ en restant positif : la limite est $+\infty$.`
      ] },
      qcm: [
        { q: R`$\lim\dfrac{-4}{\sqrt n}$ vaut :`, o: [R`$0$`, R`$-\infty$`, R`$-4$`, R`$+\infty$`], e: R`Un réel divisé par une quantité qui tend vers $+\infty$ tend vers $0$.` },
        { q: R`$\lim\dfrac{n^2}{n}$ est au départ de la forme :`, o: [R`$\dfrac{\infty}{\infty}$, à lever en simplifiant (on trouve $+\infty$)`, R`$1$`, R`$0$`, "impossible à calculer"], e: R`$\dfrac{n^2}{n}=n\to+\infty$.` }
      ],
      pb: { q: R`Calcule $\lim\dfrac{6-\frac1n}{2+\frac1n}$.`, a: [3], u: "",
        h: "Limite du numérateur, puis du dénominateur.",
        s: [R`Numérateur $\to6$, dénominateur $\to2\neq0$.`, R`Par quotient : $\dfrac62=3$.`] },
      kw: "quotient limites division zéro"
    }),
    L("B", "Lever une forme indéterminée : factoriser par le terme dominant", "7JUH9266NT8", {
      idea: R`Dans un polynôme ou une fraction rationnelle en $n$, c'est la plus grande puissance qui gagne : on la met en facteur pour la voir.`,
      ess: [
        R`Pour une somme de puissances de $n$, on factorise par la plus grande puissance : $n^2-5n=n^2\left(1-\dfrac5n\right)$.`,
        R`Pour un quotient, on factorise numérateur et dénominateur par leur terme dominant, puis on simplifie.`,
        R`Résultat : la limite d'un quotient de polynômes est celle du quotient de leurs termes de plus haut degré.`,
        R`Même astuce avec des puissances : $2^n+3^n=3^n\left(\left(\tfrac23\right)^n+1\right)$.`
      ],
      f: [R`\lim\dfrac{a_pn^p+\dots}{b_qn^q+\dots}=\lim\dfrac{a_pn^p}{b_qn^q}`],
      trap: R`Appliquer la « règle du terme dominant » sans la rédiger : au bac, il faut écrire la factorisation.`,
      ex: { q: R`Déterminer $\lim(n^2-5n)$ et $\lim\dfrac{3n^2+1}{n^2-n}$.`, s: [
        R`$n^2-5n=n^2\left(1-\dfrac5n\right)$ ; $n^2\to+\infty$ et $1-\dfrac5n\to1$ : limite $+\infty$.`,
        R`$\dfrac{3n^2+1}{n^2-n}=\dfrac{n^2\left(3+\frac1{n^2}\right)}{n^2\left(1-\frac1n\right)}=\dfrac{3+\frac1{n^2}}{1-\frac1n}$.`,
        R`Numérateur $\to3$, dénominateur $\to1$ : la limite est $3$.`
      ] },
      qcm: [
        { q: R`$\lim\dfrac{2n+7}{5n-1}$ vaut :`, o: [R`$\dfrac25$`, R`$-7$`, R`$+\infty$`, R`$1$`], e: R`On factorise par $n$ : $\dfrac{2+\frac7n}{5-\frac1n}\to\dfrac25$.` },
        { q: R`$\lim\dfrac{n^2+1}{n^3+2}$ vaut :`, o: [R`$0$`, R`$1$`, R`$+\infty$`, R`$\dfrac12$`], e: R`$\dfrac{n^2}{n^3}=\dfrac1n\to0$ : le dénominateur l'emporte.` }
      ],
      pb: { q: R`Calcule $\lim\dfrac{4n^3-n+2}{2n^3+7}$.`, a: [2], u: "",
        h: R`Factorise par $n^3$ en haut et en bas.`,
        s: [R`$\dfrac{n^3\left(4-\frac1{n^2}+\frac2{n^3}\right)}{n^3\left(2+\frac7{n^3}\right)}=\dfrac{4-\frac1{n^2}+\frac2{n^3}}{2+\frac7{n^3}}$.`, R`Le numérateur tend vers $4$, le dénominateur vers $2$ : la limite est $2$.`] },
      kw: "forme indéterminée factoriser terme dominant polynôme fraction"
    }),
    L("B", "Lever une forme indéterminée avec une racine carrée", "aNXtBbg1uoc", {
      idea: R`Quand deux racines (ou une racine et $n$) se battent, on multiplie par la quantité conjuguée : l'identité $(a-b)(a+b)=a^2-b^2$ fait disparaître les racines.`,
      ess: [
        R`Forme $\sqrt{A}-\sqrt{B}$ (« $\infty-\infty$ ») : on multiplie et divise par $\sqrt A+\sqrt B$.`,
        R`$\sqrt A-\sqrt B=\dfrac{A-B}{\sqrt A+\sqrt B}$ : le numérateur devient simple.`,
        R`On factorise ensuite le dénominateur par le terme dominant (souvent $n$ ou $\sqrt n$).`,
        R`Rappel : pour $n>0$, $\sqrt{n^2+an}=n\sqrt{1+\dfrac an}$.`
      ],
      f: [R`\sqrt A-\sqrt B=\dfrac{A-B}{\sqrt A+\sqrt B}`],
      trap: R`Écrire $\sqrt{n^2+n}=n+\sqrt n$ : c'est faux, la racine d'une somme n'est pas la somme des racines.`,
      ex: { q: R`Déterminer $\lim\left(\sqrt{n^2+n}-n\right)$.`, s: [
        R`Forme « $\infty-\infty$ ». On multiplie par la quantité conjuguée : $\sqrt{n^2+n}-n=\dfrac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}=\dfrac{n}{\sqrt{n^2+n}+n}$.`,
        R`$\sqrt{n^2+n}=n\sqrt{1+\frac1n}$, donc l'expression vaut $\dfrac{n}{n\left(\sqrt{1+\frac1n}+1\right)}=\dfrac{1}{\sqrt{1+\frac1n}+1}$.`,
        R`Le dénominateur tend vers $2$ : la limite est $\dfrac12$.`
      ] },
      qcm: [
        { q: R`$\lim\left(\sqrt{n+1}-\sqrt n\right)$ vaut :`, o: [R`$0$`, R`$1$`, R`$+\infty$`, R`$\dfrac12$`], e: R`$=\dfrac{1}{\sqrt{n+1}+\sqrt n}$ et le dénominateur tend vers $+\infty$.` },
        { q: R`La quantité conjuguée de $\sqrt{n^2+3}-n$ est :`, o: [R`$\sqrt{n^2+3}+n$`, R`$\sqrt{n^2+3}-n$`, R`$n^2+3+n^2$`, R`$\sqrt{n^2-3}+n$`], e: R`On change le signe entre les deux termes.` }
      ],
      pb: { q: R`Calcule $\lim\left(\sqrt{n^2+4n}-n\right)$.`, a: [2], u: "",
        h: R`Multiplie par $\sqrt{n^2+4n}+n$, puis factorise par $n$.`,
        s: [R`$\sqrt{n^2+4n}-n=\dfrac{4n}{\sqrt{n^2+4n}+n}=\dfrac{4n}{n\left(\sqrt{1+\frac4n}+1\right)}=\dfrac{4}{\sqrt{1+\frac4n}+1}$.`, R`Le dénominateur tend vers $2$ : la limite est $\dfrac42=2$.`] },
      kw: "quantité conjuguée racine carrée forme indéterminée"
    }),
    L("C", "Déterminer une limite par comparaison", "4NENIm65f68", {
      idea: R`Si une suite est toujours au-dessus d'une autre qui part à l'infini, elle est obligée de la suivre.`,
      ess: [
        R`Si $u_n\geq v_n$ à partir d'un certain rang et $\lim v_n=+\infty$, alors $\lim u_n=+\infty$.`,
        R`Si $u_n\leq w_n$ à partir d'un certain rang et $\lim w_n=-\infty$, alors $\lim u_n=-\infty$.`,
        R`Outils pour minorer : $-1\leq(-1)^n\leq1$, $-1\leq\cos n\leq1$, $-1\leq\sin n\leq1$.`,
        R`Utile quand la suite contient un morceau qui oscille et n'a pas de limite.`
      ],
      f: [R`u_n\geq v_n\ \text{et}\ v_n\to+\infty\ \Rightarrow\ u_n\to+\infty`],
      trap: R`Utiliser le mauvais sens : majorer une suite par une suite qui tend vers $+\infty$ ne prouve rien.`,
      ex: { q: R`Déterminer $\lim\left(n^2+(-1)^n\right)$.`, s: [
        R`$(-1)^n\geq-1$, donc $u_n\geq n^2-1$ pour tout $n$.`,
        R`$\lim(n^2-1)=+\infty$.`,
        R`Par comparaison, $\lim u_n=+\infty$.`
      ] },
      qcm: [
        { q: R`$u_n=-2n+\sin n$. On a :`, o: [R`$u_n\leq-2n+1$, donc $u_n\to-\infty$`, R`$u_n\geq-2n-1$, donc $u_n\to-\infty$`, "pas de limite car le sinus oscille", R`$u_n\to0$`], e: R`$\sin n\leq1$ donne $u_n\leq-2n+1\to-\infty$ : comparaison dans le bon sens.` },
        { q: R`$u_n\geq\sqrt n$ pour tout $n$. Alors :`, o: [R`$\lim u_n=+\infty$`, R`$\lim u_n=0$`, R`$u_n$ converge`, "on ne peut rien dire"], e: R`$\sqrt n\to+\infty$ et $u_n$ est au-dessus.` }
      ],
      pb: { q: R`Détermine $\lim\left(3n-\cos n\right)$ (tape inf pour $+\infty$).`, a: [INF], u: "",
        h: R`$\cos n\leq1$, donc $-\cos n\geq-1$.`,
        s: [R`$-\cos n\geq-1$, donc $3n-\cos n\geq3n-1$.`, R`$\lim(3n-1)=+\infty$.`, R`Par comparaison, $\lim(3n-\cos n)=+\infty$.`] },
      kw: "comparaison minorer majorer infini cos sin"
    }),
    L("C", "Théorème des gendarmes", "9q0iWdg6JKk", {
      idea: R`Coincée entre deux suites qui vont au même endroit, la suite n'a pas le choix : elle y va aussi.`,
      ess: [
        R`Si $v_n\leq u_n\leq w_n$ à partir d'un certain rang, et si $\lim v_n=\lim w_n=\ell$, alors $\lim u_n=\ell$.`,
        R`On encadre le morceau qui oscille ($(-1)^n$, $\cos n$, $\sin n$) puis on divise ou on multiplie l'encadrement.`,
        R`Attention au sens des inégalités si on multiplie par un négatif.`
      ],
      f: [R`v_n\leq u_n\leq w_n,\ v_n\to\ell,\ w_n\to\ell\ \Rightarrow\ u_n\to\ell`],
      trap: R`Encadrer par deux suites qui n'ont pas la **même** limite : on ne peut alors rien conclure.`,
      ex: { q: R`Déterminer $\lim\dfrac{n+\sin n}{n}$.`, s: [
        R`$-1\leq\sin n\leq1$, donc $n-1\leq n+\sin n\leq n+1$.`,
        R`On divise par $n>0$ : $1-\dfrac1n\leq u_n\leq1+\dfrac1n$.`,
        R`Les deux suites encadrantes tendent vers $1$ : par le théorème des gendarmes, $\lim u_n=1$.`
      ] },
      qcm: [
        { q: R`$\lim\dfrac{(-1)^n}{n}$ vaut :`, o: [R`$0$`, R`$1$`, R`$-1$`, "pas de limite"], e: R`$-\dfrac1n\leq\dfrac{(-1)^n}{n}\leq\dfrac1n$ et les deux bornes tendent vers $0$.` },
        { q: R`On sait que $1\leq u_n\leq 2+\dfrac1n$. Que peut-on dire ?`, o: ["Rien sur la limite avec les gendarmes", R`$u_n\to1$`, R`$u_n\to2$`, R`$u_n\to\dfrac32$`], e: R`Les bornes tendent vers $1$ et $2$ : limites différentes, pas de conclusion.` }
      ],
      pb: { q: R`Calcule $\lim\dfrac{2n+\cos n}{n}$.`, a: [2], u: "",
        h: R`Encadre $\cos n$ entre $-1$ et $1$, puis divise par $n$.`,
        s: [R`$2n-1\leq2n+\cos n\leq2n+1$.`, R`$2-\dfrac1n\leq u_n\leq2+\dfrac1n$ (division par $n>0$).`, R`Les deux bornes tendent vers $2$ : par les gendarmes, la limite est $2$.`] },
      kw: "gendarmes encadrement sin cos (-1)^n"
    }),
    L("C", "Théorème de la limite monotone", "D3wl9sCy5h8", {
      idea: R`Une suite qui monte sans cesse mais qui se cogne à un plafond finit forcément par se stabiliser.`,
      ess: [
        R`Une suite **croissante et majorée** converge ; une suite **décroissante et minorée** converge.`,
        R`Une suite croissante non majorée tend vers $+\infty$.`,
        R`Le théorème donne l'existence de la limite, pas sa valeur ; la limite $\ell$ est inférieure ou égale au majorant.`,
        R`Si $u_{n+1}=f(u_n)$ avec $f$ continue, la limite vérifie $f(\ell)=\ell$ : on résout cette équation.`
      ],
      f: [R`\text{croissante}+\text{majorée}\Rightarrow\text{convergente}`, R`u_{n+1}=f(u_n),\ f\ \text{continue}\Rightarrow f(\ell)=\ell`],
      trap: R`Croire que la limite est le majorant trouvé : une suite majorée par $10$ peut converger vers $2$.`,
      ex: { q: R`$u_0=1$, $u_{n+1}=\sqrt{u_n+2}$. On admet que $(u_n)$ est croissante et majorée par $2$. Déterminer sa limite.`, s: [
        R`Croissante et majorée : $(u_n)$ converge vers un réel $\ell$, avec $1\leq\ell\leq2$.`,
        R`$f(x)=\sqrt{x+2}$ est continue, donc $\ell=\sqrt{\ell+2}$, soit $\ell^2=\ell+2$.`,
        R`$\ell^2-\ell-2=0$ : $\ell=2$ ou $\ell=-1$. Comme $\ell\geq1$, $\ell=2$.`
      ] },
      qcm: [
        { q: R`Une suite décroissante et minorée par $0$ :`, o: ["converge vers une limite positive ou nulle", R`converge vers $0$`, R`tend vers $-\infty$`, "peut ne pas avoir de limite"], e: R`Elle converge vers $\ell\geq0$, pas forcément $0$.` },
        { q: R`$(u_n)$ est croissante et non majorée. Alors :`, o: [R`$\lim u_n=+\infty$`, "elle converge", R`$\lim u_n=0$`, "elle n'a pas de limite"], e: "Croissante non majorée : elle dépasse tout réel et ne redescend pas." }
      ],
      pb: { q: R`$u_0=0$ et $u_{n+1}=\sqrt{3u_n+4}$. On admet que $(u_n)$ est croissante et majorée par $4$. Calcule sa limite $\ell$.`, a: [4], u: "ℓ",
        h: R`Résous $\ell=\sqrt{3\ell+4}$, puis $\ell^2-3\ell-4=0$.`,
        s: [R`La suite converge (croissante et majorée) vers $\ell\geq0$ avec $\ell=\sqrt{3\ell+4}$.`, R`$\ell^2=3\ell+4\iff\ell^2-3\ell-4=0\iff(\ell-4)(\ell+1)=0$.`, R`Comme $\ell\geq0$ : $\ell=4$.`] },
      kw: "limite monotone croissante majorée convergence point fixe"
    }),
    L("C", "Limite d'une suite géométrique", "-JXlKzCWX8U", {
      idea: R`Multiplier sans cesse par $q$ : si $q>1$ ça explose, si $|q|<1$ ça s'écrase vers $0$.`,
      ess: [
        R`Si $q>1$ : $\lim q^n=+\infty$.`,
        R`Si $-1<q<1$ : $\lim q^n=0$.`,
        R`Si $q=1$ : $q^n=1$. Si $q\leq-1$ : $(q^n)$ n'a pas de limite.`,
        R`Pour $u_n=u_0\times q^n$, on multiplie la limite de $q^n$ par $u_0$ (attention au signe).`
      ],
      f: [R`q>1:\ q^n\to+\infty\qquad -1<q<1:\ q^n\to0`],
      trap: R`$\lim(-0{,}5)^n=0$ (car $-1<-0{,}5<1$), mais $(-2)^n$ n'a pas de limite.`,
      ex: { q: R`Déterminer $\lim\left(3\times0{,}5^n+2\right)$ et $\lim\left(2^n-3^n\right)$.`, s: [
        R`$-1<0{,}5<1$ donc $0{,}5^n\to0$ : la limite est $2$.`,
        R`$2^n-3^n$ : forme « $\infty-\infty$ ». On factorise : $3^n\left(\left(\tfrac23\right)^n-1\right)$.`,
        R`$\left(\tfrac23\right)^n\to0$ donc la parenthèse tend vers $-1$, et $3^n\to+\infty$ : la limite est $-\infty$.`
      ] },
      qcm: [
        { q: R`$\lim\left(-2\times1{,}1^n\right)$ vaut :`, o: [R`$-\infty$`, R`$+\infty$`, R`$0$`, R`$-2$`], e: R`$1{,}1>1$ donc $1{,}1^n\to+\infty$, multiplié par $-2$.` },
        { q: R`Pour quelle raison $q$ la suite $(q^n)$ n'a-t-elle pas de limite ?`, o: [R`$q=-3$`, R`$q=0{,}9$`, R`$q=-0{,}9$`, R`$q=1$`], e: R`Pour $q\leq-1$, les termes changent de signe en grandissant (ou restent $\pm1$).` }
      ],
      pb: { q: R`Calcule $\lim\left(5\times0{,}8^n-4\right)$.`, a: [-4], u: "",
        h: R`$0{,}8$ est entre $-1$ et $1$.`,
        s: [R`$-1<0{,}8<1$ donc $\lim0{,}8^n=0$.`, R`Donc $\lim\left(5\times0{,}8^n-4\right)=-4$.`] },
      kw: "suite géométrique q puissance limite"
    }),
    L("C", "Forme indéterminée : quelle méthode choisir ?", "EamanhMuFkc", {
      idea: "Face à une forme indéterminée, on reconnaît le type d'expression, et chaque type a sa méthode.",
      ess: [
        R`Polynôme ou quotient de polynômes : **factoriser par le terme dominant**.`,
        R`Différence avec des racines carrées : **quantité conjuguée**.`,
        R`Puissances $a^n$, $b^n$ : factoriser par la plus grande puissance ($q^n$ avec $q$ le plus grand).`,
        R`Présence de $(-1)^n$, $\cos n$, $\sin n$ : **comparaison** ou **gendarmes**.`
      ],
      f: [R`\dfrac{2^n+3^n}{3^n}=\left(\tfrac23\right)^n+1`],
      trap: R`Conclure « forme indéterminée donc pas de limite » : une forme indéterminée veut seulement dire qu'il faut transformer l'écriture.`,
      ex: { q: R`Pour chaque suite, choisir la méthode : $a_n=\dfrac{n^2+\cos n}{n^2}$, $b_n=\sqrt{n+3}-\sqrt n$, $c_n=\dfrac{4^n-1}{4^n+2^n}$.`, s: [
        R`$a_n$ contient $\cos n$ : gendarmes, avec $\dfrac{n^2-1}{n^2}\leq a_n\leq\dfrac{n^2+1}{n^2}$ ; limite $1$.`,
        R`$b_n$ : quantité conjuguée, $b_n=\dfrac{3}{\sqrt{n+3}+\sqrt n}\to0$.`,
        R`$c_n$ : on factorise par $4^n$, $c_n=\dfrac{1-\left(\frac14\right)^n}{1+\left(\frac12\right)^n}\to1$.`
      ] },
      qcm: [
        { q: R`Pour $\lim\left(\sqrt{4n^2+1}-2n\right)$, quelle méthode ?`, o: ["la quantité conjuguée", "les gendarmes", "la limite monotone", "aucune, c'est impossible"], e: R`Différence de deux termes dont un avec racine : « $\infty-\infty$ ».` },
        { q: R`$\lim\dfrac{5^n}{5^n+3^n}$ vaut :`, o: [R`$1$`, R`$0$`, R`$+\infty$`, R`$\dfrac53$`], e: R`$=\dfrac{1}{1+\left(\frac35\right)^n}\to1$.` }
      ],
      pb: { q: R`Calcule $\lim\dfrac{2^n+3^n}{3^n}$.`, a: [1], u: "",
        h: R`Sépare en deux fractions.`,
        s: [R`$\dfrac{2^n+3^n}{3^n}=\left(\dfrac23\right)^n+1$.`, R`$-1<\dfrac23<1$ donc $\left(\dfrac23\right)^n\to0$ : la limite est $1$.`] },
      kw: "forme indéterminée méthode choisir"
    }),
    L("D", "Suites arithmético-géométriques", "vGSumb3rqJ0", {
      idea: R`$u_{n+1}=au_n+b$ n'est ni arithmétique ni géométrique, mais l'écart avec son « point d'équilibre » est géométrique.`,
      ess: [
        R`Suite $u_{n+1}=au_n+b$ avec $a\neq1$. Le point fixe $\ell$ vérifie $\ell=a\ell+b$, soit $\ell=\dfrac{b}{1-a}$.`,
        R`La suite $v_n=u_n-\ell$ est géométrique de raison $a$ : $v_{n+1}=av_n$.`,
        R`Donc $v_n=v_0\,a^n$ et $u_n=(u_0-\ell)\,a^n+\ell$.`,
        R`Si $-1<a<1$, $a^n\to0$ et $u_n\to\ell$.`
      ],
      f: [R`\ell=\dfrac{b}{1-a}\qquad u_n=(u_0-\ell)\,a^n+\ell`],
      trap: R`Ne pas savoir montrer que $(v_n)$ est géométrique : on calcule $v_{n+1}=u_{n+1}-\ell=au_n+b-\ell$ et on fait apparaître $a(u_n-\ell)$.`,
      ex: { q: R`$u_0=10$ et $u_{n+1}=0{,}5u_n+3$. On pose $v_n=u_n-6$. Exprimer $u_n$ et trouver sa limite.`, s: [
        R`$v_{n+1}=u_{n+1}-6=0{,}5u_n-3=0{,}5(u_n-6)=0{,}5v_n$ : $(v_n)$ est géométrique de raison $0{,}5$.`,
        R`$v_0=10-6=4$, donc $v_n=4\times0{,}5^n$ et $u_n=4\times0{,}5^n+6$.`,
        R`$0{,}5^n\to0$ donc $\lim u_n=6$.`
      ] },
      qcm: [
        { q: R`Le point fixe de $u_{n+1}=0{,}2u_n+8$ est :`, o: [R`$10$`, R`$8$`, R`$40$`, R`$6{,}4$`], e: R`$\ell=\dfrac{8}{1-0{,}2}=\dfrac{8}{0{,}8}=10$.` },
        { q: R`$u_n=3\times0{,}9^n+20$. Sa limite est :`, o: [R`$20$`, R`$23$`, R`$+\infty$`, R`$0$`], e: R`$0{,}9^n\to0$.` }
      ],
      pb: { q: R`$u_0=1$ et $u_{n+1}=0{,}8u_n+2$. Écris $u_n=A\times0{,}8^n+B$ : donne $A$ puis $B$.`, a: [-9, 10], ord: 1, u: "A ; B",
        h: R`Point fixe $\ell=\dfrac{2}{1-0{,}8}$, puis $A=u_0-\ell$.`,
        s: [R`$\ell=\dfrac{2}{0{,}2}=10$, et $v_n=u_n-10$ est géométrique de raison $0{,}8$.`, R`$v_0=1-10=-9$, donc $u_n=-9\times0{,}8^n+10$.`, R`$A=-9$ et $B=10$ (et $u_n\to10$).`] },
      kw: "arithmético-géométrique suite auxiliaire point fixe"
    }),
    L("D", "Suite arithmético-géométrique avec un paramètre", "niaPvuiQ9ig", {
      idea: "Dans les problèmes concrets (population, stock, médicament), on règle un paramètre pour que la suite se stabilise là où on veut.",
      ess: [
        R`Modèle : $u_{n+1}=au_n+k$ ($0<a<1$) : chaque étape garde une proportion $a$ et ajoute $k$.`,
        R`La limite vaut $\ell=\dfrac{k}{1-a}$ : elle dépend du paramètre $k$.`,
        R`Pour obtenir une limite voulue $L$ : $k=L(1-a)$.`,
        R`On justifie toujours avec la suite auxiliaire $v_n=u_n-\ell$, géométrique de raison $a$.`
      ],
      f: [R`\ell=\dfrac{k}{1-a}\iff k=\ell\,(1-a)`],
      trap: R`Oublier que la limite ne dépend pas de $u_0$ : la valeur de départ ne change que la vitesse d'approche.`,
      ex: { q: R`Un lac contient $u_n$ tonnes de poissons l'année $n$ : $u_{n+1}=0{,}9u_n+k$. Quel repeuplement $k$ pour stabiliser la population à $500$ tonnes ?`, s: [
        R`La limite est $\ell=\dfrac{k}{1-0{,}9}=10k$.`,
        R`On veut $10k=500$, donc $k=50$ tonnes par an.`,
        R`Vérification : $v_n=u_n-500$ vérifie $v_{n+1}=0{,}9v_n$, donc $u_n\to500$.`
      ] },
      qcm: [
        { q: R`$u_{n+1}=0{,}5u_n+k$. Pour que $u_n\to40$, il faut :`, o: [R`$k=20$`, R`$k=40$`, R`$k=80$`, R`$k=0{,}5$`], e: R`$k=40\times(1-0{,}5)=20$.` },
        { q: R`Si on double $u_0$ (même $a$, même $k$), la limite :`, o: ["ne change pas", "double", "est divisée par 2", "devient infinie"], e: R`$\ell=\dfrac{k}{1-a}$ ne dépend pas de $u_0$.` }
      ],
      pb: { q: R`$u_{n+1}=0{,}75u_n+k$. Quelle valeur de $k$ faut-il pour que la suite converge vers $300$ ?`, a: [75], u: "k",
        h: R`$\ell=\dfrac{k}{1-0{,}75}=4k$.`,
        s: [R`La limite vaut $\dfrac{k}{0{,}25}=4k$.`, R`$4k=300\iff k=75$.`] },
      kw: "paramètre modèle population stabiliser"
    }),
    L("D", "Suite auxiliaire avec l'inverse", "sEbY9ZVDO_A", {
      idea: R`Certaines suites deviennent arithmétiques quand on regarde leur inverse : on pose $v_n=\dfrac1{u_n}$ et tout se simplifie.`,
      ess: [
        R`Pour $u_{n+1}=\dfrac{u_n}{1+cu_n}$ (avec $u_n>0$), on pose $v_n=\dfrac1{u_n}$.`,
        R`$v_{n+1}=\dfrac{1+cu_n}{u_n}=\dfrac1{u_n}+c=v_n+c$ : $(v_n)$ est **arithmétique** de raison $c$.`,
        R`Donc $v_n=v_0+nc$ et $u_n=\dfrac{1}{v_0+nc}$.`,
        R`Si $c>0$, $v_n\to+\infty$ et $u_n\to0$.`
      ],
      f: [R`v_n=\dfrac1{u_n}\ \Rightarrow\ v_{n+1}=v_n+c\ \Rightarrow\ u_n=\dfrac1{v_0+nc}`],
      trap: R`Poser $v_n=\dfrac1{u_n}$ sans vérifier que $u_n\neq0$ : on le montre par récurrence ($u_n>0$).`,
      ex: { q: R`$u_0=1$ et $u_{n+1}=\dfrac{u_n}{1+u_n}$. Exprimer $u_n$ en fonction de $n$.`, s: [
        R`Par récurrence, $u_n>0$. On pose $v_n=\dfrac1{u_n}$.`,
        R`$v_{n+1}=\dfrac{1+u_n}{u_n}=v_n+1$ : arithmétique de raison $1$, $v_0=1$.`,
        R`$v_n=1+n$, donc $u_n=\dfrac{1}{n+1}$, et $\lim u_n=0$.`
      ] },
      qcm: [
        { q: R`$u_{n+1}=\dfrac{u_n}{1+3u_n}$ et $v_n=\dfrac1{u_n}$. Alors $(v_n)$ est :`, o: [R`arithmétique de raison $3$`, R`géométrique de raison $3$`, R`arithmétique de raison $\dfrac13$`, "constante"], e: R`$v_{n+1}=\dfrac{1+3u_n}{u_n}=v_n+3$.` },
        { q: R`Si $v_n=2+5n$ et $u_n=\dfrac1{v_n}$, alors $\lim u_n=$`, o: [R`$0$`, R`$\dfrac12$`, R`$\dfrac15$`, R`$+\infty$`], e: R`$v_n\to+\infty$ donc $u_n\to0$.` }
      ],
      pb: { q: R`$u_0=1$ et $u_{n+1}=\dfrac{u_n}{1+2u_n}$. Avec $v_n=\dfrac1{u_n}$, calcule $u_{10}$.`, a: [1 / 21], u: "u₁₀",
        h: R`$(v_n)$ est arithmétique de raison $2$ et $v_0=1$.`,
        s: [R`$v_{n+1}=\dfrac{1+2u_n}{u_n}=v_n+2$, $v_0=1$.`, R`$v_n=1+2n$, donc $u_n=\dfrac1{2n+1}$.`, R`$u_{10}=\dfrac{1}{21}$.`] },
      kw: "suite auxiliaire inverse arithmétique homographique"
    }),
    L("D", "Suites adjacentes", "64-pLx-yf2c", {
      idea: R`Une suite qui monte et une suite qui descend, de plus en plus proches : elles se rejoignent forcément au même point. (Notion hors programme officiel, mais classique dans les exercices guidés.)`,
      ess: [
        R`$(u_n)$ et $(v_n)$ sont **adjacentes** si $(u_n)$ est croissante, $(v_n)$ décroissante et $\lim(v_n-u_n)=0$.`,
        R`Deux suites adjacentes convergent vers la **même** limite $\ell$, et $u_n\leq\ell\leq v_n$ pour tout $n$.`,
        R`L'encadrement $u_n\leq\ell\leq v_n$ donne des valeurs approchées de $\ell$ avec une précision $v_n-u_n$.`
      ],
      f: [R`u_n\nearrow,\ v_n\searrow,\ v_n-u_n\to0\ \Rightarrow\ u_n\leq\ell\leq v_n`],
      trap: R`Oublier une des trois conditions (croissance, décroissance, écart qui tend vers $0$).`,
      ex: { q: R`$u_n=1-\dfrac1n$ et $v_n=1+\dfrac1{n^2}$ ($n\geq1$). Sont-elles adjacentes ?`, s: [
        R`$u_{n+1}-u_n=\dfrac1n-\dfrac1{n+1}>0$ : $(u_n)$ est croissante.`,
        R`$v_{n+1}-v_n=\dfrac1{(n+1)^2}-\dfrac1{n^2}<0$ : $(v_n)$ est décroissante.`,
        R`$v_n-u_n=\dfrac1{n^2}+\dfrac1n\to0$ : elles sont adjacentes et convergent vers $1$.`
      ] },
      qcm: [
        { q: R`Si $(u_n)$ et $(v_n)$ sont adjacentes de limite $\ell$, alors pour tout $n$ :`, o: [R`$u_n\leq\ell\leq v_n$`, R`$v_n\leq\ell\leq u_n$`, R`$u_n=v_n$`, R`$\ell=0$`], e: "La suite croissante reste sous la limite, la décroissante au-dessus." },
        { q: R`$u_n=-\dfrac1n$ et $v_n=\dfrac1n$ : limite commune ?`, o: [R`$0$`, R`$1$`, R`$-1$`, "aucune"], e: R`Croissante, décroissante, écart $\dfrac2n\to0$ : limite $0$.` }
      ],
      pb: { q: R`$u_n=2-\dfrac{1}{n+1}$ et $v_n=2+\dfrac{1}{(n+1)^2}$ sont adjacentes. Quelle est leur limite commune ?`, a: [2], u: "ℓ",
        h: "Calcule la limite de l'une des deux.",
        s: [R`$\dfrac1{n+1}\to0$ donc $u_n\to2$.`, R`Les suites adjacentes ont la même limite : $\ell=2$.`] },
      kw: "suites adjacentes encadrement"
    })
  ],
  fiche: [
    { t: "Limites de référence", items: [R`$n$, $n^2$, $n^k$, $\sqrt n\to+\infty$ ; leurs inverses $\to0$.`, R`$q>1$ : $q^n\to+\infty$ ; $-1<q<1$ : $q^n\to0$ ; $q\leq-1$ : pas de limite.`], f: [R`\lim\dfrac1{n^k}=0\qquad\lim q^n=0\ (|q|<1)`] },
    { t: "Opérations", items: [R`Somme : seul « $+\infty-\infty$ » est indéterminé.`, R`Produit : « $0\times\infty$ » indéterminé.`, R`Quotient : « $\frac\infty\infty$ » et « $\frac00$ » indéterminés ; $\frac{\ell}{0^+}=\pm\infty$.`], trap: R`Une forme indéterminée n'est pas une réponse : on transforme l'écriture.` },
    { t: "Lever une indétermination", items: [R`Polynômes, fractions : factoriser par le terme dominant.`, R`Racines : quantité conjuguée $\sqrt A-\sqrt B=\frac{A-B}{\sqrt A+\sqrt B}$.`, R`Puissances : factoriser par la plus grande.`] },
    { t: "Théorèmes", items: [R`Comparaison : $u_n\geq v_n\to+\infty\Rightarrow u_n\to+\infty$.`, R`Gendarmes : $v_n\leq u_n\leq w_n$ avec même limite $\ell$.`, R`Limite monotone : croissante majorée (ou décroissante minorée) $\Rightarrow$ convergente.`, R`$u_{n+1}=f(u_n)$, $f$ continue : $f(\ell)=\ell$.`] },
    { t: "Arithmético-géométrique", items: [R`$u_{n+1}=au_n+b$ : $\ell=\frac{b}{1-a}$, $v_n=u_n-\ell$ géométrique de raison $a$.`], f: [R`u_n=(u_0-\ell)a^n+\ell`] }
  ],
  ds: [
    { q: R`$\lim\left(3-\dfrac{5}{\sqrt n}\right)$ vaut :`, o: [R`$3$`, R`$-\infty$`, R`$-2$`, R`$0$`], e: R`$\dfrac5{\sqrt n}\to0$.`, pt: 2 },
    { q: R`$\lim(n^2-7n)$ vaut :`, o: [R`$+\infty$`, R`$-\infty$`, R`$0$`, "forme indéterminée sans réponse"], e: R`$n^2\left(1-\frac7n\right)\to+\infty$.`, pt: 2 },
    { q: R`$\lim\dfrac{3n^2-n}{6n^2+1}$ vaut :`, o: [R`$\dfrac12$`, R`$3$`, R`$0$`, R`$+\infty$`], e: R`Quotient des termes dominants : $\dfrac{3n^2}{6n^2}$.`, pt: 3 },
    { q: R`$\lim\left(0{,}3^n+4\right)$ vaut :`, o: [R`$4$`, R`$4{,}3$`, R`$+\infty$`, R`$0$`], e: R`$0{,}3^n\to0$.`, pt: 2 },
    { q: R`$\lim\dfrac{\sin n}{n}$ vaut :`, o: [R`$0$`, R`$1$`, "pas de limite", R`$+\infty$`], e: R`Gendarmes : $-\frac1n\leq\frac{\sin n}{n}\leq\frac1n$.`, pt: 3 },
    { q: R`$\lim\left(\sqrt{n^2+6n}-n\right)$ vaut :`, o: [R`$3$`, R`$6$`, R`$0$`, R`$+\infty$`], e: R`Quantité conjuguée : $\dfrac{6n}{\sqrt{n^2+6n}+n}\to\dfrac62$.`, pt: 3 },
    { q: R`Une suite croissante majorée par $5$ :`, o: [R`converge vers une limite $\leq5$`, R`converge vers $5$`, R`tend vers $+\infty$`, "n'a pas de limite"], e: "Limite monotone : elle converge, la limite est au plus 5.", pt: 2 },
    { q: R`$u_{n+1}=0{,}6u_n+4$. Sa limite est :`, o: [R`$10$`, R`$4$`, R`$6{,}67$`, R`$+\infty$`], e: R`$\ell=\dfrac{4}{0{,}4}=10$.`, pt: 3 },
    { q: R`$\lim\left(n+(-1)^n\right)$ vaut :`, o: [R`$+\infty$`, "pas de limite", R`$1$`, R`$0$`], e: R`$u_n\geq n-1\to+\infty$ (comparaison).`, pt: 2 },
    { q: R`$\lim(2^n-5^n)$ vaut :`, o: [R`$-\infty$`, R`$+\infty$`, R`$0$`, R`$-3$`], e: R`$5^n\left(\left(\frac25\right)^n-1\right)$ : $(+\infty)\times(-1)$.`, pt: 3 }
  ]
};
