// Vérifie l'onglet « Grammaire » du tableau : les lignes que l'appli écrit (leçons pratiquées, état, scores, phrases à reprendre),
// l'envoi (seulement ce qui a changé, rien de noté si le script n'est pas à jour) et le script Google sur un faux tableau.
// Lancer depuis appli/ : node outils/test-onglet-grammaire.mjs
import fs from "fs";
import os from "os";
import path from "path";

const racine = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-onglet-grammaire-"));
for (const d of ["", "ecrans", "charlas"]) {
  fs.mkdirSync(path.join(tmp, d), { recursive: true });
  for (const f of fs.readdirSync(path.join(racine, d)).filter(f => f.endsWith(".js")))
    fs.writeFileSync(path.join(tmp, d, f), fs.readFileSync(path.join(racine, d, f), "utf8").replace(/\?v=\d+/g, ""));
}
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); }, removeItem: k => { delete memoire[k]; } };
globalThis.location ??= { search: "", hash: "" };
globalThis.document ??= { addEventListener() {}, querySelectorAll: () => [], querySelector: () => null, getElementById: () => null };

const G = await import(path.join(tmp, "grammaire.js"));
const { RESERVES } = await import(path.join(tmp, "grammaire-reserves.js"));
const V = await import(path.join(tmp, "progression.js"));
const E = await import(path.join(tmp, "ecrans/grammaire.js"));
const S = await import(path.join(tmp, "sauvegarde-google.js"));
let erreurs = 0, verifs = 0;
const egal = (a, b, quoi) => { verifs++; if (JSON.stringify(a) !== JSON.stringify(b)) { erreurs++; console.log("✗", quoi, "\n  reçu  ", JSON.stringify(a), "\n  voulu ", JSON.stringify(b)); } };

// 1. Les lignes.
const ctx = { jour: "2026-12-20", suivi: [] };
egal(E.lignesGrammaire(ctx), [], "rien de pratiqué : aucune ligne");
const ph = RESERVES["U12-L1"].phrases;
const bonne = p => p.fr.replace("___", `[${G.reponses(p)[0]}]`);
V.noterGrammaire("U12-L1", { le: "2026-12-18", ok: 4, sur: 6, ecoute: [1, 2], phrases: { [ph[0].fr]: false, [ph[1].fr]: true }, formes: {} });
egal(E.lignesGrammaire(ctx), [["U12-L1", RESERVES["U12-L1"].desc, "À travailler", "2026-12-18", "4/6", "", "1/2", "1", bonne(ph[0])]], "une série ratée");
V.noterGrammaire("U12-L1", { le: "2026-12-20", ok: 6, sur: 6, ecoute: null, phrases: { [ph[0].fr]: true, [ph[2].fr]: false }, formes: {} });
egal(E.lignesGrammaire(ctx)[0].slice(2), ["En bonne voie", "2026-12-20", "6/6", "4/6", "", "2", bonne(ph[2])], "une série réussie : l'état monte, la phrase réussie disparaît");
const suivi = [{ type: "leçon", lecon: "U12-L1", date: "2026-12-21", remarque: "Grammaire non validée : 60 %" }, { type: "leçon", lecon: "U9-L1", date: "2026-12-21", remarque: "Grammaire non validée" }];
egal(E.lignesGrammaire({ jour: "2026-12-22", suivi }).map(l => [l[0], l[2]]), [["U12-L1", "À travailler (noté par le prof)"]], "le prof fait descendre ; une leçon jamais pratiquée n'a pas de ligne");
egal(E.lignesGrammaire({ jour: "2027-03-01", suivi: [] })[0][2], "En bonne voie", "plus tard, l'état suit la date");
egal(G.ligneTableau("U2-L3", RESERVES["U2-L3"], { series: [{ le: "2026-12-18", ok: 5, sur: 6 }], phrases: {}, formes: { "y cuarto": { le: "2026-12-18", rate: true } } }, { etat: "bleu" })[8], "y cuarto", "leçon fabriquée : la forme ratée");
const toutes = Object.fromEntries(ph.map(p => [p.fr, { le: "2026-12-18", rate: true }]));
const longue = G.ligneTableau("U12-L1", RESERVES["U12-L1"], { series: [{ le: "2026-12-18", ok: 0, sur: 6 }], phrases: toutes, formes: {} }, { etat: "jaune" })[8];
egal([longue.split(" | ").length, longue.endsWith(`et ${ph.length - 8} autre(s)`)], [9, true], "8 phrases au plus, puis le nombre qui reste");

// 2. L'envoi : rien sans lien ; un script ancien ne note rien ; ensuite, seulement ce qui a changé.
const envois = [];
let reponse = { ok: false, erreur: "sauvegarde incomplète" };
globalThis.fetch = async (_, o) => { envois.push(JSON.parse(o.body)); return { ok: true, json: async () => reponse }; };
const avertir = console.warn; console.warn = () => {};
S.brancherAstuces(() => ctx);
egal([await S.envoyerGrammaire(), envois.length], [false, 0], "pas de lien : pas d'envoi");
memoire["oyb.google"] = JSON.stringify({ url: "https://exemple.test/exec", cle: "x" });
egal([await S.envoyerGrammaire(), envois.length], [false, 1], "script pas à jour : l'envoi échoue sans casse");
reponse = { ok: true, lignes: 1 };
egal([await S.envoyerGrammaire(), envois.length, envois[1].quoi, envois[1].lignes.length], [true, 2, "grammaire", 1], "script à jour : la ligne repart");
egal([await S.envoyerGrammaire(), envois.length], [false, 2], "rien de changé : pas d'envoi");
V.noterGrammaire("U3-L3", { le: "2026-12-20", ok: 5, sur: 6, ecoute: null, phrases: {}, formes: {} });
await S.envoyerGrammaire();
egal(envois[2].lignes.map(l => l[0]), ["U3-L3"], "seulement la leçon qui a changé");
console.warn = avertir;

// 3. Le script Google sur un faux tableau.
const sc = fs.readFileSync(path.join(racine, "outils/sauvegarde.gs"), "utf8");
const grille = [], formats = [];
let cree = null;
const feuille = {
  getMaxRows: () => 1000, getLastRow: () => grille.length, setFrozenRows() {},
  getRange(r, c, nr = 1, nc = 1) {
    const z = { setNumberFormat: x => { formats.push(x); return z; }, setFontWeight: () => z,
      getDisplayValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => String(grille[r - 1 + i]?.[c - 1 + j] ?? ""))),
      setValues: v => { v.forEach((l, i) => { grille[r - 1 + i] = [...l]; }); return z; } };
    return z;
  },
};
const classeur = { getSheetByName: n => cree === n ? feuille : null, getSheets: () => [1, 2, 3], insertSheet: (n, i) => { cree = n; egal(i, 3, "l'onglet est créé au bout"); return feuille; } };
const json = t => ({ setMimeType: () => JSON.parse(t) });
const gs = new Function("SpreadsheetApp", "LockService", "PropertiesService", "ContentService", sc + "\nreturn { doPost, COLONNES_GRAMMAIRE };")(
  { openById: () => classeur }, { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  { getScriptProperties: () => ({ getProperty: () => "x" }) }, { createTextOutput: json, MimeType: { JSON: 1 } });
const poster = o => gs.doPost({ postData: { contents: JSON.stringify(o) } });
egal(gs.COLONNES_GRAMMAIRE, G.COLONNES_GRAMMAIRE, "les titres du script = ceux de l'appli");
egal(poster({ cle: "faux", quoi: "grammaire", lignes: [] }).ok, false, "sans la bonne clé : refusé");
egal(poster({ cle: "x", quoi: "grammaire" }).ok, false, "envoi incomplet : refusé");
const [l1, l2] = [envois[1].lignes[0], envois[2].lignes[0]];
egal(poster({ cle: "x", quoi: "grammaire", lignes: [l1, l2] }), { ok: true, lignes: 2 }, "deux lignes écrites");
egal([cree, grille[0], grille.length], ["Grammaire", G.COLONNES_GRAMMAIRE, 3], "l'onglet a ses titres et deux leçons");
poster({ cle: "x", quoi: "grammaire", lignes: [[...l1.slice(0, 4), "3/6", ...l1.slice(5)]] });
egal([grille.length, grille[1][4], grille[2][0]], [3, "3/6", "U3-L3"], "la même leçon est remplacée, pas ajoutée");
egal(formats.every(x => x === "@"), true, "tout est en texte (« 5/6 » n'est pas une date)");

if (erreurs) { console.log(`${erreurs} erreur(s) sur ${verifs} vérifications.`); process.exit(1); }
console.log(`Onglet « Grammaire » : tout est bon (${verifs} vérifications).`);
