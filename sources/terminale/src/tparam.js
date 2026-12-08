const { R, L } = require("./_h");
const v = s => R`\overrightarrow{${s}}`;
const sys = (a, b, c) => R`\begin{cases}x=${a}\\y=${b}\\z=${c}\end{cases}`;
module.exports = {
  title: "Représentations paramétriques et équations cartésiennes",
  short: "Droites et plans",
  tag: "Représentation paramétrique d'une droite, équation cartésienne d'un plan, vecteur normal, intersections, projeté orthogonal, distances, volumes.",
  intro: "Le chapitre le plus « bac » de la géométrie : on décrit une droite par une représentation paramétrique et un plan par une équation cartésienne. Avec ces deux outils et le vecteur normal, on calcule intersections, projetés orthogonaux, distances, aires et volumes.",
  goals: [
    "Écrire et utiliser une représentation paramétrique de droite.",
    "Déterminer une équation cartésienne de plan à partir d'un vecteur normal ou de deux vecteurs directeurs.",
    "Étudier les intersections : deux droites, une droite et un plan.",
    "Déterminer le projeté orthogonal d'un point sur un plan et la distance d'un point à un plan.",
    "Calculer l'aire d'un triangle et le volume d'un tétraèdre dans un repère."
  ],
  prereq: [
    "Vecteurs de l'espace, colinéarité, coplanarité.",
    "Produit scalaire dans l'espace, orthogonalité.",
    "Résoudre un système d'équations."
  ],
  parts: [["A", "Représentations paramétriques de droites"], ["B", "Équations cartésiennes de plans"], ["C", "Projeté orthogonal et intersections"], ["D", "Distances, aires et volumes"]],
  lab: null,
  lessons: [
    L("A", "Représentation paramétrique d'une droite", "EyH-QWPIIm0", {
      idea: R`On décrit tous les points d'une droite avec un seul nombre $t$ : on part de $A$ et on avance de $t$ fois le vecteur directeur.`,
      ess: [
        R`La droite passant par $A(x_A;y_A;z_A)$ et de vecteur directeur $\vec u(a;b;c)$ est l'ensemble des points $M$ tels que $${v("AM")}=t\vec u$, $t\in\mathbb R$.`,
        R`Une **représentation paramétrique** est : $${sys("x_A+at", "y_A+bt", "z_A+ct")}\quad t\in\mathbb R$.`,
        R`Les coefficients de $t$ donnent un vecteur directeur ; les constantes donnent un point (obtenu pour $t=0$).`,
        R`Une droite a une infinité de représentations paramétriques.`
      ],
      f: [sys("x_A+at", "y_A+bt", "z_A+ct")],
      trap: R`Mélanger point et vecteur : dans $x=2+3t$, le point a pour abscisse $2$ et le vecteur directeur $3$.`,
      ex: { q: R`Donner une représentation paramétrique de la droite $(AB)$ avec $A(1;0;-2)$ et $B(3;1;0)$.`, s: [
        R`Vecteur directeur : $${v("AB")}(2\,;1\,;2)$.`,
        R`$(AB)$ : $${sys("1+2t", "t", "-2+2t")}$, $t\in\mathbb R$.`
      ] },
      qcm: [
        { q: R`La droite $${sys("2-t", "1+3t", "4")}$ a pour vecteur directeur :`, o: [R`$(-1\,;3\,;0)$`, R`$(2\,;1\,;4)$`, R`$(-1\,;3\,;4)$`, R`$(1\,;3\,;0)$`], e: R`Coefficients de $t$ ; $z$ ne dépend pas de $t$, donc $0$.` },
        { q: R`Pour $t=0$, la représentation donne :`, o: ["le point de départ", "le vecteur directeur", "l'origine du repère", "rien de particulier"], e: R`$t=0$ : $M=A$.` }
      ],
      pb: { q: R`La droite $d$ passe par $A(1\,;-2\,;3)$ et a pour vecteur directeur $\vec u(2\,;0\,;-1)$. Donne les coordonnées du point de $d$ obtenu pour $t=3$.`, a: [7, -2, 0], ord: 1, u: "x ; y ; z",
        h: R`$x=1+2t$, $y=-2$, $z=3-t$.`,
        s: [R`$d$ : $x=1+2t$, $y=-2$, $z=3-t$.`, R`Pour $t=3$ : $(7\,;-2\,;0)$.`] },
      kw: "représentation paramétrique droite paramètre t"
    }),
    L("A", "Vérifier qu'un point appartient à une droite", "g43VovmfJqU", {
      idea: R`On cherche s'il existe une valeur de $t$ qui donne exactement le point : la même pour les trois coordonnées.`,
      ess: [
        R`$M(x;y;z)\in d$ si et seulement s'il existe $t$ vérifiant les trois équations de la représentation.`,
        R`On calcule $t$ avec une équation, puis on vérifie les deux autres.`,
        R`Si une seule équation donne un $t$ différent : $M\notin d$.`
      ],
      f: [R`M\in d\iff\exists\,t,\ ${sys("x_A+at", "y_A+bt", "z_A+ct")}`],
      trap: R`Trouver $t$ avec $x$ et s'arrêter sans vérifier $y$ et $z$.`,
      ex: { q: R`$d$ : $${sys("1+2t", "3-t", "2+t")}$. Les points $M(5;1;4)$ et $N(3;2;4)$ sont-ils sur $d$ ?`, s: [
        R`$M$ : $5=1+2t\Rightarrow t=2$ ; $3-2=1$ ✓ ; $2+2=4$ ✓ : $M\in d$.`,
        R`$N$ : $3=1+2t\Rightarrow t=1$ ; $3-1=2$ ✓ ; $2+1=3\neq4$ : $N\notin d$.`
      ] },
      qcm: [
        { q: R`$d$ : $x=t$, $y=2t$, $z=-t$. Le point $(2;4;-2)$ :`, o: [R`est sur $d$ ($t=2$)`, R`n'est pas sur $d$`, R`est sur $d$ ($t=-2$)`, "est l'origine"], e: R`$t=2$ marche pour les trois.` },
        { q: R`Même droite : le point $(1;2;1)$ :`, o: [R`n'est pas sur $d$`, R`est sur $d$ ($t=1$)`, R`est sur $d$ ($t=-1$)`, R`est sur $d$ ($t=2$)`], e: R`$t=1$ donne $z=-1\neq1$.` }
      ],
      pb: { q: R`$d$ : $${sys("1+2t", "3-t", "2+t")}$. Le point $M(5\,;1\,;m)$ est sur $d$. Donne $m$.`, a: [4], u: "m",
        h: R`$5=1+2t$ donne $t$.`,
        s: [R`$x$ : $t=2$ ; $y$ : $3-2=1$ ✓.`, R`$m=2+2=4$.`] },
      kw: "point appartient droite paramétrique"
    }),
    L("A", "Reconnaître deux représentations d'une même droite", "0p5Ai9NpgG4", {
      idea: "Deux représentations décrivent la même droite si leurs directions sont colinéaires et si un point de l'une est sur l'autre.",
      ess: [
        R`On compare les vecteurs directeurs : s'ils ne sont pas colinéaires, ce ne sont pas les mêmes droites.`,
        R`S'ils sont colinéaires, on teste si le point de la 2e représentation (paramètre $0$) vérifie la 1re.`,
        R`Les deux conditions ensemble : droites confondues.`
      ],
      f: [R`\vec u'=k\vec u\ \text{et}\ B\in d\Rightarrow d=d'`],
      trap: R`Croire que deux représentations différentes donnent forcément deux droites différentes.`,
      ex: { q: R`$d$ : $${sys("1+2t", "-t", "3+4t")}$ et $d'$ : $${sys("5+4s", "-2-2s", "11+8s")}$. Même droite ?`, s: [
        R`Vecteurs : $(2;-1;4)$ et $(4;-2;8)=2(2;-1;4)$ : colinéaires.`,
        R`Point de $d'$ ($s=0$) : $(5;-2;11)$. Sur $d$ : $t=2$ donne $(5;-2;11)$ ✓.`,
        R`Les deux représentations décrivent la même droite.`
      ] },
      qcm: [
        { q: R`$d$ : $(t;t;t)$ et $d'$ : $(1+2s;1+2s;1+2s)$ sont :`, o: ["confondues", "parallèles distinctes", "sécantes", "non coplanaires"], e: R`Même direction et $(1;1;1)\in d$.` },
        { q: R`$d$ : $(t;0;0)$ et $d'$ : $(s;1;0)$ sont :`, o: ["parallèles distinctes", "confondues", "sécantes", "orthogonales"], e: R`Même direction mais $y=1$ jamais atteint sur $d$.` }
      ],
      pb: { q: R`Avec $d$ : $${sys("1+2t", "-t", "3+4t")}$, quelle valeur de $t$ donne le point $(5\,;-2\,;11)$ ?`, a: [2], u: "t",
        h: R`$1+2t=5$.`,
        s: [R`$x$ : $t=2$ ; $y$ : $-2$ ✓ ; $z$ : $3+8=11$ ✓.`, R`$t=2$.`] },
      kw: "deux représentations même droite confondues"
    }),
    L("A", "Intersection de deux droites", "YZYNe8HADJQ", {
      idea: R`On égalise les coordonnées avec deux paramètres différents ($t$ et $s$) : deux équations donnent $t$ et $s$, la troisième tranche.`,
      ess: [
        R`On utilise **deux paramètres différents**, $t$ pour $d$ et $s$ pour $d'$.`,
        R`On résout le système de 3 équations à 2 inconnues avec deux équations, puis on vérifie la 3e.`,
        R`Si elle est vérifiée : droites sécantes, on calcule le point. Sinon (et non parallèles) : non coplanaires.`
      ],
      f: [R`\begin{cases}x_A+at=x_B+a's\\y_A+bt=y_B+b's\\z_A+ct=z_B+c's\end{cases}`],
      trap: R`Utiliser la même lettre $t$ pour les deux droites : on force alors les deux points à « avancer » ensemble, ce qui est faux.`,
      ex: { q: R`$d$ : $(t\,;t\,;0)$ et $d'$ : $(2\,;s\,;s-2)$. Sont-elles sécantes ?`, s: [
        R`$t=2$, $t=s$, $0=s-2$.`,
        R`$t=2$ et $s=2$ vérifient les trois équations.`,
        R`Sécantes en $(2\,;2\,;0)$.`
      ] },
      qcm: [
        { q: R`Pour étudier l'intersection de deux droites, on utilise :`, o: ["deux paramètres différents", "le même paramètre", "un vecteur normal", "une équation cartésienne"], e: R`Les points de $d$ et $d'$ n'ont aucune raison d'avoir le même paramètre.` },
        { q: R`Le système n'a pas de solution et les directions ne sont pas colinéaires : les droites sont :`, o: ["non coplanaires", "sécantes", "parallèles", "confondues"], e: "Ni point commun, ni même direction." }
      ],
      pb: { q: R`$d$ : $${sys("1+t", "2-t", "3t")}$ et $d'$ : $${sys("s", "3-s", "1+s")}$. Ces droites sont sécantes : donne leur point commun.`, a: [2, 1, 3], ord: 1, u: "x ; y ; z",
        h: R`Les deux premières équations : $1+t=s$ et $2-t=3-s$.`,
        s: [R`$1+t=s$ et $2-t=3-s$ : la 2e donne $s=1+t$, la même que la 1re. On utilise $z$ : $3t=1+s=2+t$, donc $t=1$, $s=2$.`, R`Vérification : $x$ : $2=2$ ✓, $y$ : $1=1$ ✓.`, R`Point commun : $(2\,;1\,;3)$.`] },
      kw: "intersection deux droites système paramètres"
    }),
    L("A", "Droites orthogonales ou perpendiculaires", "20x2jlWXGGo", {
      idea: R`Orthogonales : produit scalaire des directions nul. Perpendiculaires : en plus, elles se coupent.`,
      ess: [
        R`On lit les vecteurs directeurs sur les représentations, puis on calcule leur produit scalaire.`,
        R`Produit nul : droites orthogonales.`,
        R`Pour « perpendiculaires », on vérifie en plus qu'elles sont sécantes (système avec deux paramètres).`
      ],
      f: [R`\vec u\cdot\vec u'=0\ \text{et}\ d\cap d'\neq\varnothing\iff d\perp d'\ \text{(perpendiculaires)}`],
      trap: R`Conclure « perpendiculaires » sans vérifier l'intersection.`,
      ex: { q: R`$d$ : $(1+t;2t;-t)$ et $d'$ : $(1+s;-s;-s)$. Orthogonales ? Perpendiculaires ?`, s: [
        R`$\vec u(1;2;-1)$, $\vec u'(1;-1;-1)$ : $\vec u\cdot\vec u'=1-2+1=0$ : orthogonales.`,
        R`Pour $t=s=0$, on obtient le même point $(1;0;0)$ : elles sont sécantes.`,
        R`Elles sont perpendiculaires en $(1;0;0)$.`
      ] },
      qcm: [
        { q: R`$\vec u(1;0;2)$ et $\vec u'(2;5;-1)$ dirigent $d$ et $d'$. Elles sont :`, o: ["orthogonales", "parallèles", "confondues", "ni orthogonales ni parallèles"], e: R`$2+0-2=0$.` },
        { q: "Deux droites orthogonales et non coplanaires sont :", o: ["orthogonales mais pas perpendiculaires", "perpendiculaires", "parallèles", "impossibles"], e: "Perpendiculaire suppose sécantes." }
      ],
      pb: { q: R`$d$ a pour vecteur directeur $(1\,;2\,;-1)$ et $d'$ a pour vecteur directeur $(2\,;m\,;4)$. Pour quelle valeur de $m$ sont-elles orthogonales ?`, a: [1], u: "m",
        h: R`$2+2m-4=0$.`,
        s: [R`Produit scalaire : $2+2m-4=2m-2$.`, R`$2m-2=0\iff m=1$.`] },
      kw: "droites orthogonales perpendiculaires paramétriques"
    }),
    L("B", "Équation cartésienne d'un plan (vecteur normal)", "s6ot30BgI2E", {
      idea: R`Un plan est entièrement déterminé par un point et une direction « perpendiculaire » : le vecteur normal. Son équation se lit directement.`,
      ess: [
        R`Un **vecteur normal** $\vec n$ à un plan est un vecteur non nul orthogonal à tous les vecteurs du plan.`,
        R`$M\in\mathcal P\iff${v("AM")}\cdot\vec n=0$.`,
        R`Si $\vec n(a;b;c)$, le plan a une équation $ax+by+cz+d=0$ ; on trouve $d$ en remplaçant par les coordonnées d'un point.`,
        R`Réciproquement, le plan $ax+by+cz+d=0$ a pour vecteur normal $\vec n(a;b;c)$.`
      ],
      f: [R`\vec n(a;b;c)\ \Rightarrow\ ax+by+cz+d=0`],
      trap: R`Lire le vecteur normal en oubliant un coefficient nul : $x-z+2=0$ a pour vecteur normal $(1\,;0\,;-1)$.`,
      ex: { q: R`Équation du plan passant par $A(2;-1;0)$ de vecteur normal $\vec n(3;1;-2)$.`, s: [
        R`Le plan a une équation $3x+y-2z+d=0$.`,
        R`$A$ est dedans : $6-1-0+d=0$, donc $d=-5$.`,
        R`$\mathcal P$ : $3x+y-2z-5=0$.`
      ] },
      qcm: [
        { q: R`Un vecteur normal au plan $2x-y+5=0$ est :`, o: [R`$(2\,;-1\,;0)$`, R`$(2\,;-1\,;5)$`, R`$(2\,;1\,;0)$`, R`$(0\,;2\,;-1)$`], e: R`Pas de $z$ : coefficient $0$.` },
        { q: R`Le point $(1;1;1)$ est-il dans le plan $x+2y-3z=0$ ?`, o: ["oui", "non", "seulement si d = 1", "on ne peut pas savoir"], e: R`$1+2-3=0$ ✓.` }
      ],
      pb: { q: R`Le plan $\mathcal P$ passe par $A(1\,;2\,;-1)$ et a pour vecteur normal $\vec n(2\,;-1\,;3)$. Son équation est $2x-y+3z+d=0$ : donne $d$.`, a: [3], u: "d",
        h: R`Remplace par les coordonnées de $A$.`,
        s: [R`$2\times1-2+3\times(-1)+d=0$.`, R`$-3+d=0\iff d=3$.`, R`$\mathcal P$ : $2x-y+3z+3=0$.`] },
      kw: "équation cartésienne plan vecteur normal"
    }),
    L("B", "Équation cartésienne d'un plan (deux vecteurs directeurs)", "b_BjNbwZzZg", {
      idea: R`Si on connaît deux directions du plan, on fabrique d'abord un vecteur normal (orthogonal aux deux), puis on écrit l'équation.`,
      ess: [
        R`On cherche $\vec n(a;b;c)$ avec $\vec n\cdot\vec u=0$ et $\vec n\cdot\vec v=0$ : deux équations, trois inconnues.`,
        R`On fixe une inconnue (souvent $c=1$ ou $a=1$) et on résout pour les deux autres.`,
        R`On écrit ensuite $ax+by+cz+d=0$ et on trouve $d$ avec un point du plan.`,
        R`Pour un plan $(ABC)$ : $\vec u=${v("AB")}$, $\vec v=${v("AC")}$.`
      ],
      f: [R`\vec n\cdot\vec u=0\ \text{et}\ \vec n\cdot\vec v=0`],
      trap: R`Oublier de vérifier que $\vec n$ est non nul, ou que $\vec u$ et $\vec v$ ne sont pas colinéaires.`,
      ex: { q: R`Plan $(ABC)$ avec $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$.`, s: [
        R`$${v("AB")}(-1;2;0)$, $${v("AC")}(-1;0;3)$. On cherche $\vec n(a;b;c)$ : $-a+2b=0$ et $-a+3c=0$.`,
        R`Avec $a=6$ : $b=3$ et $c=2$. $\vec n(6;3;2)$.`,
        R`$6x+3y+2z+d=0$ avec $A$ : $6+d=0$, $d=-6$. $(ABC)$ : $6x+3y+2z-6=0$.`
      ] },
      qcm: [
        { q: R`$\vec u(1;0;0)$ et $\vec v(0;1;0)$ dirigent un plan. Un vecteur normal est :`, o: [R`$(0\,;0\,;1)$`, R`$(1\,;1\,;0)$`, R`$(1\,;0\,;0)$`, R`$(1\,;1\,;1)$`], e: "Orthogonal aux deux." },
        { q: R`$\vec n(1;-1;1)$ est normal au plan dirigé par :`, o: [R`$(1;1;0)$ et $(0;1;1)$`, R`$(1;0;0)$ et $(0;1;0)$`, R`$(1;1;1)$ et $(1;0;0)$`, R`$(1;-1;1)$ et $(0;0;1)$`], e: R`$1-1=0$ et $-1+1=0$.` }
      ],
      pb: { q: R`Le plan passe par $A(1\,;0\,;0)$ et est dirigé par $\vec u(1\,;1\,;0)$ et $\vec v(0\,;1\,;1)$. Son équation s'écrit $x+by+cz+d=0$ : donne $b$, $c$ puis $d$.`, a: [-1, 1, -1], ord: 1, u: "b ; c ; d",
        h: R`$\vec n(1;b;c)$ : $1+b=0$ et $b+c=0$.`,
        s: [R`$\vec n\cdot\vec u=1+b=0$ donc $b=-1$ ; $\vec n\cdot\vec v=b+c=0$ donc $c=1$.`, R`$x-y+z+d=0$ avec $A$ : $1+d=0$, $d=-1$.`, R`Plan : $x-y+z-1=0$.`] },
      kw: "équation plan deux vecteurs normal système"
    }),
    L("B", "Montrer qu'une droite est perpendiculaire à un plan", "pW579J2DARk", {
      idea: "Une droite est perpendiculaire à un plan quand elle suit exactement la direction du vecteur normal.",
      ess: [
        R`$d\perp\mathcal P$ si et seulement si un vecteur directeur de $d$ est **colinéaire** à un vecteur normal de $\mathcal P$.`,
        R`On lit $\vec u$ sur la représentation paramétrique, $\vec n$ sur l'équation cartésienne, et on teste la colinéarité.`,
        R`$d\parallel\mathcal P$ si au contraire $\vec u\cdot\vec n=0$.`
      ],
      f: [R`d\perp\mathcal P\iff\vec u=k\vec n\qquad d\parallel\mathcal P\iff\vec u\cdot\vec n=0`],
      trap: R`Confondre les deux tests : colinéaire à $\vec n$ → perpendiculaire ; orthogonal à $\vec n$ → parallèle.`,
      ex: { q: R`$\mathcal P$ : $2x-y+3z=1$ et $d$ : $(1+4t;-2t;6t)$. Position ?`, s: [
        R`$\vec n(2;-1;3)$ et $\vec u(4;-2;6)=2\vec n$.`,
        R`Colinéaires : $d\perp\mathcal P$.`
      ] },
      qcm: [
        { q: R`$\mathcal P$ : $x+y+z=0$ ; $d$ de vecteur $(1;-1;0)$ :`, o: [R`$d$ est parallèle à $\mathcal P$`, R`$d\perp\mathcal P$`, R`$d$ coupe $\mathcal P$ sans être perpendiculaire`, "on ne peut rien dire"], e: R`$\vec u\cdot\vec n=0$.` },
        { q: R`$\mathcal P$ : $x-2z=3$. Une droite perpendiculaire a pour vecteur directeur :`, o: [R`$(1\,;0\,;-2)$`, R`$(1\,;-2\,;0)$`, R`$(2\,;0\,;1)$`, R`$(1\,;-2\,;3)$`], e: R`$\vec n(1;0;-2)$.` }
      ],
      pb: { q: R`$\mathcal P$ : $2x-y+3z=1$. La droite $d$ de vecteur directeur $(4\,;a\,;6)$ est perpendiculaire à $\mathcal P$. Donne $a$.`, a: [-2], u: "a",
        h: R`$\vec u=2\vec n$.`,
        s: [R`$\vec n(2;-1;3)$ ; $4=2\times2$ donc $k=2$.`, R`$a=2\times(-1)=-2$ (et $6=2\times3$ ✓).`] },
      kw: "droite perpendiculaire plan vecteur normal colinéaire"
    }),
    L("B", "Équation d'un plan perpendiculaire à une droite", "_lIQInRBOdw", {
      idea: R`Le vecteur directeur de la droite devient le vecteur normal du plan : l'équation s'écrit presque toute seule.`,
      ess: [
        R`Un plan perpendiculaire à $d$ (de vecteur $\vec u(a;b;c)$) a pour vecteur normal $\vec u$.`,
        R`Son équation est $ax+by+cz+d=0$, et on trouve $d$ avec un point du plan.`,
        R`Plan médiateur de $[AB]$ : vecteur normal $${v("AB")}$, passant par le milieu de $[AB]$.`
      ],
      f: [R`\vec n=\vec u_d`],
      trap: R`Prendre un point de la droite au lieu du point imposé du plan.`,
      ex: { q: R`Plan passant par $A(1;2;3)$ perpendiculaire à $d$ : $(t;1-t;2+2t)$.`, s: [
        R`$\vec u(1;-1;2)$ est normal au plan : $x-y+2z+d=0$.`,
        R`Avec $A$ : $1-2+6+d=0$, $d=-5$.`,
        R`$\mathcal P$ : $x-y+2z-5=0$.`
      ] },
      qcm: [
        { q: R`Plan médiateur de $[AB]$, $A(0;0;0)$, $B(2;0;0)$ :`, o: [R`$x-1=0$`, R`$x=0$`, R`$x-2=0$`, R`$y=1$`], e: R`Normal $(2;0;0)$, passant par $(1;0;0)$.` },
        { q: R`Plan perpendiculaire à $d$ de vecteur $(3;0;-1)$ : équation de la forme :`, o: [R`$3x-z+d=0$`, R`$3x+y-z+d=0$`, R`$x+3z+d=0$`, R`$3x-z=0$ seulement`], e: R`Coefficients du vecteur, $0$ pour $y$.` }
      ],
      pb: { q: R`Le plan passe par $A(3\,;1\,;0)$ et est perpendiculaire à la droite de vecteur directeur $(1\,;-2\,;2)$. Son équation est $x-2y+2z+d=0$ : donne $d$.`, a: [-1], u: "d",
        h: R`Remplace par $A$.`,
        s: [R`$3-2+0+d=0$.`, R`$d=-1$ : $x-2y+2z-1=0$.`] },
      kw: "plan perpendiculaire droite médiateur"
    }),
    L("C", "Vérifier qu'un point est un projeté orthogonal", "xQtC5BOjWqs", {
      idea: R`$H$ est le projeté de $A$ sur le plan si $H$ est dans le plan **et** si $(AH)$ suit la direction du vecteur normal.`,
      ess: [
        R`$H$ est le projeté orthogonal de $A$ sur $\mathcal P$ si et seulement si : $H\in\mathcal P$ et $${v("AH")}$ est colinéaire à $\vec n$.`,
        R`Deux vérifications : on remplace $H$ dans l'équation du plan, puis on teste la colinéarité.`,
        R`$AH$ est alors la **distance** de $A$ au plan : la plus courte distance de $A$ à un point du plan.`
      ],
      f: [R`H\in\mathcal P\ \text{et}\ ${v("AH")}=k\vec n`],
      trap: R`Ne vérifier qu'une des deux conditions.`,
      ex: { q: R`$\mathcal P$ : $x+y+z=3$, $A(3;3;3)$, $H(1;1;1)$. $H$ est-il le projeté de $A$ ?`, s: [
        R`$1+1+1=3$ : $H\in\mathcal P$.`,
        R`$${v("AH")}(-2;-2;-2)=-2\vec n$ avec $\vec n(1;1;1)$ : colinéaires.`,
        R`$H$ est bien le projeté orthogonal de $A$.`
      ] },
      qcm: [
        { q: R`$\mathcal P$ : $z=0$, $A(1;2;5)$. Le projeté de $A$ est :`, o: [R`$(1\,;2\,;0)$`, R`$(0\,;0\,;5)$`, R`$(0\,;0\,;0)$`, R`$(1\,;0\,;5)$`], e: "On descend verticalement." },
        { q: R`Si $H\in\mathcal P$ mais $${v("AH")}$ n'est pas colinéaire à $\vec n$ :`, o: [R`$H$ n'est pas le projeté de $A$`, R`$H$ est le projeté`, R`$A\in\mathcal P$`, R`$AH=0$`], e: "Les deux conditions sont nécessaires." }
      ],
      pb: { q: R`$H(1\,;1\,;1)$ est le projeté orthogonal de $A(3\,;3\,;3)$ sur le plan $x+y+z=3$. Calcule la distance $AH$ (valeur exacte ou arrondie à $0{,}01$).`, a: [2 * Math.sqrt(3)], u: "",
        h: R`$${v("AH")}(-2;-2;-2)$.`,
        s: [R`$AH=\sqrt{4+4+4}=\sqrt{12}=2\sqrt3\approx3{,}46$.`] },
      kw: "projeté orthogonal vérifier plan"
    }),
    L("C", "Représentation d'une droite perpendiculaire à un plan", "i2F400Z7ZPU", {
      idea: R`La droite perpendiculaire à un plan passant par $A$ a pour vecteur directeur le vecteur normal : on écrit directement sa représentation.`,
      ess: [
        R`La droite passant par $A$ et perpendiculaire à $\mathcal P$ : $ax+by+cz+d=0$ a pour vecteur directeur $\vec n(a;b;c)$.`,
        R`Représentation : $${sys("x_A+at", "y_A+bt", "z_A+ct")}$.`,
        R`C'est l'étape 1 du calcul du projeté orthogonal.`
      ],
      f: [R`\vec u_d=\vec n_{\mathcal P}`],
      trap: R`Prendre le second membre $d$ de l'équation comme coordonnée du vecteur.`,
      ex: { q: R`Droite passant par $A(1;0;2)$ perpendiculaire à $\mathcal P$ : $2x+y-z=0$.`, s: [
        R`$\vec n(2;1;-1)$ dirige la droite.`,
        R`$d$ : $${sys("1+2t", "t", "2-t")}$.`
      ] },
      qcm: [
        { q: R`Droite perpendiculaire à $x-3y+z=7$ passant par l'origine :`, o: [R`$(t\,;-3t\,;t)$`, R`$(t\,;3t\,;t)$`, R`$(1\,;-3\,;1)+(7t;0;0)$`, R`$(t\,;t\,;t)$`], e: R`Vecteur $(1;-3;1)$.` },
        { q: R`Le vecteur directeur d'une droite perpendiculaire à $\mathcal P$ est :`, o: ["un vecteur normal de P", "un vecteur directeur de P", "le vecteur nul", "quelconque"], e: "Définition." }
      ],
      pb: { q: R`$d$ passe par $A(1\,;0\,;2)$ et est perpendiculaire au plan $2x+y-z=0$. Donne le point de $d$ obtenu pour $t=-1$.`, a: [-1, -1, 3], ord: 1, u: "x ; y ; z",
        h: R`$d$ : $(1+2t\,;t\,;2-t)$.`,
        s: [R`$d$ : $x=1+2t$, $y=t$, $z=2-t$.`, R`$t=-1$ : $(-1\,;-1\,;3)$.`] },
      kw: "droite perpendiculaire plan représentation"
    }),
    L("C", "Intersection d'une droite et d'un plan", "fAPxjkcLI-k", {
      idea: R`On remplace $x$, $y$, $z$ de la droite dans l'équation du plan : on obtient une équation en $t$ seulement.`,
      ess: [
        R`On substitue la représentation paramétrique dans l'équation cartésienne.`,
        R`Une solution $t$ unique : sécants, on calcule le point.`,
        R`Aucune solution ($0=5$) : droite strictement parallèle ; infinité ($0=0$) : droite incluse.`,
        R`On peut prévoir avec $\vec u\cdot\vec n$ : non nul → sécants.`
      ],
      f: [R`a(x_A+\alpha t)+b(y_A+\beta t)+c(z_A+\gamma t)+d=0`],
      trap: R`Oublier de recalculer le point : la réponse est un point, pas la valeur de $t$.`,
      ex: { q: R`$\mathcal P$ : $x+y+z=6$ ; $d$ : $(1+t;2t;3-t)$. Intersection ?`, s: [
        R`$(1+t)+2t+(3-t)=6\iff4+2t=6\iff t=1$.`,
        R`Point : $(2\,;2\,;2)$.`
      ] },
      qcm: [
        { q: R`En substituant, on obtient $0\times t=3$. La droite est :`, o: ["strictement parallèle au plan", "incluse dans le plan", "sécante", "perpendiculaire"], e: "Aucun point commun." },
        { q: R`On obtient $0\times t=0$ :`, o: ["la droite est incluse dans le plan", "elle est parallèle sans point commun", "un seul point commun", "erreur de calcul"], e: R`Tout $t$ convient.` }
      ],
      pb: { q: R`$\mathcal P$ : $x+2y-z=-4$ et $d$ : $${sys("1+t", "2-t", "3+2t")}$. Donne le point d'intersection.`, a: [3, 0, 7], ord: 1, u: "x ; y ; z",
        h: R`$(1+t)+2(2-t)-(3+2t)=-4$.`,
        s: [R`$1+t+4-2t-3-2t=-4\iff2-3t=-4\iff t=2$.`, R`Point : $(3\,;0\,;7)$.`, R`Vérification : $3+0-7=-4$ ✓.`] },
      kw: "intersection droite plan substitution"
    }),
    L("C", "Déterminer le projeté orthogonal d'un point sur un plan", "iqPLBoDcCLU", {
      idea: "Méthode en 3 temps, toujours la même : droite perpendiculaire, intersection, coordonnées.",
      ess: [
        R`**1.** On écrit la droite $\Delta$ passant par $A$ et de vecteur directeur $\vec n$.`,
        R`**2.** On cherche l'intersection de $\Delta$ et de $\mathcal P$ (substitution, on trouve $t$).`,
        R`**3.** Le point obtenu est le projeté $H$ ; la distance de $A$ à $\mathcal P$ est $AH$.`
      ],
      f: [R`H=A+t\,\vec n\quad\text{avec}\ H\in\mathcal P`],
      trap: R`Se tromper de signe dans la substitution : bien développer chaque terme.`,
      ex: { q: R`Projeté de $A(2;2;2)$ sur $\mathcal P$ : $x+y+z=3$.`, s: [
        R`$\Delta$ : $(2+t;2+t;2+t)$.`,
        R`$3(2+t)=3\iff t=-1$.`,
        R`$H(1;1;1)$.`
      ] },
      qcm: [
        { q: R`Projeté de $A(0;0;5)$ sur le plan $z=2$ :`, o: [R`$(0\,;0\,;2)$`, R`$(0\,;0\,;3)$`, R`$(2\,;2\,;2)$`, R`$(0\,;0\,;0)$`], e: R`On garde $x$, $y$ et on met $z=2$.` },
        { q: "La première étape pour trouver le projeté est :", o: ["écrire la droite passant par A de vecteur directeur n", "écrire le plan passant par A", "calculer AH", "chercher deux vecteurs du plan"], e: "Droite perpendiculaire au plan passant par A." }
      ],
      pb: { q: R`Projeté orthogonal de $A(3\,;-1\,;4)$ sur le plan $x-2y+2z=4$.`, a: [2, 1, 2], ord: 1, u: "x ; y ; z",
        h: R`$\Delta$ : $(3+t\,;-1-2t\,;4+2t)$.`,
        s: [R`$(3+t)-2(-1-2t)+2(4+2t)=4\iff13+9t=4\iff t=-1$.`, R`$H(2\,;1\,;2)$.`, R`Vérification : $2-2+4=4$ ✓.`] },
      kw: "projeté orthogonal point plan méthode"
    }),
    L("D", "Distance d'un point à un plan ou à une droite", "fkiAy4ESKZg", {
      idea: "La distance d'un point à un plan (ou une droite), c'est la longueur du chemin le plus court : celui qui arrive à angle droit, jusqu'au projeté.",
      ess: [
        R`La distance de $A$ au plan $\mathcal P$ est $AH$, où $H$ est le projeté orthogonal de $A$ sur $\mathcal P$.`,
        R`Distance à une droite $d$ : $AH$ avec $H\in d$ et $${v("AH")}\cdot\vec u=0$.`,
        R`Raccourci : si $H=A+t\vec n$, alors $AH=|t|\times\|\vec n\|$.`
      ],
      f: [R`d(A,\mathcal P)=AH=|t|\,\|\vec n\|`],
      trap: R`Donner la valeur de $t$ comme distance : il faut multiplier par la norme de $\vec n$.`,
      ex: { q: R`Distance de $A(3;-1;4)$ au plan $x-2y+2z=4$.`, s: [
        R`On a trouvé $t=-1$ et $H(2;1;2)$.`,
        R`$AH=|{-1}|\times\|\vec n\|=\sqrt{1+4+4}=3$.`
      ] },
      qcm: [
        { q: R`Distance de $(1;2;7)$ au plan $z=3$ :`, o: [R`$4$`, R`$7$`, R`$3$`, R`$10$`], e: R`$|7-3|$.` },
        { q: R`$H=A+t\vec n$ avec $t=2$ et $\|\vec n\|=3$. $AH=$`, o: [R`$6$`, R`$2$`, R`$3$`, R`$5$`], e: R`$|t|\times\|\vec n\|$.` }
      ],
      pb: { q: R`Distance du point $A(1\,;1\,;5)$ au plan $2x+y+2z=1$.`, a: [4], u: "",
        h: R`$\Delta$ : $(1+2t\,;1+t\,;5+2t)$, puis $AH=|t|\times3$.`,
        s: [R`$2(1+2t)+(1+t)+2(5+2t)=1\iff13+9t=1\iff t=-\dfrac43$.`, R`$\|\vec n\|=\sqrt{4+1+4}=3$.`, R`$AH=\dfrac43\times3=4$.`] },
      kw: "distance point plan droite projeté"
    }),
    L("D", "Déterminer la nature d'un triangle dans l'espace", "48M6udVwncw", {
      idea: "Longueurs et produit scalaire suffisent : longueurs égales → isocèle ou équilatéral ; produit scalaire nul → rectangle.",
      ess: [
        R`On calcule les trois longueurs $AB$, $AC$, $BC$.`,
        R`Deux égales : isocèle ; trois égales : équilatéral.`,
        R`Rectangle en $A$ : $${v("AB")}\cdot${v("AC")}=0$ (ou réciproque de Pythagore).`
      ],
      f: [R`${v("AB")}\cdot${v("AC")}=0\iff\text{rectangle en }A`],
      trap: R`Tester l'angle droit au mauvais sommet : on vérifie les trois si besoin.`,
      ex: { q: R`$A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$ : nature de $ABC$ ?`, s: [
        R`$AB=AC=BC=\sqrt2$.`,
        R`Le triangle est équilatéral.`
      ] },
      qcm: [
        { q: R`$${v("AB")}(1;2;2)$ et $${v("AC")}(2;1;-2)$. Le triangle $ABC$ est :`, o: [R`rectangle isocèle en $A$`, "équilatéral", R`rectangle en $B$`, "quelconque"], e: R`$AB=AC=3$ et produit scalaire $2+2-4=0$.` },
        { q: R`Si $AB^2+AC^2=BC^2$, le triangle est :`, o: [R`rectangle en $A$`, R`rectangle en $B$`, "équilatéral", "isocèle"], e: "Réciproque de Pythagore." }
      ],
      pb: { q: R`$A(1\,;0\,;1)$, $B(2\,;2\,;3)$, $C(3\,;1\,;-1)$. Le triangle est rectangle isocèle en $A$ ; calcule $BC$ (valeur exacte ou arrondie à $0{,}01$).`, a: [3 * Math.SQRT2], u: "",
        h: R`$${v("BC")}(1\,;-1\,;-4)$.`,
        s: [R`$${v("AB")}(1;2;2)$, $${v("AC")}(2;1;-2)$ : $AB=AC=3$, produit scalaire $0$.`, R`$BC=\sqrt{1+1+16}=\sqrt{18}=3\sqrt2\approx4{,}24$.`] },
      kw: "nature triangle espace isocèle rectangle équilatéral"
    }),
    L("D", "Calculer l'aire d'un triangle dans l'espace", "iGktZg4TIBk", {
      idea: R`Aire = base × hauteur ÷ 2. Dans un triangle rectangle, les deux côtés de l'angle droit font l'affaire ; sinon, on calcule une hauteur avec un projeté.`,
      ess: [
        R`Triangle rectangle en $A$ : $\mathcal A=\dfrac{AB\times AC}{2}$.`,
        R`Cas général : $\mathcal A=\dfrac{AB\times CH}{2}$ où $H$ est le projeté de $C$ sur $(AB)$.`,
        R`Autre formule : $\mathcal A=\dfrac12AB\times AC\times\sin\widehat{BAC}$, avec $\cos\widehat{BAC}$ obtenu par le produit scalaire.`
      ],
      f: [R`\mathcal A=\tfrac12\,AB\times AC\times\sin\widehat{BAC}`],
      trap: R`Multiplier deux côtés quelconques sans vérifier l'angle droit.`,
      ex: { q: R`$A(0;0;0)$, $B(4;0;0)$, $C(0;3;0)$ : aire de $ABC$ ?`, s: [
        R`$${v("AB")}\cdot${v("AC")}=0$ : rectangle en $A$.`,
        R`$\mathcal A=\dfrac{4\times3}{2}=6$.`
      ] },
      qcm: [
        { q: R`Triangle équilatéral de côté $\sqrt2$ : aire ?`, o: [R`$\dfrac{\sqrt3}{2}$`, R`$1$`, R`$\sqrt3$`, R`$\dfrac{\sqrt2}{2}$`], e: R`$\frac{\sqrt3}{4}\times(\sqrt2)^2$.` },
        { q: R`$AB=5$, $AC=4$, $\widehat{BAC}=30^\circ$ : aire ?`, o: [R`$5$`, R`$10$`, R`$20$`, R`$5\sqrt3$`], e: R`$\frac12\times5\times4\times\frac12$.` }
      ],
      pb: { q: R`$A(1\,;0\,;1)$, $B(2\,;2\,;3)$, $C(3\,;1\,;-1)$ (triangle rectangle isocèle en $A$). Calcule son aire.`, a: [4.5], u: "",
        h: R`$AB=AC=3$.`,
        s: [R`Rectangle en $A$ avec $AB=AC=3$.`, R`$\mathcal A=\dfrac{3\times3}{2}=4{,}5$.`] },
      kw: "aire triangle espace"
    }),
    L("D", "Calculer la hauteur d'un tétraèdre", "rHO8TFVskH4", {
      idea: R`La hauteur d'un tétraèdre issue d'un sommet, c'est la distance de ce sommet au plan de la face opposée.`,
      ess: [
        R`Volume d'un tétraèdre : $V=\dfrac13\times\mathcal B\times h$ (aire de la base × hauteur ÷ 3).`,
        R`La hauteur issue de $D$ est la distance de $D$ au plan $(ABC)$ : on calcule le projeté $H$ de $D$ sur $(ABC)$, puis $DH$.`,
        R`Il faut d'abord une équation du plan $(ABC)$.`
      ],
      f: [R`V=\tfrac13\,\mathcal B\times h`],
      trap: R`Oublier le $\frac13$ dans le volume (ce n'est pas un prisme).`,
      ex: { q: R`$O(0;0;0)$, $A(2;0;0)$, $B(0;2;0)$, $C(0;0;2)$ : hauteur issue de $O$ du tétraèdre $OABC$.`, s: [
        R`$(ABC)$ : $x+y+z=2$ (les trois points vérifient). $\vec n(1;1;1)$.`,
        R`$\Delta$ : $(t;t;t)$ ; $3t=2$, $t=\frac23$ : $H\left(\frac23;\frac23;\frac23\right)$.`,
        R`$OH=\sqrt{3\times\frac49}=\dfrac{2}{\sqrt3}\approx1{,}15$.`
      ] },
      qcm: [
        { q: R`Volume du tétraèdre $OABC$ ci-dessus (base $OAB$, hauteur $OC$) :`, o: [R`$\dfrac43$`, R`$4$`, R`$\dfrac83$`, R`$2$`], e: R`$\frac13\times\frac{2\times2}{2}\times2$.` },
        { q: R`La hauteur d'un tétraèdre issue de $D$ est :`, o: [R`la distance de $D$ au plan $(ABC)$`, R`la longueur $DA$`, R`la moyenne des arêtes`, R`la distance de $D$ à $A$`], e: "Définition." }
      ],
      pb: { q: R`Avec $O(0;0;0)$, $A(2;0;0)$, $B(0;2;0)$, $C(0;0;2)$ : calcule la hauteur $OH$ du tétraèdre $OABC$ issue de $O$ (valeur exacte ou arrondie à $0{,}01$).`, a: [2 / Math.sqrt(3)], u: "",
        h: R`Le plan $(ABC)$ a pour équation $x+y+z=2$.`,
        s: [R`$H$ projeté de $O$ : $(t;t;t)$ avec $3t=2$.`, R`$H\left(\frac23;\frac23;\frac23\right)$, $OH=\dfrac{2}{\sqrt3}=\dfrac{2\sqrt3}{3}\approx1{,}15$.`] },
      kw: "hauteur tétraèdre volume distance plan"
    }),
    L("D", "Aire d'un triangle à partir du volume d'un tétraèdre", "ay2QdNs7h3c", {
      idea: R`On calcule le volume de deux façons (avec deux bases différentes) : l'égalité donne l'aire cherchée.`,
      ess: [
        R`On calcule $V$ avec une base « facile » (triangle rectangle, face d'un cube…).`,
        R`On écrit aussi $V=\dfrac13\times\mathcal A(ABC)\times h$ où $h$ est la distance d'un sommet au plan $(ABC)$.`,
        R`Donc $\mathcal A(ABC)=\dfrac{3V}{h}$.`
      ],
      f: [R`\mathcal A(ABC)=\dfrac{3V}{h}`],
      trap: R`Oublier de multiplier par $3$ en isolant l'aire.`,
      ex: { q: R`Tétraèdre $OABC$ précédent : $V=\frac43$ et $OH=\frac2{\sqrt3}$. Aire de $ABC$ ?`, s: [
        R`$\mathcal A(ABC)=\dfrac{3V}{OH}=\dfrac{4}{2/\sqrt3}=2\sqrt3$.`,
        R`Vérification : $ABC$ est équilatéral de côté $2\sqrt2$, d'aire $\frac{\sqrt3}{4}\times8=2\sqrt3$ ✓.`
      ] },
      qcm: [
        { q: R`$V=6$ et la hauteur vaut $2$. L'aire de la base est :`, o: [R`$9$`, R`$3$`, R`$12$`, R`$36$`], e: R`$\frac{3\times6}{2}$.` },
        { q: R`Pour un tétraèdre, $V=$`, o: [R`$\frac13\mathcal B h$`, R`$\mathcal B h$`, R`$\frac12\mathcal B h$`, R`$\frac16\mathcal B h$`], e: "Pyramide : un tiers." }
      ],
      pb: { q: R`Tétraèdre $OABC$ avec $O(0;0;0)$, $A(2;0;0)$, $B(0;2;0)$, $C(0;0;2)$ : $V=\frac43$ et la distance de $O$ au plan $(ABC)$ vaut $\frac{2}{\sqrt3}$. Calcule l'aire de $ABC$ (valeur exacte ou arrondie à $0{,}01$).`, a: [2 * Math.sqrt(3)], u: "",
        h: R`$\mathcal A=\dfrac{3V}{h}$.`,
        s: [R`$\mathcal A=\dfrac{3\times\frac43}{\frac2{\sqrt3}}=\dfrac{4\sqrt3}{2}=2\sqrt3\approx3{,}46$.`] },
      kw: "aire volume tétraèdre"
    })
  ],
  fiche: [
    { t: "Droites", items: [R`Représentation : $M=A+t\vec u$. Point pour $t=0$, vecteur = coefficients de $t$.`, R`Point sur la droite : un même $t$ pour les 3 coordonnées.`, R`Intersection de deux droites : deux paramètres différents.`], f: [sys("x_A+at", "y_A+bt", "z_A+ct")] },
    { t: "Plans", items: [R`$\vec n(a;b;c)$ normal $\iff$ équation $ax+by+cz+d=0$.`, R`Deux vecteurs directeurs : trouver $\vec n$ avec $\vec n\cdot\vec u=\vec n\cdot\vec v=0$.`, R`$d\perp\mathcal P$ : $\vec u$ colinéaire à $\vec n$ ; $d\parallel\mathcal P$ : $\vec u\cdot\vec n=0$.`], trap: R`Lire $\vec n$ avec les coefficients nuls : $x-z=0$ donne $(1;0;-1)$.` },
    { t: "Projeté et distance", items: [R`1. Droite $\Delta=A+t\vec n$. 2. Substituer dans $\mathcal P$. 3. $H$ et $AH=|t|\|\vec n\|$.`] },
    { t: "Aires et volumes", items: [R`Triangle rectangle : demi-produit des côtés de l'angle droit.`, R`Tétraèdre : $V=\frac13\mathcal Bh$ ; $\mathcal A=\frac{3V}{h}$.`] }
  ],
  ds: [
    { q: R`La droite $(1+2t;-t;3)$ a pour vecteur directeur :`, o: [R`$(2;-1;0)$`, R`$(1;0;3)$`, R`$(2;-1;3)$`, R`$(1;-1;0)$`], e: "Coefficients de t.", pt: 2 },
    { q: R`Vecteur normal au plan $3x-z+1=0$ :`, o: [R`$(3;0;-1)$`, R`$(3;-1;1)$`, R`$(3;-1;0)$`, R`$(0;3;-1)$`], e: "Coefficient de y nul.", pt: 2 },
    { q: R`Plan de vecteur normal $(1;2;-1)$ passant par $(1;1;1)$ :`, o: [R`$x+2y-z-2=0$`, R`$x+2y-z=0$`, R`$x+2y-z+2=0$`, R`$x+y+z-3=0$`], e: R`$1+2-1+d=0$.`, pt: 3 },
    { q: R`$d$ : $(t;t;1)$ et $\mathcal P$ : $x+y+z=5$. Intersection :`, o: [R`$(2;2;1)$`, R`$(1;1;1)$`, R`$(5;0;0)$`, "aucune"], e: R`$2t+1=5$.`, pt: 3 },
    { q: R`$d$ de vecteur $(2;-2;4)$ et $\mathcal P$ : $x-y+2z=0$ :`, o: [R`$d\perp\mathcal P$`, R`$d\parallel\mathcal P$`, R`$d\subset\mathcal P$`, "aucun des cas"], e: R`$(2;-2;4)=2\vec n$.`, pt: 2 },
    { q: R`Projeté de $(4;5;6)$ sur le plan $y=0$ :`, o: [R`$(4;0;6)$`, R`$(0;5;0)$`, R`$(4;5;0)$`, R`$(0;0;6)$`], e: "On annule y.", pt: 2 },
    { q: R`Distance de $A$ au plan, avec $H=A+t\vec n$, $t=-\frac12$, $\|\vec n\|=6$ :`, o: [R`$3$`, R`$-3$`, R`$12$`, R`$\frac12$`], e: R`$|t|\times\|\vec n\|$.`, pt: 3 },
    { q: R`Volume du tétraèdre de base d'aire $9$ et de hauteur $4$ :`, o: [R`$12$`, R`$36$`, R`$18$`, R`$9$`], e: R`$\frac13\times9\times4$.`, pt: 2 },
    { q: R`Le point $(2;0;1)$ appartient au plan :`, o: [R`$x-2z=0$`, R`$x+z=2$`, R`$y=1$`, R`$x+y+z=2$`], e: R`$2-2=0$.`, pt: 2 }
  ]
};
