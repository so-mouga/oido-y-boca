// « Los números » (chantier 33, maquette .impeccable/mocks/nombres/index.html) : le moteur, sans écran.
// - enLettres : un nombre de 0 à 999 999 en lettres (« nom: true » : devant un nom, uno → un, veintiuno → veintiún) ;
// - les niveaux, décrits comme des données : quelles questions, quels pièges, quelles règles, quelle leçon les ouvre ;
// - une série de 20 questions (la moitié sur les pièges, plus de place aux pièges ratés les séries d'avant) ;
// - la correction : stricte sur l'orthographe, souple sur les accents et les majuscules ;
// - le suivi par piège sur les 5 dernières séries (ce que le téléphone garde : jeux().nombres, dans la sauvegarde).
// L'écran est dans ecrans/nombres.js.

const UNITES = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece",
  "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés",
  "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
const DIZAINES = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const CENTAINES = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

// Devant un nom (et devant « mil ») : uno → un, veintiuno → veintiún.
const apocope = t => t.replace(/veintiuno$/, "veintiún").replace(/(^|\s)uno$/, "$1un");

function moinsDeMille(n) {
  if (n === 100) return "cien";
  const c = Math.floor(n / 100), r = n % 100;
  const fin = r === 0 ? "" : r < 30 ? UNITES[r] : DIZAINES[Math.floor(r / 10)] + (r % 10 ? ` y ${UNITES[r % 10]}` : "");
  return [CENTAINES[c], fin].filter(Boolean).join(" ");
}

export function enLettres(n, { nom = false } = {}) {
  if (!Number.isInteger(n) || n < 0 || n > 999999) throw new Error(`nombre hors limites : ${n}`);
  if (n === 0) return "cero";
  const milliers = Math.floor(n / 1000), reste = n % 1000;
  const haut = milliers === 0 ? "" : milliers === 1 ? "mil" : `${apocope(moinsDeMille(milliers))} mil`;
  const t = [haut, reste ? moinsDeMille(reste) : ""].filter(Boolean).join(" ");
  return nom ? apocope(t) : t;
}

export const MOIS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

// ——— les pièges : leur nom dans le suivi et leur règle d'une ligne (*…* = en italique à l'écran) ———
export const PIEGES = {
  "6070": { nom: "60 / 70", sous: "sesenta, setenta", regle: "*Sesenta* vient de *seis* (des s, pas de c) ; *setenta* vient de *siete* (le t)." },
  veinte: { nom: "veinte", sous: "v-E-I", regle: "v-E-I : vingt, j'ai de la veine." },
  veinti: { nom: "21 à 29", sous: "veinti- en un mot", regle: "De 21 à 29 : un seul mot, *veinti-*." },
  y: { nom: "31 à 99", sous: "dizaine + y + unité", regle: "De 31 à 99 : dizaine + *y* + unité." },
  un: { nom: "un devant un nom", sous: "veintiún euros", regle: "Devant un nom, *uno* devient *un*." },
  prix: { nom: "Prix et téléphone", sous: "", regle: "Un prix : *doce euros con cincuenta* = 12,50 €." },
  tel: { nom: "Prix et téléphone", sous: "", regle: "Un numéro se dit par 2 chiffres : *seis, doce, treinta y cuatro…*" },
  base: { nom: "Les autres", sous: "", regle: "" },
  // niveau 2
  a2000: { nom: "2000 et après", sous: "dos mil veintisiete", regle: "2027 : *dos mil veintisiete*. Pas de *y* après *mil*, et jamais *un mil*." },
  a1900: { nom: "1900 à 1999", sous: "mil novecientos…", regle: "1990 : *mil novecientos noventa*, sans *y* après *mil*. Et *quinientos* (500), *setecientos* (700), *novecientos* (900)." },
  mois: { nom: "Les mois", sous: "enero → diciembre", regle: "Les mois : *enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre*." },
  date: { nom: "La date", sous: "el 19 de junio de 2027", regle: "La date : *el* + nombre + *de* + mois (+ *de* + année)." },
};
// La règle de 16 à 19 : pas un piège suivi, mais dite après une erreur.
const REGLE_DIECI = "De 16 à 19 : un seul mot, *dieci-* + l'unité.";

// ——— les niveaux : une liste par niveau (chantier 33 : niveau 1, puis les dates) ———
export const NIVEAUX = [
  { n: 1, nom: "De 0 a 100", court: "0 a 100", sous: "+ les prix et le téléphone", lecon: "U2-L1",
    pieges: ["6070", "veinte", "veinti", "y"], suivi: ["6070", "veinti", "y", "veinte", "un", "prix"] },
  { n: 2, nom: "Las fechas", court: "Fechas", sous: "les dates et les années", lecon: "U2-L5",
    pieges: ["a2000", "a1900", "mois", "date"], suivi: ["a2000", "a1900", "mois", "date"] },
  { n: 3, nom: "La hora", sous: "Bientôt", lecon: null },
  { n: 4, nom: "Hasta mil y más", sous: "Bientôt", lecon: null },
];
export const niveau = n => NIVEAUX.find(x => x.n === n) || NIVEAUX[0];
export const niveauOuvert = (niv, faites) => !!niv.lecon && faites.has(niv.lecon);

// ——— les questions ———
const entre = (h, a, b) => a + Math.floor(h() * (b - a + 1));
const parmi = (h, liste) => liste[Math.floor(h() * liste.length)];
function melanger(h, t) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

// Le piège d'un nombre de 0 à 100.
export function piegeDe(n) {
  if (n === 20) return "veinte";
  if (n > 20 && n < 30) return "veinti";
  if (n >= 60 && n < 80) return "6070";
  if (n > 30 && n < 100 && n % 10) return "y";
  return "base";
}
const TIRAGES = {
  "6070": h => entre(h, 60, 79),
  veinte: () => 20,
  veinti: h => entre(h, 21, 29),
  y: h => { let n; do n = parmi(h, [entre(h, 31, 59), entre(h, 81, 99)]); while (n % 10 === 0); return n; },
  base: h => entre(h, 0, 100),
};

// Une question : { type: "ecrire" | "ecoute", sorte, piege, montre, dire, lettres, reponses (écrire), valeur (écoute), suffixe }.
function qNombre(n, type) {
  const lettres = enLettres(n);
  return { type, sorte: "nombre", piege: piegeDe(n), n, montre: String(n), dire: lettres, lettres, reponses: [lettres], valeur: [n] };
}
function qUn(h) {
  const n = parmi(h, [21, 31, 41, 51, 61, 71, 81, 91]);
  const nom = n < 30 || h() < .5 ? "euros" : "años";
  const lettres = `${enLettres(n, { nom: true })} ${nom}`;
  return { type: "ecrire", sorte: "un", piege: "un", n, montre: nom === "euros" ? `${n} €` : `${n} años`, dire: lettres, lettres, reponses: [lettres], valeur: [n] };
}
// Un prix : « Son doce euros con cincuenta. » Les centimes, des nombres ronds le plus souvent.
export function prixEnLettres(e, c) {
  const eu = `${enLettres(e, { nom: true })} ${e === 1 ? "euro" : "euros"}`;
  return c ? { long: `${eu} con ${enLettres(c)}`, court: `${enLettres(e)} ${enLettres(c)}`, avec: `${enLettres(e)} con ${enLettres(c)}` } : { long: eu };
}
function qPrix(h) {
  const e = entre(h, 2, 40), c = parmi(h, [0, 10, 20, 25, 30, 40, 50, 50, 60, 70, 75, 80, 90, 95, entre(h, 1, 99)]);
  const p = prixEnLettres(e, c);
  return { type: "ecoute", sorte: "prix", piege: "prix", montre: `${e}${c ? `,${String(c).padStart(2, "0")}` : ""} €`,
    dire: `Son ${p.long}.`, lettres: p.long, reponses: [p.long, p.court, p.avec].filter(Boolean), valeur: [e, c], suffixe: "€" };
}
// Un numéro de portable espagnol (9 chiffres, commence par 6) : le premier chiffre seul, puis 4 groupes de 2.
export function telEnLettres(chiffres) {
  const g = [chiffres[0], ...chiffres.slice(1).match(/\d\d/g)];
  return g.map(x => x.length === 2 && x[0] === "0" ? `cero ${enLettres(Number(x[1]))}` : enLettres(Number(x))).join(", ");
}
function qTel(h) {
  const chiffres = "6" + Array.from({ length: 8 }, () => entre(h, 0, 9)).join("");
  const lettres = telEnLettres(chiffres);
  return { type: "ecoute", sorte: "tel", piege: "tel", montre: chiffres.replace(/^(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, "$1$2 $3 $4 $5"),
    dire: `Mi número es el ${lettres}.`, lettres, reponses: [lettres], valeur: [chiffres] };
}

// Niveau 2 : les années et les dates.
function qAnnee(h, type, piege) {
  const a = piege === "a1900" ? entre(h, 1950, 1999) : entre(h, 2000, 2035);
  const lettres = enLettres(a);
  return { type, sorte: "annee", piege, n: a, montre: String(a), dire: lettres, lettres, reponses: [lettres], valeur: [a] };
}
const JOURS_MOIS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function qDate(h, type, avecAnnee) {
  const m = entre(h, 1, 12), j = entre(h, 1, JOURS_MOIS[m - 1]);
  const a = avecAnnee ? (h() < .3 ? entre(h, 1950, 1999) : entre(h, 2000, 2035)) : null;
  const jour = enLettres(j), mois = MOIS[m - 1], annee = a ? ` de ${enLettres(a)}` : "";
  const lettres = `el ${jour} de ${mois}${annee}`;
  const jours = j === 1 ? ["uno", "primero"] : [jour];
  const reponses = jours.flatMap(x => [`el ${x} de ${mois}${annee}`, `${x} de ${mois}${annee}`]);
  const pad = x => String(x).padStart(2, "0");
  return { type, sorte: "date", piege: avecAnnee ? "date" : "mois", j, m, a, montre: `${pad(j)}/${pad(m)}${a ? `/${a}` : ""}`,
    dire: lettres, lettres, reponses, valeur: a ? [j, m, a] : [j, m] };
}

// Une question pour un piège, d'un type donné (« un autre nombre du même piège » après une erreur).
export function questionPour(piege, type, h = Math.random) {
  if (piege === "un") return qUn(h);
  if (piege === "prix") return qPrix(h);
  if (piege === "tel") return qTel(h);
  if (piege === "a2000" || piege === "a1900") return qAnnee(h, type, piege);
  if (piege === "mois") return qDate(h, type, false);
  if (piege === "date") return qDate(h, type, true);
  return qNombre(TIRAGES[piege](h), type);
}

// Le poids de chaque piège : 1, plus 2 par question ratée sur ce piège dans les 3 dernières séries du niveau (5 au plus).
export function poids(etat, niv) {
  const series = (etat?.series || []).filter(s => s.niv === niv.n).slice(-3);
  return Object.fromEntries(niv.pieges.map(p => {
    const rates = series.reduce((t, s) => t + (s.p?.[p] ? s.p[p][1] - s.p[p][0] : 0), 0);
    return [p, Math.min(1 + 2 * rates, 5)];
  }));
}
function tirerPiege(h, w, deja) {
  // « veinte » n'a qu'un nombre : une fois par série.
  const ok = Object.entries(w).filter(([p]) => p !== "veinte" || !deja.veinte);
  let r = h() * ok.reduce((t, [, x]) => t + x, 0);
  for (const [p, x] of ok) if ((r -= x) < 0) return p;
  return ok[ok.length - 1][0];
}

export const NB_QUESTIONS = 20;
// Une série : 20 questions. mode : « mezcla », « ecrire » ou « ecoute ». etat : jeux().nombres (les séries d'avant).
export function serie({ niveau: n = 1, mode = "mezcla", etat = {}, hasard: h = Math.random } = {}) {
  const niv = niveau(n);
  const ecrire = mode !== "ecoute", ecoute = mode !== "ecrire";
  const w = poids(etat, niv), deja = {};
  const qs = [];
  // Niveau 1 : « un » devant un nom (1, parfois 2 ; à l'écrit), prix et téléphone (4 ; à l'écoute).
  if (n === 1) {
    if (ecrire) for (let i = 0, k = h() < .3 ? 2 : 1; i < k; i++) qs.push(qUn(h));
    if (ecoute) { const t = h() < .5 ? 1 : 2; for (let i = 0; i < 4; i++) qs.push(i < t ? qTel(h) : qPrix(h)); }
  }
  // La moitié sur les pièges (pondérés), puis le hasard de 0 à 100 au niveau 1 ; au niveau 2, tout vient des pièges.
  const nPieges = n === 1 ? NB_QUESTIONS / 2 : NB_QUESTIONS - qs.length;
  const libres = [];
  for (let i = 0; i < nPieges; i++) { const p = tirerPiege(h, w, deja); deja[p] = (deja[p] || 0) + 1; libres.push(p); }
  while (libres.length + qs.length < NB_QUESTIONS) libres.push("base");
  // Les types : en mezcla, autant d'écoute que d'écrit en tout.
  const fixesEcoute = qs.filter(q => q.type === "ecoute").length;
  const nEcoute = !ecrire ? libres.length : !ecoute ? 0 : Math.max(0, NB_QUESTIONS / 2 - fixesEcoute);
  const types = melanger(h, libres.map((_, i) => i < nEcoute ? "ecoute" : "ecrire"));
  libres.forEach((p, i) => qs.push(questionPour(p, types[i], h)));
  // Jamais deux fois la même question dans une série (on retire au sort).
  const vues = new Set();
  const uniques = qs.map(q => {
    let x = q, essais = 0;
    while (vues.has(x.montre) && essais++ < 30) x = questionPour(x.piege === "veinte" ? "base" : x.piege, x.type, h);
    vues.add(x.montre);
    return x;
  });
  // Pas de « un » ni de téléphone en première question.
  const r = melanger(h, uniques);
  const k = r.findIndex(q => q.sorte === "nombre" || q.sorte === "annee" || q.sorte === "date");
  if (k > 0) [r[0], r[k]] = [r[k], r[0]];
  return r;
}

// Après une erreur : la question revient 4 à 6 questions plus tard, avec un autre nombre du même piège.
// Elle prend la place d'une question au hasard (sinon d'une question ordinaire) ; la série reste à 20.
// Renvoie l'indice où elle est mise, ou -1 (trop près de la fin).
export function faireRevenir(qs, i, h = Math.random) {
  const q = qs[i];
  if (q.piege === "base" || q.revient) return -1;
  const cible = qs.map((x, k) => k).filter(k => k >= i + 4 && k <= i + 6);
  const libres = k => !qs[k].revient && ["nombre", "annee", "date"].includes(qs[k].sorte);
  const place = cible.find(k => libres(k) && qs[k].piege === "base") ?? cible.find(k => libres(k) && qs[k].piege !== q.piege)
    ?? qs.map((x, k) => k).filter(k => k >= i + 2).find(k => libres(k) && qs[k].piege !== q.piege) ?? -1;
  if (place < 0) return -1;
  let nouvelle, essais = 0;
  do nouvelle = questionPour(q.piege, q.type, h); while (nouvelle.montre === q.montre && essais++ < 20);
  qs[place] = { ...nouvelle, revient: true };
  return place;
}

// ——— la correction ———
// En minuscules, sans accents (le ñ gardé), sans ponctuation ; « € » compte comme « euros ».
export function normaliser(t) {
  return String(t).toLowerCase().replace(/€/g, " euros ").replace(/ñ/g, "\u0001").normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/\u0001/g, "ñ").replace(/[^a-zñ0-9]+/g, " ").trim();
}
const sansAccentsPareil = (a, b) => normaliser(a) === normaliser(b);
const avecAccents = t => String(t).toLowerCase().replace(/[^a-záéíóúüñ0-9]+/g, " ").trim();

// Ce qui change dans la bonne forme : les morceaux de chaque mot qui diffèrent de ce qui a été tapé.
// Renvoie [{ t, diff }] (les espaces sont dans les morceaux).
export function surligner(attendu, tape) {
  const a = attendu.split(" "), b = normaliser(tape).split(" ");
  const out = [];
  const pousser = (t, diff) => { if (!t) return; const d = out[out.length - 1]; if (d && d.diff === diff) d.t += t; else out.push({ t, diff }); };
  a.forEach((mot, i) => {
    if (i) pousser(" ", false);
    const nu = normaliser(mot);
    if (a.length === b.length) {
      const x = b[i];
      if (x === nu) return pousser(mot, false);
      let p = 0; while (p < nu.length && p < x.length && nu[p] === x[p]) p++;
      let s = 0; while (s < nu.length - p && s < x.length - p && nu[nu.length - 1 - s] === x[x.length - 1 - s]) s++;
      pousser(mot.slice(0, p), false); pousser(mot.slice(p, mot.length - s) || mot.slice(Math.max(0, p - 1), p + 1), true); pousser(mot.slice(mot.length - s), false);
      return;
    }
    pousser(mot, !b.includes(nu));
  });
  return out;
}

// Le piège à montrer après une erreur (la règle d'une ligne), selon ce qui a été tapé.
function diagnostic(q, tape) {
  const t = normaliser(tape);
  if (q.sorte === "nombre") {
    const n = q.n;
    if (q.type === "ecoute") {
      const v = Number(String(tape).replace(/\D/g, ""));
      const dizaine = x => Math.floor(x / 10);
      return n >= 60 && n < 80 && v >= 60 && v < 80 && dizaine(v) !== dizaine(n) ? "6070" : null;
    }
    if (n >= 20 && n < 30 && !/\bvei/.test(t)) return "veinte";
    if (n > 20 && n < 30) return "veinti";
    if (n >= 60 && n < 80 && !t.startsWith(normaliser(DIZAINES[Math.floor(n / 10)]))) return "6070";
    if (n > 30 && n < 100 && n % 10) return "y";
    if (n >= 16 && n <= 19) return "dieci";
    return null;
  }
  if (q.sorte === "un") return q.n < 30 && !/veinti/.test(t) ? "veinti" : "un";
  if (q.sorte === "prix" || q.sorte === "tel") return q.sorte;
  if (q.sorte === "annee") return q.piege;
  if (q.sorte === "date") {
    if (q.type === "ecoute") { const v = lireChiffres(q, tape) || []; return v[1] !== q.m ? "mois" : q.a && v[2] !== q.a ? (q.a < 2000 ? "a1900" : "a2000") : "date"; }
    if (!t.includes(MOIS[q.m - 1])) return "mois";
    if (q.a && !t.endsWith(normaliser(enLettres(q.a)))) return q.a < 2000 ? "a1900" : "a2000";
    return "date";
  }
  return null;
}
export function regleDe(cle) { return cle === "dieci" ? REGLE_DIECI : PIEGES[cle]?.regle || ""; }

// Les chiffres d'une réponse « Escucha » : un nombre, un prix (12,50 / 12.50 / 12,5 / 12), un téléphone (espaces libres),
// une date (19/6, 19 6 2027, 19-06-2027). null si rien de lisible (on redemande, sans compter faux).
export function lireChiffres(q, tape) {
  const t = String(tape).trim();
  if (!/\d/.test(t)) return null;
  if (q.sorte === "tel") return [t.replace(/\D/g, "")];
  if (q.sorte === "prix") {
    const m = t.replace(/\s|€/g, "").match(/^(\d+)(?:[.,](\d{1,2}))?$/);
    if (!m) return null;
    return [Number(m[1]), m[2] ? Number(m[2].padEnd(2, "0")) : 0];
  }
  if (q.sorte === "date") return (t.match(/\d+/g) || []).map(Number);
  return /^\d+$/.test(t.replace(/\s/g, "")) ? [Number(t.replace(/\s/g, ""))] : null;
}

// Corrige une réponse. Renvoie null si la réponse est vide ou illisible, sinon
// { juste, accent (juste mais un accent oublié), attendu, marques ([{ t, diff }] : la bonne forme, ce qui change), regle }.
export function corriger(q, tape) {
  if (!String(tape).trim()) return null;
  if (q.type === "ecoute") {
    const v = lireChiffres(q, tape);
    if (!v) return null;
    const juste = v.length === q.valeur.length && v.every((x, i) => x === q.valeur[i]);
    const cle = juste ? null : diagnostic(q, tape);
    return { juste, accent: false, attendu: q.lettres, regle: cle ? regleDe(cle) : "" };
  }
  const bonne = q.reponses.find(r => sansAccentsPareil(r, tape));
  if (bonne) return { juste: true, accent: avecAccents(tape) !== avecAccents(bonne), attendu: bonne, regle: "" };
  // La forme la plus proche, pour montrer ce qui change (au plus près du nombre de mots tapés).
  const nb = normaliser(tape).split(" ").length;
  const proche = [...q.reponses].sort((a, b) => Math.abs(a.split(" ").length - nb) - Math.abs(b.split(" ").length - nb))[0];
  const cle = diagnostic(q, tape);
  return { juste: false, accent: false, attendu: proche, marques: surligner(proche, tape), regle: cle ? regleDe(cle) : "" };
}

// ——— le suivi ———
// La fin d'une série : etat = jeux().nombres ; res = [{ q, juste }]. Renvoie le nouvel état (les 40 dernières séries).
export function apresSerie(etat = {}, { niv, mode, le, res }) {
  const p = {};
  for (const { q, juste } of res) {
    const cle = q.piege === "tel" ? "prix" : q.piege;
    p[cle] ||= [0, 0];
    p[cle][1]++;
    if (juste) p[cle][0]++;
  }
  const s = { le, niv, mode, ok: res.filter(r => r.juste).length, sur: res.length, p };
  return { ...etat, series: [...(etat.series || []), s].slice(-40) };
}
export const derniereSerie = (etat, n) => (etat?.series || []).filter(s => n == null || s.niv === n).at(-1) || null;

// Le suivi par piège : les 5 dernières séries du niveau où le piège est venu (une barre par série : [ok, sur]),
// le total, et « acquis » : tout juste aux 3 dernières séries où il est venu.
export function suivi(etat, n) {
  const niv = niveau(n);
  const series = (etat?.series || []).filter(s => s.niv === n);
  return (niv.suivi || []).map(cle => {
    const barres = series.filter(s => s.p?.[cle]).slice(-5).map(s => s.p[cle]);
    const ok = barres.reduce((t, b) => t + b[0], 0), sur = barres.reduce((t, b) => t + b[1], 0);
    const trois = barres.slice(-3);
    return { cle, nom: PIEGES[cle].nom, sous: PIEGES[cle].sous, barres, ok, sur, acquis: trois.length === 3 && trois.every(b => b[0] === b[1]) };
  }).filter(r => r.barres.length);
}
