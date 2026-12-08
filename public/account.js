/* Masterclass 1re — compte Discord : connexion, sauvegarde en ligne de la progression, profil, classement.
   Ne fait rien si le site est ouvert sans le serveur (fichier local, page Claude…). */
(function () {
  const DISCORD = '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.7 19.7 0 0 0 6 3l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.6 19.6 0 0 0 6-3c.5-5.1-.8-9.6-3.6-13.6ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>';
  const css = `
  .acct{position:relative;margin-left:auto}
  .dbtn{display:inline-flex;align-items:center;gap:8px;background:#5865f2;color:#fff;border:0;border-radius:10px;padding:8px 13px;font:600 14px Lexend,system-ui,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap}
  .dbtn:hover{background:#4752c4}.dbtn.big{padding:12px 18px;font-size:16px;border-radius:12px}
  .chip{display:flex;align-items:center;gap:8px;background:var(--paper);border:1px solid var(--line);border-radius:999px;padding:3px 10px 3px 3px;cursor:pointer;font:600 13px Lexend,system-ui,sans-serif;color:var(--ink)}
  .chip img{width:30px;height:30px;border-radius:50%}.chip small{display:block;font:500 11px system-ui;color:var(--mute)}
  .menu{position:absolute;right:0;top:calc(100% + 6px);background:var(--paper);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.15);min-width:230px;padding:6px;z-index:50}
  .menu a,.menu button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 11px;border-radius:8px;background:none;border:0;color:var(--ink);font:500 14px system-ui;text-decoration:none;cursor:pointer}
  .menu a:hover,.menu button:hover{background:var(--paper2)}
  .sync{font-size:11px;color:var(--mute);padding:4px 11px 6px}
  .lvl{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.lvl img{width:76px;height:76px;border-radius:50%;border:3px solid var(--c)}
  .lvbar{height:12px;border-radius:99px;background:var(--paper2);overflow:hidden;margin:8px 0 4px}.lvbar i{display:block;height:100%;background:var(--c);border-radius:99px}
  .ladder{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.ladder span{font-size:12px;padding:4px 9px;border-radius:99px;background:var(--paper2);color:var(--mute)}.ladder span.on{background:var(--c);color:#fff}
  .lb{width:100%;border-collapse:collapse}.lb td,.lb th{padding:9px 8px;border-bottom:1px solid var(--line);text-align:left;font-size:14px}.lb th{font:600 12px Lexend,sans-serif;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
  .lb img{width:28px;height:28px;border-radius:50%;vertical-align:middle;margin-right:8px}.lb tr.me td{background:var(--cs)}.lb .r{font:700 15px Lexend,sans-serif;width:44px}
  .flash{padding:12px 14px;border-radius:12px;margin-bottom:14px;font-weight:500}.flash.ok{background:color-mix(in srgb,var(--green) 15%,var(--paper));}.flash.ko{background:color-mix(in srgb,var(--red) 15%,var(--paper))}
  .chaps{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.chaps a{display:block;padding:10px 12px;border-radius:10px;background:var(--paper2);color:var(--ink);text-decoration:none;font-size:14px}.chaps .lvbar{height:7px;margin:6px 0 0}
  @media(max-width:640px){.chip span{display:none}.dbtn .t{display:none}}`;

  let ME = null, CONF = null, FLASH = null, pushT = null, syncing = false, lastSync = null;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const api = (u, o) => fetch(u, { credentials: "same-origin", ...o, headers: { "Content-Type": "application/json", ...(o && o.headers) } });

  // message de retour après la connexion (#compte?ok, #compte?erreur=…)
  const h = location.hash;
  if (/^#compte\?/.test(h)) {
    const q = new URLSearchParams(h.split("?")[1]);
    FLASH = q.has("erreur") ? { ko: true, t: q.get("erreur") } : q.has("bienvenue") ? { t: "Compte lié ! Tu as rejoint le serveur Discord de la Masterclass 🎉 Ta progression est maintenant sauvegardée." } : { t: "Connecté ! Ta progression est synchronisée avec ton compte." };
    history.replaceState(null, "", location.pathname + "#compte");
  }

  /* ---------- routes ajoutées au site ---------- */
  window.EXTRA = {
    compte: () => viewAccount(),
    classement: () => viewBoard()
  };

  function flashHTML() { if (!FLASH) return ""; const f = FLASH; FLASH = null; return `<div class="flash ${f.ko ? "ko" : "ok"}">${esc(f.t)}</div>`; }

  function viewAccount() {
    const A = window.APP;
    if (!CONF) return A.mount(`<div class="stack"><div class="card"><h1>Compte</h1><p>La connexion avec Discord n'est disponible que sur la version en ligne du site.</p></div></div>`, "second");
    if (!ME) return A.mount(`<div class="stack">${flashHTML()}<div class="card" style="text-align:center;padding:36px 22px">
      <span class="hand">Ton compte</span><h1 style="margin:.2em 0">Connecte-toi avec Discord</h1>
      <p style="max-width:560px;margin:10px auto 20px">Ta progression (étoiles, XP, erreurs, DS…) est sauvegardée sur ton compte et te suit sur tous tes appareils. Tu rejoins automatiquement le serveur Discord de la Masterclass, avec ses défis du jour, ses rôles de niveau et son classement.</p>
      <a class="dbtn big" href="/auth/login">${DISCORD} Se connecter avec Discord</a>
      <p class="small" style="margin-top:16px">On ne lit que ton pseudo et ton avatar. Rien n'est publié à ta place.</p></div></div>`, "second");
    const m = ME, L = m.level, s = m.stats;
    const lv = (m.levels || []).map((x, i) => `<span class="${i <= L.i ? "on" : ""}">${x.emoji} ${esc(x.name)}</span>`).join("");
    const chaps = s.chapters.map(c => `<a href="#c-${c.id}" style="${A.cvar(c.id)}"><b>${esc(c.title)}</b> · ${c.pct} %<div class="lvbar"><i style="width:${c.pct}%"></i></div></a>`).join("");
    A.mount(`<div class="stack">${flashHTML()}
      <div class="card"><div class="lvl"><img src="${esc(m.user.avatar)}" alt=""><div style="flex:1;min-width:220px">
        <span class="hand">Niveau ${L.i + 1}</span><h1 style="margin:0">${L.emoji} ${esc(L.name)} <small style="font-size:.5em;color:var(--mute)">· ${esc(m.user.name)}${m.user.owner ? " · 👑 Créateur" : ""}</small></h1>
        <div class="lvbar"><i style="width:${Math.round(L.frac * 100)}%"></i></div>
        <p class="small">${m.total} XP${L.next ? ` · encore <b>${L.toNext} XP</b> pour ${L.next.emoji} ${esc(L.next.name)}` : " · niveau maximum 👑"}</p></div></div>
        <div class="ladder">${lv}</div></div>
      <div class="kpis" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px">
        ${kpi("Programme", s.pct + " %")}${kpi("Leçons maîtrisées", s.done + "/" + s.n)}${kpi("Série", s.streak + " j 🔥")}${kpi("Classement", m.rank ? "#" + m.rank.rank + " / " + m.rank.of : "—")}
        ${kpi("XP du site", m.siteXp)}${kpi("XP Discord", m.discord.xp)}${kpi("Exos Discord justes", m.discord.ok + "/" + m.discord.n)}${kpi("Examen blanc", s.examBest != null ? s.examBest + "/20" : "—")}
      </div>
      <div class="card"><h2 style="margin-top:0">Par chapitre</h2><div class="chaps">${chaps}</div></div>
      <div class="card"><h2 style="margin-top:0">Sur Discord</h2>
        <p>${m.user.inGuild ? "Tu es sur le serveur de la Masterclass." : "Tu n'es pas encore sur le serveur."} Commandes du bot : <code>/defi</code> (défi du jour, +40 XP), <code>/exercice</code>, <code>/profil</code>, <code>/classement</code>. Ton rôle de niveau se met à jour tout seul.</p>
        <div class="row">${CONF.invite ? `<a class="dbtn" href="${esc(CONF.invite)}" target="_blank" rel="noopener">${DISCORD} Ouvrir le serveur</a>` : ""}<a class="btn s" href="#classement">Voir le classement</a><button class="btn s" data-act="logout">Se déconnecter</button></div></div>
    </div>`, "second");
    document.querySelector("[data-act=logout]").onclick = logout;
  }
  const kpi = (l, v) => `<div class="card" style="padding:14px"><div class="small">${esc(l)}</div><div style="font:700 22px Lexend,sans-serif">${esc(v)}</div></div>`;

  async function viewBoard() {
    const A = window.APP;
    A.mount(`<div class="stack"><div class="card"><span class="hand">Classement</span><h1 style="margin:.1em 0 .4em">🏆 Les meilleurs élèves</h1><div id="lbx"><p class="small">Chargement…</p></div></div></div>`, "second");
    if (!CONF) { $("#lbx").innerHTML = "<p>Le classement n'est disponible que sur la version en ligne du site.</p>"; return; }
    try {
      const d = await (await api("/api/leaderboard")).json(); const box = $("#lbx"); if (!box) return;
      box.innerHTML = d.rows.length ? `<table class="lb"><thead><tr><th>#</th><th>Élève</th><th>Niveau</th><th>XP</th><th>Programme</th><th>Série</th></tr></thead><tbody>${d.rows.map((r, i) => `<tr class="${r.id === d.me ? "me" : ""}"><td class="r">${["🥇", "🥈", "🥉"][i] || i + 1}</td><td><img src="${esc(r.avatar)}" alt="">${esc(r.name)}</td><td>${r.level.emoji} ${esc(r.level.name)}</td><td><b>${r.total}</b></td><td>${r.pct} %</td><td>${r.streak} j</td></tr>`).join("")}</tbody></table>`
        : `<p>Personne pour l'instant. Connecte-toi pour être le premier !</p>`;
      if (!ME) box.insertAdjacentHTML("beforeend", `<p style="margin-top:16px"><a class="dbtn" href="/auth/login">${DISCORD} Se connecter pour apparaître ici</a></p>`);
    } catch (e) { $("#lbx").innerHTML = "<p>Impossible de charger le classement.</p>"; }
  }

  /* ---------- en-tête ---------- */
  function header() {
    let box = $("#acct"); if (!box) { box = document.createElement("div"); box.id = "acct"; box.className = "acct"; $(".hd").appendChild(box); }
    if (!ME) { box.innerHTML = `<a class="dbtn" href="/auth/login">${DISCORD}<span class="t">Se connecter</span></a>`; return; }
    box.innerHTML = `<button class="chip" id="chip" aria-haspopup="true" aria-expanded="false"><img src="${esc(ME.user.avatar)}" alt=""><span>${esc(ME.user.name)}${ME.user.owner ? " 👑" : ""}<small>${ME.level.emoji} ${esc(ME.level.name)} · ${ME.total} XP</small></span></button>
      <div class="menu" id="amenu" hidden><a href="#compte">👤 Mon profil</a>${ME.user.owner ? '<a href="/moi/second-degre">📘 Mon cours : second degré</a>' : ""}<a href="#classement">🏆 Classement</a>${CONF.invite ? `<a href="${esc(CONF.invite)}" target="_blank" rel="noopener">💬 Serveur Discord</a>` : ""}<button id="alog">🚪 Se déconnecter</button><div class="sync" id="async">${syncText()}</div></div>`;
    const chip = $("#chip"), menu = $("#amenu");
    chip.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; chip.setAttribute("aria-expanded", String(!menu.hidden)); };
    menu.onclick = e => { if (e.target.closest("a")) menu.hidden = true; };
    $("#alog").onclick = logout;
  }
  document.addEventListener("click", e => { const m = $("#amenu"); if (m && !e.target.closest("#acct")) m.hidden = true; });
  const syncText = () => syncing ? "Sauvegarde…" : lastSync ? "✔ Sauvegardé sur ton compte à " + lastSync.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
  const showSync = () => { const s = $("#async"); if (s) s.textContent = syncText(); };

  async function logout() { await api("/auth/logout", { method: "POST" }).catch(() => {}); ME = null; header(); footer(); location.hash = "#home"; }
  function footer() { const f = document.querySelector("footer"); if (!f) return; f.dataset.base = f.dataset.base || f.textContent.replace(/Ta progression reste dans ce navigateur\.?/, "").trim(); f.textContent = f.dataset.base + (ME ? " Ta progression est sauvegardée sur ton compte Discord." : " Connecte-toi avec Discord pour sauvegarder ta progression en ligne."); }

  /* ---------- synchronisation ---------- */
  async function refreshMe() { const r = await api("/api/me"); const d = r.ok ? await r.json() : null; ME = d && d.user ? d : null; }
  async function push(first) {
    if (!ME || !window.APP) return;
    syncing = true; showSync();
    try {
      const r = await api("/api/progress", { method: "POST", body: JSON.stringify({ state: window.APP.get(), first: !!first }) });
      if (r.status === 401) { ME = null; header(); return; }
      const d = await r.json();
      if (first) window.APP.set(d.state); // fusion avec ce qui était déjà sauvegardé
      const lv = ME.level.i; ME.total = d.total; ME.level = d.level;
      lastSync = new Date();
      if (d.level.i > lv) toast(`⬆️ Niveau ${d.level.i + 1} : ${d.level.emoji} ${d.level.name} !`);
      header();
    } catch (e) { /* hors ligne : on réessaiera à la prochaine sauvegarde */ }
    finally { syncing = false; showSync(); }
  }
  window.APP_HOOK = { saved() { if (!ME) return; clearTimeout(pushT); pushT = setTimeout(() => push(false), 1500); } };
  window.addEventListener("beforeunload", () => { if (ME && pushT) { clearTimeout(pushT); navigator.sendBeacon && navigator.sendBeacon("/api/progress", new Blob([JSON.stringify({ state: window.APP.get() })], { type: "application/json" })); } });

  function toast(t) { const d = document.createElement("div"); d.textContent = t; d.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1e293b;color:#fff;padding:12px 18px;border-radius:12px;font:600 15px Lexend,sans-serif;z-index:99;box-shadow:0 10px 30px rgba(0,0,0,.25)"; document.body.appendChild(d); setTimeout(() => d.remove(), 3500); }

  /* ---------- démarrage ---------- */
  async function init() {
    try { const r = await fetch("/api/config", { credentials: "same-origin" }); if (!r.ok) return; CONF = await r.json(); if (!CONF.discord) { CONF = null; return; } }
    catch (e) { return; } // pas de serveur : le site marche comme avant, sans compte
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    await refreshMe().catch(() => {});
    header(); footer();
    if (ME) { await push(true); await refreshMe().catch(() => {}); header(); }
    const hh = location.hash.slice(1); if (hh === "compte" || hh === "classement") window.APP.route();
    setInterval(() => { if (ME && document.visibilityState === "visible") refreshMe().then(header).catch(() => {}); }, 120000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
