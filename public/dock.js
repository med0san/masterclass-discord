/* Dock flottant : 🤖 Prof IA (Claude) et 🎧 Musique (Spotify). */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem("mc-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("mc-" + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } } };
  let me = null, cfg = {};
  Promise.all([fetch("/api/me").then(r => r.json()).catch(() => ({})), fetch("/api/config").then(r => r.json()).catch(() => ({}))])
    .then(([m, c]) => { me = m && m.user ? m : null; cfg = c || {}; status = cfg.ai || null; renderAi(); if (me && me.user.owner) document.body.classList.add("is-owner"); });

  const dock = document.createElement("div");
  dock.className = "dock";
  dock.innerHTML = `
    <section class="dk-panel" id="dk-ai" hidden aria-label="Prof IA">
      <header><b>🤖 Prof IA</b><span class="dk-sub" id="dk-ai-sub"></span><button class="dk-x" id="dk-list" title="Mes conversations (site et Discord)" aria-label="Mes conversations">📂</button><button class="dk-x" id="dk-new" title="Nouvelle conversation" aria-label="Nouvelle conversation">➕</button><button class="dk-x" data-close aria-label="Fermer">✕</button></header>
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
  /* La conversation est gardée sur le serveur : la même sur le site et sur Discord (« 📂 Mes conversations ») */
  const chat = []; // { role, content, images?, src?, img? }
  let convId = (() => { try { return localStorage.getItem("mc-conv") || null; } catch (e) { return null; } })();
  let convMeta = null; // { title, discord, dm }
  function persist() { try { if (convId) localStorage.setItem("mc-conv", convId); else localStorage.removeItem("mc-conv"); } catch (e) { /* stockage indisponible */ } }
  async function loadConv(id) {
    const r = await fetch("/api/convs/" + encodeURIComponent(id)).catch(() => null);
    if (!r || !r.ok) { if (r && r.status === 404 && id === convId) { convId = null; persist(); } return false; }
    const c = await r.json();
    convId = c.id; convMeta = { title: c.title, discord: c.discord, dm: c.dm, n: c.msgs.length }; persist();
    chat.length = 0; c.msgs.forEach(m => chat.push(m));
    return true;
  }
  let pending = []; // photos jointes au prochain message (base64 JPEG)
  function context() {
    const h = location.hash.slice(1), CHs = window.CH || {};
    const m = /^c-([a-z]+)(?:-(\d+|lab|gym|fiche|ds))?$/.exec(h);
    if (!m || !CHs[m[1]]) return { label: "", text: "" };
    const ch = CHs[m[1]], part = m[2];
    if (/^\d+$/.test(part || "")) { const l = ch.lessons[+part - 1]; return { label: l ? l.t : ch.title, text: `chapitre « ${ch.title} », leçon ${part} « ${l ? l.t : ""} »` }; }
    const names = { lab: "labo interactif", gym: "entraînement", fiche: "fiche de révision", ds: "DS blanc" };
    return { label: ch.title, text: `chapitre « ${ch.title} »${part ? ", " + names[part] : ""}` };
  }

  /* --- graphiques exacts : ```graphe … ``` → courbes tracées par le site --- */
  function compile(src) { // expression en x → fonction (sans eval)
    const s = String(src).toLowerCase().replace(/−|–/g, "-").replace(/×|·/g, "*").replace(/÷/g, "/").replace(/,/g, ".").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\*\*/g, "^").replace(/\s+/g, "");
    let i = 0;
    const F = { sqrt: Math.sqrt, exp: Math.exp, ln: Math.log, log: Math.log, cos: Math.cos, sin: Math.sin, tan: Math.tan, abs: Math.abs };
    function expr() { let f = term(); for (;;) { const c = s[i]; if (c === "+") { i++; const a = f, b = term(); f = x => a(x) + b(x); } else if (c === "-") { i++; const a = f, b = term(); f = x => a(x) - b(x); } else return f; } }
    function term() { let f = unary(); for (;;) { const c = s[i];
      if (c === "*") { i++; const a = f, b = unary(); f = x => a(x) * b(x); }
      else if (c === "/") { i++; const a = f, b = unary(); f = x => a(x) / b(x); }
      else if (c !== undefined && /[0-9a-z.(]/.test(c)) { const a = f, b = unary(); f = x => a(x) * b(x); }
      else return f; } }
    function unary() { if (s[i] === "-") { i++; const a = unary(); return x => -a(x); } if (s[i] === "+") { i++; return unary(); } return power(); }
    function power() { const b = atom(); if (s[i] === "^") { i++; const e = unary(); return x => Math.pow(b(x), e(x)); } return b; }
    function atom() {
      const c = s[i];
      if (c === "(") { i++; const e = expr(); if (s[i] !== ")") throw 0; i++; return e; }
      if (/[0-9.]/.test(c || "")) { let n = ""; while (/[0-9.]/.test(s[i] || "")) n += s[i++]; const v = parseFloat(n); if (!isFinite(v)) throw 0; return () => v; }
      for (const name of Object.keys(F)) if (s.startsWith(name, i)) { i += name.length; const a = atom(); return x => F[name](a(x)); }
      if (s.startsWith("pi", i)) { i += 2; return () => Math.PI; }
      if (c === "e" && !/[a-z]/.test(s[i + 1] || "")) { i++; return () => Math.E; }
      if (c === "x") { i++; return x => x; }
      throw 0;
    }
    const f = expr(); if (i < s.length) throw 0; return f;
  }
  function graphSVG(block) {
    const curves = [], cols = ["var(--blue)", "var(--red)", "var(--green)"];
    let x0 = -5, x1 = 5, yr = null;
    for (const raw of block.split(/\n/)) {
      const l = raw.trim(); if (!l) continue;
      let m = /^x\s*[:∈]\s*\[?\s*(-?[\d.,]+)\s*[;,]\s*(-?[\d.,]+)\s*\]?$/i.exec(l);
      if (m) { const a = +m[1].replace(",", "."), b = +m[2].replace(",", "."); if (b > a) { x0 = a; x1 = b; } continue; }
      m = /^y\s*[:∈]\s*\[?\s*(-?[\d.,]+)\s*[;,]\s*(-?[\d.,]+)\s*\]?$/i.exec(l);
      if (m) { const a = +m[1].replace(",", "."), b = +m[2].replace(",", "."); if (b > a) yr = [a, b]; continue; }
      m = /^(?:[a-z](?:\(x\))?|y)\s*=\s*(.+)$/i.exec(l);
      if (m && curves.length < 3) { try { const f = compile(m[1]); f(0.5); curves.push({ f, label: l.replace(/\s+/g, " ") }); } catch (e) { /* courbe illisible */ } }
    }
    if (!curves.length || !window.M || !M.Plot) return "";
    if (!yr) { // fenêtre verticale : on ignore les valeurs extrêmes
      const ys = []; for (const c of curves) for (let k = 0; k <= 200; k++) { const y = c.f(x0 + (x1 - x0) * k / 200); if (isFinite(y)) ys.push(y); }
      ys.sort((a, b) => a - b);
      let lo = ys.length ? ys[Math.floor(ys.length * 0.03)] : -5, hi = ys.length ? ys[Math.ceil(ys.length * 0.97) - 1] : 5;
      if (hi - lo < 1e-6) { lo -= 1; hi += 1; } const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
      if (lo > 0 && lo < (hi - lo) * 0.4) lo = -(hi - lo) * 0.06; if (hi < 0 && -hi < (hi - lo) * 0.4) hi = (hi - lo) * 0.06;
      yr = [lo, hi];
    }
    const P = M.Plot({ x0, x1, y0: yr[0], y1: yr[1], W: 600, H: 400 }).grid().axes();
    curves.forEach((c, k) => P.fn(c.f, { c: cols[k] }));
    const legend = curves.map((c, k) => `<span><i style="background:${cols[k]}"></i>${esc(c.label)}</span>`).join("");
    return `<figure class="dk-graph"><svg viewBox="0 0 600 400" role="img" aria-label="Graphique : ${esc(curves.map(c => c.label).join(", "))}">${P.s}</svg><figcaption>${legend}</figcaption></figure>`;
  }
  function md(t) { // mini-markdown sûr → HTML (les formules sont rendues ensuite par KaTeX)
    const graphs = [];
    t = String(t).replace(/<think>[\s\S]*?<\/think>/g, "").replace(/```graphe?\s*\n([\s\S]*?)```/gi, (a, b) => { graphs.push(graphSVG(b)); return `\u0000G${graphs.length - 1}\u0000`; });
    const blocks = esc(t).split(/\n{2,}/).map(b => {
      if (/^\s*([-*•]|\d+[.)])\s/.test(b)) return "<ul>" + b.split(/\n/).map(li => `<li>${li.replace(/^\s*([-*•]|\d+[.)])\s+/, "")}</li>`).join("") + "</ul>";
      return "<p>" + b.replace(/\n/g, "<br>") + "</p>";
    }).join("");
    return blocks.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>").replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/<p>\u0000G(\d+)\u0000<\/p>|\u0000G(\d+)\u0000/g, (a, k1, k2) => graphs[+(k1 || k2)] || "");
  }
  function bubble(role, html, imgs, raw) {
    const log = document.getElementById("dk-log"); if (!log) return null;
    const d = document.createElement("div"); d.className = "dk-msg " + role;
    d.innerHTML = (imgs && imgs.length ? `<div class="dk-imgs">${imgs.map(b => `<img alt="Photo envoyée" src="data:image/jpeg;base64,${b}">`).join("")}</div>` : "") + html
      + (raw && role === "bot" ? `<button type="button" class="dk-say" title="Écouter la réponse" aria-label="Écouter la réponse">🔊</button>` : "");
    if (raw && role === "bot") d.querySelector(".dk-say").addEventListener("click", e => { const b = e.currentTarget; if (b.classList.contains("on")) stopSpeaking(); else say(raw, null, b); });
    log.appendChild(d);
    if (window.M && M.math) M.math(d);
    log.scrollTop = log.scrollHeight; setTimeout(() => { log.scrollTop = log.scrollHeight; }, 60); return d;
  }

  /* --- voix : dictée + lecture à voix haute (fonctions intégrées au navigateur) --- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canSpeak = "speechSynthesis" in window;
  let rec = null, listening = false, talk = false; // talk = mode conversation
  let deep = false; // réflexion approfondie (modèle plus lent, plus fiable)
  /* LaTeX → français parlé (« x au carré », « racine carrée de », « … sur … ») */
  function texToSpeech(src) {
    const s = String(src); let i = 0;
    const WORDS = { pi: "pi", Delta: "delta", delta: "delta", alpha: "alpha", beta: "bêta", theta: "thêta", lambda: "lambda", mu: "mu", sigma: "sigma", Omega: "oméga", omega: "oméga", varphi: "phi", phi: "phi",
      times: " fois ", cdot: " scalaire ", div: " divisé par ", pm: " plus ou moins ", mp: " moins ou plus ", le: " inférieur ou égal à ", leq: " inférieur ou égal à ", leqslant: " inférieur ou égal à ",
      ge: " supérieur ou égal à ", geq: " supérieur ou égal à ", geqslant: " supérieur ou égal à ", neq: " différent de ", ne: " différent de ", approx: " environ ", infty: " l'infini ",
      in: " appartient à ", notin: " n'appartient pas à ", cap: " inter ", cup: " union ", to: " tend vers ", mapsto: " donne ", Rightarrow: " donc ", iff: " équivaut à ", Leftrightarrow: " équivaut à ",
      ln: " logarithme de ", cos: " cosinus ", sin: " sinus ", tan: " tangente ", exp: " exponentielle ", lim: " limite ", emptyset: " l'ensemble vide ", forall: " pour tout ", exists: " il existe ",
      ldots: "…", dots: "…", quad: ", ", qquad: ", " };
    function group() { // {…} ou un seul élément
      while (s[i] === " ") i++;
      if (s[i] === "{") { i++; const out = seq("}"); i++; return out; }
      return atom();
    }
    function atom() {
      const c = s[i];
      if (c === undefined) return "";
      if (c === "\\") {
        const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length; const cmd = m[1];
        if (/^[dt]?frac$/.test(cmd)) { const a = group(), b = group(); const simple = x => !/\s(plus|moins|fois|sur)\s/.test(" " + x.trim().replace(/^moins /, "") + " "); return simple(a) && simple(b) ? ` ${a} sur ${b} ` : ` le quotient de ${a} par ${b} `; }
        if (cmd === "sqrt") { if (s[i] === "[") { const j = s.indexOf("]", i); i = j + 1; } return ` racine carrée de ${group()} `; }
        if (cmd === "vec") return ` vecteur ${group()} `;
        if (cmd === "overline" || cmd === "bar") return ` ${group()} barre `;
        if (cmd === "mathbb") { const g = group(); return g.trim() === "R" ? " R " : ` ${g} `; }
        if (/^(text|mathrm|mathbf|operatorname|textbf|boldsymbol)$/.test(cmd)) return group();
        if (/^(left|right|displaystyle|big|Big|bigl|bigr|,|;|!|:)$/.test(cmd)) return " ";
        if (cmd === "{" || cmd === "}") return " ";
        return WORDS[cmd] !== undefined ? WORDS[cmd] : " ";
      }
      i++;
      if (c === "{") { const out = seq("}"); i++; return out; }
      if (c === "^") {
        const e = group().trim();
        if (e === "2") return " au carré "; if (e === "3") return " au cube ";
        if (e === "{,}" || !e) return "";
        return ` puissance ${e} `;
      }
      if (c === "_") return ` ${group()} `;
      const SYM = { "=": " égale ", "<": " inférieur à ", ">": " supérieur à ", "+": " plus ", "-": " moins ", "−": " moins ", "×": " fois ", "%": " pourcent ", "'": " prime ", ";": " , ", "|": " ", "&": " ", "~": " " };
      if (SYM[c] !== undefined) return SYM[c];
      if (c === ",") return ",";
      return c;
    }
    function seq(stop) { let out = ""; while (i < s.length && s[i] !== stop) { if (s.slice(i, i + 3) === "{,}") { out += ","; i += 3; continue; } out += atom(); } return out; }
    try { return seq(undefined).replace(/(\d) ,(\d)/g, "$1,$2").replace(/([A-Za-z]|prime)\s*\(([^()]*)\)/g, "$1 de $2").replace(/[()]/g, " ").replace(/\s+/g, " ").trim(); } catch (e) { return src.replace(/[\\{}^_$]/g, " "); }
  }
  function speakable(t) {
    return String(t).replace(/```[\s\S]*?```/g, " Regarde le graphique. ")
      .replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (a, b, c) => " " + texToSpeech(b || c) + " ")
      .replace(/^\s*([-*•]|\d+[.)])\s+/gm, "").replace(/\*\*|__|[*_`#>]/g, "").replace(/([^.!?:;,\s])[ \t]*\n+/g, "$1.\n").replace(/\s+([,.;:!?])/g, "$1").replace(/\s+/g, " ").trim();
  }
  /* Voix : ElevenLabs si disponible (voix naturelle), sinon la voix du navigateur */
  let audio = null, speakId = 0;
  function stopSpeaking() {
    speakId++;
    if (audio) { const a = audio; audio = null; a.pause(); if (a.onended) a.onended(); }
    if (canSpeak) speechSynthesis.cancel();
    document.querySelectorAll(".dk-say.on").forEach(b => b.classList.remove("on"));
  }
  // Voix du navigateur, phrase par phrase (Chrome coupe les textes trop longs)
  function browserSay(text, done) {
    if (!canSpeak) { if (done) done(); return; }
    const vs = speechSynthesis.getVoices().filter(x => /^fr/i.test(x.lang));
    const v = vs.find(x => /natural|neural|online/i.test(x.name)) || vs.find(x => /google/i.test(x.name)) || vs.find(x => /fr-FR/i.test(x.lang)) || vs[0];
    const parts = chunks(text, 200, 200);
    parts.forEach((p, k) => {
      const u = new SpeechSynthesisUtterance(p); u.lang = "fr-FR"; u.rate = 1.02; if (v) u.voice = v;
      if (k === parts.length - 1) u.onend = u.onerror = () => { if (done) done(); };
      speechSynthesis.speak(u);
    });
  }
  // découpe en morceaux de phrases (le premier court, pour que la voix démarre vite)
  function chunks(text, first = 260, rest = 700) {
    const parts = text.match(/[^.!?…]+[.!?…]+["»)]?\s*|[^.!?…]+$/g) || [text];
    const out = []; let cur = "";
    for (const p of parts) {
      const lim = out.length ? rest : first;
      if (cur && (cur + p).length > lim) { out.push(cur.trim()); cur = ""; }
      cur += p;
      while (cur.length > 1400) { out.push(cur.slice(0, 1400)); cur = cur.slice(1400); }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  const fetchVoice = text => fetch("/api/tts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) })
    .then(r => r.ok ? r.blob() : null).catch(() => null);
  async function say(markdown, done, btn) {
    stopSpeaking(); const id = speakId; if (btn) btn.classList.add("on");
    const fin = () => { if (btn) btn.classList.remove("on"); if (id === speakId && done) done(); };
    const text = speakable(markdown);
    if (!text) return fin();
    const voice = status && status.voice !== undefined ? status.voice : (cfg.ai && cfg.ai.voice);
    if (!voice || !me) return browserSay(text, fin);
    const parts = chunks(text);
    let next = fetchVoice(parts[0]);
    for (let k = 0; k < parts.length; k++) {
      const blob = await next;
      if (id !== speakId) return;
      if (!blob) return browserSay(parts.slice(k).join(" "), fin); // ElevenLabs indisponible : la voix du navigateur prend le relais
      next = k + 1 < parts.length ? fetchVoice(parts[k + 1]) : null; // on prépare la suite pendant la lecture
      const url = URL.createObjectURL(blob);
      const ok = await new Promise(res => {
        audio = new Audio(url);
        audio.onended = () => res(true); audio.onerror = () => res(false);
        audio.play().catch(() => res(false));
      });
      URL.revokeObjectURL(url); audio = null;
      if (id !== speakId) return;
      if (!ok) return browserSay(parts.slice(k).join(" "), fin);
    }
    fin();
  }

  function listen() {
    if (!SR || listening) return;
    const q = document.getElementById("dk-q"); if (!q) return;
    rec = new SR(); rec.lang = "fr-FR"; rec.interimResults = true; rec.continuous = false;
    const base = q.value ? q.value.trim() + " " : "";
    let final = "";
    rec.onresult = e => { let inter = ""; for (const r of e.results) (r.isFinal ? (final = r[0].transcript) : (inter += r[0].transcript)); q.value = base + (final || inter); };
    rec.onend = () => { listening = false; micUI(); if (talk && final.trim()) send(q.value); };
    rec.onerror = e => { listening = false; micUI(); if (e.error === "not-allowed") { talk = false; micUI(); bubble("bot err", md("Je n'ai pas accès au micro : autorise-le dans la barre d'adresse du navigateur.")); } };
    listening = true; micUI(); rec.start();
  }
  function micUI() {
    const b = document.getElementById("dk-mic"), t = document.getElementById("dk-talk");
    if (b) { b.classList.toggle("on", listening); b.setAttribute("aria-pressed", listening); b.title = listening ? "Je t'écoute… (clique pour arrêter)" : "Dicter ma question"; }
    if (t) { t.classList.toggle("on", talk); t.setAttribute("aria-pressed", talk); t.textContent = talk ? "🗣️ Conversation orale : activée" : "🗣️ Conversation orale"; }
  }

  /* --- photos : réduites dans le navigateur avant l'envoi --- */
  function addPhoto(file) {
    if (!file || !/^image\//.test(file.type)) return;
    if (pending.length >= 2) { bubble("bot err", md("Deux photos maximum par message.")); return; }
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      pending.push(c.toDataURL("image/jpeg", 0.85).split(",")[1]); URL.revokeObjectURL(url); thumbs();
    };
    img.onerror = () => { URL.revokeObjectURL(url); bubble("bot err", md("Je n'arrive pas à lire cette image.")); };
    img.src = url;
  }
  function thumbs() {
    const el = document.getElementById("dk-att"); if (!el) return;
    el.innerHTML = pending.map((b, k) => `<span><img alt="Photo jointe ${k + 1}" src="data:image/jpeg;base64,${b}"><button type="button" data-rm="${k}" aria-label="Retirer la photo">✕</button></span>`).join("");
    el.hidden = !pending.length;
  }

  let status = null;
  function statusLine() {
    const sub = document.getElementById("dk-ai-sub"); if (!sub) return;
    const on = status && (status.local || status.claude);
    const left = status && status.left != null ? ` · ${status.left} question${status.left > 1 ? "s" : ""} restante${status.left > 1 ? "s" : ""}` : (me && me.user.owner ? " · 👑 illimité" : "");
    sub.innerHTML = `<i class="dk-dot ${on ? "on" : ""}"></i>${on ? "en ligne" : "hors ligne"}${left}`;
    const off = document.getElementById("dk-off"); if (off) off.hidden = !!on;
  }
  function refreshStatus() { if (!me) return; fetch("/api/ai/quota").then(r => r.json()).then(q => { status = q; statusLine(); }).catch(() => {}); }
  setInterval(() => { const p = document.getElementById("dk-ai"); if (p && !p.hidden) refreshStatus(); }, 30e3);

  function renderAi() {
    const body = document.getElementById("dk-ai-body");
    if (!me) {
      body.innerHTML = `<div class="dk-empty"><p>Le Prof IA t'explique le cours pas à pas, lit les photos de tes exercices, te répond à l'oral et trace les courbes.</p><p><a class="btn" href="/auth/login">Se connecter avec Discord</a></p><p class="small">La connexion évite les abus : chaque élève a un nombre de questions par jour.</p></div>`;
      return;
    }
    body.innerHTML = `
      <p class="dk-offline" id="dk-off" hidden>😴 Le Prof IA dort : l'ordinateur qui le fait tourner est éteint. Réessaie un peu plus tard !${me.user.owner ? "<br><small>👑 Allume ton PC : le Prof IA démarre tout seul.</small>" : ""}</p>
      <div class="dk-convs" id="dk-convs" hidden></div>
      <div class="dk-log" id="dk-log" aria-live="polite"></div>
      <div class="dk-quick" id="dk-quick"></div>
      <div class="dk-att" id="dk-att" hidden></div>
      <form class="dk-form" id="dk-form">
        <label class="dk-ico" title="Joindre une photo de l'énoncé ou de ton brouillon" aria-label="Joindre une photo">📷<input type="file" id="dk-file" accept="image/*" hidden></label>
        ${SR ? `<button type="button" class="dk-ico" id="dk-mic" aria-pressed="false" aria-label="Dicter ma question">🎤</button>` : ""}
        <textarea id="dk-q" rows="2" maxlength="2500" placeholder="Ta question… (ou une photo de l'exercice)"></textarea>
        <button class="btn" type="submit" aria-label="Envoyer">➤</button>
      </form>
      <div class="dk-row"><button type="button" class="dk-talk" id="dk-deep" aria-pressed="false" title="Pour les exercices difficiles : le prof prend plus de temps (jusqu'à 2 min) pour vérifier son raisonnement">🧠 Réflexion approfondie</button>${SR && canSpeak ? `<button type="button" class="dk-talk" id="dk-talk" aria-pressed="false">🗣️ Conversation orale</button>` : ""}</div>
      <div class="dk-row"><button type="button" class="dk-talk" id="dk-dc" hidden title="Ouvre cette conversation dans un fil privé sur le serveur Discord : tu peux continuer là-bas, sur ton téléphone">💬 Continuer sur Discord</button><span class="dk-note">L'IA peut se tromper : vérifie avec le cours. Jamais la réponse du défi du jour.</span></div>`;
    renderLog();
    if (convId && !chat.length) loadConv(convId).then(ok => { if (ok) renderLog(); });
    thumbs(); statusLine(); refreshStatus();
    window.addEventListener("hashchange", quick);
    const f = document.getElementById("dk-form"), q = document.getElementById("dk-q");
    q.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
    q.addEventListener("paste", e => { for (const it of e.clipboardData.items || []) if (it.type.startsWith("image/")) { addPhoto(it.getAsFile()); e.preventDefault(); } });
    f.addEventListener("submit", e => { e.preventDefault(); send(q.value); });
    document.getElementById("dk-file").addEventListener("change", e => { for (const file of e.target.files) addPhoto(file); e.target.value = ""; });
    document.getElementById("dk-att").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) { pending.splice(+b.dataset.rm, 1); thumbs(); } });
    const mic = document.getElementById("dk-mic"); if (mic) mic.addEventListener("click", () => { if (listening && rec) rec.stop(); else { stopSpeaking(); listen(); } });
    const dp = document.getElementById("dk-deep");
    dp.addEventListener("click", () => { deep = !deep; dp.classList.toggle("on", deep); dp.setAttribute("aria-pressed", deep); dp.textContent = deep ? "🧠 Réflexion approfondie : activée" : "🧠 Réflexion approfondie"; });
    const tk = document.getElementById("dk-talk"); if (tk) tk.addEventListener("click", () => { talk = !talk; micUI(); if (talk) listen(); else { if (rec) rec.abort(); stopSpeaking(); } });
    document.getElementById("dk-dc").addEventListener("click", toDiscord);
    const log = document.getElementById("dk-log");
    log.addEventListener("dragover", e => e.preventDefault());
    log.addEventListener("drop", e => { e.preventDefault(); for (const file of e.dataTransfer.files) addPhoto(file); });
  }
  function quick() {
    const el = document.getElementById("dk-quick"); if (!el) return;
    if (chat.length >= 2) { el.innerHTML = ""; return; } // la conversation prend la place
    const c = context();
    const items = c.label ? [`Explique-moi « ${c.label} » simplement`, "Donne-moi un exercice du même type", "Quels pièges éviter au contrôle ?"]
      : ["Comment réviser un chapitre en une journée ?", "Explique-moi le discriminant avec un graphique", "Fais-moi réciter les formules de dérivation"];
    el.innerHTML = items.map(t => `<button type="button" data-q="${esc(t)}">${esc(t)}</button>`).join("");
    el.onclick = e => { const b = e.target.closest("[data-q]"); if (b) send(b.dataset.q); };
  }
  let busy = false;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function send(text, opts = {}) {
    text = String(text || "").trim();
    if ((!text && !pending.length) || busy) return;
    if (!text) text = "Peux-tu m'aider avec cet exercice ?";
    busy = true; const q = document.getElementById("dk-q"); if (q) q.value = "";
    const imgs = pending; pending = []; thumbs();
    chat.push({ role: "user", content: text, images: imgs.length ? imgs : undefined, src: "site" }); bubble("me", md(text), imgs);
    const wait = bubble("bot wait", `<span class="dk-dots"><i></i><i></i><i></i></span> <span class="dk-wt">Le prof réfléchit…</span>`);
    const fail = msg => { wait.remove(); chat.pop(); bubble("bot err", md(msg)); };
    const ERR = { quota: "Tu as utilisé tes questions du jour. Reviens demain, ou continue avec les leçons et l'entraînement !", off: "😴 Le Prof IA dort : l'ordinateur qui le fait tourner est éteint. Réessaie plus tard !", timeout: "⌛ J'ai mis trop de temps à répondre (beaucoup de questions en même temps ?). Réessaie dans un instant.", "non connecté": "Ta session a expiré : reconnecte-toi.", bad: "Message refusé (trop long ou photo trop lourde)." };
    try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ async: true, deep, oral: talk, conv: convId, title: opts.title, text, images: imgs, context: context().text }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.conv && d.conv !== convId) { convId = d.conv; convMeta = convMeta && convMeta.id === d.conv ? convMeta : { id: d.conv }; persist(); }
      if (!r.ok) { fail(ERR[d.error] || "Je n'ai pas pu répondre. Réessaie dans un instant."); if (d.error === "off") refreshStatus(); busy = false; return; }
      for (let k = 0; k < 400; k++) { // jusqu'à ~5 minutes
        await sleep(k < 10 ? 700 : 1500);
        const j = await fetch("/api/ai/job/" + d.job).then(x => x.json()).catch(() => null);
        if (!j) continue;
        const wt = wait.querySelector(".dk-wt");
        if (wt) wt.textContent = (deep ? "Réflexion approfondie" : "Le prof réfléchit") + (j.waited > 8 ? ` (${j.waited} s)` : "") + "…";
        if (j.status === "done") {
          wait.remove(); chat.push({ role: "assistant", content: j.text, src: "site" }); const bb = bubble("bot", md(j.text), null, j.text); quick(); dcButton();
          if (status) { status.left = j.left; statusLine(); }
          if (talk) say(j.text, () => { if (talk) listen(); }, bb && bb.querySelector(".dk-say"));
          busy = false; return;
        }
        if (j.status === "error") { fail(ERR[j.error] || "Je n'ai pas pu répondre. Réessaie dans un instant."); refreshStatus(); busy = false; return; }
      }
      fail(ERR.timeout);
    } catch (e) { fail("Connexion impossible. Vérifie ton réseau et réessaie."); }
    busy = false;
  }

  /* --- plusieurs conversations : liste, reprise, suppression, passage sur Discord --- */
  const WELCOME = () => `Salut ${me.user.name} ! Je suis ton prof de maths. Pose-moi une question, envoie une **photo** de ton exercice 📷, ou parle-moi 🎤. Je peux aussi **tracer des courbes** : demande-moi par exemple « trace $x^2-4x+3$ ».\n\nTes conversations sont gardées 📂 et tu les retrouves aussi sur le serveur Discord.`;
  function renderLog() {
    const log = document.getElementById("dk-log"); if (!log) return;
    log.innerHTML = "";
    if (!chat.length) bubble("bot", md(WELCOME()));
    else chat.forEach(m => bubble(m.role === "user" ? "me" : "bot", md(m.content) + (m.img && !(m.images || []).length ? `<span class="dk-src">📷 photo jointe</span>` : "") + (m.src === "discord" ? `<span class="dk-src">💬 sur Discord</span>` : ""), m.images, m.role === "assistant" ? m.content : null));
    quick(); dcButton();
  }
  function dcButton() { const b = document.getElementById("dk-dc"); if (b) b.hidden = !(convId && chat.length && cfg.bot && cfg.bot.ready); }
  function newConversation() { if (busy) return; convId = null; convMeta = null; chat.length = 0; persist(); stopSpeaking(); showList(false); renderLog(); const q = document.getElementById("dk-q"); if (q) q.focus(); }
  async function openConversationById(id) { if (busy) return; stopSpeaking(); const ok = await loadConv(id); showList(false); if (ok) renderLog(); }
  function showList(on) {
    const L = document.getElementById("dk-convs"), log = document.getElementById("dk-log"); if (!L || !log) return;
    L.hidden = !on; log.hidden = on;
    ["dk-quick", "dk-form"].forEach(k => { const e = document.getElementById(k); if (e) e.style.display = on ? "none" : ""; });
    document.getElementById("dk-list").setAttribute("aria-pressed", on);
  }
  const ago = t => { const m = Math.round((Date.now() - t) / 60e3); return m < 1 ? "à l'instant" : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; };
  async function listConversations() {
    const L = document.getElementById("dk-convs"); if (!L) return;
    if (!L.hidden) return showList(false);
    showList(true); L.innerHTML = `<p class="dk-note">Chargement…</p>`;
    const d = await fetch("/api/convs").then(r => r.json()).catch(() => null);
    const list = (d && d.convs) || [];
    L.innerHTML = `<div class="dk-convh"><b>📂 Mes conversations</b><button type="button" class="dk-talk" data-new>➕ Nouvelle</button></div>` +
      (list.length ? list.map(c => `<div class="dk-conv${c.id === convId ? " on" : ""}"><button type="button" class="dk-convo" data-id="${esc(c.id)}"><span>${c.from === "discord" ? "💬" : "🌐"} ${esc(c.title)}</span><small>${c.n} message${c.n > 1 ? "s" : ""} · ${ago(c.u)}${c.discord ? " · aussi sur Discord" : ""}</small></button><button type="button" class="dk-x" data-del="${esc(c.id)}" title="Supprimer" aria-label="Supprimer la conversation">🗑️</button></div>`).join("")
        : `<p class="dk-note">Pas encore de conversation. Pose ta première question !</p>`) +
      `<p class="dk-note">Les conversations ouvertes sur Discord (fils privés du salon 🤖・prof-ia, messages privés au bot) apparaissent ici aussi.</p>`;
    L.onclick = async e => {
      const o = e.target.closest("[data-id]"), x = e.target.closest("[data-del]"), n = e.target.closest("[data-new]");
      if (n) return newConversation();
      if (o) return openConversationById(o.dataset.id);
      if (x && confirm("Supprimer cette conversation ? (elle disparaît aussi du site, pas des messages déjà envoyés sur Discord)")) {
        await fetch("/api/convs/" + x.dataset.del, { method: "DELETE" }).catch(() => {});
        if (x.dataset.del === convId) { convId = null; chat.length = 0; persist(); renderLog(); }
        L.hidden = true; listConversations();
      }
    };
  }
  async function toDiscord() {
    if (!convId) return;
    const b = document.getElementById("dk-dc"); b.disabled = true; b.textContent = "⏳ Ouverture sur Discord…";
    const r = await fetch("/api/convs/" + convId + "/discord", { method: "POST" }).catch(() => null);
    const d = r ? await r.json().catch(() => ({})) : {};
    b.disabled = false; b.textContent = "💬 Continuer sur Discord";
    if (r && r.ok && d.url) {
      bubble("bot", `<p>✅ C'est ouvert sur Discord${d.dm ? " (en message privé)" : ", dans un fil privé"} : <a href="${esc(d.url)}" target="_blank" rel="noopener">ouvrir la conversation</a>. Tout ce que tu écris là-bas revient ici, et inversement.</p>`);
      window.open(d.url, "_blank", "noopener");
    } else bubble("bot err", d.error === "dm" ? "<p>Je n'arrive pas à t'écrire sur Discord : active les messages privés venant des membres du serveur, puis réessaie.</p>" : `<p>Impossible d'ouvrir la conversation sur Discord pour l'instant${d.invite ? ` (es-tu bien sur <a href="${esc(d.invite)}" target="_blank" rel="noopener">le serveur</a> ?)` : ""}.</p>`);
  }
  // Les messages écrits sur Discord apparaissent ici sans recharger la page
  async function syncConv() {
    const p = document.getElementById("dk-ai");
    if (!me || !convId || busy || !p || p.hidden || document.hidden) return;
    const before = chat.length, last = chat[chat.length - 1];
    const r = await fetch("/api/convs/" + convId).then(x => x.ok ? x.json() : null).catch(() => null);
    if (!r || busy) return;
    const l2 = r.msgs[r.msgs.length - 1];
    if (r.msgs.length !== before || (l2 && last && l2.content !== last.content)) { chat.length = 0; r.msgs.forEach(m => chat.push(m)); renderLog(); }
  }
  setInterval(syncConv, 15e3);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) syncConv(); });
  document.getElementById("dk-new").addEventListener("click", newConversation);
  document.getElementById("dk-list").addEventListener("click", () => { if (!me) return; listConversations(); });
  // liens « #ia » et « #ia-<conversation> » (depuis Discord) : ouvre le Prof IA sur la bonne conversation
  function iaFromHash() {
    const m = /^#ia(?:-([a-f0-9]{6,24}))?$/.exec(location.hash); if (!m) return;
    history.replaceState(null, "", location.pathname + location.search);
    const p = document.getElementById("dk-ai"); dock.querySelectorAll(".dk-panel").forEach(q => q.hidden = q !== p); p.hidden = false;
    if (m[1]) { convId = m[1]; chat.length = 0; persist(); if (me) loadConv(m[1]).then(() => renderLog()); }
  }
  window.addEventListener("hashchange", iaFromHash); iaFromHash();

  /* ---------------- le Prof IA dans les exercices ---------------- */
  // Texte d'un bloc avec ses formules d'origine (KaTeX garde le LaTeX dans <annotation>)
  function blockText(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll(".katex").forEach(k => { const a = k.querySelector('annotation[encoding="application/x-tex"]'); k.replaceWith(document.createTextNode(a ? (k.closest(".katex-display") ? " $$" + a.textContent + "$$ " : "$" + a.textContent + "$") : k.textContent)); });
    c.querySelectorAll(".opt").forEach(o => { const t = (o.querySelector("span") || o).textContent.trim(); o.replaceWith(document.createTextNode(`\n• ${t}${o.classList.contains("ok") ? " (bonne réponse)" : o.classList.contains("ko") ? " (ma réponse)" : o.classList.contains("sel") ? " (mon choix)" : ""}`)); });
    c.querySelectorAll("button, input, textarea, select, svg, .dk-ask, .apv, .akp, .chip, p.small, iframe, video, script").forEach(x => x.remove());
    c.querySelectorAll("div, p, .qt, .hand, .eq").forEach(x => x.append(document.createTextNode("\n")));
    return c.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  }
  function openAndAsk(text, title) {
    const p = document.getElementById("dk-ai");
    dock.querySelectorAll(".dk-panel").forEach(q => q.hidden = q !== p); p.hidden = false;
    if (!me) return;
    if (busy) { const q = document.getElementById("dk-q"); if (q) { q.value = text; q.focus(); } return; }
    convId = null; convMeta = null; chat.length = 0; persist(); showList(false); renderLog(); // un exercice = une nouvelle conversation
    setTimeout(() => send(text, { title }), 50);
  }
  window.askProf = openAndAsk;
  function addAskButton(fb) {
    if (fb.dataset.dkAsk || fb.closest(".dock")) return;
    const card = fb.closest(".pb, .q, #gc") || fb.closest('.card:not([style*="paper2"])') || fb.parentElement; if (!card || card.querySelector(".dk-ask")) return;
    fb.dataset.dkAsk = "1";
    const b = document.createElement("button"); b.type = "button"; b.className = "dk-ask"; b.textContent = "🤖 Je ne comprends pas : demander au Prof IA";
    b.addEventListener("click", () => {
      const txt = blockText(card).slice(0, 2200);
      const head = (txt.split("\n").find(l => l.trim()) || "").replace(/\$+/g, "").replace(/\\[a-z]+/gi, "").replace(/[{}]/g, "").replace(/\s+/g, " ").trim();
      openAndAsk(`Je travaille sur cet exercice et je bloque :\n\n${txt}\n\nPeux-tu m'expliquer pas à pas où est la difficulté, sans aller trop vite ?`, "Exercice : " + (head.length > 50 ? head.slice(0, 49) + "…" : head));
    });
    fb.insertAdjacentElement("afterend", b);
  }
  const app = document.getElementById("app");
  let askT = 0;
  if (app) new MutationObserver(() => { clearTimeout(askT); askT = setTimeout(() => app.querySelectorAll(".fb.ko, #pbc > .card:last-child").forEach(addAskButton), 80); })
    .observe(app, { childList: true, subtree: true });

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
