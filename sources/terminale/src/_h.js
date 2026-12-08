// petits outils pour écrire les chapitres : R`...` garde les antislashs du LaTeX
const R = String.raw;
const L = (p, t, v, o) => Object.assign({ p, t, v }, o);
module.exports = { R, L };
