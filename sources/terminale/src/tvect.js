const { R, L } = require("./_h");
const v = s => R`\overrightarrow{${s}}`;
module.exports = {
  title: "Vecteurs, droites et plans de l'espace",
  short: "Vecteurs espace",
  tag: "Vecteurs, bases et repères, colinéarité, coplanarité, positions relatives, sections de cube.",
  intro: "On passe du plan à l'espace : les vecteurs ont maintenant trois coordonnées. Tu vas apprendre à décomposer un vecteur, à reconnaître des vecteurs colinéaires ou coplanaires, et à étudier les positions relatives de droites et de plans, jusqu'aux sections de cube.",
  goals: [
    "Utiliser la relation de Chasles et décomposer un vecteur dans une base.",
    "Calculer des coordonnées dans un repère de l'espace (milieu, point défini par une égalité vectorielle).",
    "Démontrer que des vecteurs sont colinéaires ou coplanaires, que des points sont alignés ou coplanaires.",
    "Étudier la position relative de deux droites, d'une droite et d'un plan, de deux plans.",
    "Tracer la section d'un cube par un plan."
  ],
  prereq: [
    "Vecteurs du plan, relation de Chasles, colinéarité (Seconde).",
    R`Coordonnées d'un vecteur $\overrightarrow{AB}$ et du milieu d'un segment.`,
    "Résoudre un système de deux équations à deux inconnues."
  ],
  parts: [["A", "Vecteurs et coordonnées"], ["B", "Colinéarité et coplanarité"], ["C", "Positions relatives"], ["D", "Alignement, appartenance, sections"]],
  lab: null,
  lessons: [
    L("A", "Construire un point défini par une égalité vectorielle", "SCDTHjKyuSo", {
      idea: R`Dans l'espace, les vecteurs se manipulent comme dans le plan : la relation de Chasles permet de « marcher » d'un point à l'autre.`,
      ess: [
        R`Un vecteur de l'espace est défini par une direction, un sens et une longueur ; $${v("AB")}=${v("CD")}$ si $ABDC$ est un parallélogramme.`,
        R`**Chasles** : $${v("AB")}+${v("BC")}=${v("AC")}$, pour tous points $A$, $B$, $C$ de l'espace.`,
        R`Pour placer $M$ défini par $${v("AM")}=\dots$, on part de $A$ et on enchaîne les déplacements, en utilisant les vecteurs égaux de la figure (arêtes parallèles d'un cube…).`,
        R`Dans un cube $ABCDEFGH$ : $${v("AB")}=${v("DC")}=${v("EF")}=${v("HG")}$, $${v("AD")}=${v("BC")}=${v("EH")}=${v("FG")}$, $${v("AE")}=${v("BF")}=${v("CG")}=${v("DH")}$.`
      ],
      f: [R`${v("AB")}+${v("BC")}=${v("AC")}`, R`${v("AB")}+${v("AD")}+${v("AE")}=${v("AG")}\ (\text{cube})`],
      trap: R`Additionner des vecteurs « bout à bout » sans vérifier que l'extrémité de l'un est l'origine du suivant : on remplace d'abord par des vecteurs égaux.`,
      ex: { q: R`Dans le cube $ABCDEFGH$, placer le point $M$ tel que $${v("AM")}=${v("AB")}+${v("CG")}$.`, s: [
        R`$${v("CG")}=${v("BF")}$ (arêtes parallèles, même sens).`,
        R`$${v("AM")}=${v("AB")}+${v("BF")}=${v("AF")}$ par Chasles.`,
        R`Donc $M=F$.`
      ] },
      qcm: [
        { q: R`Dans le cube $ABCDEFGH$, $${v("AB")}+${v("BC")}+${v("CG")}$ est égal à :`, o: [R`$${v("AG")}$`, R`$${v("AC")}$`, R`$${v("AH")}$`, R`$${v("BG")}$`], e: "Chasles, en enchaînant les trois vecteurs." },
        { q: R`Dans le cube $ABCDEFGH$, $${v("EH")}$ est égal à :`, o: [R`$${v("BC")}$`, R`$${v("AB")}$`, R`$${v("CB")}$`, R`$${v("AE")}$`], e: R`$[EH]$ et $[BC]$ sont des arêtes parallèles, de même sens.` }
      ],
      pb: { q: R`Dans un repère, $A(1\,;0\,;2)$ et $\vec u(2\,;-1\,;3)$. Le point $M$ vérifie $${v("AM")}=3\vec u$. Donne les coordonnées de $M$.`, a: [7, -3, 11], ord: 1, u: "x ; y ; z",
        h: R`$${v("AM")}=(x_M-1\,;y_M-0\,;z_M-2)=(6\,;-3\,;9)$.`,
        s: [R`$3\vec u=(6\,;-3\,;9)$.`, R`$x_M-1=6$, $y_M=-3$, $z_M-2=9$.`, R`$M(7\,;-3\,;11)$.`] },
      kw: "égalité vectorielle Chasles cube construire point"
    }),
    L("A", "Décomposer un vecteur dans une base", "3Er4I6pXOeo", {
      idea: R`Trois vecteurs non coplanaires forment une « base » : tout vecteur de l'espace s'écrit de façon unique avec eux, comme avec trois directions de déplacement.`,
      ess: [
        R`Si $\vec i$, $\vec j$, $\vec k$ ne sont pas coplanaires, tout vecteur $\vec u$ s'écrit de manière **unique** $\vec u=x\vec i+y\vec j+z\vec k$.`,
        R`Les nombres $(x\,;y\,;z)$ sont les **coordonnées** de $\vec u$ dans cette base.`,
        R`Pour décomposer, on utilise Chasles en passant par des points de la figure et les égalités de vecteurs.`
      ],
      f: [R`\vec u=x\vec i+y\vec j+z\vec k`],
      trap: R`Oublier les signes : $${v("BA")}=-${v("AB")}$.`,
      ex: { q: R`Dans le cube $ABCDEFGH$, décomposer $${v("BH")}$ dans la base $(${v("AB")},${v("AD")},${v("AE")})$.`, s: [
        R`$${v("BH")}=${v("BA")}+${v("AD")}+${v("DH")}$ (Chasles).`,
        R`$${v("BA")}=-${v("AB")}$ et $${v("DH")}=${v("AE")}$.`,
        R`$${v("BH")}=-${v("AB")}+${v("AD")}+${v("AE")}$ : coordonnées $(-1\,;1\,;1)$.`
      ] },
      qcm: [
        { q: R`Dans le cube, $${v("AG")}$ a pour coordonnées dans $(${v("AB")},${v("AD")},${v("AE")})$ :`, o: [R`$(1\,;1\,;1)$`, R`$(1\,;0\,;1)$`, R`$(0\,;1\,;1)$`, R`$(1\,;1\,;0)$`], e: R`$${v("AG")}=${v("AB")}+${v("BC")}+${v("CG")}=${v("AB")}+${v("AD")}+${v("AE")}$.` },
        { q: R`Dans le cube, $${v("EC")}$ vaut :`, o: [R`$${v("AB")}+${v("AD")}-${v("AE")}$`, R`$${v("AB")}+${v("AD")}+${v("AE")}$`, R`$-${v("AB")}+${v("AD")}-${v("AE")}$`, R`$${v("AB")}-${v("AE")}$`], e: R`$${v("EC")}=${v("EA")}+${v("AC")}=-${v("AE")}+${v("AB")}+${v("AD")}$.` }
      ],
      pb: { q: R`Dans le cube $ABCDEFGH$, on écrit $${v("FD")}=x${v("AB")}+y${v("AD")}+z${v("AE")}$. Donne $x$, $y$, $z$.`, a: [-1, 1, -1], ord: 1, u: "x ; y ; z",
        h: R`Passe par $B$ et $A$ : $${v("FD")}=${v("FB")}+${v("BA")}+${v("AD")}$.`,
        s: [R`$${v("FD")}=${v("FB")}+${v("BA")}+${v("AD")}$.`, R`$${v("FB")}=-${v("AE")}$ et $${v("BA")}=-${v("AB")}$.`, R`$${v("FD")}=-${v("AB")}+${v("AD")}-${v("AE")}$ : $x=-1$, $y=1$, $z=-1$.`] },
      kw: "décomposer base coordonnées vecteur cube"
    }),
    L("A", "Déterminer des coordonnées dans un repère de l'espace", "4cRSsCO0KNA", {
      idea: R`Un repère de l'espace, c'est une origine et trois vecteurs de base : chaque point reçoit trois coordonnées (abscisse, ordonnée, cote).`,
      ess: [
        R`Un repère $(O\,;\vec i,\vec j,\vec k)$ : $M(x\,;y\,;z)$ signifie $${v("OM")}=x\vec i+y\vec j+z\vec k$.`,
        R`Dans un cube, on prend souvent le repère $(A\,;${v("AB")},${v("AD")},${v("AE")})$ : $A(0;0;0)$, $B(1;0;0)$, $D(0;1;0)$, $E(0;0;1)$, $G(1;1;1)$.`,
        R`Coordonnées d'un vecteur : $${v("AB")}(x_B-x_A\,;y_B-y_A\,;z_B-z_A)$.`,
        R`Le repère est **orthonormé** si les vecteurs de base sont deux à deux orthogonaux et de norme $1$.`
      ],
      f: [R`${v("AB")}\begin{pmatrix}x_B-x_A\\y_B-y_A\\z_B-z_A\end{pmatrix}`],
      trap: R`Inverser l'ordre : $${v("AB")}$, c'est « arrivée moins départ », $B-A$.`,
      ex: { q: R`Dans le repère $(A\,;${v("AB")},${v("AD")},${v("AE")})$ du cube, donner les coordonnées de $C$, $F$, $H$ et de $${v("CH")}$.`, s: [
        R`$C(1\,;1\,;0)$, $F(1\,;0\,;1)$, $H(0\,;1\,;1)$.`,
        R`$${v("CH")}(0-1\,;1-1\,;1-0)=(-1\,;0\,;1)$.`
      ] },
      qcm: [
        { q: R`Dans le repère $(A\,;${v("AB")},${v("AD")},${v("AE")})$ du cube, les coordonnées de $F$ sont :`, o: [R`$(1\,;0\,;1)$`, R`$(1\,;1\,;0)$`, R`$(0\,;1\,;1)$`, R`$(1\,;1\,;1)$`], e: R`$${v("AF")}=${v("AB")}+${v("AE")}$.` },
        { q: R`$A(2;-1;0)$ et $B(5;1;-4)$. $${v("AB")}$ a pour coordonnées :`, o: [R`$(3\,;2\,;-4)$`, R`$(-3\,;-2\,;4)$`, R`$(7\,;0\,;-4)$`, R`$(3\,;0\,;-4)$`], e: "Arrivée moins départ." }
      ],
      pb: { q: R`Dans le repère $(A\,;${v("AB")},${v("AD")},${v("AE")})$ du cube $ABCDEFGH$, donne les coordonnées du centre $K$ de la face $EFGH$.`, a: [0.5, 0.5, 1], ord: 1, u: "x ; y ; z",
        h: R`$K$ est le milieu de $[EG]$.`,
        s: [R`$E(0\,;0\,;1)$ et $G(1\,;1\,;1)$.`, R`$K$ milieu de $[EG]$ : $K\left(\dfrac12\,;\dfrac12\,;1\right)$.`] },
      kw: "repère coordonnées cube cote"
    }),
    L("A", "Coordonnées d'un point défini par une égalité vectorielle", "macjrNDtZ68", {
      idea: "On traduit l'égalité vectorielle coordonnée par coordonnée : trois petites équations au lieu d'une.",
      ess: [
        R`Deux vecteurs sont égaux si et seulement s'ils ont les mêmes coordonnées.`,
        R`Pour $${v("AM")}=k${v("AB")}$ : $x_M=x_A+k(x_B-x_A)$, et de même pour $y$ et $z$.`,
        R`Pour une égalité du type $${v("MA")}+2${v("MB")}=\vec0$, on écrit chaque coordonnée et on résout.`
      ],
      f: [R`${v("AM")}=k${v("AB")}\iff M=A+k(B-A)`],
      trap: R`Écrire $${v("MA")}=(x_M-x_A\,;\dots)$ : c'est l'inverse, $${v("MA")}=(x_A-x_M\,;\dots)$.`,
      ex: { q: R`$A(1;2;3)$ et $B(4;-1;0)$. Trouver $M$ tel que $${v("AM")}=\dfrac23${v("AB")}$.`, s: [
        R`$${v("AB")}(3\,;-3\,;-3)$, donc $\dfrac23${v("AB")}(2\,;-2\,;-2)$.`,
        R`$x_M=1+2=3$, $y_M=2-2=0$, $z_M=3-2=1$.`,
        R`$M(3\,;0\,;1)$.`
      ] },
      qcm: [
        { q: R`$A(0;0;0)$, $B(2;4;6)$. Le point $M$ tel que $${v("AM")}=\frac12${v("AB")}$ est :`, o: [R`$(1\,;2\,;3)$`, R`$(4\,;8\,;12)$`, R`$(2\,;4\,;6)$`, R`$(-1\,;-2\,;-3)$`], e: "C'est le milieu de $[AB]$." },
        { q: R`$${v("MA")}+${v("MB")}=\vec0$ signifie que $M$ est :`, o: [R`le milieu de $[AB]$`, R`le point $A$`, R`le symétrique de $A$ par rapport à $B$`, R`le point $B$`], e: R`$${v("MA")}=-${v("MB")}$ : $M$ est à égale distance, au milieu.` }
      ],
      pb: { q: R`$A(0\,;3\,;-3)$ et $B(3\,;0\,;6)$. Le point $M$ vérifie $${v("MA")}+2${v("MB")}=\vec0$. Donne ses coordonnées.`, a: [2, 1, 3], ord: 1, u: "x ; y ; z",
        h: R`Pour l'abscisse : $(0-x)+2(3-x)=0$.`,
        s: [R`$x$ : $(0-x)+2(3-x)=0\iff 6-3x=0\iff x=2$.`, R`$y$ : $(3-y)+2(0-y)=0\iff y=1$.`, R`$z$ : $(-3-z)+2(6-z)=0\iff 9-3z=0\iff z=3$. Donc $M(2\,;1\,;3)$.`] },
      kw: "égalité vectorielle coordonnées point barycentre"
    }),
    L("A", "Coordonnées du milieu dans l'espace", "UyktrQ48Fl0", {
      idea: "Le milieu, c'est la moyenne des coordonnées, en ajoutant simplement la troisième.",
      ess: [
        R`Le milieu $I$ de $[AB]$ a pour coordonnées $\left(\dfrac{x_A+x_B}{2}\,;\dfrac{y_A+y_B}{2}\,;\dfrac{z_A+z_B}{2}\right)$.`,
        R`Si $I$ est le milieu de $[AB]$, alors $B$ est le symétrique de $A$ par rapport à $I$ : $x_B=2x_I-x_A$, etc.`,
        R`Un quadrilatère $ABCD$ est un parallélogramme si $[AC]$ et $[BD]$ ont le même milieu.`
      ],
      f: [R`I\left(\dfrac{x_A+x_B}{2}\,;\dfrac{y_A+y_B}{2}\,;\dfrac{z_A+z_B}{2}\right)`],
      trap: R`Faire la différence au lieu de la somme : le milieu est une **moyenne**.`,
      ex: { q: R`$A(1;-2;5)$ et $B(3;4;-1)$. Calculer le milieu $I$ de $[AB]$.`, s: [
        R`$x_I=\dfrac{1+3}{2}=2$, $y_I=\dfrac{-2+4}{2}=1$, $z_I=\dfrac{5-1}{2}=2$.`,
        R`$I(2\,;1\,;2)$.`
      ] },
      qcm: [
        { q: R`Milieu de $[AB]$ avec $A(0;0;4)$ et $B(2;-6;0)$ :`, o: [R`$(1\,;-3\,;2)$`, R`$(2\,;-6\,;4)$`, R`$(1\,;3\,;2)$`, R`$(-1\,;3\,;-2)$`], e: "Moyenne de chaque coordonnée." },
        { q: R`$ABCD$ est un parallélogramme si et seulement si :`, o: [R`$[AC]$ et $[BD]$ ont le même milieu`, R`$[AB]$ et $[CD]$ ont le même milieu`, R`$AB=CD$`, R`$A$, $B$, $C$ sont alignés`], e: "Les diagonales d'un parallélogramme se coupent en leur milieu." }
      ],
      pb: { q: R`$A(2\,;-1\,;4)$ et $I(3\,;1\,;0)$ est le milieu de $[AB]$. Donne les coordonnées de $B$.`, a: [4, 3, -4], ord: 1, u: "x ; y ; z",
        h: R`$x_B=2x_I-x_A$.`,
        s: [R`$x_B=2\times3-2=4$.`, R`$y_B=2\times1-(-1)=3$.`, R`$z_B=2\times0-4=-4$. Donc $B(4\,;3\,;-4)$.`] },
      kw: "milieu symétrique parallélogramme coordonnées"
    }),
    L("B", "Montrer que deux vecteurs sont colinéaires (sans coordonnées)", "FByZQBIKH8U", {
      idea: R`Deux vecteurs colinéaires ont la même direction : l'un est un multiple de l'autre. On le montre en les exprimant avec les mêmes vecteurs de référence.`,
      ess: [
        R`$\vec u$ et $\vec v$ sont **colinéaires** s'il existe un réel $k$ tel que $\vec v=k\vec u$ (ou si $\vec u=\vec0$).`,
        R`Méthode : on exprime les deux vecteurs en fonction des mêmes vecteurs (par exemple $${v("AB")}$ et $${v("AC")}$) avec Chasles, puis on compare.`,
        R`Deux droites de vecteurs directeurs colinéaires sont parallèles ; trois points $A$, $B$, $C$ sont alignés si $${v("AB")}$ et $${v("AC")}$ sont colinéaires.`
      ],
      f: [R`\vec v=k\,\vec u`],
      trap: R`Conclure « colinéaires » parce que les dessins ont l'air parallèles : il faut un calcul.`,
      ex: { q: R`$\vec u=2${v("AB")}-${v("AC")}$ et $\vec w=-4${v("AB")}+2${v("AC")}$. Sont-ils colinéaires ?`, s: [
        R`$-2\vec u=-4${v("AB")}+2${v("AC")}=\vec w$.`,
        R`Donc $\vec w=-2\vec u$ : les vecteurs sont colinéaires (de sens contraires).`
      ] },
      qcm: [
        { q: R`$\vec u=${v("AB")}+3${v("AE")}$ et $\vec v=2${v("AB")}+6${v("AE")}$. Alors :`, o: [R`$\vec v=2\vec u$`, R`$\vec v=3\vec u$`, R`$\vec u$ et $\vec v$ ne sont pas colinéaires`, R`$\vec v=-2\vec u$`], e: "Chaque coefficient est multiplié par 2." },
        { q: R`$\vec u=${v("AB")}+${v("AD")}$ et $\vec v=${v("AB")}-${v("AD")}$ ($${v("AB")}$, $${v("AD")}$ non colinéaires) sont :`, o: ["non colinéaires", R`colinéaires avec $\vec v=-\vec u$`, R`colinéaires avec $\vec v=\vec u$`, "égaux"], e: R`Il faudrait le même rapport pour les deux coefficients : $\frac11\neq\frac{-1}{1}$.` }
      ],
      pb: { q: R`$\vec u=3${v("AB")}+6${v("AE")}$ et $\vec v=-${v("AB")}-2${v("AE")}$. On a $\vec v=k\vec u$ : donne $k$.`, a: [-1 / 3], u: "k",
        h: R`Compare les coefficients de $${v("AB")}$ : $-1=3k$.`,
        s: [R`Coefficients de $${v("AB")}$ : $-1=3k$, donc $k=-\dfrac13$.`, R`Vérification avec $${v("AE")}$ : $-\dfrac13\times6=-2$.`, R`$\vec v=-\dfrac13\vec u$ : colinéaires.`] },
      kw: "colinéaires sans coordonnées multiple"
    }),
    L("B", "Montrer que deux vecteurs sont colinéaires (avec coordonnées)", "LeAoVL46PD0", {
      idea: "Avec les coordonnées, deux vecteurs colinéaires ont des coordonnées proportionnelles, avec le même coefficient pour x, y et z.",
      ess: [
        R`$\vec u(x\,;y\,;z)$ et $\vec v(x'\,;y'\,;z')$ sont colinéaires s'il existe $k$ avec $x'=kx$, $y'=ky$, $z'=kz$.`,
        R`On calcule $k$ avec une coordonnée non nulle, puis on **vérifie** avec les deux autres.`,
        R`Si une coordonnée est nulle pour l'un, elle doit l'être pour l'autre.`
      ],
      f: [R`\vec v=k\vec u\iff x'=kx,\ y'=ky,\ z'=kz`],
      trap: R`Vérifier seulement deux coordonnées : il faut le **même** $k$ pour les trois.`,
      ex: { q: R`$\vec u(2;-1;3)$ et $\vec v(-4;2;-6)$ sont-ils colinéaires ?`, s: [
        R`$x$ : $-4=k\times2$, donc $k=-2$.`,
        R`$y$ : $-2\times(-1)=2$ ✓ ; $z$ : $-2\times3=-6$ ✓.`,
        R`$\vec v=-2\vec u$ : colinéaires.`
      ] },
      qcm: [
        { q: R`$\vec u(1;2;3)$ et $\vec v(2;4;5)$ sont :`, o: ["non colinéaires", R`colinéaires avec $k=2$`, R`colinéaires avec $k=\frac12$`, "égaux"], e: R`$k=2$ pour $x$ et $y$, mais $2\times3=6\neq5$.` },
        { q: R`$\vec u(0;3;-1)$ et $\vec v(0;-6;2)$ :`, o: [R`$\vec v=-2\vec u$`, R`$\vec v=2\vec u$`, "non colinéaires", R`$\vec u=-2\vec v$`], e: R`$-6=-2\times3$, $2=-2\times(-1)$, et $0=-2\times0$.` }
      ],
      pb: { q: R`$\vec u(2\,;a\,;-3)$ et $\vec v(4\,;6\,;b)$ sont colinéaires. Donne $a$ puis $b$.`, a: [3, -6], ord: 1, u: "a ; b",
        h: R`Avec les abscisses, $k=2$.`,
        s: [R`$4=2k$ donc $k=2$ : $\vec v=2\vec u$.`, R`$6=2a$ donc $a=3$.`, R`$b=2\times(-3)=-6$.`] },
      kw: "colinéaires coordonnées proportionnelles"
    }),
    L("B", "Montrer que des vecteurs sont coplanaires (combinaison linéaire)", "KP3E-p5zbVo", {
      idea: R`Trois vecteurs sont coplanaires quand l'un s'obtient en combinant les deux autres : ils « tiennent » dans un même plan.`,
      ess: [
        R`$\vec u$, $\vec v$, $\vec w$ sont **coplanaires** s'il existe des réels $a$ et $b$ tels que $\vec w=a\vec u+b\vec v$ (avec $\vec u$, $\vec v$ non colinéaires).`,
        R`Une expression $a\vec u+b\vec v$ est une **combinaison linéaire** de $\vec u$ et $\vec v$.`,
        R`Méthode : on exprime les trois vecteurs dans une même base (souvent les arêtes d'un cube) et on cherche $a$ et $b$.`,
        R`Quatre points $A$, $B$, $C$, $D$ sont coplanaires si $${v("AB")}$, $${v("AC")}$, $${v("AD")}$ le sont.`
      ],
      f: [R`\vec w=a\vec u+b\vec v`],
      trap: R`Croire que trois vecteurs non colinéaires deux à deux ne sont jamais coplanaires : $${v("AB")}$, $${v("AD")}$, $${v("AC")}$ dans une face du cube le sont.`,
      ex: { q: R`Cube $ABCDEFGH$ : montrer que $${v("AC")}$, $${v("AE")}$ et $${v("AG")}$ sont coplanaires.`, s: [
        R`$${v("AG")}=${v("AC")}+${v("CG")}$ (Chasles).`,
        R`$${v("CG")}=${v("AE")}$, donc $${v("AG")}=${v("AC")}+${v("AE")}$.`,
        R`$${v("AG")}$ est une combinaison linéaire de $${v("AC")}$ et $${v("AE")}$ : coplanaires (ils sont dans le plan $(ACG)$).`
      ] },
      qcm: [
        { q: R`Dans le cube, $${v("AB")}$, $${v("AD")}$ et $${v("AC")}$ sont :`, o: [R`coplanaires car $${v("AC")}=${v("AB")}+${v("AD")}$`, "non coplanaires", "colinéaires", "une base de l'espace"], e: "Ils sont tous dans la face ABCD." },
        { q: R`Dans le cube, $(${v("AB")},${v("AD")},${v("AE")})$ :`, o: ["n'est pas coplanaire : c'est une base", "est coplanaire", "contient deux vecteurs colinéaires", R`vérifie $${v("AE")}=${v("AB")}+${v("AD")}$`], e: "Les trois arêtes issues de A partent dans trois directions de l'espace." }
      ],
      pb: { q: R`On pose $\vec u=${v("AB")}+${v("AE")}$ et $\vec v=${v("AD")}+${v("AE")}$. Écris $\vec w=2\vec u-\vec v$ sous la forme $x${v("AB")}+y${v("AD")}+z${v("AE")}$ : donne $x$, $y$, $z$.`, a: [2, -1, 1], ord: 1, u: "x ; y ; z",
        h: "Développe puis regroupe.",
        s: [R`$2\vec u=2${v("AB")}+2${v("AE")}$.`, R`$2\vec u-\vec v=2${v("AB")}-${v("AD")}+(2-1)${v("AE")}$.`, R`$x=2$, $y=-1$, $z=1$.`] },
      kw: "coplanaires combinaison linéaire"
    }),
    L("B", "Montrer que des vecteurs sont coplanaires (avec coordonnées)", "", {
      idea: R`On cherche $a$ et $b$ avec $\vec w=a\vec u+b\vec v$ : deux coordonnées donnent $a$ et $b$, la troisième sert de vérification.`,
      ess: [
        R`On écrit le système $\begin{cases}x_w=ax_u+bx_v\\y_w=ay_u+by_v\\z_w=az_u+bz_v\end{cases}$.`,
        R`On résout avec deux équations, puis on teste la troisième.`,
        R`Si la troisième est vérifiée : coplanaires ; sinon : non coplanaires.`
      ],
      f: [R`\vec w=a\vec u+b\vec v\iff\text{système de 3 équations à 2 inconnues}`],
      trap: R`S'arrêter après avoir trouvé $a$ et $b$ : c'est la vérification de la 3e équation qui conclut.`,
      ex: { q: R`$\vec u(1;1;1)$, $\vec v(0;1;2)$, $\vec w(1;3;5)$ sont-ils coplanaires ?`, s: [
        R`On cherche $\vec w=a\vec u+b\vec v$ : $x$ : $1=a$ ; $y$ : $3=a+b$ donc $b=2$.`,
        R`$z$ : $a+2b=1+4=5$ ✓.`,
        R`$\vec w=\vec u+2\vec v$ : coplanaires.`
      ] },
      qcm: [
        { q: R`$\vec u(1;0;0)$, $\vec v(0;1;0)$, $\vec w(2;-3;0)$ sont :`, o: [R`coplanaires ($\vec w=2\vec u-3\vec v$)`, "non coplanaires", "colinéaires", "une base"], e: R`Tous dans le plan $z=0$.` },
        { q: R`$\vec u(1;0;0)$, $\vec v(0;1;0)$, $\vec w(0;0;1)$ sont :`, o: ["non coplanaires", "coplanaires", "colinéaires deux à deux", R`liés par $\vec w=\vec u+\vec v$`], e: "C'est la base canonique de l'espace." }
      ],
      pb: { q: R`$\vec u(1\,;0\,;2)$, $\vec v(0\,;1\,;-1)$ et $\vec w(2\,;3\,;m)$. Pour quelle valeur de $m$ sont-ils coplanaires ?`, a: [1], u: "m",
        h: R`$x$ et $y$ donnent $a$ et $b$ ; $z$ donne $m$.`,
        s: [R`$\vec w=a\vec u+b\vec v$ : $x$ : $a=2$ ; $y$ : $b=3$.`, R`$z$ : $m=2a-b=4-3=1$.`, R`Pour $m=1$, $\vec w=2\vec u+3\vec v$ : coplanaires.`] },
      kw: "coplanaires coordonnées système"
    }),
    L("C", "Montrer que deux droites sont parallèles ou confondues", "XffxcKzA0rg", {
      idea: R`Deux droites de même direction sont parallèles ; si elles ont en plus un point commun, c'est la même droite.`,
      ess: [
        R`Une droite est définie par un point $A$ et un **vecteur directeur** $\vec u$ (non nul).`,
        R`Deux droites sont **parallèles** si leurs vecteurs directeurs sont colinéaires.`,
        R`Deux droites parallèles sont **confondues** si elles ont un point commun (on teste si un point de l'une est sur l'autre).`
      ],
      f: [R`d\parallel d'\iff\vec u,\ \vec u'\ \text{colinéaires}`],
      trap: R`Conclure « confondues » dès que les vecteurs sont colinéaires : il faut aussi un point commun.`,
      ex: { q: R`$d$ passe par $A(1;2;0)$, de vecteur $\vec u(2;-1;1)$ ; $d'$ passe par $B(5;0;2)$, de vecteur $\vec u'(-4;2;-2)$. Position relative ?`, s: [
        R`$\vec u'=-2\vec u$ : les droites sont parallèles.`,
        R`$${v("AB")}(4\,;-2\,;2)=2\vec u$ : $B$ est sur $d$.`,
        R`$d$ et $d'$ sont confondues.`
      ] },
      qcm: [
        { q: R`$\vec u(1;2;-1)$ et $\vec u'(3;6;-3)$ dirigent $d$ et $d'$. Alors $d$ et $d'$ sont :`, o: ["parallèles (peut-être confondues)", "sécantes", "orthogonales", "non coplanaires"], e: R`$\vec u'=3\vec u$.` },
        { q: R`Dans le cube, les droites $(AB)$ et $(HG)$ sont :`, o: ["parallèles et distinctes", "confondues", "sécantes", "non coplanaires"], e: R`$${v("HG")}=${v("AB")}$ et elles n'ont pas de point commun.` }
      ],
      pb: { q: R`$d$ passe par $A(1\,;2\,;0)$ et a pour vecteur directeur $\vec u(2\,;-1\,;1)$. On cherche le réel $t$ tel que $${v("AB")}=t\vec u$ avec $B(5\,;0\,;2)$. Donne $t$.`, a: [2], u: "t",
        h: R`$${v("AB")}(4\,;-2\,;2)$.`,
        s: [R`$${v("AB")}(4\,;-2\,;2)$.`, R`$4=2t$, $-2=-t$, $2=t$ : $t=2$ pour les trois.`, R`$B\in d$.`] },
      kw: "droites parallèles confondues vecteur directeur"
    }),
    L("C", "Montrer que deux droites sont sécantes ou non coplanaires", "", {
      idea: R`Dans l'espace, deux droites non parallèles peuvent se croiser… ou passer l'une au-dessus de l'autre sans jamais se toucher.`,
      ess: [
        R`Deux droites de l'espace sont soit **coplanaires** (parallèles ou sécantes), soit **non coplanaires**.`,
        R`Si les vecteurs directeurs ne sont pas colinéaires : les droites sont sécantes ou non coplanaires.`,
        R`Pour trancher, on cherche un point commun (système avec deux paramètres) : une solution → sécantes ; pas de solution → non coplanaires.`,
        R`Dans un cube, $(AB)$ et $(CG)$ sont non coplanaires.`
      ],
      f: [R`\text{non parallèles}:\ \text{sécantes}\ \text{ou}\ \text{non coplanaires}`],
      trap: R`Croire comme dans le plan que deux droites non parallèles se coupent toujours.`,
      ex: { q: R`$d$ : $A(0;0;0)$, $\vec u(1;1;0)$ ; $d'$ : $B(2;0;0)$, $\vec u'(0;1;0)$. Sont-elles sécantes ?`, s: [
        R`Un point de $d$ : $(t\,;t\,;0)$ ; un point de $d'$ : $(2\,;s\,;0)$.`,
        R`Égalité : $t=2$, $t=s$, $0=0$ : donc $t=s=2$.`,
        R`Les droites sont sécantes en $(2\,;2\,;0)$.`
      ] },
      qcm: [
        { q: R`Dans le cube $ABCDEFGH$, les droites $(AB)$ et $(CG)$ sont :`, o: ["non coplanaires", "sécantes", "parallèles", "confondues"], e: "Elles ne sont ni parallèles ni sécantes." },
        { q: R`Si le système qui cherche un point commun n'a pas de solution, et que les droites ne sont pas parallèles, elles sont :`, o: ["non coplanaires", "sécantes", "confondues", "orthogonales"], e: "Pas de point commun et pas parallèles." }
      ],
      pb: { q: R`$d$ : points $(1+t\,;2t\,;3)$ ; $d'$ : points $(s\,;4\,;s)$. Ces droites sont sécantes : donne les coordonnées de leur point commun.`, a: [3, 4, 3], ord: 1, u: "x ; y ; z",
        h: R`$y$ donne $2t=4$, puis $x$ donne $s$.`,
        s: [R`On égalise : $1+t=s$, $2t=4$, $3=s$.`, R`$y$ : $t=2$ ; $x$ : $s=1+2=3$ ; $z$ : $s=3$ ✓ (les trois équations sont compatibles).`, R`Le point commun est $(3\,;4\,;3)$.`] },
      kw: "droites sécantes non coplanaires point commun"
    }),
    L("C", "Position relative d'une droite et d'un plan", "roBvsBohN4c", {
      idea: R`Une droite est parallèle à un plan si sa direction « tient » dans le plan ; sinon elle le traverse en un seul point.`,
      ess: [
        R`Un plan est défini par un point $A$ et deux vecteurs **non colinéaires** $\vec u$, $\vec v$ (vecteurs directeurs).`,
        R`Une droite de vecteur $\vec w$ est **parallèle** au plan si $\vec w$, $\vec u$, $\vec v$ sont coplanaires ; elle est alors incluse dans le plan ou strictement parallèle.`,
        R`Sinon, la droite et le plan sont **sécants** en un point.`,
        R`Théorème du toit : si une droite est parallèle à deux plans sécants, elle est parallèle à leur droite d'intersection.`
      ],
      f: [R`d\parallel\mathcal P\iff\vec w=a\vec u+b\vec v`],
      trap: R`Dire « parallèle » quand la droite est incluse dans le plan : c'est un cas particulier de parallélisme, il faut le préciser.`,
      ex: { q: R`Cube : position de la droite $(EG)$ par rapport au plan $(ABC)$ ?`, s: [
        R`$${v("EG")}=${v("AC")}$ et $${v("AC")}=${v("AB")}+${v("BC")}$ est une combinaison des vecteurs du plan $(ABC)$.`,
        R`$(EG)$ est parallèle à $(ABC)$.`,
        R`$E\notin(ABC)$ : elle est strictement parallèle (face du dessus).`
      ] },
      qcm: [
        { q: R`Dans le cube, $(AG)$ et le plan $(EFG)$ sont :`, o: [R`sécants en $G$`, "parallèles", R`$(AG)$ est incluse dans le plan`, "non coplanaires"], e: R`$G$ est dans les deux et $(AG)$ traverse le cube.` },
        { q: R`Une droite et un plan de l'espace peuvent être :`, o: ["sécants en un point, ou parallèles (droite incluse ou non)", "non coplanaires", "sécants en deux points", "seulement parallèles"], e: "Trois cas : un point commun, aucun, ou tous (incluse)." }
      ],
      pb: { q: R`Le plan $\mathcal P$ est le plan d'équation $z=0$. La droite $d$ est formée des points $(1+t\,;1+t\,;2-t)$. Donne les coordonnées du point d'intersection de $d$ et $\mathcal P$.`, a: [3, 3, 0], ord: 1, u: "x ; y ; z",
        h: R`Résous $2-t=0$.`,
        s: [R`Un point de $d$ est dans $\mathcal P$ si $2-t=0$, soit $t=2$.`, R`Le point est $(3\,;3\,;0)$.`] },
      kw: "droite plan parallèle sécant incluse toit"
    }),
    L("C", "Position relative de deux plans", "DTwHKENUS64", {
      idea: "Deux plans sont soit parallèles, soit ils se coupent selon une droite (comme deux murs qui se rencontrent en une arête).",
      ess: [
        R`Deux plans sont **parallèles** si deux vecteurs directeurs non colinéaires de l'un sont aussi directeurs de l'autre ; ils sont alors confondus ou strictement parallèles.`,
        R`Sinon, ils sont **sécants** selon une droite.`,
        R`Si deux plans parallèles sont coupés par un troisième plan, les droites d'intersection sont parallèles.`
      ],
      f: [R`\mathcal P\cap\mathcal P'=\text{une droite, ou }\varnothing,\ \text{ou }\mathcal P`],
      trap: R`Penser que deux plans peuvent se couper en un seul point : c'est impossible.`,
      ex: { q: R`Cube : position relative des plans $(ABC)$ et $(EFG)$ ? Et de $(ABF)$ et $(BCG)$ ?`, s: [
        R`$(ABC)$ et $(EFG)$ ont les mêmes vecteurs directeurs $${v("AB")}$, $${v("AD")}$, et $E\notin(ABC)$ : strictement parallèles.`,
        R`$(ABF)$ et $(BCG)$ ne sont pas parallèles et contiennent $B$ et $F$ : ils se coupent selon la droite $(BF)$.`
      ] },
      qcm: [
        { q: R`L'intersection de deux plans sécants est :`, o: ["une droite", "un point", "un segment", "vide"], e: "Deux plans non parallèles se coupent selon une droite." },
        { q: R`Dans le cube, les plans $(ADH)$ et $(BCG)$ sont :`, o: ["strictement parallèles", "sécants", "confondus", R`sécants selon $(AD)$`], e: "Ce sont deux faces opposées." }
      ],
      pb: { q: R`Les plans d'équations $z=2$ et $x=1$ se coupent selon une droite. Donne les coordonnées du point de cette droite d'ordonnée $3$.`, a: [1, 3, 2], ord: 1, u: "x ; y ; z",
        h: R`Un point des deux plans vérifie $x=1$ et $z=2$.`,
        s: [R`Les points communs vérifient $x=1$ et $z=2$, $y$ quelconque.`, R`Pour $y=3$ : le point $(1\,;3\,;2)$.`] },
      kw: "deux plans parallèles sécants intersection"
    }),
    L("D", "Montrer que trois points sont alignés", "HzI24fl-Ltk", {
      idea: R`$A$, $B$, $C$ sont alignés quand on va de $A$ à $C$ dans la même direction que de $A$ à $B$.`,
      ess: [
        R`$A$, $B$, $C$ sont **alignés** si et seulement si $${v("AB")}$ et $${v("AC")}$ sont colinéaires.`,
        R`Sans coordonnées : on exprime $${v("AC")}$ en fonction de $${v("AB")}$ avec Chasles.`,
        R`Avec coordonnées : on cherche $k$ tel que $${v("AC")}=k${v("AB")}$ sur les trois coordonnées.`
      ],
      f: [R`A,B,C\ \text{alignés}\iff ${v("AC")}=k${v("AB")}`],
      trap: R`Vérifier la proportionnalité sur deux coordonnées seulement.`,
      ex: { q: R`$A(1;0;2)$, $B(2;1;0)$, $C(4;3;-4)$ sont-ils alignés ?`, s: [
        R`$${v("AB")}(1\,;1\,;-2)$ et $${v("AC")}(3\,;3\,;-6)$.`,
        R`$${v("AC")}=3${v("AB")}$ (les trois coordonnées).`,
        R`Les points sont alignés.`
      ] },
      qcm: [
        { q: R`$A(0;0;0)$, $B(1;2;3)$, $C(2;4;7)$ sont :`, o: ["non alignés", "alignés", "confondus", R`alignés avec $C$ milieu de $[AB]$`], e: R`$2\times3=6\neq7$.` },
        { q: R`Si $${v("AC")}=-2${v("AB")}$, alors :`, o: [R`$A$, $B$, $C$ sont alignés et $A$ est entre $B$ et $C$`, "les points ne sont pas alignés", R`$C$ est entre $A$ et $B$`, R`$B=C$`], e: "Sens contraires depuis A : A est entre les deux." }
      ],
      pb: { q: R`$A(1\,;2\,;3)$, $B(2\,;4\,;1)$ et $C(4\,;8\,;a)$. Pour quelle valeur de $a$ les points sont-ils alignés ?`, a: [-3], u: "a",
        h: R`$${v("AB")}(1\,;2\,;-2)$ et $${v("AC")}(3\,;6\,;a-3)$.`,
        s: [R`$${v("AC")}=3${v("AB")}$ sur $x$ et $y$.`, R`$z$ : $a-3=3\times(-2)=-6$, donc $a=-3$.`] },
      kw: "points alignés colinéaires"
    }),
    L("D", "Montrer qu'un point appartient à une droite", "", {
      idea: R`$M$ est sur la droite $(AB)$ si l'on peut aller de $A$ à $M$ en suivant la direction de $${v("AB")}$.`,
      ess: [
        R`$M\in(AB)\iff$ il existe $t$ tel que $${v("AM")}=t${v("AB")}$.`,
        R`Avec un point $A$ et un vecteur directeur $\vec u$ : $M\in d\iff${v("AM")}=t\vec u$.`,
        R`En coordonnées : une seule valeur de $t$ doit convenir pour les trois coordonnées.`
      ],
      f: [R`M\in d\iff ${v("AM")}=t\,\vec u`],
      trap: R`Trouver trois valeurs de $t$ différentes et conclure quand même que $M\in d$.`,
      ex: { q: R`$d$ passe par $A(1;0;-1)$, de vecteur $\vec u(2;1;3)$. Le point $M(5;2;5)$ est-il sur $d$ ?`, s: [
        R`$${v("AM")}(4\,;2\,;6)$.`,
        R`$4=2t$, $2=t$, $6=3t$ : $t=2$ pour les trois.`,
        R`$M\in d$.`
      ] },
      qcm: [
        { q: R`$d$ : $A(0;0;0)$, $\vec u(1;-1;2)$. Lequel est sur $d$ ?`, o: [R`$(3\,;-3\,;6)$`, R`$(3\,;3\,;6)$`, R`$(1\,;-1\,;1)$`, R`$(2\,;-2\,;2)$`], e: R`$(3;-3;6)=3\vec u$.` },
        { q: R`$${v("AM")}(2;4;5)$ et $\vec u(1;2;3)$ :`, o: [R`$M\notin d$`, R`$M\in d$ avec $t=2$`, R`$M\in d$ avec $t=\frac53$`, R`$M=A$`], e: R`$t=2$ pour $x$, $y$ mais $2\times3\neq5$.` }
      ],
      pb: { q: R`$d$ passe par $A(2\,;1\,;0)$, de vecteur $\vec u(1\,;-1\,;3)$. Le point $M(5\,;-2\,;m)$ est sur $d$. Donne $m$.`, a: [9], u: "m",
        h: R`$x$ donne $t$ : $5-2=t$.`,
        s: [R`$${v("AM")}(3\,;-3\,;m)=t\vec u$.`, R`$x$ : $t=3$ ; $y$ : $-3=-t$ ✓.`, R`$z$ : $m=3t=9$.`] },
      kw: "point appartient droite paramètre"
    }),
    L("D", "Montrer que quatre points sont coplanaires", "bgLpJMMAPGE", {
      idea: R`$D$ est dans le plan $(ABC)$ si $${v("AD")}$ se fabrique avec $${v("AB")}$ et $${v("AC")}$.`,
      ess: [
        R`$A$, $B$, $C$, $D$ (avec $A$, $B$, $C$ non alignés) sont **coplanaires** si et seulement s'il existe $a$, $b$ tels que $${v("AD")}=a${v("AB")}+b${v("AC")}$.`,
        R`En coordonnées : système de 3 équations à 2 inconnues, la 3e sert de vérification.`,
        R`Sans coordonnées : Chasles et les égalités de vecteurs de la figure.`
      ],
      f: [R`${v("AD")}=a${v("AB")}+b${v("AC")}`],
      trap: R`Oublier de vérifier que $A$, $B$, $C$ ne sont pas alignés (sinon ils ne définissent pas un plan).`,
      ex: { q: R`Cube : les points $A$, $C$, $G$, $E$ sont-ils coplanaires ?`, s: [
        R`$${v("AG")}=${v("AC")}+${v("CG")}=${v("AC")}+${v("AE")}$.`,
        R`$${v("AG")}$ est une combinaison de $${v("AC")}$ et $${v("AE")}$.`,
        R`Les points sont coplanaires (c'est le rectangle $ACGE$).`
      ] },
      qcm: [
        { q: R`Dans le cube, $A$, $B$, $G$, $H$ sont :`, o: [R`coplanaires (rectangle $ABGH$)`, "non coplanaires", "alignés", "impossibles à étudier"], e: R`$${v("HG")}=${v("AB")}$ : $ABGH$ est un parallélogramme, donc plan.` },
        { q: R`Dans le cube, $A$, $B$, $C$, $E$ sont :`, o: ["non coplanaires", "coplanaires", "alignés", R`dans le plan $(ABC)$`], e: R`$E$ n'est pas dans la face $ABCD$.` }
      ],
      pb: { q: R`$A(1\,;0\,;0)$, $B(0\,;1\,;0)$, $C(0\,;0\,;1)$ et $D(2\,;1\,;z)$. Pour quelle valeur de $z$ ces points sont-ils coplanaires ?`, a: [-2], u: "z",
        h: R`$${v("AB")}(-1;1;0)$, $${v("AC")}(-1;0;1)$, $${v("AD")}(1;1;z)$ : cherche $a$ et $b$.`,
        s: [R`$${v("AD")}=a${v("AB")}+b${v("AC")}$ : $y$ : $a=1$ ; $x$ : $-a-b=1$ donc $b=-2$.`, R`$z$ : $z=b=-2$.`, R`Vérification : $D$ vérifie $x+y+z=1$, comme $A$, $B$, $C$.`] },
      kw: "points coplanaires plan combinaison"
    }),
    L("D", "Montrer qu'un point appartient à un plan", "52ZMng8Z5P8", {
      idea: R`$M$ est dans le plan passant par $A$ de directions $\vec u$, $\vec v$ si on peut l'atteindre depuis $A$ en combinant $\vec u$ et $\vec v$.`,
      ess: [
        R`$M\in\mathcal P(A\,;\vec u,\vec v)\iff$ il existe $a$, $b$ tels que $${v("AM")}=a\vec u+b\vec v$.`,
        R`On résout avec deux coordonnées, on vérifie avec la troisième.`,
        R`Plus tard, avec une équation cartésienne du plan, il suffira de remplacer les coordonnées.`
      ],
      f: [R`M\in\mathcal P\iff ${v("AM")}=a\vec u+b\vec v`],
      trap: R`Résoudre le système et oublier la vérification de la 3e équation.`,
      ex: { q: R`$\mathcal P$ passe par $A(0;0;0)$, de directions $\vec u(1;0;1)$, $\vec v(0;1;1)$. $M(2;3;5)$ est-il dans $\mathcal P$ ?`, s: [
        R`$${v("AM")}=a\vec u+b\vec v$ : $x$ : $a=2$ ; $y$ : $b=3$.`,
        R`$z$ : $a+b=5$ ✓.`,
        R`$M\in\mathcal P$.`
      ] },
      qcm: [
        { q: R`Même plan $\mathcal P$ : le point $(1\,;1\,;3)$ est-il dans $\mathcal P$ ?`, o: [R`non, car $1+1\neq3$`, "oui", R`oui avec $a=1$, $b=2$`, "on ne peut pas savoir"], e: R`$a=1$, $b=1$ imposent $z=2$.` },
        { q: R`Pour montrer $M\in\mathcal P(A;\vec u,\vec v)$, on cherche :`, o: [R`$a$ et $b$ tels que $${v("AM")}=a\vec u+b\vec v$`, R`$k$ tel que $${v("AM")}=k\vec u$`, R`un point commun à $\vec u$ et $\vec v$`, R`la longueur $AM$`], e: "Définition par combinaison linéaire." }
      ],
      pb: { q: R`$\mathcal P$ passe par $A(1\,;1\,;1)$, de directions $\vec u(1\,;0\,;1)$ et $\vec v(0\,;1\,;1)$. Le point $M(3\,;2\,;m)$ est dans $\mathcal P$. Donne $m$.`, a: [4], u: "m",
        h: R`$${v("AM")}(2\,;1\,;m-1)$.`,
        s: [R`$${v("AM")}(2\,;1\,;m-1)=a\vec u+b\vec v$.`, R`$x$ : $a=2$ ; $y$ : $b=1$.`, R`$z$ : $m-1=a+b=3$, donc $m=4$.`] },
      kw: "point appartient plan combinaison"
    }),
    L("D", "Tracer la section d'un cube par un plan", "_WFgaar1eDI", {
      idea: "Couper un cube avec une scie plane : on trace le contour de la coupe face par face, avec trois règles simples.",
      ess: [
        R`**Règle 1** : si deux points du plan de coupe sont sur une même face, on les relie (le segment est dans la section).`,
        R`**Règle 2** : deux faces parallèles sont coupées selon des segments **parallèles**.`,
        R`**Règle 3** : pour trouver un point manquant, on prolonge une droite de la section et une arête dans une même face : leur intersection est un point du plan de coupe.`,
        R`La section est un polygone (triangle, quadrilatère, pentagone ou hexagone).`
      ],
      f: [R`\text{faces parallèles}\Rightarrow\text{segments parallèles}`],
      trap: R`Relier deux points qui ne sont pas sur la même face : le segment passerait à l'intérieur du cube, ce n'est pas un bord de la section.`,
      ex: { q: R`Cube $ABCDEFGH$ : section par le plan $(BDE)$ ?`, s: [
        R`$B$ et $D$ sont sur la face $ABCD$ : on trace $[BD]$.`,
        R`$B$ et $E$ sur $ABFE$ : $[BE]$ ; $D$ et $E$ sur $ADHE$ : $[DE]$.`,
        R`La section est le triangle $BDE$, équilatéral (ses côtés sont des diagonales de faces).`
      ] },
      qcm: [
        { q: R`Un plan coupe deux faces opposées d'un cube. Les deux segments obtenus sont :`, o: ["parallèles", "perpendiculaires", "de même longueur toujours", "sécants"], e: "Deux plans parallèles coupés par un même plan : intersections parallèles." },
        { q: R`Quel polygone ne peut pas être une section de cube ?`, o: ["un heptagone (7 côtés)", "un triangle", "un pentagone", "un hexagone"], e: "Le cube a 6 faces : au plus 6 côtés." }
      ],
      pb: { q: R`Un cube a des arêtes de longueur $2$. La section par le plan $(BDE)$ est un triangle équilatéral. Calcule son périmètre (valeur exacte ou arrondie à $0{,}01$).`, a: [6 * Math.SQRT2], u: "",
        h: R`Chaque côté est une diagonale d'un carré de côté $2$.`,
        s: [R`$BD=\sqrt{2^2+2^2}=2\sqrt2$, de même $BE=DE=2\sqrt2$.`, R`Périmètre : $3\times2\sqrt2=6\sqrt2\approx8{,}49$.`] },
      kw: "section cube plan tracer"
    }),
    L("D", "Justifier que trois vecteurs forment une base de l'espace", "_ofKzbEChf0", {
      idea: R`Trois vecteurs forment une base s'ils partent vraiment dans trois directions différentes : aucun n'est dans le plan des deux autres.`,
      ess: [
        R`$(\vec u,\vec v,\vec w)$ est une **base** de l'espace si ces vecteurs ne sont **pas coplanaires**.`,
        R`Méthode : on suppose $\vec w=a\vec u+b\vec v$ et on montre que le système n'a pas de solution.`,
        R`Dans une base, chaque vecteur a des coordonnées uniques.`
      ],
      f: [R`(\vec u,\vec v,\vec w)\ \text{base}\iff\text{non coplanaires}`],
      trap: R`Vérifier seulement que les vecteurs sont deux à deux non colinéaires : ça ne suffit pas.`,
      ex: { q: R`$\vec u(1;0;1)$, $\vec v(0;1;1)$, $\vec w(1;1;0)$ forment-ils une base ?`, s: [
        R`Supposons $\vec w=a\vec u+b\vec v$ : $x$ : $a=1$ ; $y$ : $b=1$ ; $z$ : $a+b=0$ ?`,
        R`$1+1=2\neq0$ : impossible.`,
        R`Les vecteurs ne sont pas coplanaires : c'est une base.`
      ] },
      qcm: [
        { q: R`$\vec u(1;0;0)$, $\vec v(1;1;0)$, $\vec w(2;3;0)$ :`, o: ["ne forment pas une base (tous dans le plan z = 0)", "forment une base", "sont colinéaires", "sont orthogonaux"], e: "Coplanaires : pas une base." },
        { q: R`Dans le cube, $(${v("AB")},${v("AD")},${v("AG")})$ est :`, o: ["une base", "coplanaire", "colinéaire", R`égale à $(${v("AB")},${v("AD")},${v("AC")})$`], e: R`$${v("AG")}$ a une composante sur $${v("AE")}$.` }
      ],
      pb: { q: R`$\vec u(1\,;0\,;1)$, $\vec v(0\,;1\,;1)$ et $\vec w(1\,;1\,;m)$. Pour quelle valeur de $m$ ces vecteurs ne forment-ils **pas** une base ?`, a: [2], u: "m",
        h: R`Cherche $a$, $b$ avec $\vec w=a\vec u+b\vec v$.`,
        s: [R`$x$ : $a=1$ ; $y$ : $b=1$.`, R`$z$ : $m=a+b=2$.`, R`Pour $m=2$, $\vec w=\vec u+\vec v$ : coplanaires, pas une base.`] },
      kw: "base de l'espace non coplanaires"
    })
  ],
  fiche: [
    { t: "Vecteurs et coordonnées", items: [R`Chasles : $${v("AB")}+${v("BC")}=${v("AC")}$.`, R`$${v("AB")}(x_B-x_A;y_B-y_A;z_B-z_A)$ ; milieu : moyenne des coordonnées.`, R`Base : 3 vecteurs non coplanaires ; coordonnées uniques.`] },
    { t: "Colinéarité, coplanarité", items: [R`Colinéaires : $\vec v=k\vec u$ (même $k$ sur $x$, $y$, $z$).`, R`Coplanaires : $\vec w=a\vec u+b\vec v$ (2 équations pour $a$, $b$, la 3e pour vérifier).`, R`Alignés : $${v("AC")}=k${v("AB")}$ ; coplanaires : $${v("AD")}=a${v("AB")}+b${v("AC")}$.`], trap: "Toujours vérifier la troisième coordonnée." },
    { t: "Positions relatives", items: [R`Deux droites : parallèles (confondues ou non), sécantes, ou non coplanaires.`, R`Droite et plan : sécants en un point, ou parallèles (incluse ou non).`, R`Deux plans : parallèles (confondus ou non) ou sécants selon une droite.`] },
    { t: "Sections de cube", items: [R`Relier deux points d'une même face.`, R`Faces parallèles : segments parallèles.`, R`Prolonger dans une face pour trouver les points manquants.`] }
  ],
  ds: [
    { q: R`Dans le cube $ABCDEFGH$, $${v("AB")}+${v("FG")}$ est égal à :`, o: [R`$${v("AC")}$`, R`$${v("AG")}$`, R`$${v("AF")}$`, R`$${v("BG")}$`], e: R`$${v("FG")}=${v("BC")}$.`, pt: 2 },
    { q: R`$A(1;-1;2)$ et $B(3;5;0)$. Milieu de $[AB]$ :`, o: [R`$(2\,;2\,;1)$`, R`$(4\,;4\,;2)$`, R`$(1\,;3\,;-1)$`, R`$(2\,;3\,;1)$`], e: "Moyenne des coordonnées.", pt: 2 },
    { q: R`$\vec u(1;-2;3)$ et $\vec v(-2;4;-6)$ sont :`, o: [R`colinéaires, $\vec v=-2\vec u$`, "non colinéaires", R`colinéaires, $\vec v=2\vec u$`, "orthogonaux"], e: "Même coefficient −2.", pt: 2 },
    { q: R`$A(0;0;0)$, $B(1;1;1)$, $C(3;3;2)$ sont :`, o: ["non alignés", "alignés", "confondus", R`alignés, $C$ milieu`], e: R`$${v("AB")}(1;1;1)$, $${v("AC")}(3;3;2)$ : $k=3$ sur $x$ et $y$, mais $2\neq3$.`, pt: 2 },
    { q: R`Dans le cube, les droites $(AE)$ et $(BC)$ sont :`, o: ["non coplanaires", "parallèles", "sécantes", "confondues"], e: "Ni parallèles ni sécantes.", pt: 3 },
    { q: R`$\vec u(1;0;0)$, $\vec v(0;1;0)$, $\vec w(1;2;3)$ forment :`, o: ["une base", "une famille coplanaire", "des vecteurs colinéaires", R`$\vec w=\vec u+2\vec v$`], e: R`$\vec w$ a une 3e coordonnée non nulle.`, pt: 3 },
    { q: R`Deux plans distincts non parallèles se coupent selon :`, o: ["une droite", "un point", "deux droites", "rien"], e: "Toujours une droite.", pt: 2 },
    { q: R`Une section de cube a au plus :`, o: [R`$6$ côtés`, R`$4$ côtés`, R`$8$ côtés`, R`$12$ côtés`], e: "Un côté par face coupée.", pt: 2 },
    { q: R`$M(1;5;m)$ est sur la droite passant par $A(0;1;2)$ de vecteur $\vec u(1;4;-1)$ si :`, o: [R`$m=1$`, R`$m=3$`, R`$m=-1$`, R`$m=2$`], e: R`$t=1$ donne $z=2-1=1$.`, pt: 3 }
  ]
};
