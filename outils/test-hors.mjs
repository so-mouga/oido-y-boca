// Vérifie l'onglet « Hors du livre » (chantier 31) et ce que l'appli en fait :
//   - la liste : 200 mots au plus, chacun avec son sens, sa catégorie et son exemple, sans doublon, et aucun dans le livre
//     (ni une carte du Vocabulaire, ni une de ses formes) ;
//   - l'exemple : il contient le mot (retrouvé comme la bulle : forme, pluriel, verbe conjugué) et au plus 1 autre mot pas encore vu
//     à la fin de l'unité 4 (les cartes du livre jusqu'à U4-L6, leurs verbes, les petits mots), qui a alors son aide
//     (« mot = sens », avec la leçon du livre s'il y arrive plus tard) ;
//   - les verbes : l'appli connaît leurs formes (réguliers, ou irréguliers de controles.js) ;
//   - le moteur : un mot pas appris n'est vu nulle part (Dico, cartes, Misión, jeux) ; « L'apprendre maintenant » le rend vu
//     le lendemain partout, avec sa source pour « Appris en plus » ; la croix l'enlève et « Annuler » le remet ;
//   - l'aide de la carte 5 (« cerveza = bière », sans leçon) reste tant que le mot n'est pas appris, puis se cache.
// Lancer depuis appli/ : node outils/test-hors.mjs [vocabulaire.csv] [hors-du-livre.csv]
// Sans chemins, le test lit les onglets « Vocabulaire » et « Hors du livre » du Sheet directement.
import fs from "fs";
import os from "os";
import path from "path";

const ici = path.dirname(new URL(import.meta.url).pathname);
const racine = path.join(ici, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-hors-"));
for (const f of fs.readdirSync(racine).filter(f => f.endsWith(".js")))
  fs.writeFileSync(path.join(tmp, f), fs.readFileSync(path.join(racine, f), "utf8").replace(/\?v=\d+/g, ""));
// Les écrans aussi (motsDus est dans ecrans/pratique.js), et ce qu'ils importent (charlas/).
for (const d of ["ecrans", "charlas"]) {
  fs.mkdirSync(path.join(tmp, d));
  for (const f of fs.readdirSync(path.join(racine, d)).filter(f => f.endsWith(".js")))
    fs.writeFileSync(path.join(tmp, d, f), fs.readFileSync(path.join(racine, d, f), "utf8").replace(/\?v=\d+/g, ""));
}
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); }, removeItem: k => { delete memoire[k]; } };

const { lireCsv, versMots, versHors } = await import(path.join(tmp, "donnees.js"));
const { LECONS } = await import(path.join(tmp, "position.js"));
const { verbeDe, rangLecon, motVu, motsDuDico, motsHors, normaliser } = await import(path.join(tmp, "dico.js"));
const Tc = await import(path.join(tmp, "toucher.js"));
const O = await import(path.join(tmp, "oreille.js"));
const P = await import(path.join(tmp, "progression.js"));
const C = await import(path.join(tmp, "controles.js"));
const J = await import(path.join(tmp, "jeux.js"));
const { tousLesVerbes, suggestions } = await import(path.join(tmp, "verbes.js"));

const ADRESSE = n => `https://docs.google.com/spreadsheets/d/1xG8SU6emfDAjz8Xxh_GTXEgxm5i_G2ixCXKIkcobKxQ/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(n)}`;
const lire = async (arg, nom) => arg ? fs.readFileSync(arg, "utf8") : await (await fetch(ADRESSE(nom))).text();
const mots = versMots(lireCsv(await lire(process.argv[2], "Vocabulaire")));
const hors = versHors(lireCsv(await lire(process.argv[3], "Hors du livre")));

let fautes = 0;
const faute = t => { fautes++; console.log("✗ " + t); };

// ── La liste ──
if (!hors.length) faute("l'onglet « Hors du livre » est vide ou ses titres sont introuvables (espagnol, français, catégorie, exemple)");
if (hors.length > 200) faute(`${hors.length} mots : 200 au plus (Kevin, 1er déc.)`);
const CATS = ["verbe", "nom", "adjectif", "expression", "question", "adverbe", "mot-outil"];
const ids = new Set();
for (const m of hors) {
  if (ids.has(m.id)) faute(`${m.es} : deux fois dans la liste`);
  ids.add(m.id);
  if (!CATS.includes(m.categorie.toLowerCase())) faute(`${m.es} : catégorie « ${m.categorie} » inconnue (${CATS.join(", ")})`);
  if (!m.ex) faute(`${m.es} : pas d'exemple`);
}
// Tout le livre fait : un mot de la liste ne doit être ni une carte, ni une forme d'une carte du Vocabulaire.
const tout = { mots, hors: [], pos: { faites: new Set(LECONS.map(l => l.id)), dateFaite: {} }, jour: "2026-12-02" };
for (const m of hors) {
  const cle = m.es.replace(/\([^)]*\)/g, " ").split("/")[0].toLocaleLowerCase("es").replace(/[¿?¡!.,]/g, "").replace(/^(el|la|los|las)\s+/, "").trim();
  const s = Tc.sens(tout, cle);
  const carte = s.carte && !s.carte.partiel ? s.carte.m : s.verbes.find(v => v.x.carte)?.x.carte;
  if (carte) faute(`${m.es} : déjà dans le livre (${carte.es}, ${carte.lecon})`);
}

// ── Les verbes : l'appli connaît leurs formes ──
for (const m of hors.filter(m => m.categorie === "verbe")) {
  const vb = verbeDe(m);
  if (!vb?.formes) faute(`${m.es} : l'appli ne connaît pas ses formes (à ajouter dans dico.js, REGULIERS ou PARTICULIERS)`);
}
const ATTENDU = { coger: "cojo", "oír": "oigo", "reír": "río", "sonreír": "sonrío", morir: "muero" };
for (const [v, f] of Object.entries(ATTENDU)) if (C.conjuguer(v, 0, v === "morir" ? "ue" : undefined) !== f) faute(`${v} : « ${C.conjuguer(v, 0)} » au lieu de « ${f} »`);
if (suggestions({ ...tout, hors, pos: { faites: new Set(), dateFaite: {} } }, 500).some(x => x.carte?.hors)) faute("un verbe hors du livre est proposé dans « À apprendre ensuite »");

// ── Les exemples ──
const ctx = { mots, hors, pos: { faites: new Set(LECONS.map(l => l.id)), dateFaite: {} }, jour: "2026-12-02" };
const FIN = rangLecon("U4-L6");
const connuU4 = es => {
  // Un groupe que la bulle connaît plus tard (« esta noche », « qué bien ») : connu si chacun de ses mots l'est.
  if (es.includes(" ") && !connuSeul(es)) return es.split(" ").every(connuSeul);
  return connuSeul(es);
};
const connuSeul = es => {
  const s = Tc.sens(ctx, es);
  if (s.petit) return true;
  if (s.carte && !s.carte.m.hors && rangLecon(s.carte.m.lecon) <= FIN) return true;
  return s.verbes.some(v => v.x.carte && !v.x.carte.hors && rangLecon(v.x.carte.lecon) <= FIN);
};
const sansArticle = t => normaliser(t).replace(/^(el|la|los|las|un|una) /, "");
let nAides = 0;
for (const m of hors) {
  if (!m.ex) continue;
  const morceaux = Tc.decouper(m.ex, ctx).filter(x => x.cle);
  const estLui = x => { const s = Tc.sens(ctx, x.cle); return s.carte?.m === m || s.verbes.some(v => v.x.carte === m); };
  if (!morceaux.some(estLui)) { faute(`${m.es} : l'exemple ne contient pas le mot (« ${m.ex} »)`); continue; }
  const nouveaux = morceaux.filter(x => !estLui(x) && !connuU4(x.cle)).map(x => x.t);
  const aide = O.lireAide(m.exAide);
  if (nouveaux.length > 1) faute(`${m.es} : ${nouveaux.length} mots pas encore vus en U4 dans « ${m.ex} » : ${nouveaux.join(", ")}`);
  else if (nouveaux.length === 1 && (!aide || sansArticle(aide.es) !== sansArticle(nouveaux[0]))) faute(`${m.es} : « ${nouveaux[0]} » n'est pas vu en U4 et n'a pas son aide (« ${m.exAide} »)`);
  else if (!nouveaux.length && aide) faute(`${m.es} : aide « ${m.exAide} » inutile, aucun mot nouveau dans « ${m.ex} »`);
  if (aide) {
    nAides++;
    // Un mot du livre : sa leçon, pour que l'aide se cache quand elle est faite.
    const cartes = O.cartesDeLAide({ ...ctx, hors: [] }, aide.es).filter(c => !c.moi);
    const livre = cartes[0];
    if (livre && !cartes.some(c => c.lecon === aide.lecon)) faute(`${m.es} : l'aide « ${aide.es} » arrive en ${livre.lecon} : écrire « ${aide.es} = ${aide.fr} (${livre.lecon}) »`);
  }
}

// ── Le moteur ──
P.restaurer({ etat: { ...JSON.parse(P.donneesSauvegarde("2026-12-01")), mots: {}, avance: {}, avanceVia: {}, mesMots: [] } });
const u1 = { mots, hors, motsParLecon: {}, pos: { faites: new Set(["U1-L1"]), dateFaite: { "U1-L1": "2026-11-20" } }, jour: "2026-12-01" };
for (const m of mots) (u1.motsParLecon[m.lecon] ||= []).push(m);
const cerveza = hors.find(m => m.es === "la cerveza");
if (!cerveza) faute("« la cerveza » manque dans la liste");
else {
  if (motVu(u1, cerveza)) faute("cerveza est vu sans avoir été appris");
  if (motsDuDico(u1).includes(cerveza)) faute("cerveza est dans le Dico sans avoir été appris");
  if (!motsHors(u1).includes(cerveza)) faute("cerveza n'est pas dans « Hors du livre » du Dico");
  if (Tc.statut(u1, cerveza).cas !== "hors") faute("la bulle ne dit pas « hors du livre » pour cerveza");
  if (J.motsConnus({ mots: [...mots, ...hors], faites: u1.pos.faites, avance: P.apprisEnAvance }).includes(cerveza)) faute("cerveza est dans les jeux sans avoir été appris");
  // L'aide de la carte 5 « cerveza = bière » (sans leçon) reste tant que le mot n'est pas appris.
  const avecAide = mots.find(m => /^cerveza\s*=/.test(m.exAide || ""));
  if (avecAide && !O.aideOreille(u1, avecAide)) faute("l'aide « cerveza = bière » ne s'affiche pas avant d'apprendre le mot");
  P.apprendreEnAvance(cerveza.id, "2026-12-01", "Mi novela, ch. 12");
  if (!motVu(u1, cerveza) || !motsDuDico(u1).includes(cerveza) || motsHors(u1).includes(cerveza)) faute("cerveza appris n'est pas passé dans le Dico");
  if (P.sourceAvance(cerveza.id) !== "Mi novela, ch. 12") faute("la source de cerveza n'est pas gardée");
  if (avecAide && O.aideOreille(u1, avecAide)) faute("l'aide « cerveza = bière » reste affichée après « L'apprendre maintenant »");
  if (Tc.statut(u1, cerveza).cas !== "appris") faute("la bulle ne dit pas « appris » pour cerveza");
  if (!J.motsConnus({ mots: [...mots, ...hors], faites: u1.pos.faites, avance: P.apprisEnAvance }).includes(cerveza)) faute("cerveza appris n'est pas dans les jeux");
  // Les cartes : le lendemain, pas le jour même (comme un mot du livre appris en avance).
  const { motsDus } = await import(path.join(tmp, "ecrans", "pratique.js")).catch(e => { faute(`ecrans/pratique.js ne se charge pas : ${e.message}`); return {}; });
  if (motsDus) {
    if (motsDus(u1).some(c => c.mot === cerveza)) faute("cerveza est dans les cartes le jour même");
    if (!motsDus({ ...u1, jour: "2026-12-02" }).some(c => c.mot === cerveza)) faute("cerveza n'est pas dans les cartes le lendemain");
  }
  // La croix de « Appris en plus », puis « Annuler ».
  const avant = P.oublierAvance(cerveza.id);
  if (motVu(u1, cerveza) || P.sourceAvance(cerveza.id)) faute("la croix n'a pas sorti cerveza");
  P.remettreAvance(avant);
  if (!motVu(u1, cerveza) || P.sourceAvance(cerveza.id) !== "Mi novela, ch. 12") faute("« Annuler » n'a pas remis cerveza");
}
// Un verbe hors du livre appris se touche conjugué (« cojo ») et compte dans les verbes.
const coger = hors.find(m => m.es === "coger");
if (coger) {
  const s = Tc.sens(u1, "cojo");
  if (!s.verbes.some(v => v.x.carte === coger)) faute("« cojo » ne retrouve pas coger dans la bulle");
  if (!tousLesVerbes(u1).some(x => x.carte === coger)) faute("coger n'est pas dans les verbes de l'appli");
}

console.log(`${hors.length} mots hors du livre, ${hors.filter(m => m.categorie === "verbe").length} verbes, ${nAides} exemples avec une aide.`);
if (fautes) { console.log(`${fautes} problème(s).`); process.exit(1); }
console.log("Tout est bon : la liste, les exemples, les verbes, et « L'apprendre maintenant » partout.");
