/* Aperçu mathématique des réponses + petit clavier de symboles.
   L'élève tape « 3/4 ; sqrt(2) ; 2pi/3 » : on lui montre en direct « 3⁄4 ; √2 ; 2π⁄3 » écrit comme dans un cahier. */
(function () {
  /* ---------- texte tapé → LaTeX ---------- */
  function toTex(src) {
    let s = String(src).replace(/−|–/g, "-").replace(/×|·/g, "*").replace(/÷/g, "/").replace(/\s+/g, " ").trim();
    let i = 0;
    const peek = () => s[i], eat = c => { while (s[i] === " ") i++; if (s.slice(i, i + c.length).toLowerCase() === c) { i += c.length; return true; } return false; };
    const sp = () => { while (s[i] === " ") i++; };
    const strip = t => /^\\left\(.*\\right\)$/.test(t) && balanced(t.slice(6, -7)) ? t.slice(6, -7) : t;
    const balanced = t => { let d = 0; for (const c of t.replace(/\\left\(/g, "(").replace(/\\right\)/g, ")")) { if (c === "(") d++; if (c === ")" && --d < 0) return false; } return d === 0; };
    function expr() {
      let out = term();
      for (;;) { sp(); if (peek() === "+") { i++; out += "+" + term(); } else if (peek() === "-") { i++; out += "-" + term(); } else break; }
      return out;
    }
    function term() {
      let num = unary();
      for (;;) {
        sp(); const c = peek();
        if (c === "*") { i++; num += "\\times " + unary(); }
        else if (c === "/" || c === ":") {
          i++; const den = strip(unary());
          const neg = num.startsWith("-"); const n = strip(neg ? num.slice(1) : num);
          num = (neg ? "-" : "") + "\\dfrac{" + n + "}{" + den + "}";
        }
        else if (c !== undefined && /[0-9a-zπ√(∞]/i.test(c) && !/^(ou|et)\b/i.test(s.slice(i))) num += unary();
        else break;
      }
      return num;
    }
    function unary() { sp(); if (peek() === "-") { i++; return "-" + unary(); } if (peek() === "+") { i++; return unary(); } return power(); }
    function power() {
      let b = atom(); sp();
      if (peek() === "^" || s.slice(i, i + 2) === "**") { i += peek() === "^" ? 1 : 2; b += "^{" + strip(unary()) + "}"; }
      sp(); while (peek() === "%") { i++; b += "\\,\\%"; }
      return b;
    }
    function atom() {
      sp(); const c = peek();
      if (c === undefined) throw new Error("fin");
      if (c === "(") { i++; const e = expr(); sp(); if (peek() === ")") i++; return "\\left(" + e + "\\right)"; }
      if (/[0-9.,]/.test(c)) { let n = ""; while (i < s.length && /[0-9.,]/.test(s[i])) n += s[i++]; return n.replace(/[.,]/, "{,}"); }
      if (c === "π") { i++; return "\\pi "; }
      if (c === "∞") { i++; return "\\infty "; }
      if (c === "√") { i++; sp(); return "\\sqrt{" + strip(peek() === "(" ? atom() : power()) + "}"; }
      const rest = s.slice(i).toLowerCase();
      for (const [w, t] of [["racine", "sqrt"], ["sqrt", "sqrt"], ["pi", "\\pi "], ["inf", "\\infty "], ["exp", "exp"], ["ln", "\\ln "], ["cos", "\\cos "], ["sin", "\\sin "]]) {
        if (rest.startsWith(w)) {
          i += w.length;
          if (t === "sqrt") { sp(); return "\\sqrt{" + strip(peek() === "(" ? atom() : power()) + "}"; }
          if (t === "exp") { sp(); return "\\mathrm e^{" + strip(atom()) + "}"; }
          return t;
        }
      }
      if (c === "e" && !/^e[a-z]/i.test(rest)) { i++; return "\\mathrm e"; }
      if (/[a-z]/i.test(c)) { i++; return c; }
      throw new Error("caractère " + c);
    }
    const out = expr(); sp();
    if (i < s.length) throw new Error("reste");
    return out;
  }
  function answerTex(raw) {
    const v = String(raw || "").trim(); if (!v) return "";
    if (M.isNone && M.isNone(v)) return "\\text{aucune solution}";
    const parts = v.replace(/\b(ou|et)\b/gi, ";").replace(/\|/g, ";").split(";").map(t => t.trim()).filter(Boolean);
    return parts.map(p => {
      const m = /^([a-zA-Z](?:_?\d)?)\s*=\s*(.*)$/.exec(p); // « x = 3 » est accepté
      return m ? m[1].replace(/_?(\d)/, "_$1") + "=" + toTex(m[2]) : toTex(p);
    }).join("\\ ;\\ ");
  }
  M.answerTex = answerTex;

  /* ---------- aperçu en direct sous chaque champ de réponse ---------- */
  const app = document.getElementById("app");
  const isAnswer = el => el && el.tagName === "INPUT" && el.closest(".inp") && el.type !== "range";
  function preview(input) {
    const box = input.closest("form") || input.closest(".inp").parentElement;
    let pv = box.querySelector(":scope > .apv") || box.parentElement.querySelector(".apv[data-for='" + input.id + "']");
    if (!pv) { pv = document.createElement("div"); pv.className = "apv"; pv.dataset.for = input.id; pv.setAttribute("aria-live", "polite"); box.insertAdjacentElement("afterend", pv); }
    const v = input.value.trim();
    if (!v) { pv.innerHTML = ""; pv.hidden = true; return; }
    pv.hidden = false;
    try { pv.innerHTML = `<span>Tu as écrit :</span> ${M.tex(answerTex(v))}`; pv.classList.remove("bad"); }
    catch (e) { pv.innerHTML = `<span>Écriture pas encore complète…</span>`; pv.classList.add("bad"); }
  }
  /* ---------- clavier de symboles ---------- */
  const KEYS = [["√", "√("], ["π", "π"], ["x²", "^2"], ["xⁿ", "^"], ["a/b", "/"], ["( )", "()"], [";", " ; "], ["−", "-"]];
  function keypad(input) {
    const box = input.closest("form") || input.closest(".inp").parentElement;
    if (box.nextElementSibling && box.nextElementSibling.classList.contains("akp")) return;
    if (box.parentElement.querySelector(".akp[data-for='" + input.id + "']")) return;
    const kp = document.createElement("div"); kp.className = "akp"; kp.dataset.for = input.id; kp.setAttribute("role", "toolbar"); kp.setAttribute("aria-label", "Symboles mathématiques");
    kp.innerHTML = KEYS.map(([l, v]) => `<button type="button" data-ins="${v}" aria-label="Insérer ${l}">${l}</button>`).join("");
    kp.addEventListener("mousedown", e => e.preventDefault()); // garde le curseur dans le champ
    kp.addEventListener("click", e => {
      const b = e.target.closest("[data-ins]"); if (!b || input.disabled) return;
      const ins = b.dataset.ins, a = input.selectionStart ?? input.value.length, z = input.selectionEnd ?? a;
      input.value = input.value.slice(0, a) + ins + input.value.slice(z);
      const caret = a + (ins === "()" || ins === "√(" ? ins.length - (ins === "()" ? 1 : 0) : ins.length);
      if (ins === "√(" && !input.value.slice(caret).startsWith(")")) input.value = input.value.slice(0, caret) + ")" + input.value.slice(caret);
      input.focus(); input.setSelectionRange(caret, caret);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    box.insertAdjacentElement("afterend", kp);
  }
  app.addEventListener("input", e => { if (isAnswer(e.target)) preview(e.target); });
  app.addEventListener("focusin", e => { if (isAnswer(e.target) && !e.target.disabled) keypad(e.target); });
})();
