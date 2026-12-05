// Vérifie « Los números » (nombres.js, chantier 33).
// Lancer depuis appli/ : node outils/test-nombres.mjs
// 1. Le moteur « nombre → lettres » de 0 à 999 999 : une liste écrite à la main (veintiún, sesenta / setenta, cien / ciento,
//    les centaines, mil, les années), puis tous les nombres : des mots connus seulement, un seul « y », jamais « un mil »,
//    et chaque nombre a une écriture différente.
// 2. Les prix et les numéros de téléphone.
// 3. La correction : les justes et les fausses de la liste du brief (APPLI.md, chantier 33), à l'écrit et à l'écoute.
// 4. La série : 20 questions, la moitié sur les pièges, prix et téléphone à l'écoute, « un » à l'écrit (2 au plus),
//    les modes, les pièges ratés qui pèsent plus, le retour d'une question ratée, le suivi par piège.
import path from "path";
import { pathToFileURL } from "url";

const ici = path.dirname(new URL(import.meta.url).pathname);
const N = await import(pathToFileURL(path.join(ici, "..", "nombres.js")).href);

let erreurs = 0;
const faux = (...t) => { erreurs++; console.log("✗", ...t); };
const egal = (nom, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) faux(nom, "→", JSON.stringify(a), "au lieu de", JSON.stringify(b)); };
// Un hasard rejouable.
const graine = s => () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);

// ——— 1. le moteur ———
const MAIN = {
  0: "cero", 1: "uno", 10: "diez", 11: "once", 15: "quince", 16: "dieciséis", 19: "diecinueve", 20: "veinte", 21: "veintiuno",
  22: "veintidós", 23: "veintitrés", 26: "veintiséis", 28: "veintiocho", 30: "treinta", 31: "treinta y uno", 45: "cuarenta y cinco",
  60: "sesenta", 67: "sesenta y siete", 70: "setenta", 76: "setenta y seis", 99: "noventa y nueve", 100: "cien", 101: "ciento uno",
  110: "ciento diez", 121: "ciento veintiuno", 200: "doscientos", 345: "trescientos cuarenta y cinco", 500: "quinientos",
  600: "seiscientos", 700: "setecientos", 900: "novecientos", 999: "novecientos noventa y nueve", 1000: "mil", 1001: "mil uno",
  1990: "mil novecientos noventa", 2000: "dos mil", 2027: "dos mil veintisiete", 2021: "dos mil veintiuno", 10000: "diez mil",
  21000: "veintiún mil", 31000: "treinta y un mil", 100000: "cien mil", 101000: "ciento un mil", 200000: "doscientos mil",
  500500: "quinientos mil quinientos", 999999: "novecientos noventa y nueve mil novecientos noventa y nueve",
};
for (const [n, t] of Object.entries(MAIN)) egal(`enLettres(${n})`, N.enLettres(Number(n)), t);
const NOM = { 1: "un", 21: "veintiún", 31: "treinta y un", 71: "setenta y un", 91: "noventa y un", 101: "ciento un", 2: "dos", 20: "veinte", 1001: "mil un" };
for (const [n, t] of Object.entries(NOM)) egal(`enLettres(${n}, nom)`, N.enLettres(Number(n), { nom: true }), t);
for (const n of [-1, 1000000, 2.5]) { try { N.enLettres(n); faux(`enLettres(${n}) aurait dû refuser`); } catch { /* attendu */ } }

const CONNUS = new Set(["cero", "uno", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece",
  "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintiún", "veintidós", "veintitrés",
  "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve", "treinta", "cuarenta", "cincuenta", "sesenta",
  "setenta", "ochenta", "noventa", "cien", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos",
  "setecientos", "ochocientos", "novecientos", "mil", "y"]);
const vus = new Map();
for (let n = 0; n <= 999999; n++) {
  const t = N.enLettres(n), m = t.split(" ");
  const inconnu = m.find(x => !CONNUS.has(x));
  if (inconnu) { faux(n, t, `(mot inconnu : ${inconnu})`); break; }
  if (/^un mil|uno mil|veintiuno mil| y y |^y |mil y /.test(t)) { faux(n, t); break; }
  if (m.filter(x => x === "y").length > 2) { faux(n, t, "(trop de y)"); break; }
  if (/(^| )(un|veintiún)( |$)/.test(t) && !/ mil/.test(t)) { faux(n, t, "(un sans nom)"); break; }
  if (vus.has(t)) { faux(n, "et", vus.get(t), "s'écrivent pareil :", t); break; }
  vus.set(t, n);
}

// ——— 2. les prix et les téléphones ———
egal("prix 12,50", N.prixEnLettres(12, 50), { long: "doce euros con cincuenta", court: "doce cincuenta", avec: "doce con cincuenta" });
egal("prix 21", N.prixEnLettres(21, 0), { long: "veintiún euros" });
egal("prix 31,20", N.prixEnLettres(31, 20).long, "treinta y un euros con veinte");
egal("téléphone", N.telEnLettres("612345678"), "seis, doce, treinta y cuatro, cincuenta y seis, setenta y ocho");
egal("téléphone avec 0", N.telEnLettres("605070809"), "seis, cero cinco, cero siete, cero ocho, cero nueve");

// ——— 3. la correction ———
const q = (n, type = "ecrire") => ({ type, sorte: "nombre", piege: N.piegeDe(n), n, montre: String(n), lettres: N.enLettres(n), reponses: [N.enLettres(n)], valeur: [n] });
const juste = (qq, t, attendu = true) => { const r = N.corriger(qq, t); if (!r || r.juste !== attendu) faux(`« ${t} » pour ${qq.montre} :`, r ? (r.juste ? "juste" : "faux") : "illisible", "au lieu de", attendu ? "juste" : "faux"); return r; };
// Stricte sur l'orthographe.
juste(q(60), "secenta", false); juste(q(67), "secenta y siete", false); juste(q(20), "viente", false);
juste(q(28), "veinteocho", false); juste(q(28), "veinte y ocho", false); juste(q(45), "cuarenta cinco", false);
juste(q(70), "sesenta", false); juste(q(100), "ciento", false); juste(q(16), "diez y seis", false);
// Souple sur les accents et les majuscules.
juste(q(23), "veintitres"); juste(q(23), "Veintitrés"); juste(q(67), "  Sesenta y Siete. "); juste(q(16), "dieciseis");
egal("accent signalé", N.corriger(q(23), "veintitres").accent, true);
egal("accent juste", N.corriger(q(23), "veintitrés").accent, false);
egal("vide", N.corriger(q(23), "  "), null);
// Les règles d'une ligne selon le piège.
const regle = (qq, t) => N.corriger(qq, t).regle;
egal("règle 60/70", regle(q(67), "secenta y siete"), N.PIEGES["6070"].regle);
egal("règle 60/70 (setenta pour 67)", regle(q(67), "setenta y siete"), N.PIEGES["6070"].regle);
egal("règle veinte", regle(q(20), "viente"), N.PIEGES.veinte.regle);
egal("règle 21-29", regle(q(28), "veinte y ocho"), N.PIEGES.veinti.regle);
egal("règle 31-99", regle(q(45), "cuarenta cinco"), N.PIEGES.y.regle);
egal("règle 16-19", regle(q(16), "diez y seis"), N.regleDe("dieci"));
// Ce qui change dans la bonne forme.
egal("surligner secenta", N.surligner("sesenta y siete", "secenta y siete"), [{ t: "se", diff: false }, { t: "s", diff: true }, { t: "enta y siete", diff: false }]);
egal("surligner veinte y ocho", N.surligner("veintiocho", "veinte y ocho"), [{ t: "veintiocho", diff: true }]);
// « Un » devant un nom.
const qUn = { type: "ecrire", sorte: "un", piege: "un", n: 31, montre: "31 €", lettres: "treinta y un euros", reponses: ["treinta y un euros"], valeur: [31] };
juste(qUn, "treinta y uno euros", false); juste(qUn, "treinta y un euros"); juste(qUn, "treinta y un €");
egal("règle un", regle(qUn, "treinta y uno euros"), N.PIEGES.un.regle);
const qUn21 = { ...qUn, n: 21, montre: "21 €", lettres: "veintiún euros", reponses: ["veintiún euros"] };
juste(qUn21, "veintiún euros"); juste(qUn21, "veintiun euros"); juste(qUn21, "veintiuno euros", false);
// Un prix, en entier ou court.
const p = N.prixEnLettres(12, 50);
const qPrixEcrit = { type: "ecrire", sorte: "prix", piege: "prix", montre: "12,50 €", lettres: p.long, reponses: [p.long, p.court, p.avec], valeur: [12, 50] };
juste(qPrixEcrit, "doce euros con cincuenta"); juste(qPrixEcrit, "doce cincuenta"); juste(qPrixEcrit, "Doce con cincuenta");
juste(qPrixEcrit, "doce euros cincuenta y", false);
// À l'écoute : des chiffres.
juste(q(76, "ecoute"), "76"); juste(q(76, "ecoute"), "66", false); juste(q(76, "ecoute"), " 7 6 ");
egal("écoute illisible", N.corriger(q(76, "ecoute"), "setenta"), null);
egal("règle 60/70 à l'écoute", regle(q(76, "ecoute"), "66"), N.PIEGES["6070"].regle);
egal("pas de règle 45/55", regle(q(45, "ecoute"), "55"), "");
const qPrix = { type: "ecoute", sorte: "prix", piege: "prix", montre: "12,50 €", lettres: p.long, valeur: [12, 50] };
for (const t of ["12,50", "12.50", "12,5", "12,50 €", "12.5€"]) juste(qPrix, t);
for (const t of ["12", "12,05", "1250"]) juste(qPrix, t, false);
const qPrixRond = { ...qPrix, montre: "15 €", valeur: [15, 0] };
for (const t of ["15", "15,00", "15 €"]) juste(qPrixRond, t);
const qTel = { type: "ecoute", sorte: "tel", piege: "tel", montre: "612 34 56 78", valeur: ["612345678"] };
for (const t of ["612345678", "612 34 56 78", "6 12 34 56 78"]) juste(qTel, t);
juste(qTel, "612345687", false);

// Niveau 2 : années et dates.
const qAn = { type: "ecrire", sorte: "annee", piege: "a2000", n: 2027, montre: "2027", lettres: "dos mil veintisiete", reponses: ["dos mil veintisiete"], valeur: [2027] };
juste(qAn, "dos mil veintisiete"); juste(qAn, "dos mil y veintisiete", false); juste(qAn, "dosmil veintisiete", false);
egal("règle année", regle(qAn, "dos mil y veintisiete"), N.PIEGES.a2000.regle);
for (let k = 0; k < 200; k++) {
  const d = N.questionPour("date", "ecrire", graine(k + 1));
  juste(d, d.lettres); juste(d, d.lettres.replace(/^el /, ""));
  const mauvais = d.lettres.replace(N.MOIS[d.m - 1], N.MOIS[d.m % 12]);
  egal(`règle mois (${d.montre})`, regle(d, mauvais), N.PIEGES.mois.regle);
  const e = { ...d, type: "ecoute" };
  juste(e, `${d.j}/${d.m}/${d.a}`); juste(e, `${String(d.j).padStart(2, "0")} ${d.m} ${d.a}`); juste(e, `${d.j}/${d.m}`, false);
}
egal("le 1er : uno et primero", N.questionPour("mois", "ecrire", () => 0).reponses, ["el uno de enero", "uno de enero", "el primero de enero", "primero de enero"]);

// ——— 4. la série ———
for (const niv of [1, 2]) for (const mode of ["mezcla", "ecrire", "ecoute"]) for (let s = 1; s <= 60; s++) {
  const qs = N.serie({ niveau: niv, mode, hasard: graine(s * 7 + niv) });
  const nom = `série ${niv} ${mode} n°${s}`;
  if (qs.length !== 20) faux(nom, `${qs.length} questions`);
  const ecoute = qs.filter(x => x.type === "ecoute").length;
  if (mode === "mezcla" && ecoute !== 10) faux(nom, `${ecoute} à l'écoute au lieu de 10`);
  if (mode === "ecrire" && ecoute) faux(nom, "de l'écoute en mode écrit");
  if (mode === "ecoute" && ecoute !== 20) faux(nom, "de l'écrit en mode écoute");
  const montres = qs.map(x => x.montre);
  if (new Set(montres).size !== 20) faux(nom, "deux fois la même question", montres.join(" "));
  if (["un", "tel", "prix"].includes(qs[0].sorte)) faux(nom, "commence par", qs[0].sorte);
  for (const x of qs) {
    if (x.type === "ecrire" && !N.corriger(x, x.lettres)?.juste) faux(nom, "sa propre réponse est fausse :", x.montre, x.lettres);
    if (x.type === "ecoute" && !N.corriger(x, x.montre.replace(/\//g, " "))?.juste) faux(nom, "sa propre réponse est fausse :", x.montre);
    if ((x.sorte === "prix" || x.sorte === "tel") && x.type !== "ecoute") faux(nom, "un prix ou un téléphone à l'écrit");
    if (x.sorte === "un" && x.type !== "ecrire") faux(nom, "« un » à l'écoute");
  }
  if (niv === 1) {
    const un = qs.filter(x => x.sorte === "un").length, spe = qs.filter(x => x.sorte === "prix" || x.sorte === "tel").length;
    if (un > 2 || (mode !== "ecoute" && !un) || (mode === "ecoute" && un)) faux(nom, `${un} questions « un »`);
    if (spe !== (mode === "ecrire" ? 0 : 4)) faux(nom, `${spe} prix ou téléphones`);
    const pieges = qs.filter(x => x.sorte === "nombre" && x.piege !== "base").length;
    if (pieges < 10) faux(nom, `${pieges} questions sur les pièges`);
    if (qs.some(x => x.sorte === "nombre" && (x.n < 0 || x.n > 100))) faux(nom, "un nombre hors de 0-100");
    if (qs.filter(x => x.montre === "20").length > 1) faux(nom, "20 deux fois");
  } else if (qs.some(x => !["annee", "date"].includes(x.sorte))) faux(nom, "autre chose que des années et des dates");
}
// Les pièges ratés pèsent plus.
const rate = N.apresSerie({}, { niv: 1, mode: "mezcla", le: "2026-12-05", res: [
  ...Array.from({ length: 4 }, () => ({ q: { piege: "6070" }, juste: false })), { q: { piege: "y" }, juste: true }, { q: { piege: "tel" }, juste: false }] });
egal("apresSerie", rate.series[0], { le: "2026-12-05", niv: 1, mode: "mezcla", ok: 1, sur: 6, p: { "6070": [0, 4], y: [1, 1], prix: [0, 1] } });
egal("poids", N.poids(rate, N.niveau(1)), { "6070": 5, veinte: 1, veinti: 1, y: 1 });
let avec = 0, sans = 0;
for (let s = 1; s <= 200; s++) {
  avec += N.serie({ niveau: 1, etat: rate, hasard: graine(s) }).filter(x => x.piege === "6070").length;
  sans += N.serie({ niveau: 1, hasard: graine(s) }).filter(x => x.piege === "6070").length;
}
if (avec < sans * 1.5) faux("les 60/70 ratés ne reviennent pas plus souvent :", avec, "contre", sans);
// Une question ratée revient 4 à 6 questions plus tard, avec un autre nombre du même piège.
for (let s = 1; s <= 100; s++) {
  const h = graine(s), qs = N.serie({ niveau: 1, hasard: h });
  const i = qs.findIndex((x, k) => k < 10 && x.sorte === "nombre" && x.piege !== "base");
  if (i < 0) continue;
  const avant = qs.length, k = N.faireRevenir(qs, i, h);
  if (k < i + 2 || qs.length !== avant) { faux(`retour n°${s}`, i, "→", k); continue; }
  if (qs[k].piege !== qs[i].piege || (qs[k].montre === qs[i].montre && qs[i].piege !== "veinte") || qs[k].type !== qs[i].type || !qs[k].revient) faux(`retour n°${s}`, qs[i].montre, "→", qs[k].montre);
  if (N.faireRevenir(qs, k, h) !== -1) faux(`retour n°${s} : une question revenue revient encore`);
}
// Le suivi : les 5 dernières séries, « acquis » après 3 séries tout justes.
let e = {};
const une = (ok, sur) => [...Array.from({ length: ok }, () => ({ q: { piege: "y" }, juste: true })), ...Array.from({ length: sur - ok }, () => ({ q: { piege: "y" }, juste: false }))];
for (const [ok, sur] of [[1, 3], [2, 2], [3, 3], [2, 3], [2, 2], [3, 3], [4, 4]]) e = N.apresSerie(e, { niv: 1, mode: "mezcla", le: "x", res: une(ok, sur) });
const sy = N.suivi(e, 1).find(r => r.cle === "y");
egal("suivi barres", sy.barres, [[3, 3], [2, 3], [2, 2], [3, 3], [4, 4]]);
egal("suivi total", [sy.ok, sy.sur, sy.acquis], [14, 15, true]);
e = N.apresSerie(e, { niv: 1, mode: "mezcla", le: "x", res: une(1, 2) });
egal("plus acquis après une erreur", N.suivi(e, 1).find(r => r.cle === "y").acquis, false);
egal("suivi du niveau 2 vide", N.suivi(e, 2), []);
// Les niveaux.
egal("niveau 1 ouvert après U2-L1", [N.niveauOuvert(N.niveau(1), new Set(["U1-L1"])), N.niveauOuvert(N.niveau(1), new Set(["U2-L1"]))], [false, true]);
egal("niveau 3 jamais ouvert", N.niveauOuvert(N.niveau(3), new Set(["U2-L3"])), false);

console.log(erreurs ? `\n${erreurs} erreur(s).` : "\nTout est bon.");
process.exit(erreurs ? 1 : 0);
