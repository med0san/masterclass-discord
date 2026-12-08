/* Plan du serveur Discord créé (ou complété) par le bot.
   Le bot ne supprime ni ne renomme jamais un salon existant : il crée seulement ce qui manque.
   readOnly : les membres lisent, réagissent et utilisent les commandes, mais n'écrivent pas.
   threadsOnly : personne n'écrit dans le salon lui-même ; on parle dans les fils privés ouverts par le bot. */

// Noms courts des chapitres pour les tags du forum (20 caractères max).
const SHORT = {
  second: "Second degré",
  suitesgen: "Suites (généralités)",
  suitesag: "Suites arith./géom.",
  derloc: "Dérivation locale",
  derglob: "Variations",
  exp: "Exponentielle",
  trigo: "Trigonométrie",
  ps: "Produit scalaire",
  georep: "Géométrie repérée",
  proba: "Probabilités",
  va: "Variables aléatoires"
};
const EXTRA_TAGS = [
  { key: "terminale", name: "Terminale", emoji: "🎓" },
  { key: "physique", name: "Physique-chimie", emoji: "⚛️" },
  { key: "methode", name: "Méthode / orga", emoji: "🧠" },
  { key: "resolu", name: "Résolu", emoji: "✅", moderated: true }
];

const LAYOUT = [
  {
    key: "catAccueil", name: "📌 ACCUEIL", children: [
      { key: "bienvenue", type: "text", name: "👋・bienvenue", readOnly: true,
        topic: "Commence ici : comment marche le serveur, les règles, et le lien pour lier ton compte." },
      { key: "annonces", type: "text", name: "📢・annonces", readOnly: true,
        topic: "Les nouveautés de la Masterclass Maths 1re." },
      { key: "arrivees", type: "text", name: "🚪・arrivées-départs", readOnly: true,
        topic: "Qui arrive, qui s'en va : le bot accueille chaque nouveau membre." }
    ]
  },
  {
    key: "catMaths", name: "🧮 MASTERCLASS MATHS", children: [
      { key: "defi", type: "text", name: "🏆・défi-du-jour", readOnly: true,
        topic: "Un nouveau défi chaque matin à 7 h. Réponds avec le bouton ✍️ — ne poste jamais la réponse ! +40 XP, bonus pour les 3 premiers." },
      { key: "entrainement", type: "text", name: "🧮・entraînement",
        topic: "Tape /exercice pour un exercice corrigé (choisis un chapitre si tu veux). Entraîne-toi avec les autres ici." },
      { key: "progression", type: "text", name: "🎓・progression", readOnly: true,
        topic: "Nouveaux élèves, passages de niveau, podiums du défi." },
      { key: "classement", type: "text", name: "🏅・classement", readOnly: true,
        topic: "Le top 10 de la Masterclass, mis à jour automatiquement." }
    ]
  },
  {
    key: "catIA", name: "🤖 PROF IA", children: [
      { key: "profia", type: "text", name: "🤖・prof-ia", threadsOnly: true,
        topic: "Clique sur « 💬 Nouvelle conversation » : le Prof IA t'ouvre un fil privé rien que pour toi (photos acceptées, réponses lues à voix haute avec 🔊). Tes conversations sont aussi sur le site." }
    ]
  },
  {
    key: "catEntraide", name: "💬 ENTRAIDE", children: [
      { key: "questions", type: "forum", name: "❓・questions-maths",
        topic: "Un post = une question. Choisis le tag du chapitre, écris l'énoncé et ce que tu as essayé (une photo, c'est bien aussi). Quand c'est réglé, clique sur « ✅ C'est résolu »." },
      { key: "ressources", type: "text", name: "📎・ressources",
        topic: "Fiches, méthodes, vidéos utiles : partage ce qui t'a aidé." }
    ]
  },
  {
    key: "catVocal", name: "🔊 RÉVISER ENSEMBLE", children: [
      { key: "vocalGroupe", type: "voice", name: "📖 Révision en groupe" },
      { key: "vocalSilence", type: "voice", name: "🤫 Travail en silence" }
    ]
  }
];

const NOTIF_ROLE = "🔔 Défi du jour";
const MEMBER_ROLE = "👋 Membre"; // donné à tout le monde à l'arrivée

module.exports = { LAYOUT, SHORT, EXTRA_TAGS, NOTIF_ROLE, MEMBER_ROLE };
