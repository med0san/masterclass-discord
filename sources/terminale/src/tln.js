const { R, L } = require("./_h");
module.exports = {
  title: "Fonction logarithme népérien",
  short: "Logarithme",
  tag: "Définition, équations et inéquations, propriétés algébriques, limites, croissances comparées, dérivée, études de fonctions.",
  intro: R`Le logarithme népérien $\ln$ « défait » l'exponentielle : il répond à la question « à quelle puissance faut-il élever $\mathrm e$ pour obtenir $x$ ? ». Il transforme les produits en sommes et permet de résoudre des équations où l'inconnue est en exposant.`,
  goals: [
    R`Connaître la définition de $\ln$ et ses liens avec $\exp$.`,
    R`Résoudre des équations et inéquations avec $\ln$ et $\exp$ (domaine compris).`,
    R`Utiliser $\ln(ab)=\ln a+\ln b$ et ses conséquences.`,
    "Calculer des limites (dont croissances comparées).",
    R`Dériver $\ln u$ et étudier des fonctions avec $\ln$.`
  ],
  prereq: [
    R`Fonction exponentielle : propriétés, dérivée, limites.`,
    "Suites géométriques.",
    "Résoudre une équation du second degré."
  ],
  parts: [["A", "Définition et domaine"], ["B", "Équations et inéquations"], ["C", "Propriétés et limites"], ["D", "Dérivée et études de fonctions"], ["E", "Applications aux suites"]],
  lab: null,
  lessons: [
    L("A", "Présentation de la fonction ln", "EV4mmZ0gAuA", {
      idea: R`$\ln x$ est l'exposant qu'il faut mettre à $\mathrm e$ pour obtenir $x$ : $\ln$ et $\exp$ se « défont » l'une l'autre.`,
      ess: [
        R`Pour tout $x>0$, $\ln x$ est l'**unique** réel $y$ tel que $\mathrm e^{y}=x$.`,
        R`$\mathrm e^{\ln x}=x$ pour $x>0$ et $\ln(\mathrm e^{x})=x$ pour tout réel $x$.`,
        R`Valeurs à connaître : $\ln1=0$, $\ln\mathrm e=1$.`,
        R`$\ln$ est définie, continue et **strictement croissante** sur $]0\,;+\infty[$ ; sa courbe est symétrique de celle de $\exp$ par rapport à $y=x$.`
      ],
      f: [R`y=\ln x\iff x=\mathrm e^{y}\quad(x>0)`, R`\ln1=0\qquad\ln\mathrm e=1`],
      trap: R`Écrire $\ln(-2)$ ou $\ln0$ : le logarithme n'est défini que pour $x>0$.`,
      ex: { q: R`Simplifier $\mathrm e^{\ln5}$, $\ln(\mathrm e^{-3})$ et résoudre $\mathrm e^{x}=4$.`, s: [R`$\mathrm e^{\ln5}=5$ ; $\ln(\mathrm e^{-3})=-3$.`, R`$\mathrm e^x=4\iff x=\ln4$.`] },
      qcm: [
        { q: R`$\ln\mathrm e^2$ vaut :`, o: [R`$2$`, R`$\mathrm e^2$`, R`$2\mathrm e$`, R`$1$`], e: R`$\ln(\mathrm e^x)=x$.` },
        { q: R`$\ln x<0$ pour :`, o: [R`$0<x<1$`, R`$x<0$`, R`$x>1$`, R`$x<1$`], e: R`$\ln$ est croissante et $\ln1=0$ (et définie pour $x>0$).` }
      ],
      pb: { q: R`Résous $\mathrm e^{x}=7$ (valeur exacte $\ln7$ ou arrondie à $0{,}01$).`, a: [Math.log(7)], u: "x",
        h: R`On applique $\ln$.`,
        s: [R`$\mathrm e^x=7\iff x=\ln7\approx1{,}95$.`] },
      kw: "logarithme népérien définition ln exp réciproque"
    }),
    L("A", "Ensemble de définition avec ln", "xzKuJozKoMw", {
      idea: R`$\ln(\dots)$ n'existe que si ce qui est dedans est strictement positif : on résout une inéquation.`,
      ess: [
        R`$\ln u(x)$ est défini si et seulement si $u(x)>0$.`,
        R`On résout $u(x)>0$ (affine, trinôme, quotient…) avec un tableau de signes si besoin.`,
        R`Pour une somme de logarithmes, il faut que **chaque** argument soit positif.`
      ],
      f: [R`\ln u(x)\ \text{existe}\iff u(x)>0`],
      trap: R`Écrire $u(x)\geq0$ : la valeur $0$ est interdite.`,
      ex: { q: R`Domaine de $f(x)=\ln(x^2-4)$.`, s: [R`$x^2-4>0\iff(x-2)(x+2)>0$.`, R`$\mathcal D=]-\infty;-2[\,\cup\,]2;+\infty[$.`] },
      qcm: [
        { q: R`Domaine de $\ln(x+3)$ :`, o: [R`$]-3;+\infty[$`, R`$[-3;+\infty[$`, R`$]3;+\infty[$`, R`$\mathbb R$`], e: R`$x+3>0$.` },
        { q: R`Domaine de $\ln(x^2+1)$ :`, o: [R`$\mathbb R$`, R`$]0;+\infty[$`, R`$]-1;+\infty[$`, R`$]1;+\infty[$`], e: R`$x^2+1>0$ toujours.` }
      ],
      pb: { q: R`$f(x)=\ln(6-2x)$ est définie sur $]-\infty\,;b[$. Donne $b$.`, a: [3], u: "b",
        h: R`$6-2x>0$.`,
        s: [R`$6-2x>0\iff x<3$.`, R`$\mathcal D=]-\infty;3[$, donc $b=3$.`] },
      kw: "domaine ensemble de définition ln"
    }),
    L("B", "Résoudre des équations avec ln et exp", "CzzUo8wg_iw", {
      idea: R`$\ln$ et $\exp$ étant strictement croissantes, on peut les « enlever » des deux côtés d'une égalité, à condition de respecter le domaine.`,
      ess: [
        R`Pour $a,b>0$ : $\ln a=\ln b\iff a=b$.`,
        R`$\ln x=k\iff x=\mathrm e^{k}$ ; $\mathrm e^{x}=k\iff x=\ln k$ si $k>0$ (aucune solution si $k\leq0$).`,
        R`Méthode : 1) domaine ; 2) on résout ; 3) on garde les solutions qui sont dans le domaine.`
      ],
      f: [R`\ln a=\ln b\iff a=b\quad(a,b>0)`, R`\ln x=k\iff x=\mathrm e^k`],
      trap: R`Oublier de vérifier que la solution est dans le domaine.`,
      ex: { q: R`Résoudre $\ln(x-1)=2$ et $\mathrm e^{2x+1}=3$.`, s: [R`Domaine $x>1$. $x-1=\mathrm e^2$, donc $x=1+\mathrm e^2$ (bien $>1$).`, R`$2x+1=\ln3$, donc $x=\dfrac{\ln3-1}{2}$.`] },
      qcm: [
        { q: R`Solution de $\ln x=-1$ :`, o: [R`$\mathrm e^{-1}$`, R`$-\mathrm e$`, "aucune", R`$-1$`], e: R`$x=\mathrm e^{-1}>0$.` },
        { q: R`Solution de $\mathrm e^x=-2$ :`, o: ["aucune", R`$\ln(-2)$`, R`$-\ln2$`, R`$\ln2$`], e: R`Une exponentielle est toujours positive.` }
      ],
      pb: { q: R`Résous $\ln(2x-1)=\ln(x+3)$.`, a: [4], u: "x",
        h: R`Domaine : $x>\frac12$. Puis $2x-1=x+3$.`,
        s: [R`Domaine : $2x-1>0$ et $x+3>0$, soit $x>\frac12$.`, R`$2x-1=x+3\iff x=4$, qui est bien dans le domaine.`, R`$S=\{4\}$.`] },
      kw: "équation ln exp domaine"
    }),
    L("B", "Équations avec un changement de variable", "QDHbdFy88Z0", {
      idea: R`Quand $\mathrm e^{2x}$ et $\mathrm e^{x}$ apparaissent ensemble, on pose $X=\mathrm e^{x}$ : on retombe sur une équation du second degré.`,
      ess: [
        R`$\mathrm e^{2x}=(\mathrm e^x)^2$ : on pose $X=\mathrm e^{x}$, avec $X>0$.`,
        R`On résout l'équation en $X$, on **rejette** les solutions $X\leq0$.`,
        R`On revient à $x$ : $x=\ln X$.`,
        R`Même idée avec $\ln$ : $(\ln x)^2-\ln x-2=0$, on pose $X=\ln x$.`
      ],
      f: [R`X=\mathrm e^x>0\qquad\mathrm e^{2x}=X^2`],
      trap: R`Garder une solution $X<0$ : $\mathrm e^x=-1$ n'a pas de solution.`,
      ex: { q: R`Résoudre $\mathrm e^{2x}+\mathrm e^{x}-6=0$.`, s: [R`$X=\mathrm e^x>0$ : $X^2+X-6=0$, $\Delta=25$, $X=2$ ou $X=-3$.`, R`$X=-3$ rejeté. $\mathrm e^x=2\iff x=\ln2$.`] },
      qcm: [
        { q: R`Pour $\mathrm e^{2x}-5\mathrm e^x+4=0$, on pose $X=\mathrm e^x$ et on obtient :`, o: [R`$X^2-5X+4=0$`, R`$2X-5X+4=0$`, R`$X^2-5X^2+4=0$`, R`$X-5\sqrt X+4=0$`], e: R`$\mathrm e^{2x}=X^2$.` },
        { q: R`$(\ln x)^2=4$ a pour solutions :`, o: [R`$\mathrm e^2$ et $\mathrm e^{-2}$`, R`$2$ et $-2$`, R`$\mathrm e^2$ seulement`, R`$\ln2$`], e: R`$\ln x=\pm2$.` }
      ],
      pb: { q: R`Résous $\mathrm e^{2x}-3\mathrm e^{x}+2=0$ (deux solutions, valeurs exactes ou arrondies à $0{,}01$).`, a: [0, Math.LN2], u: "x₁ ; x₂",
        h: R`$X^2-3X+2=0$ avec $X=\mathrm e^x$.`,
        s: [R`$X^2-3X+2=0\iff X=1$ ou $X=2$ (les deux sont positives).`, R`$\mathrm e^x=1\iff x=0$ ; $\mathrm e^x=2\iff x=\ln2\approx0{,}69$.`] },
      kw: "changement de variable équation exponentielle second degré"
    }),
    L("B", "Résoudre des inéquations avec ln", "5WD4N50_JmI", {
      idea: R`$\ln$ est strictement croissante : elle conserve l'ordre. On l'applique (ou on l'enlève) sans changer le sens, en surveillant le domaine.`,
      ess: [
        R`Pour $a,b>0$ : $\ln a<\ln b\iff a<b$.`,
        R`$\ln x<k\iff0<x<\mathrm e^k$ ; $\mathrm e^x<k\iff x<\ln k$ ($k>0$).`,
        R`On intersecte toujours avec le domaine.`,
        R`Inéquation avec une puissance : $q^n>A\iff n\ln q>\ln A$ ; si $0<q<1$, $\ln q<0$ et on **change le sens** en divisant.`
      ],
      f: [R`\ln a<\ln b\iff a<b`, R`q^n>A\iff n\ln q>\ln A`],
      trap: R`Diviser par $\ln q$ négatif (quand $0<q<1$) sans changer le sens de l'inégalité.`,
      ex: { q: R`Résoudre $\ln(x-2)\leq0$.`, s: [R`Domaine : $x>2$.`, R`$\ln(x-2)\leq\ln1\iff x-2\leq1\iff x\leq3$.`, R`$S=]2;3]$.`] },
      qcm: [
        { q: R`$\ln x>1\iff$`, o: [R`$x>\mathrm e$`, R`$x>1$`, R`$x>0$`, R`$x<\mathrm e$`], e: R`$\ln x>\ln\mathrm e$.` },
        { q: R`$0{,}5^n<0{,}1\iff n>\dfrac{\ln0{,}1}{\ln0{,}5}$ car :`, o: [R`on divise par $\ln0{,}5<0$ : le sens change`, "on multiplie par un positif", R`$\ln$ est décroissante`, "c'est faux"], e: R`$n\ln0{,}5<\ln0{,}1$, puis division par un négatif.` }
      ],
      pb: { q: R`L'ensemble des solutions de $\ln x<2$ est $]0\,;b[$. Donne $b$ (valeur exacte ou arrondie à $0{,}01$).`, a: [Math.exp(2)], u: "b",
        h: R`$2=\ln(\mathrm e^2)$.`,
        s: [R`Domaine $x>0$ ; $\ln x<\ln\mathrm e^2\iff x<\mathrm e^2$.`, R`$S=]0;\mathrm e^2[$, $b=\mathrm e^2\approx7{,}39$.`] },
      kw: "inéquation ln croissante domaine"
    }),
    L("C", "Relations fonctionnelles du logarithme", "l2RwgEoWyUg", {
      idea: R`Le logarithme transforme les produits en sommes : c'est pour ça qu'il a été inventé, pour simplifier les calculs.`,
      ess: [
        R`Pour $a,b>0$ : $\ln(ab)=\ln a+\ln b$.`,
        R`$\ln\dfrac ab=\ln a-\ln b$ ; $\ln\dfrac1b=-\ln b$.`,
        R`$\ln(a^n)=n\ln a$ ($n$ entier) ; $\ln\sqrt a=\dfrac12\ln a$.`,
        R`On décompose les nombres en facteurs premiers : $\ln72=\ln(2^3\times3^2)=3\ln2+2\ln3$.`
      ],
      f: [R`\ln(ab)=\ln a+\ln b`, R`\ln\dfrac ab=\ln a-\ln b`, R`\ln a^n=n\ln a\qquad\ln\sqrt a=\tfrac12\ln a`],
      trap: R`Écrire $\ln(a+b)=\ln a+\ln b$ : c'est faux.`,
      ex: { q: R`Exprimer $A=\ln12-\ln3+\ln\sqrt8$ en fonction de $\ln2$.`, s: [R`$\ln12-\ln3=\ln4=2\ln2$.`, R`$\ln\sqrt8=\frac12\ln8=\frac32\ln2$.`, R`$A=2\ln2+\frac32\ln2=\frac72\ln2$.`] },
      qcm: [
        { q: R`$\ln8$ vaut :`, o: [R`$3\ln2$`, R`$8\ln1$`, R`$\ln2+\ln4+\ln6$`, R`$2\ln4$`], e: R`$8=2^3$.` },
        { q: R`$\ln\dfrac{1}{\mathrm e^3}$ vaut :`, o: [R`$-3$`, R`$3$`, R`$\frac13$`, R`$-\frac13$`], e: R`$-\ln\mathrm e^3=-3$.` }
      ],
      pb: { q: R`On écrit $\ln72=a\ln2+b\ln3$. Donne $a$ puis $b$.`, a: [3, 2], ord: 1, u: "a ; b",
        h: R`$72=8\times9$.`,
        s: [R`$72=2^3\times3^2$.`, R`$\ln72=3\ln2+2\ln3$ : $a=3$, $b=2$.`] },
      kw: "propriétés logarithme produit somme puissance"
    }),
    L("C", "Les limites usuelles du logarithme", "4Ln61Invxc4", {
      idea: R`$\ln$ monte jusqu'à $+\infty$, mais très lentement ; près de $0$ elle plonge vers $-\infty$.`,
      ess: [
        R`$\lim\limits_{x\to+\infty}\ln x=+\infty$ ; $\lim\limits_{x\to0^+}\ln x=-\infty$ (asymptote verticale $x=0$).`,
        R`$\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=1$ (nombre dérivé de $\ln$ en $1$).`,
        R`Par composition : $\ln(x^2+1)\to+\infty$ en $\pm\infty$ ; $\ln\left(1+\frac1x\right)\to0$ en $+\infty$.`
      ],
      f: [R`\lim_{x\to+\infty}\ln x=+\infty\qquad\lim_{x\to0^+}\ln x=-\infty`, R`\lim_{x\to0}\dfrac{\ln(1+x)}{x}=1`],
      trap: R`Croire que $\ln x$ a une asymptote horizontale : elle tend vers $+\infty$, lentement mais sûrement.`,
      ex: { q: R`$\lim\limits_{x\to+\infty}\ln\left(\dfrac{2x+1}{x}\right)$ ?`, s: [R`$\dfrac{2x+1}{x}\to2$.`, R`Par composition, la limite est $\ln2$.`] },
      qcm: [
        { q: R`$\lim\limits_{x\to0^+}(\ln x-x)$ :`, o: [R`$-\infty$`, R`$0$`, R`$+\infty$`, "FI"], e: R`$-\infty-0$.` },
        { q: R`$\lim\limits_{x\to+\infty}\ln\left(\dfrac1x\right)$ :`, o: [R`$-\infty$`, R`$0$`, R`$+\infty$`, R`$1$`], e: R`$=-\ln x$.` }
      ],
      pb: { q: R`Calcule $\lim\limits_{x\to0}\dfrac{\ln(1+2x)}{x}$.`, a: [2], u: "",
        h: R`Taux d'accroissement de $f(x)=\ln(1+2x)$ en $0$.`,
        s: [R`$\dfrac{\ln(1+2x)-\ln1}{x-0}\to f'(0)$ avec $f(x)=\ln(1+2x)$.`, R`$f'(x)=\dfrac{2}{1+2x}$, $f'(0)=2$.`] },
      kw: "limites logarithme usuelles"
    }),
    L("C", "Croissances comparées avec le logarithme", "vxDmupwk_h0", {
      idea: R`Le logarithme est le plus lent de tous : n'importe quelle puissance de $x$ l'emporte sur lui.`,
      ess: [
        R`$\lim\limits_{x\to+\infty}\dfrac{\ln x}{x}=0$ et plus généralement $\dfrac{\ln x}{x^n}\to0$ ($n\geq1$).`,
        R`$\lim\limits_{x\to0^+}x\ln x=0$ et $x^n\ln x\to0$.`,
        R`Pour « $x-\ln x$ » en $+\infty$ : $x\left(1-\dfrac{\ln x}{x}\right)\to+\infty$.`
      ],
      f: [R`\lim_{x\to+\infty}\dfrac{\ln x}{x}=0\qquad\lim_{x\to0^+}x\ln x=0`],
      trap: R`Conclure $-\infty$ pour $x\ln x$ en $0^+$ parce que $\ln x\to-\infty$ : la puissance gagne, c'est $0$.`,
      ex: { q: R`$\lim\limits_{x\to+\infty}(x-\ln x)$ ?`, s: [R`Forme $\infty-\infty$. $x-\ln x=x\left(1-\dfrac{\ln x}{x}\right)$.`, R`$\dfrac{\ln x}{x}\to0$ : limite $+\infty$.`] },
      qcm: [
        { q: R`$\lim\limits_{x\to+\infty}\dfrac{\ln x}{\sqrt x}$ :`, o: [R`$0$`, R`$+\infty$`, R`$1$`, "FI sans réponse"], e: "Croissances comparées (toute puissance positive)." },
        { q: R`$\lim\limits_{x\to0^+}x\ln x$ :`, o: [R`$0$`, R`$-\infty$`, R`$1$`, R`$+\infty$`], e: "Croissances comparées." }
      ],
      pb: { q: R`Calcule $\lim\limits_{x\to0^+}x^2\ln x$.`, a: [0], u: "",
        h: "Croissances comparées.",
        s: [R`$x^n\ln x\to0$ en $0^+$ pour $n\geq1$.`, R`La limite est $0$.`] },
      kw: "croissances comparées logarithme"
    }),
    L("D", "Dériver avec ln", "vt4_lzFxFZo", {
      idea: R`$(\ln x)'=\dfrac1x$, et pour une composée : $(\ln u)'=\dfrac{u'}{u}$.`,
      ess: [
        R`$\ln$ est dérivable sur $]0;+\infty[$ et $(\ln x)'=\dfrac1x$.`,
        R`Si $u>0$ est dérivable : $(\ln u)'=\dfrac{u'}{u}$.`,
        R`$(x\ln x)'=\ln x+1$ (produit).`
      ],
      f: [R`(\ln x)'=\dfrac1x\qquad(\ln u)'=\dfrac{u'}{u}`],
      trap: R`Écrire $(\ln u)'=\dfrac1u$ en oubliant $u'$.`,
      ex: { q: R`Dériver $f(x)=\ln(x^2+3)$ et $g(x)=x\ln x$.`, s: [R`$f'(x)=\dfrac{2x}{x^2+3}$.`, R`$g'(x)=1\times\ln x+x\times\dfrac1x=\ln x+1$.`] },
      qcm: [
        { q: R`$(\ln(3x))'=$`, o: [R`$\dfrac1x$`, R`$\dfrac3x$`, R`$\dfrac{1}{3x}$`, R`$3\ln x$`], e: R`$\frac{3}{3x}=\frac1x$ (en effet $\ln3x=\ln3+\ln x$).` },
        { q: R`$(\ln(1-x))'=$`, o: [R`$\dfrac{-1}{1-x}$`, R`$\dfrac{1}{1-x}$`, R`$-\ln x$`, R`$\dfrac{1}{x-1}+1$`], e: R`$u'=-1$.` }
      ],
      pb: { q: R`$f(x)=\ln(x^2+3)$. Calcule $f'(1)$.`, a: [0.5], u: "",
        h: R`$f'(x)=\dfrac{2x}{x^2+3}$.`,
        s: [R`$f'(1)=\dfrac{2}{4}=\dfrac12$.`] },
      kw: "dérivée ln u composée"
    }),
    L("D", "Tableau de variations avec ln", "VxqQINGMn-8", {
      idea: R`On dérive, on réduit au même dénominateur (souvent $x>0$), le signe se lit sur le numérateur.`,
      ess: [
        R`Sur $]0;+\infty[$, $x>0$ : après réduction au même dénominateur, le signe de $f'$ est celui du numérateur.`,
        R`Exemple : $f(x)=x-\ln x$, $f'(x)=1-\dfrac1x=\dfrac{x-1}{x}$ : minimum $f(1)=1$.`,
        R`On complète avec les limites aux bornes ($0^+$ et $+\infty$).`
      ],
      f: [R`(x\ln x)'=\ln x+1`],
      trap: R`Oublier que $\ln x+1>0\iff x>\mathrm e^{-1}$ (et non $x>-1$).`,
      ex: { q: R`Variations de $f(x)=x\ln x$ sur $]0;+\infty[$.`, s: [R`$f'(x)=\ln x+1\geq0\iff\ln x\geq-1\iff x\geq\mathrm e^{-1}$.`, R`Décroissante sur $]0;\mathrm e^{-1}]$, croissante ensuite.`, R`Minimum : $f(\mathrm e^{-1})=-\mathrm e^{-1}$ ; limites $0$ en $0^+$ et $+\infty$ en $+\infty$.`] },
      qcm: [
        { q: R`$f(x)=\ln x-x$ est croissante sur :`, o: [R`$]0;1]$`, R`$[1;+\infty[$`, R`$]0;+\infty[$`, R`$\mathbb R$`], e: R`$f'(x)=\frac{1-x}{x}$.` },
        { q: R`Minimum de $x-\ln x$ :`, o: [R`$1$`, R`$0$`, R`$\mathrm e$`, R`$-1$`], e: R`En $x=1$ : $1-0$.` }
      ],
      pb: { q: R`$f(x)=x\ln x$ sur $]0\,;+\infty[$. Donne la valeur de son minimum (valeur exacte ou arrondie à $0{,}01$).`, a: [-Math.exp(-1)], u: "",
        h: R`$f'(x)=\ln x+1$ s'annule en $\mathrm e^{-1}$.`,
        s: [R`$f'$ s'annule en $\mathrm e^{-1}$ en changeant de signe ($-$ puis $+$).`, R`$f(\mathrm e^{-1})=\mathrm e^{-1}\times(-1)=-\mathrm e^{-1}\approx-0{,}37$.`] },
      kw: "variations ln tableau minimum"
    }),
    L("D", "Utiliser une fonction auxiliaire", "Dv9591smKXk", {
      idea: R`Quand le signe de $f'$ n'est pas évident, on l'étudie à part, avec une fonction auxiliaire $g$ : ses variations et une solution $\alpha$ donnent le signe.`,
      ess: [
        R`On isole dans $f'$ le facteur dont le signe est difficile : $g(x)$.`,
        R`On étudie $g$ (dérivée, variations), on montre avec le corollaire du TVI que $g(x)=0$ a une unique solution $\alpha$.`,
        R`On en déduit le signe de $g$ (donc de $f'$), puis les variations de $f$.`,
        R`On encadre $\alpha$ à la calculatrice.`
      ],
      f: [R`g(\alpha)=0\Rightarrow\text{signe de }g\text{ de part et d'autre de }\alpha`],
      trap: R`Chercher la valeur exacte de $\alpha$ : en général, on ne peut que l'encadrer.`,
      ex: { q: R`$g(x)=x+\ln x$ sur $]0;+\infty[$ : signe de $g$.`, s: [R`$g'(x)=1+\dfrac1x>0$ : $g$ strictement croissante, de $-\infty$ (en $0^+$) à $+\infty$.`, R`Corollaire du TVI : $g(x)=0$ a une unique solution $\alpha$.`, R`$g<0$ sur $]0;\alpha[$, $g>0$ sur $]\alpha;+\infty[$.`] },
      qcm: [
        { q: R`$g$ est strictement croissante et $g(\alpha)=0$. Pour $x<\alpha$ :`, o: [R`$g(x)<0$`, R`$g(x)>0$`, R`$g(x)=0$`, "on ne sait pas"], e: R`$x<\alpha\Rightarrow g(x)<g(\alpha)=0$.` },
        { q: "À quoi sert la fonction auxiliaire en général ?", o: ["à trouver le signe de la dérivée", "à calculer une intégrale", "à trouver une asymptote", "à dériver plus vite"], e: "Étude de signe." }
      ],
      pb: { q: R`$g(x)=x+\ln x$ s'annule en un unique $\alpha$. Donne une valeur approchée de $\alpha$ à $0{,}01$ près.`, a: [0.567], tol: 0.01, u: "α",
        h: R`$g(0{,}56)<0<g(0{,}57)$.`,
        s: [R`$g(0{,}56)\approx-0{,}02<0$ et $g(0{,}57)\approx0{,}008>0$.`, R`$0{,}56<\alpha<0{,}57$ ; $\alpha\approx0{,}57$.`] },
      kw: "fonction auxiliaire signe alpha TVI"
    }),
    L("E", "Logarithme et suites géométriques", "DaNWPkeE5nM", {
      idea: R`Pour trouver à partir de quand $q^n$ dépasse (ou passe sous) un seuil, on « fait descendre » l'exposant avec $\ln$.`,
      ess: [
        R`$q^n>A$ (avec $q>0$, $A>0$) $\iff n\ln q>\ln A$.`,
        R`Si $q>1$ : $\ln q>0$, $n>\dfrac{\ln A}{\ln q}$.`,
        R`Si $0<q<1$ : $\ln q<0$, on **change le sens** en divisant.`,
        R`On conclut avec le premier entier qui convient (souvent avec une calculatrice).`
      ],
      f: [R`q^n<A\iff n>\dfrac{\ln A}{\ln q}\quad(0<q<1)`],
      trap: R`Oublier de changer le sens quand on divise par $\ln q<0$.`,
      ex: { q: R`À partir de quel $n$ a-t-on $2^n>1000$ ?`, s: [R`$n\ln2>\ln1000\iff n>\dfrac{\ln1000}{\ln2}\approx9{,}97$.`, R`À partir de $n=10$.`] },
      qcm: [
        { q: R`$1{,}05^n\geq2\iff$`, o: [R`$n\geq\dfrac{\ln2}{\ln1{,}05}$`, R`$n\leq\dfrac{\ln2}{\ln1{,}05}$`, R`$n\geq\dfrac{2}{1{,}05}$`, R`$n\geq\ln2-\ln1{,}05$`], e: R`$\ln1{,}05>0$.` },
        { q: R`Un capital augmente de $5\,\%$ par an. Il double au bout d'environ :`, o: ["15 ans", "20 ans", "10 ans", "5 ans"], e: R`$\frac{\ln2}{\ln1{,}05}\approx14{,}2$ : $15$ ans.` }
      ],
      pb: { q: R`Quel est le plus petit entier $n$ tel que $0{,}9^n<0{,}01$ ?`, a: [44], u: "n",
        h: R`$n>\dfrac{\ln0{,}01}{\ln0{,}9}$ (sens changé).`,
        s: [R`$n\ln0{,}9<\ln0{,}01$ ; on divise par $\ln0{,}9<0$ : $n>\dfrac{\ln0{,}01}{\ln0{,}9}\approx43{,}7$.`, R`Le plus petit entier est $n=44$.`] },
      kw: "logarithme suite géométrique seuil puissance"
    })
  ],
  fiche: [
    { t: "Définition", items: [R`$\ln x$ défini pour $x>0$ ; $y=\ln x\iff x=\mathrm e^y$.`, R`$\ln1=0$, $\ln\mathrm e=1$ ; $\ln$ strictement croissante.`, R`$\mathrm e^{\ln x}=x$, $\ln\mathrm e^x=x$.`] },
    { t: "Équations, inéquations", items: [R`Toujours commencer par le domaine ($u>0$).`, R`$\ln a=\ln b\iff a=b$ ; $\ln a<\ln b\iff a<b$.`, R`Changement de variable $X=\mathrm e^x>0$.`], trap: R`Diviser par $\ln q<0$ change le sens.` },
    { t: "Propriétés", f: [R`\ln(ab)=\ln a+\ln b`, R`\ln\dfrac ab=\ln a-\ln b`, R`\ln a^n=n\ln a`, R`\ln\sqrt a=\tfrac12\ln a`], items: [R`$\ln(a+b)\neq\ln a+\ln b$.`] },
    { t: "Limites et dérivée", items: [R`$\ln x\to+\infty$ en $+\infty$, $-\infty$ en $0^+$.`, R`Croissances comparées : $\frac{\ln x}{x}\to0$, $x\ln x\to0$.`], f: [R`(\ln u)'=\dfrac{u'}{u}`] }
  ],
  ds: [
    { q: R`$\ln(\mathrm e^3)-\ln1=$`, o: [R`$3$`, R`$\mathrm e^3$`, R`$2$`, R`$0$`], e: "3 − 0.", pt: 2 },
    { q: R`Domaine de $\ln(2-x)$ :`, o: [R`$]-\infty;2[$`, R`$]2;+\infty[$`, R`$]-\infty;2]$`, R`$\mathbb R$`], e: R`$2-x>0$.`, pt: 2 },
    { q: R`Solution de $\ln(x+1)=0$ :`, o: [R`$0$`, R`$-1$`, R`$1$`, R`$\mathrm e-1$`], e: R`$x+1=1$.`, pt: 2 },
    { q: R`$\ln50-\ln2$ vaut :`, o: [R`$2\ln5$`, R`$\ln48$`, R`$25$`, R`$\ln5$`], e: R`$\ln25=2\ln5$.`, pt: 3 },
    { q: R`$\lim\limits_{x\to+\infty}\dfrac{\ln x}{x^2}$ :`, o: [R`$0$`, R`$+\infty$`, R`$1$`, R`$-\infty$`], e: "Croissances comparées.", pt: 2 },
    { q: R`$(\ln(x^2+1))'=$`, o: [R`$\dfrac{2x}{x^2+1}$`, R`$\dfrac{1}{x^2+1}$`, R`$2x\ln(x^2+1)$`, R`$\dfrac{2}{x}$`], e: R`$\frac{u'}{u}$.`, pt: 2 },
    { q: R`$\mathrm e^{2x}-\mathrm e^x=0$ a pour solution :`, o: [R`$0$`, R`$1$`, R`$\ln2$`, "aucune"], e: R`$X^2-X=0$, $X=1$ ($X=0$ rejeté).`, pt: 3 },
    { q: R`Plus petit $n$ tel que $3^n>500$ :`, o: [R`$6$`, R`$5$`, R`$7$`, R`$167$`], e: R`$\frac{\ln500}{\ln3}\approx5{,}66$.`, pt: 3 },
    { q: R`$\ln x\geq-1\iff$`, o: [R`$x\geq\mathrm e^{-1}$`, R`$x\geq-1$`, R`$x\geq-\mathrm e$`, R`$0<x\leq\mathrm e^{-1}$`], e: "ln croissante.", pt: 2 }
  ]
};
