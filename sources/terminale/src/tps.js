const { R, L } = require("./_h");
const v = s => R`\overrightarrow{${s}}`;
module.exports = {
  title: "Produit scalaire et orthogonalité dans l'espace",
  short: "Produit scalaire 3D",
  tag: "Produit scalaire avec coordonnées, normes, angles, projeté, polarisation, vecteurs et droites orthogonaux.",
  intro: "Le produit scalaire de Première se prolonge dans l'espace avec une troisième coordonnée. C'est l'outil pour calculer des longueurs, des angles, et surtout pour démontrer l'orthogonalité : il prépare les vecteurs normaux et les équations de plans.",
  goals: [
    "Calculer un produit scalaire avec les coordonnées, les normes et l'angle, le projeté orthogonal ou Chasles.",
    "Utiliser les formules de polarisation.",
    "Calculer une norme, une distance, un angle géométrique.",
    "Démontrer que deux vecteurs, deux droites sont orthogonaux.",
    "Démontrer qu'une droite est orthogonale à un plan."
  ],
  prereq: [
    "Produit scalaire dans le plan (Première).",
    "Coordonnées de vecteurs de l'espace (chapitre précédent).",
    R`Valeurs remarquables de $\cos$ : $\cos\frac\pi3=\frac12$, $\cos\frac\pi4=\frac{\sqrt2}2$.`
  ],
  parts: [["A", "Calculer un produit scalaire"], ["B", "Normes, distances, angles"], ["C", "Orthogonalité"]],
  lab: null,
  lessons: [
    L("A", "Produit scalaire avec les coordonnées", "MmTVxXpvNuk", {
      idea: "Dans un repère orthonormé, le produit scalaire se calcule en multipliant les coordonnées deux à deux, puis en additionnant.",
      ess: [
        R`Dans un repère **orthonormé**, si $\vec u(x;y;z)$ et $\vec v(x';y';z')$ : $\vec u\cdot\vec v=xx'+yy'+zz'$.`,
        R`Le produit scalaire est un **nombre** (pas un vecteur).`,
        R`Il est symétrique et bilinéaire : $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$, $(k\vec u)\cdot\vec v=k(\vec u\cdot\vec v)$.`,
        R`$\vec u\cdot\vec u=\|\vec u\|^2$.`
      ],
      f: [R`\vec u\cdot\vec v=xx'+yy'+zz'`],
      trap: R`Utiliser cette formule dans un repère qui n'est pas orthonormé : elle est fausse dans ce cas.`,
      ex: { q: R`$\vec u(1;-3;2)$ et $\vec v(4;0;-1)$. Calculer $\vec u\cdot\vec v$.`, s: [
        R`$\vec u\cdot\vec v=1\times4+(-3)\times0+2\times(-1)$.`,
        R`$=4+0-2=2$.`
      ] },
      qcm: [
        { q: R`$\vec u(1;2;3)\cdot\vec v(3;2;1)$ vaut :`, o: [R`$10$`, R`$14$`, R`$(3\,;4\,;3)$`, R`$6$`], e: R`$3+4+3=10$.` },
        { q: R`$\vec u(2;0;-1)$ : $\vec u\cdot\vec u$ vaut :`, o: [R`$5$`, R`$\sqrt5$`, R`$1$`, R`$3$`], e: R`$4+0+1=5=\|\vec u\|^2$.` }
      ],
      pb: { q: R`Repère orthonormé : $\vec u(2\,;-1\,;3)$ et $\vec v(1\,;4\,;2)$. Calcule $\vec u\cdot\vec v$.`, a: [4], u: "",
        h: "Multiplie les coordonnées deux à deux et additionne.",
        s: [R`$2\times1+(-1)\times4+3\times2=2-4+6=4$.`] },
      kw: "produit scalaire coordonnées repère orthonormé"
    }),
    L("A", "Produit scalaire avec les normes et l'angle", "8VghXkKFcX4", {
      idea: R`Deux vecteurs non nuls définissent toujours un plan : on y applique la formule de Première, avec le cosinus de l'angle.`,
      ess: [
        R`$\vec u\cdot\vec v=\|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$, avec l'angle géométrique entre $0$ et $\pi$.`,
        R`Avec des points : $${v("AB")}\cdot${v("AC")}=AB\times AC\times\cos\widehat{BAC}$.`,
        R`Si l'angle est aigu, le produit scalaire est positif ; obtus, il est négatif ; droit, il est nul.`
      ],
      f: [R`\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos\theta`],
      trap: R`Oublier que $\cos\theta$ peut être négatif : pour $\theta=\frac{2\pi}3$, $\cos\theta=-\frac12$.`,
      ex: { q: R`$ABCD$ est un tétraèdre régulier d'arête $4$. Calculer $${v("AB")}\cdot${v("AC")}$.`, s: [
        R`Le triangle $ABC$ est équilatéral : $\widehat{BAC}=\dfrac\pi3$.`,
        R`$${v("AB")}\cdot${v("AC")}=4\times4\times\cos\dfrac\pi3=16\times\dfrac12=8$.`
      ] },
      qcm: [
        { q: R`$\|\vec u\|=2$, $\|\vec v\|=5$, angle $\dfrac\pi2$. $\vec u\cdot\vec v=$`, o: [R`$0$`, R`$10$`, R`$7$`, R`$5$`], e: R`$\cos\frac\pi2=0$.` },
        { q: R`$\|\vec u\|=\|\vec v\|=1$ et angle $\pi$. $\vec u\cdot\vec v=$`, o: [R`$-1$`, R`$1$`, R`$0$`, R`$\pi$`], e: R`$\cos\pi=-1$ : vecteurs opposés.` }
      ],
      pb: { q: R`$\|\vec u\|=3$, $\|\vec v\|=4$ et l'angle entre $\vec u$ et $\vec v$ vaut $\dfrac\pi3$. Calcule $\vec u\cdot\vec v$.`, a: [6], u: "",
        h: R`$\cos\dfrac\pi3=\dfrac12$.`,
        s: [R`$\vec u\cdot\vec v=3\times4\times\dfrac12=6$.`] },
      kw: "produit scalaire norme angle cosinus"
    }),
    L("A", "Produit scalaire avec la relation de Chasles", "Oh_CKF4NTbY", {
      idea: R`Quand on ne connaît pas l'angle, on découpe un vecteur avec Chasles pour tomber sur des vecteurs orthogonaux ou colinéaires.`,
      ess: [
        R`On décompose un des vecteurs : $${v("AB")}\cdot${v("AG")}=${v("AB")}\cdot(${v("AB")}+${v("BC")}+${v("CG")})$.`,
        R`On développe : les produits de vecteurs **orthogonaux** sont nuls.`,
        R`Dans un cube d'arête $a$ : les arêtes issues d'un même sommet sont orthogonales, et $${v("AB")}\cdot${v("AB")}=a^2$.`
      ],
      f: [R`\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w`, R`\vec u\perp\vec v\iff\vec u\cdot\vec v=0`],
      trap: R`Découper au hasard : on choisit les étapes de Chasles pour obtenir des arêtes du cube (orthogonales entre elles).`,
      ex: { q: R`Cube $ABCDEFGH$ d'arête $a$ : calculer $${v("AB")}\cdot${v("AG")}$.`, s: [
        R`$${v("AG")}=${v("AB")}+${v("BC")}+${v("CG")}$.`,
        R`$${v("AB")}\cdot${v("AG")}=${v("AB")}\cdot${v("AB")}+${v("AB")}\cdot${v("BC")}+${v("AB")}\cdot${v("CG")}$.`,
        R`Les deux derniers sont nuls (arêtes orthogonales) : $${v("AB")}\cdot${v("AG")}=a^2$.`
      ] },
      qcm: [
        { q: R`Cube d'arête $1$ : $${v("AE")}\cdot${v("BC")}$ vaut :`, o: [R`$0$`, R`$1$`, R`$-1$`, R`$\sqrt2$`], e: "Arêtes orthogonales." },
        { q: R`Cube d'arête $1$ : $${v("AB")}\cdot${v("HG")}$ vaut :`, o: [R`$1$`, R`$0$`, R`$-1$`, R`$\sqrt2$`], e: R`$${v("HG")}=${v("AB")}$, donc $${v("AB")}\cdot${v("AB")}=1$.` }
      ],
      pb: { q: R`Cube $ABCDEFGH$ d'arête $2$. Calcule $${v("AB")}\cdot${v("EG")}$.`, a: [4], u: "",
        h: R`$${v("EG")}=${v("AC")}=${v("AB")}+${v("AD")}$.`,
        s: [R`$${v("EG")}=${v("AB")}+${v("AD")}$.`, R`$${v("AB")}\cdot${v("EG")}=${v("AB")}\cdot${v("AB")}+${v("AB")}\cdot${v("AD")}=4+0=4$.`] },
      kw: "Chasles produit scalaire cube décomposer"
    }),
    L("A", "Produit scalaire avec le projeté orthogonal", "7T2z5Js7tNo", {
      idea: R`On « écrase » un vecteur sur la droite de l'autre : le produit scalaire devient un simple produit de longueurs, avec un signe.`,
      ess: [
        R`Si $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$ : $${v("AB")}\cdot${v("AC")}=${v("AB")}\cdot${v("AH")}$.`,
        R`Si $${v("AB")}$ et $${v("AH")}$ sont de même sens : $${v("AB")}\cdot${v("AC")}=AB\times AH$ ; de sens contraires : $-AB\times AH$.`,
        R`Très utile dans le cube : le projeté d'un sommet sur une arête est souvent un autre sommet.`
      ],
      f: [R`${v("AB")}\cdot${v("AC")}=\pm AB\times AH`],
      trap: R`Oublier le signe moins quand $H$ est « derrière » $A$ par rapport à $B$.`,
      ex: { q: R`Cube d'arête $3$ : calculer $${v("AB")}\cdot${v("AG")}$ avec un projeté.`, s: [
        R`Le projeté orthogonal de $G$ sur $(AB)$ est $B$ (car $(BG)$ est orthogonale à $(AB)$).`,
        R`$${v("AB")}\cdot${v("AG")}=${v("AB")}\cdot${v("AB")}=3\times3=9$.`
      ] },
      qcm: [
        { q: R`$H$ projeté de $C$ sur $(AB)$, $AB=4$, $AH=2$, même sens. $${v("AB")}\cdot${v("AC")}=$`, o: [R`$8$`, R`$-8$`, R`$6$`, R`$2$`], e: R`$4\times2$.` },
        { q: R`Même figure mais $H$ est du côté opposé à $B$ par rapport à $A$ :`, o: [R`$-8$`, R`$8$`, R`$0$`, R`$-2$`], e: "Sens contraires : signe moins." }
      ],
      pb: { q: R`Triangle $ABC$ : $AB=5$ et $H$, projeté orthogonal de $C$ sur $(AB)$, est sur le segment $[AB]$ avec $AH=3$. Calcule $${v("AB")}\cdot${v("AC")}$.`, a: [15], u: "",
        h: R`$${v("AB")}$ et $${v("AH")}$ ont le même sens.`,
        s: [R`$${v("AB")}\cdot${v("AC")}=${v("AB")}\cdot${v("AH")}=AB\times AH$.`, R`$=5\times3=15$.`] },
      kw: "projeté orthogonal produit scalaire"
    }),
    L("A", "Produit scalaire avec les formules de polarisation", "eZOaAWwWmMw", {
      idea: "Quand on ne connaît que des longueurs, le produit scalaire se retrouve grâce aux identités remarquables.",
      ess: [
        R`$\|\vec u+\vec v\|^2=\|\vec u\|^2+2\vec u\cdot\vec v+\|\vec v\|^2$.`,
        R`Donc $\vec u\cdot\vec v=\dfrac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.`,
        R`Aussi : $\vec u\cdot\vec v=\dfrac12\left(\|\vec u\|^2+\|\vec v\|^2-\|\vec u-\vec v\|^2\right)$.`,
        R`Version avec trois points : $${v("AB")}\cdot${v("AC")}=\dfrac12\left(AB^2+AC^2-BC^2\right)$.`
      ],
      f: [R`\vec u\cdot\vec v=\tfrac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)`, R`${v("AB")}\cdot${v("AC")}=\tfrac12\left(AB^2+AC^2-BC^2\right)`],
      trap: R`Oublier le facteur $\frac12$ ou les carrés.`,
      ex: { q: R`$AB=4$, $AC=5$, $BC=6$. Calculer $${v("AB")}\cdot${v("AC")}$.`, s: [
        R`$${v("AB")}\cdot${v("AC")}=\dfrac12(16+25-36)$.`,
        R`$=\dfrac52=2{,}5$.`
      ] },
      qcm: [
        { q: R`$\|\vec u\|=1$, $\|\vec v\|=1$, $\|\vec u-\vec v\|=\sqrt2$. $\vec u\cdot\vec v=$`, o: [R`$0$`, R`$1$`, R`$\sqrt2$`, R`$-1$`], e: R`$\frac12(1+1-2)=0$.` },
        { q: R`$\|\vec u+\vec v\|^2$ vaut :`, o: [R`$\|\vec u\|^2+2\vec u\cdot\vec v+\|\vec v\|^2$`, R`$\|\vec u\|^2+\|\vec v\|^2$`, R`$(\|\vec u\|+\|\vec v\|)^2$`, R`$\|\vec u\|^2-\|\vec v\|^2$`], e: "Identité remarquable." }
      ],
      pb: { q: R`$\|\vec u\|=2$, $\|\vec v\|=3$ et $\|\vec u+\vec v\|=4$. Calcule $\vec u\cdot\vec v$.`, a: [1.5], u: "",
        h: R`$\dfrac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.`,
        s: [R`$\vec u\cdot\vec v=\dfrac12(16-4-9)=\dfrac32$.`] },
      kw: "polarisation identité remarquable produit scalaire"
    }),
    L("B", "Milieu d'un segment et centre d'une sphère", "fANxSmxnvT0", {
      idea: "Le milieu sert à trouver des centres : centre d'une sphère de diamètre donné, centre d'un parallélogramme, d'une face.",
      ess: [
        R`Milieu : $I\left(\dfrac{x_A+x_B}2\,;\dfrac{y_A+y_B}2\,;\dfrac{z_A+z_B}2\right)$.`,
        R`La sphère de diamètre $[AB]$ a pour centre le milieu $I$ de $[AB]$ et pour rayon $\dfrac{AB}2$.`,
        R`$M$ est sur cette sphère si et seulement si $${v("MA")}\cdot${v("MB")}=0$ (angle droit en $M$).`
      ],
      f: [R`M\in\text{sphère de diamètre }[AB]\iff ${v("MA")}\cdot${v("MB")}=0`],
      trap: R`Confondre rayon et diamètre : le rayon est la moitié de $AB$.`,
      ex: { q: R`$A(1;0;3)$ et $B(3;2;-1)$. Centre et rayon de la sphère de diamètre $[AB]$ ?`, s: [
        R`Centre : $I(2\,;1\,;1)$.`,
        R`$AB=\sqrt{4+4+16}=\sqrt{24}=2\sqrt6$, donc rayon $\sqrt6$.`
      ] },
      qcm: [
        { q: R`$M$ vérifie $${v("MA")}\cdot${v("MB")}=0$ ($M\neq A,B$). Alors le triangle $AMB$ est :`, o: [R`rectangle en $M$`, R`rectangle en $A$`, "équilatéral", "isocèle"], e: "Produit scalaire nul : angle droit." },
        { q: R`Le centre d'une sphère de diamètre $[AB]$ est :`, o: [R`le milieu de $[AB]$`, R`le point $A$`, R`le point $B$`, "l'origine"], e: "Le centre est au milieu du diamètre." }
      ],
      pb: { q: R`$A(1\,;2\,;3)$ et $B(3\,;-2\,;5)$. Donne les coordonnées du centre de la sphère de diamètre $[AB]$.`, a: [2, 0, 4], ord: 1, u: "x ; y ; z",
        h: "C'est le milieu de [AB].",
        s: [R`$\left(\dfrac{1+3}2\,;\dfrac{2-2}2\,;\dfrac{3+5}2\right)=(2\,;0\,;4)$.`] },
      kw: "milieu sphère diamètre centre"
    }),
    L("B", "Norme d'un vecteur et distance dans l'espace", "M9L6Dk1P1cQ", {
      idea: R`Pythagore en trois dimensions : on ajoute simplement le carré de la troisième coordonnée sous la racine.`,
      ess: [
        R`Dans un repère orthonormé, $\|\vec u\|=\sqrt{x^2+y^2+z^2}$.`,
        R`Distance : $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$.`,
        R`$\|\vec u\|^2=\vec u\cdot\vec u$ : c'est souvent plus simple de travailler avec les carrés.`
      ],
      f: [R`\|\vec u\|=\sqrt{x^2+y^2+z^2}`, R`AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}`],
      trap: R`Oublier de mettre au carré les nombres négatifs : $(-3)^2=9$, pas $-9$.`,
      ex: { q: R`$\vec u(2;-1;2)$ : calculer $\|\vec u\|$. Diagonale d'un cube d'arête $1$ ?`, s: [
        R`$\|\vec u\|=\sqrt{4+1+4}=\sqrt9=3$.`,
        R`$${v("AG")}(1;1;1)$ dans le repère du cube, donc $AG=\sqrt3$.`
      ] },
      qcm: [
        { q: R`$\|\vec u\|$ pour $\vec u(1;2;2)$ :`, o: [R`$3$`, R`$5$`, R`$\sqrt5$`, R`$9$`], e: R`$\sqrt{1+4+4}$.` },
        { q: R`La diagonale d'un cube d'arête $a$ mesure :`, o: [R`$a\sqrt3$`, R`$a\sqrt2$`, R`$3a$`, R`$a^3$`], e: R`$\sqrt{a^2+a^2+a^2}$.` }
      ],
      pb: { q: R`$A(1\,;-2\,;0)$ et $B(3\,;2\,;4)$. Calcule la distance $AB$.`, a: [6], u: "",
        h: R`$${v("AB")}(2\,;4\,;4)$.`,
        s: [R`$${v("AB")}(2\,;4\,;4)$.`, R`$AB=\sqrt{4+16+16}=\sqrt{36}=6$.`] },
      kw: "norme distance longueur espace Pythagore"
    }),
    L("B", "Calculer un angle avec le produit scalaire", "t2AAjyyPEKU", {
      idea: "On calcule le produit scalaire de deux façons (coordonnées et normes) : la comparaison donne le cosinus de l'angle.",
      ess: [
        R`$\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\times\|\vec v\|}$.`,
        R`Méthode : produit scalaire avec les coordonnées, normes, puis cosinus, puis l'angle (valeur remarquable ou calculatrice en mode degrés).`,
        R`Pour l'angle $\widehat{BAC}$, on prend $\vec u=${v("AB")}$ et $\vec v=${v("AC")}$.`
      ],
      f: [R`\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}`],
      trap: R`Prendre $${v("BA")}$ au lieu de $${v("AB")}$ pour l'angle en $A$ : on obtient l'angle supplémentaire.`,
      ex: { q: R`$A(0;0;0)$, $B(1;1;0)$, $C(0;1;1)$ : calculer $\widehat{BAC}$.`, s: [
        R`$${v("AB")}\cdot${v("AC")}=0+1+0=1$ ; $AB=AC=\sqrt2$.`,
        R`$\cos\widehat{BAC}=\dfrac{1}{\sqrt2\times\sqrt2}=\dfrac12$.`,
        R`$\widehat{BAC}=60^\circ$ (le triangle $ABC$ est équilatéral).`
      ] },
      qcm: [
        { q: R`$\vec u\cdot\vec v=-3$, $\|\vec u\|=2$, $\|\vec v\|=3$. L'angle vaut :`, o: [R`$120^\circ$`, R`$60^\circ$`, R`$150^\circ$`, R`$30^\circ$`], e: R`$\cos\theta=-\frac12$.` },
        { q: R`Si $\vec u\cdot\vec v>0$, l'angle entre les vecteurs est :`, o: ["aigu", "obtus", "droit", "plat"], e: R`$\cos\theta>0$.` }
      ],
      pb: { q: R`$\vec u(1\,;1\,;0)$ et $\vec v(0\,;1\,;1)$. Calcule l'angle entre $\vec u$ et $\vec v$, en degrés.`, a: [60], u: "°",
        h: R`$\vec u\cdot\vec v=1$ et $\|\vec u\|=\|\vec v\|=\sqrt2$.`,
        s: [R`$\vec u\cdot\vec v=0+1+0=1$.`, R`$\cos\theta=\dfrac{1}{\sqrt2\times\sqrt2}=\dfrac12$.`, R`$\theta=60^\circ$.`] },
      kw: "angle cosinus produit scalaire"
    }),
    L("B", "Vecteurs colinéaires et produit scalaire", "HOZ26Px-3eY", {
      idea: R`Deux vecteurs colinéaires font un angle de $0$ ou $\pi$ : leurs coordonnées sont proportionnelles et $|\vec u\cdot\vec v|=\|\vec u\|\,\|\vec v\|$.`,
      ess: [
        R`$\vec u$ et $\vec v$ sont colinéaires si leurs coordonnées sont proportionnelles (même coefficient $k$ pour $x$, $y$, $z$).`,
        R`Ils sont colinéaires si et seulement si $|\vec u\cdot\vec v|=\|\vec u\|\times\|\vec v\|$ (cosinus égal à $\pm1$).`,
        R`Même sens si $k>0$ (produit scalaire positif), sens contraires si $k<0$.`
      ],
      f: [R`\vec v=k\vec u\iff|\vec u\cdot\vec v|=\|\vec u\|\,\|\vec v\|`],
      trap: R`Conclure « colinéaires » avec deux coordonnées proportionnelles sur trois.`,
      ex: { q: R`$\vec u(1;-2;2)$ et $\vec v(-2;4;-4)$ sont-ils colinéaires ? De même sens ?`, s: [
        R`$\vec v=-2\vec u$ (les trois coordonnées).`,
        R`Colinéaires, de sens contraires ($k=-2<0$).`,
        R`Vérification : $\vec u\cdot\vec v=-2-8-8=-18$ et $\|\vec u\|\|\vec v\|=3\times6=18$.`
      ] },
      qcm: [
        { q: R`$\vec u(2;0;1)$ et $\vec v(6;0;3)$ :`, o: ["colinéaires, même sens", "colinéaires, sens contraires", "orthogonaux", "ni l'un ni l'autre"], e: R`$\vec v=3\vec u$.` },
        { q: R`$\|\vec u\|=2$, $\|\vec v\|=5$, $\vec u\cdot\vec v=10$. Les vecteurs sont :`, o: ["colinéaires de même sens", "orthogonaux", "colinéaires de sens contraires", "quelconques"], e: R`$\cos\theta=1$.` }
      ],
      pb: { q: R`$\vec u(1\,;-2\,;2)$ et $\vec v(-3\,;6\,;k)$ sont colinéaires. Donne $k$.`, a: [-6], u: "k",
        h: R`Le coefficient est $-3$.`,
        s: [R`$\vec v=-3\vec u$ (abscisses et ordonnées).`, R`$k=-3\times2=-6$.`] },
      kw: "colinéaires espace produit scalaire"
    }),
    L("C", "Démontrer que deux vecteurs sont orthogonaux", "1wvtTpZJgrE", {
      idea: R`Orthogonal = produit scalaire nul. C'est le test le plus utilisé de toute la géométrie de Terminale.`,
      ess: [
        R`$\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.`,
        R`Le vecteur nul est orthogonal à tous les vecteurs.`,
        R`Avec coordonnées : on calcule $xx'+yy'+zz'$ ; sans coordonnées : Chasles et vecteurs déjà orthogonaux.`
      ],
      f: [R`\vec u\perp\vec v\iff xx'+yy'+zz'=0`],
      trap: R`Confondre « orthogonaux » (produit scalaire nul) et « colinéaires » (proportionnels).`,
      ex: { q: R`$\vec u(2;-1;3)$ et $\vec v(1;5;1)$ sont-ils orthogonaux ?`, s: [
        R`$\vec u\cdot\vec v=2-5+3=0$.`,
        R`Les vecteurs sont orthogonaux.`
      ] },
      qcm: [
        { q: R`Lequel est orthogonal à $\vec u(1;1;1)$ ?`, o: [R`$(1\,;-1\,;0)$`, R`$(1\,;1\,;0)$`, R`$(2\,;2\,;2)$`, R`$(1\,;0\,;0)$`], e: R`$1-1+0=0$.` },
        { q: R`Dans le cube, $${v("AG")}\cdot${v("BD")}$ vaut :`, o: [R`$0$`, R`$1$`, R`$-1$`, R`$2$`], e: R`$(1;1;1)\cdot(-1;1;0)=0$ : la grande diagonale est orthogonale à $(BD)$.` }
      ],
      pb: { q: R`$\vec u(2\,;m\,;1)$ et $\vec v(3\,;-1\,;4)$ sont orthogonaux. Donne $m$.`, a: [10], u: "m",
        h: R`$\vec u\cdot\vec v=6-m+4$.`,
        s: [R`$\vec u\cdot\vec v=6-m+4=10-m$.`, R`$10-m=0\iff m=10$.`] },
      kw: "vecteurs orthogonaux produit scalaire nul"
    }),
    L("C", "Démontrer que deux droites sont orthogonales", "_AVqojCmtqY", {
      idea: R`Dans l'espace, deux droites peuvent être orthogonales sans se couper : seule compte l'orthogonalité de leurs directions.`,
      ess: [
        R`Deux droites sont **orthogonales** si leurs vecteurs directeurs sont orthogonaux.`,
        R`Elles sont **perpendiculaires** si elles sont orthogonales **et** sécantes.`,
        R`Dans le cube, $(AB)$ et $(CG)$ sont orthogonales mais pas perpendiculaires (non coplanaires).`
      ],
      f: [R`d\perp d'\iff\vec u\cdot\vec u'=0`],
      trap: R`Dire « perpendiculaires » pour deux droites orthogonales qui ne se coupent pas.`,
      ex: { q: R`$d$ de vecteur $\vec u(1;2;-1)$, $d'$ de vecteur $\vec u'(3;-1;1)$. Orthogonales ?`, s: [
        R`$\vec u\cdot\vec u'=3-2-1=0$.`,
        R`Les droites sont orthogonales (perpendiculaires seulement si elles se coupent).`
      ] },
      qcm: [
        { q: R`Dans le cube, $(AE)$ et $(DC)$ sont :`, o: ["orthogonales, non sécantes", "perpendiculaires", "parallèles", "sécantes non orthogonales"], e: "Directions orthogonales, mais pas de point commun." },
        { q: R`Deux droites perpendiculaires sont :`, o: ["orthogonales et sécantes", "orthogonales et non coplanaires", "parallèles", "confondues"], e: "Définition." }
      ],
      pb: { q: R`$d$ a pour vecteur directeur $\vec u(1\,;2\,;-1)$, $d'$ a pour vecteur directeur $\vec u'(3\,;a\,;1)$. Pour quelle valeur de $a$ sont-elles orthogonales ?`, a: [-1], u: "a",
        h: R`$\vec u\cdot\vec u'=3+2a-1$.`,
        s: [R`$\vec u\cdot\vec u'=3+2a-1=2+2a$.`, R`$2+2a=0\iff a=-1$.`] },
      kw: "droites orthogonales perpendiculaires"
    }),
    L("C", "Démontrer qu'une droite est orthogonale à un plan", "-bMNW5GMc2c", {
      idea: R`Pour qu'une droite soit orthogonale à tout un plan, il suffit qu'elle soit orthogonale à **deux** directions non colinéaires de ce plan.`,
      ess: [
        R`Une droite $d$ est **orthogonale à un plan** $\mathcal P$ si elle est orthogonale à toutes les droites de $\mathcal P$.`,
        R`Théorème : il suffit que son vecteur directeur soit orthogonal à **deux vecteurs non colinéaires** du plan.`,
        R`Un tel vecteur est appelé **vecteur normal** au plan (chapitre suivant).`,
        R`Conséquence : $d$ est alors orthogonale à toute droite du plan.`
      ],
      f: [R`\vec n\cdot\vec u=0\ \text{et}\ \vec n\cdot\vec v=0\ \Rightarrow\ \vec n\perp\mathcal P`],
      trap: R`Vérifier l'orthogonalité avec un seul vecteur du plan : ça ne suffit pas.`,
      ex: { q: R`Cube : montrer que $(AE)$ est orthogonale au plan $(ABC)$.`, s: [
        R`$${v("AE")}\cdot${v("AB")}=0$ et $${v("AE")}\cdot${v("AD")}=0$ (arêtes orthogonales).`,
        R`$${v("AB")}$ et $${v("AD")}$ sont deux vecteurs non colinéaires du plan $(ABC)$.`,
        R`Donc $(AE)\perp(ABC)$.`
      ] },
      qcm: [
        { q: R`$\vec n(1;1;1)$ est orthogonal à $\vec u(1;-1;0)$ et $\vec v(1;0;-1)$. Donc $\vec n$ est :`, o: [R`normal au plan dirigé par $\vec u$ et $\vec v$`, R`colinéaire à $\vec u$`, R`dans le plan de $\vec u$ et $\vec v$`, "nul"], e: "Deux vecteurs non colinéaires du plan suffisent." },
        { q: R`Dans le cube, $(AG)$ est orthogonale au plan :`, o: [R`$(BDE)$`, R`$(ABC)$`, R`$(ABF)$`, R`$(ACG)$`], e: R`$${v("AG")}\cdot${v("BD")}=0$ et $${v("AG")}\cdot${v("BE")}=0$.` }
      ],
      pb: { q: R`Un plan est dirigé par $\vec u(1\,;0\,;2)$ et $\vec v(0\,;1\,;-3)$. Le vecteur $\vec n(a\,;b\,;1)$ lui est orthogonal. Donne $a$ puis $b$.`, a: [-2, 3], ord: 1, u: "a ; b",
        h: R`$\vec n\cdot\vec u=0$ et $\vec n\cdot\vec v=0$.`,
        s: [R`$\vec n\cdot\vec u=a+2=0$, donc $a=-2$.`, R`$\vec n\cdot\vec v=b-3=0$, donc $b=3$.`, R`$\vec n(-2\,;3\,;1)$.`] },
      kw: "droite orthogonale plan vecteur normal"
    })
  ],
  fiche: [
    { t: "Calculer un produit scalaire", items: [R`Coordonnées (repère orthonormé) : $xx'+yy'+zz'$.`, R`Normes et angle : $\|\vec u\|\|\vec v\|\cos\theta$.`, R`Projeté : $${v("AB")}\cdot${v("AC")}=\pm AB\times AH$.`, R`Chasles : on découpe pour faire apparaître des vecteurs orthogonaux.`], f: [R`\vec u\cdot\vec v=\tfrac12(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2)`] },
    { t: "Normes, distances, angles", items: [R`$\|\vec u\|=\sqrt{x^2+y^2+z^2}$, $\vec u\cdot\vec u=\|\vec u\|^2$.`, R`Diagonale d'un cube d'arête $a$ : $a\sqrt3$.`], f: [R`\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}`] },
    { t: "Orthogonalité", items: [R`$\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.`, R`Droites orthogonales : directions orthogonales ; perpendiculaires : en plus sécantes.`, R`Droite orthogonale à un plan : orthogonale à deux vecteurs non colinéaires du plan.`], trap: "Orthogonal ≠ perpendiculaire dans l'espace." }
  ],
  ds: [
    { q: R`$\vec u(1;-1;2)\cdot\vec v(2;4;1)$ vaut :`, o: [R`$0$`, R`$4$`, R`$-4$`, R`$8$`], e: R`$2-4+2=0$.`, pt: 2 },
    { q: R`$\|\vec u\|$ pour $\vec u(2;3;6)$ :`, o: [R`$7$`, R`$11$`, R`$\sqrt{11}$`, R`$49$`], e: R`$\sqrt{4+9+36}=7$.`, pt: 2 },
    { q: R`$\|\vec u\|=4$, $\|\vec v\|=3$, angle $\frac{\pi}{4}$ : $\vec u\cdot\vec v=$`, o: [R`$6\sqrt2$`, R`$12$`, R`$6$`, R`$12\sqrt2$`], e: R`$12\times\frac{\sqrt2}2$.`, pt: 3 },
    { q: R`Cube d'arête $1$ : $${v("AB")}\cdot${v("AG")}=$`, o: [R`$1$`, R`$\sqrt3$`, R`$0$`, R`$3$`], e: R`Projeté de $G$ sur $(AB)$ : $B$.`, pt: 3 },
    { q: R`$\vec u(1;2;m)$ est orthogonal à $\vec v(3;-1;1)$ pour :`, o: [R`$m=-1$`, R`$m=1$`, R`$m=5$`, R`$m=0$`], e: R`$3-2+m=0$.`, pt: 2 },
    { q: R`Dans l'espace, deux droites orthogonales sont :`, o: ["pas forcément sécantes", "toujours sécantes", "toujours parallèles", "coplanaires"], e: "Elles peuvent être non coplanaires.", pt: 2 },
    { q: R`$AB=3$, $AC=4$, $BC=5$ : $${v("AB")}\cdot${v("AC")}=$`, o: [R`$0$`, R`$12$`, R`$25$`, R`$-12$`], e: R`$\frac12(9+16-25)=0$ (triangle rectangle en $A$).`, pt: 3 },
    { q: R`Pour montrer $d\perp\mathcal P$, il faut que le vecteur directeur de $d$ soit orthogonal à :`, o: ["deux vecteurs non colinéaires du plan", "un vecteur du plan", "tous les points du plan", "un vecteur normal"], e: "Théorème.", pt: 2 },
    { q: R`Angle entre $\vec u(1;0;0)$ et $\vec v(1;1;0)$ :`, o: [R`$45^\circ$`, R`$60^\circ$`, R`$30^\circ$`, R`$90^\circ$`], e: R`$\cos\theta=\frac1{\sqrt2}$.`, pt: 3 }
  ]
};
