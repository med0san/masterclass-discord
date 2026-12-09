/* Fiches d'exercices créées à la demande par le Prof IA.
   - createPage(uid, sujet) : le modèle rédige un énoncé et son corrigé ; la fiche est stockée (db.pages) et publiée sur /p/<id>.
   - expand(uid, texte, base) : nettoie la réponse du modèle (plus de liens inventés) et remplace le marqueur [[PAGE: thème]]
     par le lien vers une fiche fraîchement créée. */
const crypto = require("crypto");
const { db, save } = require("./db");
const ai = require("./ai");

const MAX_PER_ANSWER = 2;
let base = "http://localhost:3000";
const setBase = b => { base = String(b || base).replace(/\/+$/, ""); };
const siteHost = () => { try { return new URL(base).host; } catch (e) { return ""; } };

function store() { if (!db.pages) db.pages = {}; return db.pages; }

const PROMPT = sujet => [
  `Rédige une fiche d'exercices de spécialité de lycée (maths en Première ou Terminale, ou physique-chimie en Première ou Terminale, selon le thème, programme français ; en physique-chimie, toujours avec les unités) sur : ${sujet}.`,
  "Format EXACT, sans rien ajouter avant ni après :",
  "# Titre court de la fiche",
  "## Énoncé",
  "Deux ou trois exercices numérotés, du plus simple au plus difficile. Formules en LaTeX entre $…$ ou $$…$$. Pas de solution dans cette partie.",
  "## Corrigé",
  "La rédaction complète de chaque exercice, étape par étape, avec les calculs vérifiés.",
  "N'écris aucune adresse web, aucun lien et aucun code."
].join("\n");

function parse(text, sujet) {
  const clean = String(text || "").replace(/^```[a-z]*\n?|```$/gim, "").trim();
  const title = (/^#\s+(.+)$/m.exec(clean) || [, sujet])[1].trim().slice(0, 120);
  const parts = clean.split(/^##\s*Corrig[ée]\s*$/mi);
  const enonce = parts[0].replace(/^#\s+.+$/m, "").replace(/^##\s*Énoncé\s*$/mi, "").trim();
  const corrige = (parts[1] || "").trim();
  return { title, enonce, corrige };
}

async function createPage(uid, sujet) {
  sujet = String(sujet || "").replace(/\s+/g, " ").trim().slice(0, 200);
  if (!sujet) throw Object.assign(new Error("bad"), { code: "bad" });
  const id = crypto.randomBytes(8).toString("hex");
  const r = await ai.ask(uid, [{ role: "user", content: PROMPT(sujet), images: [] }], { where: "site", maxTokens: 2200, extra: "Tu rédiges une fiche d'exercices corrigés, pas une conversation." });
  const p = { id, uid, sujet, t: Date.now(), ...parse(r.text, sujet) };
  if (!p.enonce) throw Object.assign(new Error("vide"), { code: "api" });
  store()[id] = p; save();
  return p;
}

const get = id => store()[String(id || "")] || null;
const url = id => `${base}/p/${id}`;

/* Liens : seuls ceux du site et de Discord sont gardés. Le modèle en invente parfois (un ancien lien ne marchait pas). */
function cleanLinks(t) {
  const ok = u => { try { const h = new URL(u).host; return h === siteHost() || /(^|\.)discord\.(com|gg)$/.test(h); } catch (e) { return false; } };
  return t
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, txt, u) => ok(u) ? m : txt)
    .replace(/https?:\/\/[^\s)>\]]+/g, u => ok(u) ? u : "");
}

/* Traite une réponse du modèle : marqueurs de fiches et liens */
async function expand(uid, text, opts = {}) {
  let out = cleanLinks(String(text || ""));
  const marks = [...new Set([...out.matchAll(/\[\[PAGE:\s*([^\]]{2,200})\]\]/g)].map(m => m[1].trim()))].slice(0, MAX_PER_ANSWER);
  for (const sujet of marks) {
    let line;
    try {
      const p = await createPage(uid, sujet);
      line = `📄 **Fiche d'exercices prête : ${p.title}**\n${url(p.id)}`;
    } catch (e) {
      if (e.code === "quota") line = "⏳ Tu as utilisé tes questions du jour : la fiche arrivera demain.";
      else line = "⚠️ Je n'ai pas réussi à créer cette fiche. Redemande-la dans un instant.";
    }
    out = out.split(`[[PAGE: ${sujet}]]`).join(line).split(`[[PAGE:${sujet}]]`).join(line);
  }
  out = out.replace(/\[\[PAGE:[^\]]*\]\]/g, "").replace(/\n{3,}/g, "\n\n").trim();
  return out;
}

/* Page HTML publique */
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function inline(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>"); }
function blocks(md) {
  // une ligne « $$…$$ » seule ou un paragraphe : on garde les formules intactes pour KaTeX
  return String(md || "").split(/\n{2,}/).map(par => {
    const lines = par.split("\n").map(l => l.trim()).filter(Boolean);
    if (lines.every(l => /^(\d+[.)]|[-•])\s/.test(l))) return "<ul>" + lines.map(l => "<li>" + inline(l.replace(/^(\d+[.)]|[-•])\s/, "")) + "</li>").join("") + "</ul>";
    return "<p>" + lines.map(inline).join("<br>") + "</p>";
  }).join("\n");
}
function pageHtml(p) {
  const body = p ? [
    `<h1>${esc(p.title)}</h1>`,
    `<p class="meta">Fiche créée par le Prof IA · ${esc(p.sujet)}</p>`,
    p.enonce ? `<section class="card"><h2>Énoncé</h2>${blocks(p.enonce)}</section>` : "",
    p.corrige ? `<section class="card"><details><summary>Voir le corrigé</summary>${blocks(p.corrige)}</details></section>` : "",
    `<p class="foot"><a href="${esc(base)}/#ia">Poser une question au Prof IA</a></p>`
  ].join("") : "";
  const head = p ? "" : `<meta http-equiv="refresh" content="5">`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p ? esc(p.title) : "Fiche en cours"} · Masterclass Maths 1re</title>${head}
<link rel="stylesheet" href="/vendor/katex/katex.min.css">
<style>body{font-family:system-ui,sans-serif;max-width:760px;margin:0 auto;padding:24px;background:#f5f7fb;color:#1b2333;line-height:1.6}
h1{font-size:1.6rem}h2{font-size:1.15rem;margin:.2rem 0 .6rem}.meta{color:#667;font-size:.9rem}.card{background:#fff;border-radius:14px;padding:18px 22px;margin:14px 0;box-shadow:0 1px 3px #0001}
summary{cursor:pointer;font-weight:600;color:#2450c8}details[open] summary{margin-bottom:10px}.foot{margin-top:24px}a{color:#2450c8}code{background:#eef;padding:1px 5px;border-radius:4px}</style></head>
<body>${p ? body : `<h1>Fiche en cours de création…</h1><p>Cette page se rafraîchit toute seule dans quelques secondes.</p>`}
<script src="/vendor/katex/katex.min.js"></script><script src="/vendor/katex/auto-render.min.js"></script>
<script>document.addEventListener("DOMContentLoaded",function(){if(window.renderMathInElement)renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false},{left:"\\\\(",right:"\\\\)",display:false},{left:"\\\\[",right:"\\\\]",display:true}],throwOnError:false});});</script>
</body></html>`;
}

module.exports = { createPage, get, url, expand, pageHtml, setBase, cleanLinks, parse };
