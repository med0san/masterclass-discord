/* Dock flottant : 🤖 Prof IA (Claude) et 🎧 Musique (Spotify). */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem("mc-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("mc-" + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } } };
  let me = null, cfg = {};
  Promise.all([fetch("/api/me").then(r => r.json()).catch(() => ({})), fetch("/api/config").then(r => r.json()).catch(() => ({}))])
    .then(([m, c]) => { me = m && m.user ? m : null; cfg = c || {}; renderAi(); if (me && me.user.owner) document.body.classList.add("is-owner"); });

  const dock = document.createElement("div");
  dock.className = "dock";
  dock.innerHTML = `
    <section class="dk-panel" id="dk-ai" hidden aria-label="Prof IA">
      <header><b>🤖 Prof IA</b><span class="dk-sub" id="dk-ai-sub"></span><button class="dk-x" data-close aria-label="Fermer">✕</button></header>
      <div class="dk-body" id="dk-ai-body"></div>
    </section>
    <section class="dk-panel" id="dk-mu" hidden aria-label="Musique">
      <header><b>🎧 Musique pour réviser</b><button class="dk-x" data-close aria-label="Fermer">✕</button></header>
      <div class="dk-body" id="dk-mu-body"></div>
    </section>
    <div class="dk-btns">
      <button class="dk-btn" data-open="dk-mu" aria-label="Musique" title="Musique pour réviser">🎧</button>
      <button class="dk-btn dk-main" data-open="dk-ai" aria-label="Prof IA" title="Poser une question au Prof IA">🤖<span>Prof IA</span></button>
    </div>`;
  document.body.appendChild(dock);
  dock.addEventListener("click", e => {
    const o = e.target.closest("[data-open]"), x = e.target.closest("[data-close]");
    if (o) { const p = document.getElementById(o.dataset.open), was = !p.hidden; dock.querySelectorAll(".dk-panel").forEach(q => q.hidden = true); p.hidden = was; if (!was && p.id === "dk-ai") { const t = p.querySelector("textarea"); if (t) t.focus(); } if (!was && p.id === "dk-mu") renderMusic(); }
    if (x) x.closest(".dk-panel").hidden = true;
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") dock.querySelectorAll(".dk-panel").forEach(q => q.hidden = true); });

  /* ---------------- Prof IA ---------------- */
  const chat = []; // { role, content }
  function context() {
    const h = location.hash.slice(1), CHs = window.CH || {};
    const m = /^c-([a-z]+)(?:-(\d+|lab|gym|fiche|ds))?$/.exec(h);
    if (!m || !CHs[m[1]]) return { label: "", text: "" };
    const ch = CHs[m[1]], part = m[2];
    if (/^\d+$/.test(part || "")) { const l = ch.lessons[+part - 1]; return { label: l ? l.t : ch.title, text: `chapitre « ${ch.title} », leçon ${part} « ${l ? l.t : ""} »` }; }
    const names = { lab: "labo interactif", gym: "entraînement", fiche: "fiche de révision", ds: "DS blanc" };
    return { label: ch.title, text: `chapitre « ${ch.title} »${part ? ", " + names[part] : ""}` };
  }
  function md(t) { // mini-markdown sûr → HTML, puis formules par KaTeX
    const blocks = esc(t).split(/\n{2,}/).map(b => {
      if (/^\s*([-*•]|\d+[.)])\s/.test(b)) return "<ul>" + b.split(/\n/).map(li => `<li>${li.replace(/^\s*([-*•]|\d+[.)])\s+/, "")}</li>`).join("") + "</ul>";
      return "<p>" + b.replace(/\n/g, "<br>") + "</p>";
    }).join("");
    return blocks.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>").replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function bubble(role, html) {
    const log = document.getElementById("dk-log"); if (!log) return null;
    const d = document.createElement("div"); d.className = "dk-msg " + role; d.innerHTML = html; log.appendChild(d);
    if (window.M && M.math) M.math(d);
    log.scrollTop = log.scrollHeight; return d;
  }
  function renderAi() {
    const body = document.getElementById("dk-ai-body"), sub = document.getElementById("dk-ai-sub");
    if (!me) {
      body.innerHTML = `<div class="dk-empty"><p>Le Prof IA t'explique le cours pas à pas, t'aide quand tu bloques sur un exercice et vérifie ta méthode.</p><p><a class="btn" href="/auth/login">Se connecter avec Discord</a></p><p class="small">La connexion évite les abus : chaque élève a un nombre de questions par jour.</p></div>`;
      return;
    }
    if (!cfg.ai) {
      body.innerHTML = `<div class="dk-empty"><p>Le Prof IA arrive bientôt sur la Masterclass.</p>${me.user.owner ? `<p class="small">👑 Pour l'activer : ajoute la variable <code>ANTHROPIC_API_KEY</code> dans Northflank (Environment), puis redémarre le service.</p>` : ""}</div>`;
      return;
    }
    if (me.user.owner) sub.textContent = "👑 illimité";
    else fetch("/api/ai/quota").then(r => r.json()).then(q => { if (q.left != null) sub.textContent = `${q.left} question${q.left > 1 ? "s" : ""} restante${q.left > 1 ? "s" : ""} aujourd'hui`; }).catch(() => {});
    body.innerHTML = `
      <div class="dk-log" id="dk-log" aria-live="polite"></div>
      <div class="dk-quick" id="dk-quick"></div>
      <form class="dk-form" id="dk-form">
        <textarea id="dk-q" rows="2" maxlength="2500" placeholder="Ta question… (ex : pourquoi Δ < 0 veut dire aucune racine ?)"></textarea>
        <button class="btn" type="submit" aria-label="Envoyer">➤</button>
      </form>
      <p class="dk-note">L'IA peut se tromper : vérifie avec le cours. Elle ne donne jamais la réponse du défi du jour.</p>`;
    if (!chat.length) bubble("bot", md(`Salut ${me.user.name} ! Je suis ton prof de maths. Pose-moi une question sur le cours ou colle l'énoncé d'un exercice où tu bloques.`));
    else chat.forEach(m => bubble(m.role === "user" ? "me" : "bot", md(m.content)));
    quick();
    window.addEventListener("hashchange", quick);
    const f = document.getElementById("dk-form"), q = document.getElementById("dk-q");
    q.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
    f.addEventListener("submit", e => { e.preventDefault(); send(q.value); });
  }
  function quick() {
    const el = document.getElementById("dk-quick"); if (!el) return;
    if (chat.length >= 2) { el.innerHTML = ""; return; } // la conversation prend la place
    const c = context();
    const items = c.label ? [`Explique-moi « ${c.label} » simplement`, "Donne-moi un exercice du même type", "Quels pièges éviter au contrôle ?"]
      : ["Comment réviser un chapitre en une journée ?", "Explique-moi le discriminant", "Fais-moi réciter les formules de dérivation"];
    el.innerHTML = items.map(t => `<button type="button" data-q="${esc(t)}">${esc(t)}</button>`).join("");
    el.onclick = e => { const b = e.target.closest("[data-q]"); if (b) send(b.dataset.q); };
  }
  let busy = false;
  async function send(text) {
    text = String(text || "").trim(); if (!text || busy) return;
    busy = true; const q = document.getElementById("dk-q"); if (q) q.value = "";
    chat.push({ role: "user", content: text }); bubble("me", md(text));
    const wait = bubble("bot wait", "<span class=\"dk-dots\"><i></i><i></i><i></i></span>");
    try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: chat, context: context().text }) });
      const d = await r.json().catch(() => ({}));
      wait.remove();
      if (r.ok) {
        chat.push({ role: "assistant", content: d.text }); bubble("bot", md(d.text)); quick();
        if (d.left != null) document.getElementById("dk-ai-sub").textContent = `${d.left} question${d.left > 1 ? "s" : ""} restante${d.left > 1 ? "s" : ""} aujourd'hui`;
      } else {
        chat.pop();
        const msg = { quota: `Tu as utilisé tes ${d.limit || ""} questions du jour. Reviens demain, ou continue avec les leçons et l'entraînement !`, off: "Le Prof IA n'est pas activé pour le moment.", "non connecté": "Ta session a expiré : reconnecte-toi." }[d.error] || "Je n'ai pas pu répondre. Réessaie dans un instant.";
        bubble("bot err", md(msg));
      }
    } catch (e) { wait.remove(); chat.pop(); bubble("bot err", md("Connexion impossible. Vérifie ton réseau et réessaie.")); }
    busy = false;
  }

  /* ---------------- Musique (lecteur Spotify intégré) ---------------- */
  const LISTS = [
    { n: "Lofi beats", id: "playlist/37i9dQZF1DWWQRwui0ExPn" },
    { n: "Deep Focus", id: "playlist/37i9dQZF1DWZeKCadgRdKQ" },
    { n: "Peaceful Piano", id: "playlist/37i9dQZF1DX4sWSpwq3LiO" },
    { n: "Brain Food", id: "playlist/37i9dQZF1DWXLeA8Omikj7" }
  ];
  const parseSpotify = u => { const m = /open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(?:embed\/)?(playlist|album|track|artist|episode|show)\/([A-Za-z0-9]{22})/.exec(String(u)) || /^spotify:(playlist|album|track|artist|episode|show):([A-Za-z0-9]{22})$/.exec(String(u).trim()); return m ? m[1] + "/" + m[2] : null; };
  let musicDone = false;
  function renderMusic() {
    if (musicDone) return; musicDone = true;
    const body = document.getElementById("dk-mu-body"), cur = store.get("spotify", LISTS[0].id), mine = store.get("spotify-mine", null);
    const chips = [...LISTS, ...(mine ? [{ n: "Ma playlist", id: mine }] : [])];
    body.innerHTML = `
      <div class="dk-chips">${chips.map(l => `<button type="button" data-sp="${l.id}" class="${l.id === cur ? "on" : ""}">${esc(l.n)}</button>`).join("")}</div>
      <iframe id="dk-sp" title="Lecteur Spotify" src="https://open.spotify.com/embed/${cur}?utm_source=generator&theme=0" width="100%" height="232" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      <form class="dk-form dk-own" id="dk-own"><input id="dk-url" placeholder="Colle le lien d'une playlist Spotify" aria-label="Lien Spotify"><button class="btn" type="submit">OK</button></form>
      <p class="dk-note">Connecte-toi à Spotify dans ce navigateur pour écouter les titres en entier (sinon : extraits de 30 s). La musique continue pendant que tu changes de leçon.</p>`;
    const play = id => { document.getElementById("dk-sp").src = `https://open.spotify.com/embed/${id}?utm_source=generator&theme=0`; store.set("spotify", id); body.querySelectorAll("[data-sp]").forEach(b => b.classList.toggle("on", b.dataset.sp === id)); };
    body.querySelector(".dk-chips").addEventListener("click", e => { const b = e.target.closest("[data-sp]"); if (b) play(b.dataset.sp); });
    document.getElementById("dk-own").addEventListener("submit", e => {
      e.preventDefault(); const inp = document.getElementById("dk-url"), id = parseSpotify(inp.value);
      if (!id) { inp.value = ""; inp.placeholder = "Lien non reconnu : copie le lien de partage Spotify"; return; }
      store.set("spotify-mine", id); musicDone = false; store.set("spotify", id); renderMusic(); musicDone = true;
    });
  }
})();
