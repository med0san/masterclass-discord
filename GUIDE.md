# Masterclass Maths (Première et Terminale) — site + connexion Discord + bot

Ce dossier contient tout :

- **le site** (dossier `public/`) ;
- **la connexion avec Discord** : quand un élève se connecte, sa progression est sauvegardée sur son compte. Il rejoint aussi automatiquement ton serveur.
- **le bot Discord**, avec les commandes `/exercice`, `/defi`, `/profil`, `/classement`, `/site` et `/aide`. Il donne aussi les rôles de niveau et fait les annonces.

Tes infos Discord (identifiant, clé secrète, token, serveur) sont **déjà remplies** dans le fichier `.env`. Je les ai testées et elles fonctionnent.

> ⚠️ Le fichier `.env` contient le token du bot et la clé secrète. **Ne l'envoie jamais à personne et ne le mets jamais sur GitHub.** Avec ce token, n'importe qui peut contrôler ton bot. Si tu penses qu'il a fuité, va dans le portail Discord : Bot → « Réinitialiser le token », puis colle le nouveau dans `.env`.

---

## Étape 1 — Ajouter le bot sur ton serveur (1 clic)

Ouvre ce lien et choisis **Autoriser** :

https://discord.com/oauth2/authorize?client_id=1577988329792610354&permissions=268520449&scope=bot%20applications.commands&guild_id=1577988957231390720&disable_guild_select=true

Le lien donne au bot seulement les permissions dont il a besoin : gérer les rôles, créer une invitation, voir les salons, écrire des messages, intégrer des liens et lire l'historique. Pas besoin de la permission « Administrateur ».

Ensuite, dans Discord : **Paramètres du serveur → Rôles**. Glisse le rôle **Masterclass** (celui du bot) **tout en haut** de la liste. Sans ça, il ne peut pas donner les rôles de niveau.

## Étape 2 — Ajouter l'adresse de redirection (portail Discord)

1. Va sur https://discord.com/developers/applications, ouvre **Masterclass**, puis **OAuth2**.
2. Dans **Redirections**, clique sur **Ajouter Redirect** et colle exactement :
   `http://localhost:3000/auth/callback`
3. Clique sur **Enregistrer les modifications**.

## Étape 3 — Lancer (sur ton PC)

1. Installe **Node.js** (version LTS) : https://nodejs.org. Une seule fois suffit.
2. Double-clique sur **`LANCER.bat`** (Windows) ou **`LANCER.command`** (Mac).
   - La première fois, il installe ce qu'il faut (environ 1 minute).
   - Ensuite, il **vérifie toute la config** et t'affiche ✅ ou ❌ avec la solution.
   - Puis il lance le site, qui s'ouvre sur http://localhost:3000, et le bot.
3. Sur le site, clique sur **Se connecter** (en haut à droite) → Discord → **Autoriser**.

Le bot apparaît « en ligne » sur ton serveur tant que la fenêtre noire est ouverte. Si tu la fermes, le site et le bot s'arrêtent.

---

## Étape 4 — Mettre le site en ligne pour les autres élèves (24 h/24)

Sur ton PC, le site n'est accessible que par toi (`localhost`). Pour que tout le monde y accède, il faut un **hébergeur**, c'est-à-dire un ordinateur allumé en permanence. Il en faut un qui garde les fichiers : la progression des élèves est enregistrée dans `data/db.json`.

**Option conseillée : Railway** (https://railway.com), environ 5 $/mois, simple.

1. Crée un compte, puis **New Project → Deploy from GitHub repo**. Mets d'abord ce dossier sur GitHub : le fichier `.gitignore` empêche déjà d'envoyer `.env` et `node_modules`.
2. Dans le service, ouvre l'onglet **Variables** et ajoute une par une les lignes de ton `.env` :
   - `DISCORD_CLIENT_ID`
   - `DISCORD_CLIENT_SECRET`
   - `DISCORD_BOT_TOKEN`
   - `DISCORD_INVITE`
   - `DISCORD_GUILD_ID`
   - et en plus `DATA_DIR=/data`
3. Ajoute un **Volume** monté sur `/data` : c'est là que les comptes sont sauvegardés.
4. Dans **Settings → Networking**, génère un domaine. Tu obtiens par exemple `https://masterclass-production.up.railway.app`.
5. Ajoute la variable `PUBLIC_URL=https://ton-domaine` (sans `/` à la fin).
6. Dans le portail Discord → OAuth2 → Redirections, ajoute `https://ton-domaine/auth/callback`.

Autres possibilités : un petit serveur VPS, ou un vieux PC toujours allumé. Les hébergeurs gratuits qui « s'endorment » (Render gratuit…) déconnectent le bot et peuvent effacer les comptes, donc je ne les conseille pas.

---

## Ce que fait le système

**Sur le site**
- Bouton **Se connecter** avec Discord en haut à droite. Une fois connecté, on voit son avatar, son niveau et son XP.
- La progression (étoiles, XP, erreurs, DS, automatismes) est **sauvegardée en ligne** et suit l'élève sur tous ses appareils. Si l'élève avait déjà avancé avant de se connecter, sa progression est **fusionnée**, rien n'est perdu.
- Page **Mon profil** (`#compte`) : niveau, barre d'XP, progression par chapitre, rang au classement.
- Page **Classement** (`#classement`) : top 50 des élèves.

**Quand un élève lie son compte**
- Il **rejoint automatiquement** ton serveur Discord.
- Il reçoit le rôle **🎓 Élève Masterclass** et son rôle de niveau.
- Le bot lui souhaite la bienvenue dans le salon système (ou dans le salon choisi avec `ANNOUNCE_CHANNEL_ID`).

**Niveaux** (rôles créés automatiquement par le bot) :

| Niveau | XP nécessaire |
|---|---|
| 🌱 Débutant | 0 |
| 📘 Apprenti | 200 |
| 🧭 Initié | 800 |
| ⚡ Confirmé | 2 000 |
| 🔥 Expert | 4 000 |
| 🏆 Maître | 7 000 |
| 👑 Légende | 11 000 |

Le rôle change tout seul et le bot annonce chaque montée de niveau.

**Commandes du bot**

| Commande | Ce qu'elle fait |
|---|---|
| `/exercice [chapitre] [thème]` | Un exercice généré à l'instant (des milliers possibles). Bouton ✍️ pour répondre (fractions, √, π… acceptés), 💡 pour la correction détaillée, 🔁 pour un autre, 📚 pour ouvrir le cours. +10 XP si juste du premier coup. |
| `/defi` | Le défi du jour, le même pour tout le monde. +40 XP, et un bonus de +30/+20/+10 pour les 3 premiers, annoncés sur le serveur. |
| `/profil [membre]` | Niveau, XP (site + Discord), progression par chapitre, série de jours, rang. |
| `/classement` | Le top 10. |
| `/site` | Les boutons « Ouvrir le site » et « Lier mon compte ». |
| `/aide` | Le mode d'emploi. |

---

## En cas de problème

| Problème | Solution |
|---|---|
| Message d'erreur `redirect_uri` sur Discord | L'adresse de l'étape 2 n'est pas exactement la même que `PUBLIC_URL` + `/auth/callback`. |
| L'élève n'est pas ajouté au serveur | Le bot n'est pas sur le serveur (étape 1), ou il n'a pas la permission « Créer une invitation ». |
| Les rôles ne sont pas donnés | Le rôle du bot n'est pas au-dessus des rôles de niveau (étape 1). |
| Les commandes `/` n'apparaissent pas | Relance le site ; elles s'installent au démarrage du bot. Ferme et rouvre Discord si besoin. |

Dans tous les cas, lance **`npm run verifier`** (ou relance `LANCER.bat`) : il dit précisément ce qui ne va pas.

## Fichiers

| Fichier | Rôle |
|---|---|
| `server.js` | Le site, la connexion Discord et la sauvegarde des comptes |
| `bot.js` | Le bot Discord |
| `lib/` | Les outils : base de données, statistiques, conversion des formules pour Discord |
| `public/` | Le site lui-même ; `account.js` gère le compte |
| `sources/` | Le contenu des chapitres + `build.py`, la base pour faire la Physique-Chimie |
| `sources/terminale/` | Les 16 chapitres de Terminale (`src/`) + `build.js` qui vérifie les formules et régénère `public/data/t*.js` |
| `data/db.json` | Créé tout seul : les comptes et les progressions. **Garde-le**, c'est la sauvegarde. |

## La partie Terminale

- Sur le site, un sélecteur **Première / Terminale** en haut de l'accueil. Liens directs : `/#1re` et `/#tle`.
- 16 chapitres, 199 leçons (vidéos de Galilée), 2 QCM + 1 problème corrigé par leçon, une fiche et un DS blanc par chapitre, un bac blanc, et des exercices infinis (`public/gens-tle.js`).
- La progression (%) et le bac blanc sont séparés par niveau ; l'XP est commune.
- Sur Discord : `/exercice` et `/controle` proposent les chapitres des deux niveaux (tape quelques lettres, la liste se filtre). Le défi du jour alterne Première et Terminale. Le forum a un tag « Terminale ».

## La partie Physique-chimie (Première et Terminale)

- En haut de la page, les boutons **Maths** et **Physique-chimie** changent de matière ; sous le titre, deux onglets choisissent Première ou Terminale.
- Liens directs : `/#phy1` (physique-chimie Première), `/#phy` (physique-chimie Terminale), `/#pc` (la dernière utilisée), `/#maths`.
- **Première** : 17 chapitres, 68 leçons (quantité de matière, avancement, oxydo-réduction, dosages, Lewis, cohésion, chimie organique, combustions, champs, fluides, Newton, énergie électrique, énergie mécanique, ondes, lentilles, couleurs, photons), une fiche et un DS par chapitre, un DS blanc annuel, des exercices infinis (`public/gens-phy1.js`). Sources : `sources/physique-1re/`.
- **Terminale** : 14 chapitres, 56 leçons (cours, méthode, exemple, 2 QCM, problème corrigé), une fiche et un DS par chapitre, un bac blanc, des exercices infinis (`public/gens-phy.js`).
- Vidéos : chaque leçon de physique-chimie a une vidéo YouTube (surtout Paul Olivier, e-profs et Les Bons Profs). La liste est dans `sources/physique-1re/videos.json` et `sources/physique-tle/videos.json` (clé « chapitre-leçon ») ; pour en changer une, modifie le fichier puis relance `node build.js`.
- Les réponses acceptent les unités (« 9,8 m/s ») et la notation scientifique (« 3,2e-19 » ou « 3,2×10^-19 »).
- Sources : `sources/physique-tle/` et `sources/physique-1re/` (`node build.js` vérifie et régénère `public/data/p*.js` et `public/data/q*.js`).
- Sur Discord, les chapitres de physique apparaissent avec « PC 1re · » ou « PC Tle · », et le défi du jour tourne entre les quatre niveaux.

## Le serveur Discord (créé par le bot)

Au démarrage, le bot crée ce qui manque sur le serveur (il ne supprime ni ne renomme jamais rien) :

- **📌 ACCUEIL** — `👋・bienvenue` (guide, règles, niveaux, bouton « Lier mon compte », bouton 🔔 pour être prévenu du défi), `📢・annonces`
- **🧮 MASTERCLASS MATHS** — `🏆・défi-du-jour` (publié chaque matin à 7 h avec la correction de la veille), `🧮・entraînement` (`/exercice` en public), `🎓・progression` (nouveaux élèves, niveaux, podiums), `🏅・classement` (mis à jour tout seul)
- **💬 ENTRAIDE** — forum `❓・questions-maths` (un tag par chapitre ; le bot répond avec le lien du cours et un bouton « ✅ C'est résolu »), `📎・ressources`
- **🔊 RÉVISER ENSEMBLE** — deux salons vocaux
- `🔒・sauvegarde-bot` — salon caché où le bot range une copie **chiffrée** de la base : l'hébergeur efface les fichiers à chaque redéploiement, le bot la recharge au démarrage. Ne pas le supprimer.

Hors de leur salon, `/exercice` et `/defi` répondent en privé (visible par toi seul) pour ne pas encombrer `#général`.

`/setup` (administrateurs) relance la création et remet à jour les messages du bot.

Le bot a besoin des permissions **Gérer les salons, Gérer les rôles, Gérer les fils, Gérer les messages, Envoyer des messages dans les fils** : s'il lui en manque, son lien de ré-autorisation est affiché dans les logs.

## Prof IA (gratuit, sur ton PC)

Le Prof IA (site + `/prof` sur Discord) tourne avec **Ollama** et le modèle **qwen3-vl:4b** sur le PC du créateur.
Il lit les photos d'exercices, répond à l'oral (micro et voix du navigateur, Chrome/Edge) et fait tracer les courbes par le site.

- Installation : dossier `prof-ia-masterclass` sur le Bureau → double-clic sur `INSTALLER-PROF-IA.cmd`. Il redémarre ensuite tout seul avec Windows.
- Arrêt : `ARRETER-PROF-IA.cmd`. PC éteint = le site affiche « Le Prof IA dort », le reste marche.
- Sécurité : le PC n'ouvre aucun port ; le programme va chercher les questions sur le site avec un jeton secret dérivé de `DISCORD_CLIENT_SECRET` (si tu changes ce secret, il faut régénérer le jeton). Le modèle du dossier `pc/` du dépôt n'a pas le jeton : ne l'y mets jamais.
- Réglages (variables Northflank, facultatifs) : `AI_LOCAL_MODEL` (défaut `qwen3-vl:4b`), `AI_LOCAL_THINK` (`false` = plus rapide, moins fiable), `AI_DAILY_LIMIT` (défaut 30 questions/jour/élève), `ANTHROPIC_API_KEY` (secours payant, facultatif).

## Voix du Prof IA (ElevenLabs, facultatif)

Sans réglage, le Prof IA lit ses réponses avec la voix du navigateur. Avec ElevenLabs, il parle avec la voix **Joseph** (française, calme, pédagogique) sur le site **et** sur Discord (bouton 🔊).

1. Dans Northflank → service **masterclass-discord** → **Environment** → **Edit**, ajoute la variable `ELEVENLABS_API_KEY` avec ta clé ElevenLabs (elle commence par `sk_`), puis **Update & restart**.
2. C'est tout : le site lit ton solde ElevenLabs et s'arrête juste avant la fin de tes crédits (réserve de 1 %). Chaque élève a 15 000 caractères de voix par jour (toi : illimité) ; les phrases déjà lues ne coûtent rien.

Réglages facultatifs : `ELEVENLABS_VOICE_ID` (une autre voix), `ELEVENLABS_MODEL` (`eleven_flash_v2_5` = plus rapide et 2 fois moins cher ; par défaut `eleven_multilingual_v2`, le plus naturel), `ELEVENLABS_DAILY_CHARS`.

La clé reste uniquement dans Northflank : ne la mets jamais dans un fichier du dépôt (il est public).

## Prof IA sur Discord

- Salon **🤖・prof-ia** (créé tout seul) : bouton **💬 Nouvelle conversation** → un fil privé rien que pour l'élève. Chaque conversation garde sa mémoire ; **📂 Mes conversations** pour les reprendre.
- Les conversations sont **les mêmes sur le site** (panneau 🤖 → 📂) : on commence d'un côté, on continue de l'autre (bouton « 💬 Continuer sur Discord » sur le site, « 🌐 Sur le site » sur Discord).
- Mentionner le bot n'importe où = question rapide ; on peut aussi lui écrire en message privé.
- Forum d'entraide : le Prof IA poste un premier coup de pouce sous chaque nouvelle question.
- `/controle` : plan de révision + rappel chaque soir à 18 h en message privé.
- Le bot met à jour tout seul son avatar, sa bannière et sa description (fichiers dans `public/brand/`).
- Pour lire les messages des fils, le bot active lui-même l'option « Message Content Intent » de l'application au démarrage. Si Discord refuse, active-la à la main : portail développeur → ton application → **Bot** → **Message Content Intent**. Sans elle, il faut mentionner le bot dans les fils.
- Pour les fils privés, le bot a besoin des droits « Créer des fils » : ré-autorise-le une fois avec le lien que le bot affiche dans les logs (rien n'est supprimé). Sans ça, les conversations se font en message privé.

## Fiches d'exercices créées par le Prof IA
- Dans une conversation (site ou Discord), l'élève demande des exercices : le Prof IA crée une **fiche corrigée** (énoncé + corrigé dépliable) et envoie son lien, par exemple `https://maths.zetsu.fr/p/…`.
- Sur Discord, la commande `/page sujet:…` fait la même chose directement.
- Les fiches sont enregistrées dans la base (`pages`) et gardées lors des sauvegardes.
- Le Prof IA ne doit plus inventer de liens : les adresses qui ne sont ni celles du site ni celles de Discord sont retirées automatiquement.
- Les formules écrites en LaTeX sans `$` sont converties pour Discord (`\( … \)`, `\[ … \]`, bloc entre crochets).
