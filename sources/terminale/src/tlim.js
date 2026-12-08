const { R, L } = require("./_h");
const INF = Infinity;
const lim = (a, f) => R`\lim\limits_{x\to ${a}}${f}`;
module.exports = {
  title: "Limites de fonctions",
  short: "Limites fonctions",
  tag: "Limites de référence, opérations, composition, exponentielle, formes indéterminées, comparaison, asymptotes.",
  intro: "Comment se comporte une fonction aux bornes de son domaine : au bout de l'infini, ou près d'une valeur interdite ? Tu vas calculer des limites, lever les indéterminations et interpréter les résultats avec les asymptotes, pour dresser des tableaux de variation complets.",
  goals: [
    R`Connaître les limites de référence ($x^n$, $\sqrt x$, $\frac1x$, $\mathrm e^x$) et les croissances comparées.`,
    R`Calculer des limites à gauche et à droite d'une valeur interdite.`,
    "Utiliser les opérations et la composition de limites.",
    "Lever une indétermination : terme dominant, identités remarquables, quantité conjuguée, taux d'accroissement.",
    "Utiliser comparaison et gendarmes ; interpréter les asymptotes horizontales, verticales et obliques."
  ],
  prereq: [
    "Limites de suites (même logique et mêmes formes indéterminées).",
    "Fonction exponentielle (Première).",
    "Dérivée en un point comme limite du taux d'accroissement."
  ],
  parts: [["A", "Limites de référence"], ["B", "Opérations et composition"], ["C", "Lever une indétermination"], ["D", "Comparaison et taux d'accroissement"], ["E", "Bornes du domaine et asymptotes"]],
  lab: null,
  lessons: [
    L("A", "Les limites de référence", "G0QjZea7gpc", {
      idea: R`Comme pour les suites, tout se ramène à quelques fonctions de base dont on connaît le comportement à l'infini et près de $0$.`,
      ess: [
        R`En $+\infty$ : $x^n$, $\sqrt x$, $\mathrm e^x\to+\infty$ ; $\dfrac1x$, $\dfrac1{x^n}$, $\dfrac1{\sqrt x}$, $\mathrm e^{-x}\to0$.`,
        R`En $-\infty$ : $x^n\to+\infty$ si $n$ pair, $-\infty$ si $n$ impair ; $\mathrm e^x\to0$ ; $\dfrac1{x^n}\to0$.`,
        R`En $0$ : $\dfrac1x\to+\infty$ si $x\to0^+$, $-\infty$ si $x\to0^-$ ; $\dfrac1{x^2}\to+\infty$.`,
        R`$\lim\limits_{x\to+\infty}f(x)=\ell$ : $f(x)$ s'approche de $\ell$ autant qu'on veut pour $x$ assez grand.`
      ],
      f: [R`\lim_{x\to+\infty}\mathrm e^x=+\infty\qquad\lim_{x\to-\infty}\mathrm e^x=0`, R`\lim_{x\to0^+}\dfrac1x=+\infty\qquad\lim_{x\to0^-}\dfrac1x=-\infty`],
      trap: R`$\lim\limits_{x\to-\infty}x^3=-\infty$ mais $\lim\limits_{x\to-\infty}x^2=+\infty$ : la parité de l'exposant compte.`,
      ex: { q: R`Déterminer $${lim("-\\infty", "\\left(x^2+\\mathrm e^x\\right)")}$ et $${lim("+\\infty", "\\left(4-\\dfrac{3}{\\sqrt x}\\right)")}$.`, s: [
        R`En $-\infty$ : $x^2\to+\infty$ et $\mathrm e^x\to0$, donc la somme tend vers $+\infty$.`,
        R`En $+\infty$ : $\dfrac3{\sqrt x}\to0$, donc la limite est $4$.`
      ] },
      qcm: [
        { q: R`$${lim("-\\infty", "x^3")}$ vaut :`, o: [R`$-\infty$`, R`$+\infty$`, R`$0$`, R`$3$`], e: "Exposant impair : le signe est conservé." },
        { q: R`$${lim("+\\infty", "\\mathrm e^{-x}")}$ vaut :`, o: [R`$0$`, R`$+\infty$`, R`$1$`, R`$-\infty$`], e: R`$\mathrm e^{-x}=\dfrac1{\mathrm e^x}$.` }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\left(3-\\dfrac{2}{x^2}\\right)")}$.`, a: [3], u: "",
        h: R`$\dfrac2{x^2}\to0$.`,
        s: [R`$x^2\to+\infty$ donc $\dfrac2{x^2}\to0$ : la limite est $3$.`] },
      kw: "limites de référence fonctions infini zéro"
    }),
    L("A", "Limites à gauche et à droite d'une valeur interdite", "tQwWjGnij88", {
      idea: R`Près d'une valeur interdite, le dénominateur tend vers $0$ : tout dépend de son **signe**, d'où les limites à gauche ($a^-$) et à droite ($a^+$).`,
      ess: [
        R`$x\to a^+$ : $x$ tend vers $a$ en restant plus grand ; $x\to a^-$ : en restant plus petit.`,
        R`Si le numérateur tend vers $\ell\neq0$ et le dénominateur vers $0$, la limite est infinie : on trouve son signe avec un tableau de signes du dénominateur.`,
        R`Exemple : $\dfrac1{x-2}$ : en $2^+$, $x-2\to0^+$, limite $+\infty$ ; en $2^-$, $x-2\to0^-$, limite $-\infty$.`
      ],
      f: [R`\dfrac{\ell}{0^+}=\pm\infty\quad\dfrac{\ell}{0^-}=\mp\infty\quad(\text{signe de }\ell)`],
      trap: R`Écrire « $\frac{3}{0}=+\infty$ » sans regarder le signe du dénominateur de chaque côté.`,
      ex: { q: R`Limites de $f(x)=\dfrac{x+1}{x-2}$ en $2^+$ et en $2^-$.`, s: [
        R`Numérateur : $x+1\to3>0$.`,
        R`En $2^+$ : $x-2\to0^+$, donc $f(x)\to+\infty$.`,
        R`En $2^-$ : $x-2\to0^-$, donc $f(x)\to-\infty$.`
      ] },
      qcm: [
        { q: R`$${lim("0^-", "\\dfrac{-2}{x}")}$ vaut :`, o: [R`$+\infty$`, R`$-\infty$`, R`$0$`, R`$-2$`], e: R`$\dfrac{-2}{0^-}$ : négatif sur négatif, $+\infty$.` },
        { q: R`$${lim("1", "\\dfrac{1}{(x-1)^2}")}$ vaut :`, o: [R`$+\infty$`, R`$-\infty$`, "pas de limite", R`$1$`], e: "Un carré est positif des deux côtés." }
      ],
      pb: { q: R`Calcule $${lim("2^-", "\\dfrac{x+1}{x-2}")}$ (tape -inf pour $-\infty$).`, a: [-INF], u: "",
        h: R`Signe de $x-2$ quand $x<2$.`,
        s: [R`Numérateur $\to3$.`, R`Pour $x<2$, $x-2<0$ : $x-2\to0^-$.`, R`Limite : $-\infty$.`] },
      kw: "limite à gauche à droite valeur interdite asymptote verticale"
    }),
    L("B", "Limite d'une somme ou d'une différence", "rrgEaqwFQj8", {
      idea: R`Mêmes règles que pour les suites : on ajoute les limites, sauf si $+\infty$ et $-\infty$ s'affrontent.`,
      ess: [
        R`$\ell+\ell'$ ; $\ell+(\pm\infty)=\pm\infty$ ; $(+\infty)+(+\infty)=+\infty$ ; $(-\infty)+(-\infty)=-\infty$.`,
        R`« $+\infty-\infty$ » est une forme indéterminée.`,
        R`On précise toujours où tend $x$ ($+\infty$, $-\infty$, $a^+$…).`
      ],
      f: [R`(+\infty)+(-\infty):\ \text{FI}`],
      trap: R`Oublier que $\mathrm e^x\to0$ en $-\infty$ et non $-\infty$.`,
      ex: { q: R`$${lim("+\\infty", "\\left(x^2+\\sqrt x-3\\right)")}$ ?`, s: [R`Chaque terme tend vers $+\infty$ ou une constante : la limite est $+\infty$.`] },
      qcm: [
        { q: R`$${lim("-\\infty", "\\left(x-\\mathrm e^x\\right)")}$ :`, o: [R`$-\infty$`, R`$+\infty$`, "FI", R`$0$`], e: R`$x\to-\infty$ et $\mathrm e^x\to0$.` },
        { q: R`$${lim("+\\infty", "\\left(\\mathrm e^x-x^2\\right)")}$ est au départ :`, o: ["une forme indéterminée", R`égale à $0$`, R`égale à $-\infty$`, "impossible"], e: R`« $+\infty-\infty$ » (on verra qu'elle vaut $+\infty$).` }
      ],
      pb: { q: R`Calcule $${lim("-\\infty", "\\left(5+\\dfrac3x-\\mathrm e^{x}\\right)")}$.`, a: [5], u: "",
        h: R`En $-\infty$, $\mathrm e^x\to0$.`,
        s: [R`$\dfrac3x\to0$ et $\mathrm e^x\to0$ : limite $5$.`] },
      kw: "somme différence limites fonctions"
    }),
    L("B", "Limite d'un quotient", "J2W5MunmMRw", {
      idea: R`On divise les limites quand c'est possible ; « $\frac{\infty}{\infty}$ » et « $\frac00$ » sont les deux pièges.`,
      ess: [
        R`$\dfrac{\ell}{\ell'}$ si $\ell'\neq0$ ; $\dfrac{\ell}{\pm\infty}=0$ ; $\dfrac{\pm\infty}{\ell'}=\pm\infty$ (signes).`,
        R`$\dfrac{\ell\neq0}{0^\pm}=\pm\infty$ selon les signes.`,
        R`Formes indéterminées : $\dfrac{\infty}{\infty}$ et $\dfrac00$.`
      ],
      f: [R`\dfrac{\ell}{\pm\infty}=0\qquad\dfrac{\infty}{\infty},\ \dfrac00:\ \text{FI}`],
      trap: R`Dire que « $\frac{\infty}{\infty}=1$ » : ça peut faire n'importe quoi.`,
      ex: { q: R`$${lim("+\\infty", "\\dfrac{3}{x^2+1}")}$ et $${lim("+\\infty", "\\dfrac{\\mathrm e^x}{2}")}$ ?`, s: [R`$\dfrac{3}{+\infty}=0$.`, R`$\dfrac{+\infty}{2}=+\infty$.`] },
      qcm: [
        { q: R`$${lim("+\\infty", "\\dfrac{-5}{\\sqrt x}")}$ vaut :`, o: [R`$0$`, R`$-\infty$`, R`$-5$`, "FI"], e: "Un réel divisé par l'infini." },
        { q: R`$${lim("0^+", "\\dfrac{\\mathrm e^x}{x}")}$ vaut :`, o: [R`$+\infty$`, R`$0$`, R`$1$`, "FI"], e: R`$\dfrac{1}{0^+}$.` }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\dfrac{2+\\frac1x}{\\mathrm e^{-x}+4}")}$.`, a: [0.5], u: "",
        h: "Numérateur et dénominateur ont des limites finies.",
        s: [R`Numérateur $\to2$, dénominateur $\to4$.`, R`Limite : $\dfrac24=\dfrac12$.`] },
      kw: "quotient limite fonction"
    }),
    L("B", "Limite d'un produit", "itGaSKQM4QM", {
      idea: R`On multiplie les limites avec la règle des signes ; le piège est « $0\times\infty$ ».`,
      ess: [
        R`$\ell\times\ell'$ ; $\ell\times(\pm\infty)=\pm\infty$ si $\ell\neq0$ (règle des signes) ; $\infty\times\infty=\infty$.`,
        R`« $0\times\infty$ » est une forme indéterminée.`
      ],
      f: [R`0\times\infty:\ \text{FI}`],
      trap: R`Conclure $0$ dès qu'un facteur tend vers $0$ : c'est faux si l'autre tend vers l'infini.`,
      ex: { q: R`$${lim("-\\infty", "(2-x)\\left(3+\\dfrac1x\\right)")}$ ?`, s: [R`$2-x\to+\infty$ et $3+\dfrac1x\to3$.`, R`Produit : $+\infty$.`] },
      qcm: [
        { q: R`$${lim("+\\infty", "x\\,\\mathrm e^{-x}")}$ est au départ de la forme :`, o: [R`$\infty\times0$ (FI)`, R`$+\infty$`, R`$0$`, R`$1$`], e: R`On verra par croissances comparées que c'est $0$.` },
        { q: R`$${lim("-\\infty", "(-2)\\,x^2")}$ :`, o: [R`$-\infty$`, R`$+\infty$`, R`$-2$`, R`$0$`], e: R`$-2\times(+\infty)$.` }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\left(1-\\dfrac1x\\right)\\left(3+\\mathrm e^{-x}\\right)")}$.`, a: [3], u: "",
        h: "Chaque facteur a une limite finie.",
        s: [R`$1-\frac1x\to1$ et $3+\mathrm e^{-x}\to3$.`, R`Produit : $3$.`] },
      kw: "produit limite fonction règle des signes"
    }),
    L("B", "Limites avec l'exponentielle et croissances comparées", "Ki67tXydr7k", {
      idea: R`L'exponentielle écrase toutes les puissances : en $+\infty$, $\mathrm e^x$ gagne contre $x^n$ ; en $-\infty$, $\mathrm e^x$ s'éteint plus vite que $x^n$ ne grandit.`,
      ess: [
        R`$\lim\limits_{x\to+\infty}\dfrac{\mathrm e^x}{x^n}=+\infty$ et $\lim\limits_{x\to+\infty}x^n\mathrm e^{-x}=0$.`,
        R`$\lim\limits_{x\to-\infty}x^n\mathrm e^x=0$.`,
        R`Pour « $\mathrm e^x-x^2$ » en $+\infty$, on factorise par $\mathrm e^x$ : $\mathrm e^x\left(1-\dfrac{x^2}{\mathrm e^x}\right)\to+\infty$.`
      ],
      f: [R`\lim_{x\to+\infty}\dfrac{\mathrm e^x}{x^n}=+\infty\qquad\lim_{x\to-\infty}x^n\mathrm e^x=0`],
      trap: R`Croire que $x\mathrm e^x\to-\infty$ en $-\infty$ : c'est $0$ (croissances comparées).`,
      ex: { q: R`$${lim("+\\infty", "\\dfrac{\\mathrm e^x}{x^3}")}$ et $${lim("-\\infty", "x^2\\mathrm e^x")}$ ?`, s: [R`Croissances comparées : $+\infty$.`, R`Croissances comparées en $-\infty$ : $0$.`] },
      qcm: [
        { q: R`$${lim("+\\infty", "\\dfrac{x^5}{\\mathrm e^x}")}$ :`, o: [R`$0$`, R`$+\infty$`, R`$5$`, "FI sans réponse"], e: "L'exponentielle l'emporte." },
        { q: R`$${lim("+\\infty", "\\left(\\mathrm e^x-x\\right)")}$ :`, o: [R`$+\infty$`, R`$0$`, R`$-\infty$`, R`$1$`], e: R`$\mathrm e^x\left(1-\frac{x}{\mathrm e^x}\right)$.` }
      ],
      pb: { q: R`Calcule $${lim("-\\infty", "(x+2)\\,\\mathrm e^{x}")}$.`, a: [0], u: "",
        h: R`Développe : $x\mathrm e^x+2\mathrm e^x$.`,
        s: [R`$(x+2)\mathrm e^x=x\mathrm e^x+2\mathrm e^x$.`, R`$x\mathrm e^x\to0$ (croissances comparées) et $2\mathrm e^x\to0$.`, R`Limite : $0$.`] },
      kw: "exponentielle croissances comparées limite"
    }),
    L("B", "Composition de limites", "mgP13WiHUxM", {
      idea: "On calcule de l'intérieur vers l'extérieur : où va ce qu'il y a dans la fonction, puis où va la fonction à cet endroit.",
      ess: [
        R`Si $\lim\limits_{x\to a}u(x)=b$ et $\lim\limits_{X\to b}f(X)=c$, alors $\lim\limits_{x\to a}f(u(x))=c$.`,
        R`Rédaction : « on pose $X=u(x)$ ; quand $x\to a$, $X\to b$ ; or $\lim\limits_{X\to b}f(X)=c$ ».`,
        R`Exemples : $\mathrm e^{-x^2}\to0$ en $\pm\infty$ ; $\sqrt{\dfrac{4x+1}{x+3}}\to\sqrt4=2$ en $+\infty$.`
      ],
      f: [R`\lim_{x\to a}u(x)=b,\ \lim_{X\to b}f(X)=c\ \Rightarrow\ \lim_{x\to a}f(u(x))=c`],
      trap: R`Composer dans le mauvais ordre : on commence toujours par la fonction « intérieure ».`,
      ex: { q: R`$${lim("+\\infty", "\\mathrm e^{\\frac{1}{x}}")}$ et $${lim("+\\infty", "\\mathrm e^{-x^2+x}")}$ ?`, s: [
        R`$X=\dfrac1x\to0$ et $\mathrm e^X\to\mathrm e^0=1$.`,
        R`$-x^2+x=x^2\left(-1+\frac1x\right)\to-\infty$, et $\mathrm e^X\to0$ quand $X\to-\infty$ : limite $0$.`
      ] },
      qcm: [
        { q: R`$${lim("+\\infty", "\\sqrt{x^2+1}")}$ :`, o: [R`$+\infty$`, R`$1$`, R`$0$`, "FI"], e: R`$X=x^2+1\to+\infty$ et $\sqrt X\to+\infty$.` },
        { q: R`$${lim("0^+", "\\mathrm e^{-\\frac1x}")}$ :`, o: [R`$0$`, R`$+\infty$`, R`$1$`, R`$-\infty$`], e: R`$-\frac1x\to-\infty$ donc $\mathrm e^X\to0$.` }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\sqrt{\\dfrac{4x+1}{x+3}}")}$.`, a: [2], u: "",
        h: R`D'abord la limite de la fraction, puis la racine.`,
        s: [R`$\dfrac{4x+1}{x+3}\to4$ (termes dominants).`, R`$\sqrt X\to\sqrt4=2$ quand $X\to4$.`, R`Limite : $2$.`] },
      kw: "composition limites fonction composée"
    }),
    L("C", "Lever l'indétermination « +∞ − ∞ »", "8bShFWA-OdA", {
      idea: "On factorise par le terme qui « gagne » pour voir qui l'emporte.",
      ess: [
        R`Pour un polynôme en $\pm\infty$ : on factorise par le terme de plus haut degré ; la limite est celle de ce terme.`,
        R`Avec des racines : $x-\sqrt x=x\left(1-\dfrac1{\sqrt x}\right)\to+\infty$.`,
        R`Avec l'exponentielle : on factorise par $\mathrm e^x$.`
      ],
      f: [R`\lim_{x\to\pm\infty}(a_nx^n+\dots+a_0)=\lim_{x\to\pm\infty}a_nx^n`],
      trap: R`Oublier le signe en $-\infty$ : $-x^3\to+\infty$ quand $x\to-\infty$.`,
      ex: { q: R`$${lim("+\\infty", "\\left(x^2-3x\\right)")}$ et $${lim("+\\infty", "\\left(\\sqrt x-x\\right)")}$ ?`, s: [R`$x^2\left(1-\frac3x\right)\to+\infty$.`, R`$x\left(\frac1{\sqrt x}-1\right)$ : $(+\infty)\times(-1)=-\infty$.`] },
      qcm: [
        { q: R`$${lim("-\\infty", "\\left(x^3+x^2\\right)")}$ :`, o: [R`$-\infty$`, R`$+\infty$`, R`$0$`, "FI"], e: R`Terme dominant $x^3\to-\infty$.` },
        { q: R`$${lim("+\\infty", "\\left(x-\\mathrm e^x\\right)")}$ :`, o: [R`$-\infty$`, R`$+\infty$`, R`$0$`, R`$1$`], e: R`$\mathrm e^x\left(\frac{x}{\mathrm e^x}-1\right)\to(+\infty)\times(-1)$.` }
      ],
      pb: { q: R`Calcule $${lim("-\\infty", "\\left(2x^3-x^2+5\\right)")}$ (tape -inf pour $-\infty$).`, a: [-INF], u: "",
        h: R`Factorise par $2x^3$.`,
        s: [R`$2x^3\left(1-\dfrac1{2x}+\dfrac5{2x^3}\right)$.`, R`$2x^3\to-\infty$ et la parenthèse $\to1$ : $-\infty$.`] },
      kw: "forme indéterminée infini moins infini factoriser"
    }),
    L("C", "Factoriser par le terme le plus puissant", "OF_s0JP1rJs", {
      idea: R`Dans un quotient, on factorise en haut et en bas par le terme dominant : il ne reste que le « match » entre les termes dominants.`,
      ess: [
        R`En $\pm\infty$, la limite d'une fonction rationnelle est celle du quotient des termes de plus haut degré.`,
        R`Même degré : limite = quotient des coefficients ; degré du haut plus petit : $0$ ; plus grand : $\pm\infty$.`,
        R`Avec l'exponentielle : $\dfrac{\mathrm e^x+1}{\mathrm e^x-2}=\dfrac{1+\mathrm e^{-x}}{1-2\mathrm e^{-x}}\to1$ en $+\infty$.`
      ],
      f: [R`\lim_{x\to\pm\infty}\dfrac{a x^p+\dots}{b x^q+\dots}=\lim_{x\to\pm\infty}\dfrac{a x^p}{b x^q}`],
      trap: R`Appliquer cette règle en un point $a$ fini : elle ne marche qu'en $\pm\infty$.`,
      ex: { q: R`$${lim("-\\infty", "\\dfrac{3x^2+x}{1-x^2}")}$ ?`, s: [R`$\dfrac{x^2\left(3+\frac1x\right)}{x^2\left(\frac1{x^2}-1\right)}=\dfrac{3+\frac1x}{\frac1{x^2}-1}$.`, R`Limite : $\dfrac{3}{-1}=-3$.`] },
      qcm: [
        { q: R`$${lim("+\\infty", "\\dfrac{5x+2}{x^2-1}")}$ :`, o: [R`$0$`, R`$5$`, R`$+\infty$`, R`$-2$`], e: "Degré du bas plus grand." },
        { q: R`$${lim("+\\infty", "\\dfrac{2\\mathrm e^x+3}{\\mathrm e^x+1}")}$ :`, o: [R`$2$`, R`$3$`, R`$+\infty$`, R`$1$`], e: R`On factorise par $\mathrm e^x$.` }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\dfrac{6x^2-x+1}{3x^2+2}")}$.`, a: [2], u: "",
        h: R`Factorise par $x^2$.`,
        s: [R`$\dfrac{6-\frac1x+\frac1{x^2}}{3+\frac2{x^2}}\to\dfrac63=2$.`] },
      kw: "factoriser terme dominant fraction rationnelle exponentielle"
    }),
    L("C", "Lever « 0/0 » avec une identité remarquable", "ctkMteLGMg4", {
      idea: R`Si numérateur et dénominateur s'annulent en $a$, ils ont tous les deux le facteur $(x-a)$ : on factorise et on simplifie.`,
      ess: [
        R`Forme « $\frac00$ » en un point $a$ : on factorise par $(x-a)$ en haut et en bas.`,
        R`Identités utiles : $x^2-a^2=(x-a)(x+a)$, $x^2-2ax+a^2=(x-a)^2$.`,
        R`Pour un trinôme qui s'annule en $a$ : $ax^2+bx+c=a(x-x_1)(x-x_2)$.`,
        R`Après simplification, on remplace $x$ par $a$.`
      ],
      f: [R`\dfrac{x^2-a^2}{x-a}=x+a\quad(x\neq a)`],
      trap: R`Simplifier sans préciser $x\neq a$ : la simplification n'est valable que pour $x\neq a$.`,
      ex: { q: R`$${lim("2", "\\dfrac{x^2-4}{x-2}")}$ ?`, s: [R`« $\frac00$ ». $x^2-4=(x-2)(x+2)$.`, R`Pour $x\neq2$ : $\dfrac{x^2-4}{x-2}=x+2$.`, R`Limite : $2+2=4$.`] },
      qcm: [
        { q: R`$${lim("1", "\\dfrac{x^2-1}{x-1}")}$ :`, o: [R`$2$`, R`$0$`, R`$1$`, R`$+\infty$`], e: R`$x+1\to2$.` },
        { q: R`$${lim("3", "\\dfrac{x^2-5x+6}{x-3}")}$ :`, o: [R`$1$`, R`$-1$`, R`$0$`, R`$6$`], e: R`$x^2-5x+6=(x-2)(x-3)$ : limite $3-2=1$.` }
      ],
      pb: { q: R`Calcule $${lim("-1", "\\dfrac{x^2-1}{x+1}")}$.`, a: [-2], u: "",
        h: R`$x^2-1=(x-1)(x+1)$.`,
        s: [R`Pour $x\neq-1$ : $\dfrac{(x-1)(x+1)}{x+1}=x-1$.`, R`Limite : $-1-1=-2$.`] },
      kw: "zéro sur zéro factoriser identité remarquable"
    }),
    L("C", "Lever « 0/0 » avec la quantité conjuguée", "-x8fxFRN00k", {
      idea: "Une racine qui crée un « 0/0 » se débloque avec la quantité conjuguée, comme pour les suites.",
      ess: [
        R`On multiplie en haut et en bas par la quantité conjuguée de l'expression qui contient la racine.`,
        R`$(\sqrt x-2)(\sqrt x+2)=x-4$ : la racine disparaît et le facteur $(x-4)$ se simplifie.`,
        R`On conclut en remplaçant $x$ par la valeur.`
      ],
      f: [R`\dfrac{\sqrt x-\sqrt a}{x-a}=\dfrac{1}{\sqrt x+\sqrt a}`],
      trap: R`Multiplier seulement le numérateur par la quantité conjuguée : on change la valeur de la fraction.`,
      ex: { q: R`$${lim("4", "\\dfrac{\\sqrt x-2}{x-4}")}$ ?`, s: [R`$\dfrac{(\sqrt x-2)(\sqrt x+2)}{(x-4)(\sqrt x+2)}=\dfrac{x-4}{(x-4)(\sqrt x+2)}=\dfrac1{\sqrt x+2}$.`, R`Limite : $\dfrac14$.`] },
      qcm: [
        { q: R`$${lim("1", "\\dfrac{\\sqrt x-1}{x-1}")}$ :`, o: [R`$\dfrac12$`, R`$1$`, R`$0$`, R`$2$`], e: R`$\dfrac{1}{\sqrt x+1}\to\dfrac12$.` },
        { q: R`La quantité conjuguée de $\sqrt{x+5}-3$ est :`, o: [R`$\sqrt{x+5}+3$`, R`$\sqrt{x+5}-3$`, R`$\sqrt{x-5}+3$`, R`$x+5+9$`], e: "On change le signe central." }
      ],
      pb: { q: R`Calcule $${lim("9", "\\dfrac{x-9}{\\sqrt x-3}")}$.`, a: [6], u: "",
        h: R`Multiplie par $\sqrt x+3$ en haut et en bas.`,
        s: [R`$\dfrac{(x-9)(\sqrt x+3)}{x-9}=\sqrt x+3$ pour $x\neq9$.`, R`Limite : $3+3=6$.`] },
      kw: "quantité conjuguée racine zéro sur zéro"
    }),
    L("D", "Théorème de comparaison", "SNe39KE8_40", {
      idea: "Coincée au-dessus d'une fonction qui part à l'infini, une fonction y part aussi.",
      ess: [
        R`Si $f(x)\geq g(x)$ pour $x$ assez grand et $\lim\limits_{x\to+\infty}g(x)=+\infty$, alors $\lim\limits_{x\to+\infty}f(x)=+\infty$.`,
        R`Si $f(x)\leq h(x)$ et $\lim h=-\infty$, alors $\lim f=-\infty$.`,
        R`On l'utilise avec $-1\leq\sin x\leq1$, $-1\leq\cos x\leq1$.`
      ],
      f: [R`f\geq g,\ g\to+\infty\ \Rightarrow\ f\to+\infty`],
      trap: R`Majorer par une fonction qui tend vers $+\infty$ ne permet pas de conclure.`,
      ex: { q: R`$${lim("+\\infty", "\\left(x+\\sin x\\right)")}$ ?`, s: [R`$\sin x\geq-1$ donc $x+\sin x\geq x-1$.`, R`$x-1\to+\infty$ : par comparaison, la limite est $+\infty$.`] },
      qcm: [
        { q: R`$${lim("-\\infty", "\\left(x^3+\\cos x\\right)")}$ :`, o: [R`$-\infty$`, R`$+\infty$`, "pas de limite", R`$0$`], e: R`$x^3+\cos x\leq x^3+1\to-\infty$.` },
        { q: R`Si $f(x)\leq x^2$ pour tout $x$, alors en $+\infty$ :`, o: ["on ne peut rien conclure", R`$f\to+\infty$`, R`$f\to0$`, R`$f\to-\infty$`], e: "Majorer par une fonction qui tend vers +∞ ne dit rien." }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\left(2x-3\\cos x\\right)")}$ (tape inf pour $+\infty$).`, a: [INF], u: "",
        h: R`$-3\cos x\geq-3$.`,
        s: [R`$\cos x\leq1$ donc $-3\cos x\geq-3$ et $2x-3\cos x\geq2x-3$.`, R`$2x-3\to+\infty$ : par comparaison, $+\infty$.`] },
      kw: "théorème de comparaison minorer"
    }),
    L("D", "Théorème des gendarmes", "", {
      idea: "Encadrée par deux fonctions qui vont au même endroit, la fonction n'a pas le choix.",
      ess: [
        R`Si $g(x)\leq f(x)\leq h(x)$ et $\lim g=\lim h=\ell$, alors $\lim f=\ell$.`,
        R`Exemple classique : $\dfrac{\sin x}{x}\to0$ en $+\infty$ car $-\dfrac1x\leq\dfrac{\sin x}{x}\leq\dfrac1x$ (pour $x>0$).`
      ],
      f: [R`g\leq f\leq h,\ g\to\ell,\ h\to\ell\ \Rightarrow\ f\to\ell`],
      trap: R`Diviser un encadrement par un nombre négatif sans changer le sens des inégalités.`,
      ex: { q: R`$${lim("+\\infty", "\\dfrac{x+\\cos x}{x}")}$ ?`, s: [R`$x-1\leq x+\cos x\leq x+1$, puis division par $x>0$.`, R`$1-\frac1x\leq f(x)\leq1+\frac1x$ : les deux bornes tendent vers $1$.`, R`Limite : $1$.`] },
      qcm: [
        { q: R`$${lim("+\\infty", "\\dfrac{\\cos x}{x^2}")}$ :`, o: [R`$0$`, R`$1$`, "pas de limite", R`$+\infty$`], e: R`$-\frac1{x^2}\leq\frac{\cos x}{x^2}\leq\frac1{x^2}$.` },
        { q: R`$${lim("+\\infty", "\\sin x")}$ :`, o: ["n'existe pas", R`$0$`, R`$1$`, R`$+\infty$`], e: "Le sinus oscille sans se stabiliser." }
      ],
      pb: { q: R`Calcule $${lim("+\\infty", "\\dfrac{3x+\\cos x}{x}")}$.`, a: [3], u: "",
        h: R`Encadre $\cos x$ entre $-1$ et $1$.`,
        s: [R`$3-\frac1x\leq\dfrac{3x+\cos x}{x}\leq3+\frac1x$ (pour $x>0$).`, R`Gendarmes : limite $3$.`] },
      kw: "gendarmes encadrement sinus cosinus"
    }),
    L("D", "Reconnaître un taux d'accroissement caché", "kFvnRtiG_sU", {
      idea: R`Certaines formes « $\frac00$ » sont des taux d'accroissement : leur limite est un nombre dérivé.`,
      ess: [
        R`$\lim\limits_{x\to a}\dfrac{f(x)-f(a)}{x-a}=f'(a)$ si $f$ est dérivable en $a$.`,
        R`Limites classiques : $\lim\limits_{x\to0}\dfrac{\mathrm e^x-1}{x}=1$, $\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$, $\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=1$.`,
        R`Méthode : on identifie $f$ et $a$, on vérifie que le numérateur est $f(x)-f(a)$, puis on dérive.`
      ],
      f: [R`\lim_{x\to0}\dfrac{\mathrm e^x-1}{x}=1\qquad\lim_{x\to0}\dfrac{\sin x}{x}=1`],
      trap: R`Utiliser une limite classique sans la justifier : on dit « c'est le nombre dérivé de $\exp$ en $0$ ».`,
      ex: { q: R`$${lim("0", "\\dfrac{\\mathrm e^{x}-1}{x}")}$ ?`, s: [R`Avec $f(x)=\mathrm e^x$ et $a=0$ : $\dfrac{f(x)-f(0)}{x-0}$.`, R`Limite : $f'(0)=\mathrm e^0=1$.`] },
      qcm: [
        { q: R`$${lim("0", "\\dfrac{\\sin x}{x}")}$ :`, o: [R`$1$`, R`$0$`, "pas de limite", R`$+\infty$`], e: R`Nombre dérivé de $\sin$ en $0$ : $\cos0=1$.` },
        { q: R`$${lim("1", "\\dfrac{x^3-1}{x-1}")}$ :`, o: [R`$3$`, R`$1$`, R`$0$`, R`$+\infty$`], e: R`Nombre dérivé de $x^3$ en $1$ : $3$.` }
      ],
      pb: { q: R`Calcule $${lim("0", "\\dfrac{\\mathrm e^{2x}-1}{x}")}$.`, a: [2], u: "",
        h: R`Taux d'accroissement de $f(x)=\mathrm e^{2x}$ en $0$.`,
        s: [R`$\dfrac{\mathrm e^{2x}-1}{x}=\dfrac{f(x)-f(0)}{x-0}$ avec $f(x)=\mathrm e^{2x}$.`, R`$f'(x)=2\mathrm e^{2x}$, $f'(0)=2$.`, R`Limite : $2$.`] },
      kw: "taux d'accroissement nombre dérivé limite remarquable"
    }),
    L("E", "Limites aux bornes de l'ensemble de définition", "6borPjPXfaE", {
      idea: "Étudier une fonction, c'est connaître ses limites à chaque « bord » de son domaine : à l'infini et près des valeurs interdites.",
      ess: [
        R`On détermine d'abord l'ensemble de définition.`,
        R`On calcule une limite à chaque borne ouverte : en $\pm\infty$ et de chaque côté des valeurs interdites.`,
        R`Ces limites se placent aux extrémités du tableau de variation.`
      ],
      f: [R`\mathcal D_f=]a\,;+\infty[\ :\ \lim_{a^+}f\ \text{et}\ \lim_{+\infty}f`],
      trap: R`Calculer la limite à gauche de $a$ alors que la fonction n'est définie qu'à droite.`,
      ex: { q: R`$f(x)=\dfrac{2x+1}{x-3}$ sur $]3\,;+\infty[$ : limites aux bornes.`, s: [R`En $3^+$ : numérateur $\to7$, dénominateur $\to0^+$ : $+\infty$.`, R`En $+\infty$ : $\dfrac{2x}{x}\to2$.`] },
      qcm: [
        { q: R`$f(x)=\dfrac{1}{\sqrt x}$ est définie sur $]0;+\infty[$. Limite en $0^+$ :`, o: [R`$+\infty$`, R`$0$`, R`$1$`, R`$-\infty$`], e: R`$\frac1{0^+}$.` },
        { q: R`Combien de limites calcule-t-on pour $f$ définie sur $]-\infty;2[\cup]2;+\infty[$ ?`, o: ["4", "2", "1", "3"], e: R`$-\infty$, $2^-$, $2^+$, $+\infty$.` }
      ],
      pb: { q: R`$f(x)=\dfrac{x+5}{x+1}$ sur $]-1\,;+\infty[$. Calcule $\lim\limits_{x\to+\infty}f(x)$.`, a: [1], u: "",
        h: "Termes dominants.",
        s: [R`$\dfrac{x\left(1+\frac5x\right)}{x\left(1+\frac1x\right)}\to1$.`, R`(En $-1^+$ : $\frac{4}{0^+}=+\infty$.)`] },
      kw: "bornes ensemble de définition limites"
    }),
    L("E", "Dresser un tableau de variation complet", "suyDNlKHJrg", {
      idea: "Un tableau complet réunit tout : signe de la dérivée, variations, valeurs aux extremums et limites aux bornes.",
      ess: [
        R`Étapes : ensemble de définition, limites aux bornes, dérivée, signe de $f'$, variations, extremums.`,
        R`On place les limites aux extrémités des flèches et les valeurs exactes aux changements de sens.`,
        R`Exemple : $f(x)=x\mathrm e^{-x}$, $f'(x)=(1-x)\mathrm e^{-x}$ : croissante puis décroissante, maximum $f(1)=\dfrac1{\mathrm e}$.`
      ],
      f: [R`(x\,\mathrm e^{-x})'=(1-x)\,\mathrm e^{-x}`],
      trap: R`Oublier les limites aux bornes : le tableau n'est alors pas complet au bac.`,
      ex: { q: R`Tableau de variation de $f(x)=x\mathrm e^{-x}$ sur $\mathbb R$.`, s: [R`$f'(x)=(1-x)\mathrm e^{-x}$, du signe de $1-x$.`, R`$f$ croissante sur $]-\infty;1]$, décroissante sur $[1;+\infty[$, $f(1)=\mathrm e^{-1}$.`, R`$\lim_{-\infty}f=-\infty$ ; $\lim_{+\infty}f=0$ (croissances comparées).`] },
      qcm: [
        { q: R`Pour $f(x)=x\mathrm e^{-x}$, la limite en $+\infty$ est :`, o: [R`$0$`, R`$+\infty$`, R`$-\infty$`, R`$1$`], e: "Croissances comparées." },
        { q: R`Le signe de $(1-x)\mathrm e^{-x}$ est celui de :`, o: [R`$1-x$`, R`$\mathrm e^{-x}$`, R`$x$`, "toujours positif"], e: R`$\mathrm e^{-x}>0$.` }
      ],
      pb: { q: R`Quelle est la valeur du maximum de $f(x)=x\mathrm e^{-x}$ sur $\mathbb R$ ? (valeur exacte ou arrondie à $0{,}01$)`, a: [Math.exp(-1)], u: "",
        h: R`Maximum en $x=1$.`,
        s: [R`$f$ change de sens en $1$ (croissante puis décroissante).`, R`$f(1)=\mathrm e^{-1}=\dfrac1{\mathrm e}\approx0{,}37$.`] },
      kw: "tableau de variation complet limites extremum"
    }),
    L("E", "Asymptotes : interpréter graphiquement une limite", "ZuGvCrkZFJo", {
      idea: "Une limite finie à l'infini donne une droite horizontale dont la courbe se rapproche ; une limite infinie en un point donne une droite verticale.",
      ess: [
        R`Si $\lim\limits_{x\to\pm\infty}f(x)=\ell$, la droite $y=\ell$ est **asymptote horizontale** en $\pm\infty$.`,
        R`Si $\lim\limits_{x\to a}f(x)=\pm\infty$ (à gauche ou à droite), la droite $x=a$ est **asymptote verticale**.`,
        R`On lit aussi l'inverse sur un graphique : une asymptote se traduit par une limite.`
      ],
      f: [R`\lim_{\pm\infty}f=\ell\Rightarrow y=\ell\qquad\lim_{a}f=\pm\infty\Rightarrow x=a`],
      trap: R`Confondre $x=a$ (verticale) et $y=\ell$ (horizontale).`,
      ex: { q: R`$f(x)=\dfrac{3x-1}{x+2}$ : asymptotes ?`, s: [R`En $\pm\infty$ : limite $3$ : asymptote horizontale $y=3$.`, R`En $-2$ : numérateur $\to-7$, dénominateur $\to0$ : limites infinies, asymptote verticale $x=-2$.`] },
      qcm: [
        { q: R`$\lim\limits_{x\to+\infty}f(x)=-1$ signifie :`, o: [R`$y=-1$ est asymptote horizontale en $+\infty$`, R`$x=-1$ est asymptote verticale`, R`$f(-1)=+\infty$`, R`$f$ est décroissante`], e: "Limite finie à l'infini : horizontale." },
        { q: R`La courbe de $\frac{1}{x}$ a pour asymptotes :`, o: [R`$x=0$ et $y=0$`, R`$y=x$`, R`$x=1$ et $y=1$`, "aucune"], e: R`Limites infinies en $0$, nulle en $\pm\infty$.` }
      ],
      pb: { q: R`$f(x)=\dfrac{3x-1}{x+2}$. Sa courbe a une asymptote verticale $x=a$ et une asymptote horizontale $y=\ell$. Donne $a$ puis $\ell$.`, a: [-2, 3], ord: 1, u: "a ; ℓ",
        h: R`Valeur interdite et limite en $\pm\infty$.`,
        s: [R`Valeur interdite $-2$ avec numérateur non nul : $x=-2$.`, R`Limite en $\pm\infty$ : $3$, donc $y=3$.`] },
      kw: "asymptote horizontale verticale interprétation graphique"
    }),
    L("E", "Asymptote et position relative", "NTmQ4ulunOE", {
      idea: R`Pour savoir si la courbe est au-dessus ou au-dessous de son asymptote $y=\ell$, on étudie le signe de $f(x)-\ell$.`,
      ess: [
        R`Courbe au-dessus de $y=\ell$ là où $f(x)-\ell>0$, au-dessous là où $f(x)-\ell<0$.`,
        R`Astuce : écrire $f$ sous la forme $\ell+\dfrac{a}{x-b}$ par division ou réduction au même dénominateur.`,
        R`Exemple : $\dfrac{2x+3}{x+1}=2+\dfrac1{x+1}$.`
      ],
      f: [R`f(x)-\ell>0\iff\mathcal C_f\ \text{au-dessus de}\ y=\ell`],
      trap: R`Étudier le signe de $f(x)$ au lieu de $f(x)-\ell$.`,
      ex: { q: R`$f(x)=2+\dfrac1{x-1}$ : position par rapport à $y=2$ ?`, s: [R`$f(x)-2=\dfrac1{x-1}$.`, R`Positif pour $x>1$ : courbe au-dessus ; négatif pour $x<1$ : au-dessous.`] },
      qcm: [
        { q: R`$f(x)-3=\dfrac{-2}{x^2+1}$. La courbe est :`, o: [R`toujours sous $y=3$`, R`toujours au-dessus de $y=3$`, R`au-dessus pour $x>0$`, R`confondue avec $y=3$`], e: "Le quotient est toujours négatif." },
        { q: R`$f(x)=1+\mathrm e^{-x}$ : par rapport à $y=1$, la courbe est :`, o: ["toujours au-dessus", "toujours au-dessous", "au-dessus puis au-dessous", "sur la droite"], e: R`$\mathrm e^{-x}>0$.` }
      ],
      pb: { q: R`$f(x)=\dfrac{2x+3}{x+1}$. On écrit $f(x)-2=\dfrac{a}{x+1}$ : donne $a$.`, a: [1], u: "a",
        h: R`$f(x)-2=\dfrac{2x+3-2(x+1)}{x+1}$.`,
        s: [R`$f(x)-2=\dfrac{2x+3-2x-2}{x+1}=\dfrac1{x+1}$.`, R`$a=1$ : la courbe est au-dessus de $y=2$ pour $x>-1$.`] },
      kw: "position relative asymptote signe"
    }),
    L("E", "Asymptotes obliques", "Er2yw3jlhgU", {
      idea: R`Parfois la courbe ne se stabilise pas, mais elle colle à une droite penchée $y=ax+b$ : c'est une asymptote oblique. (Hors programme strict, souvent guidé dans les exercices.)`,
      ess: [
        R`La droite $y=ax+b$ est **asymptote oblique** en $+\infty$ si $\lim\limits_{x\to+\infty}\big(f(x)-(ax+b)\big)=0$.`,
        R`Souvent on écrit $f(x)=ax+b+g(x)$ avec $g(x)\to0$.`,
        R`Position relative : signe de $f(x)-(ax+b)=g(x)$.`
      ],
      f: [R`\lim_{x\to\pm\infty}\big(f(x)-(ax+b)\big)=0`],
      trap: R`Croire qu'une fonction qui tend vers l'infini a toujours une asymptote oblique : $x^2$ n'en a pas.`,
      ex: { q: R`$f(x)=x+1+\dfrac1x$ : asymptote oblique en $+\infty$ ?`, s: [R`$f(x)-(x+1)=\dfrac1x\to0$.`, R`$y=x+1$ est asymptote oblique ; la courbe est au-dessus pour $x>0$.`] },
      qcm: [
        { q: R`$f(x)=2x-3+\mathrm e^{-x}$ en $+\infty$ a pour asymptote :`, o: [R`$y=2x-3$`, R`$y=2x$`, R`$y=-3$`, "aucune"], e: R`$\mathrm e^{-x}\to0$.` },
        { q: R`$f(x)=x^2$ a-t-elle une asymptote oblique ?`, o: ["non", R`oui, $y=x$`, R`oui, $y=2x$`, R`oui, $y=0$`], e: R`$x^2-(ax+b)\to+\infty$ pour tous $a$, $b$.` }
      ],
      pb: { q: R`$f(x)=\dfrac{x^2+3x+1}{x}$ ($x\neq0$). Son asymptote oblique est $y=ax+b$ : donne $a$ puis $b$.`, a: [1, 3], ord: 1, u: "a ; b",
        h: R`Divise chaque terme par $x$.`,
        s: [R`$f(x)=x+3+\dfrac1x$.`, R`$f(x)-(x+3)=\dfrac1x\to0$ : $y=x+3$.`, R`$a=1$ et $b=3$.`] },
      kw: "asymptote oblique"
    })
  ],
  fiche: [
    { t: "Limites de référence", items: [R`En $+\infty$ : $x^n,\sqrt x,\mathrm e^x\to+\infty$ ; inverses $\to0$.`, R`En $-\infty$ : $\mathrm e^x\to0$ ; $x^n$ selon la parité.`, R`En $0^\pm$ : $\frac1x\to\pm\infty$.`] },
    { t: "Opérations et composition", items: [R`FI : $\infty-\infty$, $0\times\infty$, $\frac\infty\infty$, $\frac00$.`, R`Composition : de l'intérieur vers l'extérieur.`], f: [R`\lim_{x\to+\infty}\dfrac{\mathrm e^x}{x^n}=+\infty\quad\lim_{x\to-\infty}x^n\mathrm e^x=0`] },
    { t: "Lever une FI", items: [R`$\pm\infty$ : terme dominant.`, R`$\frac00$ en $a$ : factoriser par $(x-a)$, quantité conjuguée, ou taux d'accroissement.`], f: [R`\lim_{x\to0}\dfrac{\mathrm e^x-1}{x}=1`] },
    { t: "Asymptotes", items: [R`$\lim_{\pm\infty}f=\ell$ : $y=\ell$ ; $\lim_a f=\pm\infty$ : $x=a$.`, R`Position : signe de $f(x)-\ell$.`, R`Oblique : $f(x)-(ax+b)\to0$.`] }
  ],
  ds: [
    { q: R`$\lim\limits_{x\to-\infty}(x^4-x)$ :`, o: [R`$+\infty$`, R`$-\infty$`, R`$0$`, "FI"], e: "Terme dominant x⁴.", pt: 2 },
    { q: R`$\lim\limits_{x\to3^+}\dfrac{2}{3-x}$ :`, o: [R`$-\infty$`, R`$+\infty$`, R`$0$`, R`$\frac23$`], e: R`$3-x\to0^-$.`, pt: 3 },
    { q: R`$\lim\limits_{x\to+\infty}\dfrac{4x^2-1}{2x^2+x}$ :`, o: [R`$2$`, R`$4$`, R`$+\infty$`, R`$-1$`], e: "Termes dominants.", pt: 2 },
    { q: R`$\lim\limits_{x\to+\infty}x^2\mathrm e^{-x}$ :`, o: [R`$0$`, R`$+\infty$`, R`$1$`, "FI sans réponse"], e: "Croissances comparées.", pt: 2 },
    { q: R`$\lim\limits_{x\to2}\dfrac{x^2-4}{x-2}$ :`, o: [R`$4$`, R`$0$`, R`$2$`, R`$+\infty$`], e: R`$x+2\to4$.`, pt: 3 },
    { q: R`$\lim\limits_{x\to0}\dfrac{\mathrm e^x-1}{x}$ :`, o: [R`$1$`, R`$0$`, R`$\mathrm e$`, R`$+\infty$`], e: R`Nombre dérivé de $\exp$ en $0$.`, pt: 2 },
    { q: R`$\lim\limits_{x\to+\infty}\mathrm e^{-x^2}$ :`, o: [R`$0$`, R`$1$`, R`$+\infty$`, R`$-\infty$`], e: "Composition.", pt: 2 },
    { q: R`$f(x)=\dfrac{5x}{x-1}$ : asymptotes :`, o: [R`$x=1$ et $y=5$`, R`$x=5$ et $y=1$`, R`$x=-1$ et $y=5$`, R`$y=5x$`], e: "Valeur interdite 1, limite 5 à l'infini.", pt: 3 },
    { q: R`$\lim\limits_{x\to+\infty}\dfrac{\sin x}{x}$ :`, o: [R`$0$`, R`$1$`, "pas de limite", R`$+\infty$`], e: "Gendarmes.", pt: 2 }
  ]
};
