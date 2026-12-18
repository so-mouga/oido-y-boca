// Vérifie « Pratiquer la grammaire » (chantier 34) :
// 1. l'état d'une leçon (⚪ 🟡 🔵 🟢 : 80 %, 3 jours d'écart, 30 jours, les alertes du prof) ;
// 2. les alertes du prof : « Grammaire non validée » dans Suivi, « (U3-L3, …, à suivre) » dans le carnet ;
// 3. le tirage : une phrase par personne, les groupes, ser / estar équilibrés, les ratées d'abord puis les plus anciennes,
//    les formes qui tournent, 2 phrases à l'écoute ;
// 4. la correction d'une ligne (accent oublié juste, chiffres à l'écoute) et les phrases fabriquées (nombres, heure, dates) ;
// 5. les réserves : un seul trou par phrase, pas deux fois la même, assez de phrases, toutes les personnes ;
// 6. les mots : que des mots déjà vus dans l'ordre de PLAN_JUIN (prof, 18 déc.), sans aide « mot = sens ».
//    « Déjà vu » : jusqu'à la fin de l'unité de la leçon (comme test-mots-vus), ou jusqu'à DEPUIS (la dernière leçon faite
//    quand la réserve a été écrite : les leçons d'avant peuvent reprendre ses mots). Le verbe donné (v) compte comme vu
//    seulement si son infinitif est déjà vu (*preferir* est dans la grammaire de U3-L5, *quedarse* nulle part).
// Lancer depuis appli/ : node outils/test-grammaire.mjs [chemin/vers/vocabulaire.csv]
import fs from "fs";
import os from "os";
import path from "path";

const ici = path.dirname(new URL(import.meta.url).pathname);
const racine = path.join(ici, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-grammaire-"));
for (const f of fs.readdirSync(racine).filter(f => f.endsWith(".js"))) fs.copyFileSync(path.join(racine, f), path.join(tmp, f));
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); } };

const G = await import(path.join(tmp, "grammaire.js"));
const { RESERVES } = await import(path.join(tmp, "grammaire-reserves.js"));
const { lireCsv, versMots } = await import(path.join(tmp, "donnees.js"));
const { conjuguer, TEMPS } = await import(path.join(tmp, "controles.js"));
const { verbeDe } = await import(path.join(tmp, "dico.js"));
const { LECONS, PLAN_JUIN, rangPlan, finUnitePlan, debutUnite, lecon: trouverLecon } = await import(path.join(tmp, "position.js"));
const { NOMS } = await import(path.join(tmp, "lectures.js"));
const { lireCarnet } = await import(path.join(tmp, "carnet.js"));

let erreurs = 0;
const ko = m => { console.log("✗", m); erreurs++; };
const egal = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) ko(`${m} : ${JSON.stringify(a)} au lieu de ${JSON.stringify(b)}`); };
// Un hasard qui se répète, pour des tirages reproductibles.
const graine = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

// ——— 1. l'état ———
const S = (le, ok, sur = 6) => ({ le, ok, sur });
egal(G.etatGrammaire(null, "2026-12-18").etat, "gris", "jamais pratiquée");
egal(G.etatGrammaire({ series: [S("2026-12-18", 4)] }, "2026-12-18").etat, "jaune", "4/6 (67 %)");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5)] }, "2026-12-18").etat, "bleu", "5/6 (83 %) une fois");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5)] }, "2026-12-18").viser, "2026-12-21", "refaire 3 jours après pour viser Acquise");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5), S("2026-12-20", 6)] }, "2026-12-20").etat, "bleu", "deux fois, 2 jours d'écart");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5), S("2026-12-21", 6)] }, "2026-12-21").etat, "vert", "deux fois, 3 jours d'écart");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5), S("2026-12-21", 6)] }, "2027-01-20").etat, "vert", "30 jours sans pratique : encore acquise");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5), S("2026-12-21", 6)] }, "2027-01-21").etat, "bleu", "31 jours sans pratique : en bonne voie");
egal(G.etatGrammaire({ series: [S("2026-12-18", 6), S("2026-12-19", 3), S("2026-12-22", 6)] }, "2026-12-22").etat, "bleu", "un raté entre deux réussites : on repart du raté");
egal(G.etatGrammaire({ series: [S("2026-12-18", 6), S("2026-12-21", 6), S("2026-12-22", 2)] }, "2026-12-22").etat, "jaune", "acquise puis ratée");
// Les alertes du prof : 🟡 jusqu'à une série réussie le jour même ou après.
const alerte = [{ date: "2026-12-18", texte: "Le prof : à suivre." }];
egal(G.etatGrammaire({ series: [S("2026-12-16", 6), S("2026-12-17", 6)] }, "2026-12-18", alerte).etat, "jaune", "une alerte après des réussites");
egal(G.etatGrammaire({ series: [] }, "2026-12-18", alerte).etat, "jaune", "une alerte sans pratique");
egal(G.etatGrammaire({ series: [S("2026-12-18", 5)] }, "2026-12-18", alerte).etat, "bleu", "une alerte levée par une série réussie le même jour");
egal(G.etatGrammaire({ series: [S("2026-12-19", 4)] }, "2026-12-19", alerte).etat, "jaune", "une alerte, puis une série ratée");
egal(G.etatGrammaire({ series: [S("2026-12-18", 4)] }, "2026-12-18", alerte).raison, "Le prof : à suivre.", "la raison de l'alerte");

// ——— 2. les alertes du prof ———
egal(G.nonValidees([
  { date: "2026-12-11", type: "leçon", lecon: "U2-L5", remarque: "Grammaire non validée : 63 %.", rang: 1 },
  { date: "2026-12-12", type: "consolidation", lecon: "U2-L5", remarque: "Grammaire validée : 88 %.", rang: 2 },
  { date: "2026-12-16", type: "leçon", lecon: "U3-L3", remarque: "Grammaire non validée : 70 %.", rang: 3 },
  { date: "2026-12-17", type: "leçon", lecon: "U3-L4", remarque: "Petit rappel : la grammaire non validée hier…", rang: 4 },
]), { "U3-L3": "2026-12-16" }, "Suivi : le dernier verdict de chaque leçon");
const carnet = lireCarnet({ tableau: [
  ["Erreur", "Bonne forme", "Règle en une ligne", "Vue (fois)", "Sens (français)"],
  ["después de me ducho", "después de ducharme", "Verbe en -se après de : infinitif avec me, te, se, nos, os collé à la fin. (U3-L3, ajouté à ma demande, à suivre)", "3", ""],
  ["después de desayunamos", "después de desayunar", "Après de : toujours l'infinitif. (à suivre, U3-L3)", "2", ""],
  ["viveis (vosotros)", "vivís", "Vosotros : -áis, -éis, -ís. (à suivre)", "8", ""],
  ["Blanca trabaja a la recepción", "Blanca trabaja en la recepción", "Lieu : en (U1-L3).", "10", ""],
] });
egal(G.aSuivre(carnet).map(a => a.lecon), ["U3-L3", "U3-L3"], "carnet : le code ET « à suivre », dans n'importe quel ordre ; sans code, ignorée");

// ——— 3. le tirage ———
const r33 = RESERVES["U3-L3"];
for (let k = 1; k <= 20; k++) {
  const t = G.tirer(r33, {}, graine(k));
  egal(t.ecrit.map(x => x.p).sort(), [0, 1, 2, 3, 4, 5], `U3-L3 tirage ${k} : une phrase par personne`);
  egal(t.ecoute.length, 2, `U3-L3 tirage ${k} : 2 phrases à l'écoute`);
  if (t.ecoute.some(e => t.ecrit.some(x => x.cle === e.cle))) ko(`U3-L3 tirage ${k} : une phrase à la fois à l'écrit et à l'écoute`);
}
// Les ratées d'abord : la phrase ratée de nosotros sort à chaque fois ; puis les jamais vues avant les vues.
const rateeNos = "Nos duchamos ___.";
const vuesNos = Object.fromEntries(r33.phrases.filter(x => x.p === 3 && x.fr !== rateeNos).map(x => [x.fr, { le: "2026-12-17", rate: false }]));
for (let k = 1; k <= 10; k++) {
  const t = G.tirer(r33, { phrases: { ...vuesNos, [rateeNos]: { le: "2026-12-18", rate: true } } }, graine(k));
  if (!t.ecrit.some(x => x.fr === rateeNos)) ko(`la phrase ratée revient (tirage ${k})`);
}
const vieilles = { "___, desayunamos.": { le: "2026-12-01", rate: false }, "Nos duchamos ___.": { le: "2026-12-17", rate: false },
  "Blanca y yo ___ antes de desayunar.": { le: "2026-12-17", rate: false }, "Blanca y yo trabajamos ___.": { le: "2026-12-17", rate: false } };
for (let k = 1; k <= 10; k++) {
  const t = G.tirer(r33, { phrases: vieilles }, graine(k));
  if (!t.ecrit.some(x => x.fr === "___, desayunamos.")) ko(`la phrase vue il y a le plus longtemps sort (tirage ${k})`);
}
// Les groupes : U3-L6, 4 phrases d'ir seul et 2 avec al / a la, sur 6 personnes différentes.
for (let k = 1; k <= 20; k++) {
  const t = G.tirer(RESERVES["U3-L6"], {}, graine(k));
  egal(t.ecrit.filter(x => !x.g).length, 4, `U3-L6 tirage ${k} : 4 phrases d'ir seul`);
  egal(t.ecrit.filter(x => x.g === 1).length, 2, `U3-L6 tirage ${k} : 2 phrases avec al / a la`);
  egal(t.ecrit.map(x => x.p).sort(), [0, 1, 2, 3, 4, 5], `U3-L6 tirage ${k} : six personnes différentes`);
}
// Ser ou estar (U1-L5) : 3 phrases de choix, jamais 3 fois la même réponse.
for (let k = 1; k <= 30; k++) {
  const t = G.tirer(RESERVES["U1-L5"], {}, graine(k));
  const c = t.ecrit.filter(x => x.choix);
  if (c.length !== 3 || c.every(x => x.choix === c[0].choix)) ko(`U1-L5 tirage ${k} : ser et estar mélangés (${c.map(x => x.choix)})`);
}
// Les formes fabriquées : 6 formes différentes ; celles déjà vues hier passent après celles jamais vues.
for (const [id, gen] of [["U2-L2", "nombres100"], ["U2-L3", "heure"], ["U2-L5", "dates"]]) {
  const formes = G.GENERATEURS[gen].formes;
  for (let k = 1; k <= 10; k++) {
    const t = G.tirer(RESERVES[id], {}, graine(k));
    egal(new Set(t.ecrit.map(x => x.f)).size, 6, `${id} tirage ${k} : 6 formes différentes`);
    egal(t.ecoute.length, 2, `${id} tirage ${k} : 2 à l'écoute`);
    for (const q of t.ecrit) if (!q.es?.length) ko(`${id} : une question sans réponse`);
    for (const q of t.ecoute) if (!q.dire || !q.chiffres?.length) ko(`${id} : une écoute sans voix ou sans chiffres`);
  }
}
// U2-L1 : 3 phrases de tener (3 personnes différentes) + 3 nombres de 0 à 20 différents.
for (let k = 1; k <= 10; k++) {
  const t = G.tirer(RESERVES["U2-L1"], {}, graine(k));
  const n = t.ecrit.filter(x => x.f === "0 à 20");
  egal(n.length, 3, `U2-L1 tirage ${k} : 3 nombres`);
  egal(new Set(n.map(x => x.cle)).size, 3, `U2-L1 tirage ${k} : 3 nombres différents`);
  egal(new Set(t.ecrit.filter(x => x.v).map(x => x.p)).size, 3, `U2-L1 tirage ${k} : tener à 3 personnes`);
}

// ——— 4. la correction et les phrases fabriquées ———
const ph = r33.phrases.find(x => x.fr === "Nos duchamos ___.");
egal(G.jugerLigne(ph, "antes de vestirnos").ok, true, "la bonne réponse");
egal(G.jugerLigne(ph, "Antes de vestirnos").ok, true, "la majuscule ne compte pas");
egal(G.jugerLigne(ph, "antes de vestiramos").ok, false, "« vestiramos » (l'erreur de Kevin)");
egal(G.jugerLigne(ph, "").ok, false, "vide");
egal(G.jugerLigne({ fr: "___", v: "ir", p: 4 }, "vais").ok, true, "ir, vosotros");
egal(G.jugerLigne({ fr: "___", es: ["está"] }, "esta"), { ok: true, accents: true }, "l'accent oublié compte juste, signalé");
egal(G.jugerLigne({ fr: "___", chiffres: ["1045", "2245"] }, "10:45").ok, true, "l'heure en chiffres");
egal(G.jugerLigne({ fr: "___", chiffres: ["1045", "2245"] }, "10 h 45").ok, true, "l'heure en chiffres, avec h");
// L'accent qui change le sens : faux à partir de U12, dans l'ordre du plan (Kevin, 18 déc.) ; les autres restent justes.
{
  const ps = (v, p, x) => ({ fr: "___", v, p, t: "ps", ...x });
  for (const id of ["U1-L4", "U9-L1", "U11-L6", "U16-L1"]) egal(G.accentCompte(id), false, `${id} : avant U12 dans le plan, l'accent oublié reste juste`);
  for (const id of ["U12-L1", "U15-L5", "U24-L5"]) egal(G.accentCompte(id), true, `${id} : l'accent compte`);
  egal(G.jugerLigne(ps("hablar", 2), "hablo"), { ok: true, accents: true }, "hablo pour habló, avant U12 : juste, avec le rappel");
  egal(G.jugerLigne(ps("hablar", 2), "hablo", true), { ok: false, accents: false, sens: ["hablo", "habló"] }, "hablo pour habló : faux");
  egal(G.jugerLigne(ps("hablar", 0), "Hable", true).ok, false, "hable pour hablé : faux");
  egal(G.jugerLigne({ fr: "___", v: "trabajar", p: 0 }, "trabajó", true).ok, false, "trabajó pour trabajo : faux");
  egal(G.jugerLigne(ps("hablar", 2), "habló", true), { ok: true, accents: false }, "habló : juste");
  egal(G.jugerLigne({ fr: "___", es: ["me preguntó si"] }, "me pregunto si", true).ok, false, "dans un morceau : me pregunto si");
  egal(G.jugerLigne({ fr: "___", es: ["está"] }, "esta", true).ok, false, "esta pour está : faux");
  for (const [q, t] of [[ps("comer", 0), "comi"], [ps("empezar", 2), "empezo"], [ps("jugar", 0), "jugue"], [{ fr: "___", v: "tener", p: 0, t: "imp" }, "tenia"]])
    egal(G.jugerLigne(q, t, true), { ok: true, accents: true }, `${t} : juste, avec le rappel`);
  const dit = (q, t, ...mots) => { const x = G.pourquoi(q, t, true); for (const m of mots) if (!x.includes(m)) ko(`« ${t} » : l'explication devrait dire « ${m} » (${x})`); };
  dit(ps("hablar", 2), "hablo", "**hablo** = je parle", "**habló** = il, elle a parlé");
  dit(ps("hablar", 0), "hablo", "*hablo* = je parle");
  // Chaque réponse accentuée à partir de U12 : si, sans accent, c'est une autre forme du verbe, son sens doit être écrit.
  const sans = w => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const PAS_UNE_FORME = new Set(["empecé", "jugué", "acosté"]); // au présent : empiece, juegue, acueste
  for (const [id, r] of Object.entries(RESERVES)) if (G.accentCompte(id)) for (const q of r.phrases || []) for (const rep of G.reponses(q)) for (const w of rep.toLowerCase().split(" ")) {
    const inf = (q.v || "").replace(/se$/, ""), nuW = sans(w);
    if (nuW === w || PAS_UNE_FORME.has(w)) continue;
    const autre = /é$/.test(w) && /ar$/.test(inf) && q.t === "ps"
      || q.v && Object.keys(TEMPS).some(t => [0, 1, 2, 3, 4, 5].some(p => conjuguer(inf, p, q.d, t) === nuW));
    if (autre && !(G.SENS_ACCENT[w] && G.SENS_ACCENT[nuW])) ko(`${id} : « ${nuW} » existe aussi : écrire le sens de ${w} et ${nuW} dans SENS_ACCENT`);
  }
}
if (!G.pourquoi({ fr: "___", v: "ir", p: 5 }, "vamos").includes("*vamos*, c'est *nosotros*")) ko("« vamos » pour ellos : la règle dit que c'est nosotros");
const h1 = G.GENERATEURS.heure;
const heure = (f, x) => { let q; for (let k = 1; k < 3000 && !q; k++) { const c = h1.faire(f, "ecrire", graine(k * 104729 + 12345)); if (x(c)) q = c; } return q; };
egal(heure("menos cuarto", q => q.indice === "il est 12 h 45")?.es[0], "Es la una menos cuarto", "12 h 45 → la una menos cuarto");
egal(heure("menos cuarto", q => q.indice === "il est 10 h 45")?.es[0], "Son las once menos cuarto", "10 h 45 → las once menos cuarto");
egal(heure("l'heure juste", q => q.indice === "il est 1 h")?.es[0], "Es la una", "1 h → es la una");
egal(heure("a las", q => q.indice === "à 1 h")?.es[0], "a la una", "à 1 h → a la una");
egal(G.GENERATEURS.dates.faire("en + année", "ecrire", graine(3)).es[0].startsWith("en dos mil"), true, "en + année");

// ——— 5. les réserves ———
const SANS_BOUTON = ["U1-L6", "Noël-L1", "Noël-L2", "Noël-L3"];
for (const id of SANS_BOUTON) if (RESERVES[id]) ko(`${id} ne doit pas avoir de bouton (prof, 18 déc.)`);
for (const [id, r] of Object.entries(RESERVES)) {
  if (!trouverLecon(id)) ko(`${id} : leçon inconnue`);
  if (!r.titre || !r.consigne || !r.desc) ko(`${id} : il manque titre, consigne ou desc`);
  if (r.gen) { if (!G.GENERATEURS[r.gen]) ko(`${id} : générateur inconnu ${r.gen}`); continue; }
  const phs = r.phrases || [];
  const vus = new Set();
  for (const q of phs) {
    if ((q.fr.match(/___/g) || []).length !== 1) ko(`${id} : « ${q.fr} » doit avoir un seul trou`);
    if (vus.has(q.fr)) ko(`${id} : « ${q.fr} » deux fois`);
    vus.add(q.fr);
    if (!q.v && !q.es) ko(`${id} : « ${q.fr} » sans verbe ni réponse`);
    if (!q.v && !q.expl) ko(`${id} : « ${q.fr} » sans explication`);
    if (q.v) { try { conjuguer(q.v, q.p, q.d); } catch { ko(`${id} : ${q.v} ne se conjugue pas`); } }
    if (q.v && q.p == null) ko(`${id} : « ${q.fr} » a un verbe mais pas de personne`);
    // Seulement la réponse montrée : une autre bonne réponse peut être plus longue (« un sitio en el que »).
    for (const r_ of G.reponses(q).slice(0, 1)) if (r_.split(/\s+/).length > 4) ko(`${id} : « ${r_} » : pas de phrase entière dans un trou`);
  }
  const nb = phs.length + (r.gens ? 6 : 0);
  if (nb < 12) ko(`${id} : seulement ${phs.length} phrases (il en faut au moins 12)`);
  if (r.sorte === "personnes") for (let p = 0; p < 6; p++) if (phs.filter(q => q.p === p).length < 2) ko(`${id} : moins de 2 phrases pour la personne ${p}`);
  if (r.sorte === "groupes") r.groupes.forEach((n, g) => { if (!r.gens?.[g] && phs.filter(q => (q.g || 0) === g).length < n + 1) ko(`${id} : le groupe ${g} a trop peu de phrases`); });
}

// ——— 6. que des mots déjà vus ———
const DEPUIS = "U3-L3"; // la dernière leçon faite quand les réserves ont été écrites (18 déc. 2026)
const csv = process.argv[2] ? fs.readFileSync(process.argv[2], "utf8")
  : await (await fetch("https://docs.google.com/spreadsheets/d/1xG8SU6emfDAjz8Xxh_GTXEgxm5i_G2ixCXKIkcobKxQ/gviz/tq?tqx=out:csv&sheet=Vocabulaire")).text();
const mots = versMots(lireCsv(csv));
const min = s => s.toLocaleLowerCase("es");
const motsDe = s => (min(s || "").match(/\p{L}+/gu) || []);
// Les petits mots de grammaire par unité : la même liste que test-mots-vus.mjs, lue dans son code (une seule liste à tenir).
const OUTILS = new Function(`return ${fs.readFileSync(path.join(ici, "test-mots-vus.mjs"), "utf8").match(/const OUTILS = (\{[\s\S]*?\n\});/)[1]}`)();
const sansAccent = w => w.normalize("NFD").replace(/[́]/g, "").normalize("NFC");
const nombres = w => [/[aeiouáéó]$/.test(w) ? w + "s" : /[áéíóú][ns]$/.test(w) ? sansAccent(w) + "es" : /z$/.test(w) ? w.slice(0, -1) + "ces" : w + "es",
  w.endsWith("s") && w.slice(0, -1), w.endsWith("es") && w.slice(0, -2)].filter(Boolean);
const feminin = w => [w.replace(/o$/, "a"), w.replace(/os$/, "as")];
const PROPRES = new Set([...NOMS, "galicia", "francia", "españa", "huesca", "zaragoza", "marta", "rosa", "isabel", "pablo", "carlos"]);
const GERONDIFS = { dormir: "durmiendo", pedir: "pidiendo", servir: "sirviendo", vestir: "vistiendo", decir: "diciendo", venir: "viniendo", poder: "pudiendo", preferir: "prefiriendo", ir: "yendo" };
function formes(v, d, rang, se) {
  const out = new Set();
  const inf = v.replace(/se$/, "");
  for (const def of Object.values(TEMPS)) {
    if (rangPlan(def.lecon) > rang) continue;
    for (let p = 0; p < 6; p++) { try { for (const w of motsDe(conjuguer(v, p, d, Object.keys(TEMPS).find(k => TEMPS[k] === def)))) out.add(w); } catch { /* */ } }
  }
  // Le gérondif dès l'unité 5, comme test-mots-vus.mjs (*estoy trabajando*).
  if (rang >= debutUnite(5)) {
    const r = inf.slice(0, -2);
    out.add(GERONDIFS[inf] || (inf.endsWith("ar") ? r + "ando" : /[aeo]$/.test(r) ? r + "yendo" : r + "iendo"));
  }
  if (se && rang >= debutUnite(3)) for (const pr of ["me", "te", "se", "nos", "os"]) out.add(inf + pr);
  out.add(inf); out.add(v);
  return out;
}
const cache = new Map();
function vusJusqua(rang) {
  if (cache.has(rang)) return cache.get(rang);
  const vus = new Set();
  const ajouter = w => { for (const x of [w, ...feminin(w)]) { vus.add(x); for (const f of nombres(x)) vus.add(f); } };
  for (const m of mots.filter(m => rangPlan(m.lecon) <= rang)) {
    const es = m.es.replace(/\([^)]*\)/g, " ").replace(/=.*/, " ");
    for (const p of m.es.matchAll(/\(([^)=]*)\)/g)) for (const w of motsDe(p[1])) vus.add(w);
    motsDe(es).forEach(ajouter);
    for (const w of motsDe(m.ex)) ajouter(w);
    const premier = min(es.trim().split(/[\s…]+/)[0] || "");
    if (!/^\p{L}*[aeií]r(se)?$/u.test(premier)) continue;
    const vb = verbeDe({ ...m, categorie: "verbe" });
    if (vb) for (const w of formes(vb.v, vb.d, rang, vb.se)) vus.add(w);
  }
  for (const l of LECONS.filter(l => rangPlan(l.id) <= rang)) {
    for (const m of (l.grammaire || "").matchAll(/\*+([^*]+)\*+/g)) motsDe(m[1]).forEach(ajouter);
    motsDe(l.phrase || "").forEach(ajouter);
  }
  for (const [k, v] of Object.entries(OUTILS)) if (debutUnite(parseInt(k)) <= rang) v.split(/\s+/).filter(Boolean).forEach(ajouter);
  cache.set(rang, vus);
  return vus;
}
const CLITIQUES = ["me", "te", "se", "nos", "os"];
// Le subjonctif présent des verbes déjà vus : *yo* au présent, sans le o, et la voyelle change (U22-L1). Le moteur ne connaît pas ce temps.
const SUBJ = { ser: "sea", ir: "vaya", estar: "esté" };
function subjonctif(inf, d) {
  const ar = inf.endsWith("ar"), fins = ar ? ["e", "es", "e", "emos", "éis", "en"] : ["a", "as", "a", "amos", "áis", "an"];
  if (SUBJ[inf]) { const x = SUBJ[inf].slice(0, -1); return inf === "estar" ? ["esté", "estés", "esté", "estemos", "estéis", "estén"] : fins.map(f => x + f); }
  const yo = conjuguer(inf, 0, d), nous = conjuguer(inf, 3, d), r = yo.slice(0, -1);
  if (!/o$/.test(yo)) return [];
  // Avec nosotros et vosotros, une voyelle qui change au présent ne change pas ici (podamos, perdáis), sauf en -ir (durmamos).
  const rn = d && !inf.endsWith("ir") ? nous.slice(0, -4) : d ? conjuguer(inf, 2, d, "ps").slice(0, -2) : r;
  const son = x => ar ? x.replace(/c$/, "qu").replace(/g$/, "gu").replace(/z$/, "c") : x;
  return fins.map((f, p) => son(p === 3 || p === 4 ? rn : r) + f);
}
const cacheSubj = new Map();
function subjonctifs(vus) {
  if (!cacheSubj.has(vus)) {
    const s = new Set();
    for (const inf of vus) if (/[aei]r$/.test(inf)) for (const d of [undefined, "ue", "ie", "i"]) {
      // Une voyelle qui change seulement si la forme *yo* est vue (puedo, pierdo), pour ne pas accepter une forme fausse.
      try { if (vus.has(conjuguer(inf, 0, d))) for (const w of subjonctif(inf, d)) s.add(w); } catch { /* */ }
    }
    cacheSubj.set(vus, s);
  }
  return cacheSubj.get(vus);
}
for (const [id, r] of Object.entries(RESERVES)) {
  if (r.gen) continue;
  const rang = Math.max(finUnitePlan(id), rangPlan(DEPUIS));
  const vus = vusJusqua(rang), unite = PLAN_JUIN.includes(id) ? 0 : Number(id.match(/^U(\d+)/)?.[1] || 0);
  for (const q of r.phrases || []) {
    const donnes = new Set();
    // Le verbe donné : ses formes comptent comme vues seulement si l'infinitif est déjà vu.
    if (q.v) { if (vus.has(q.v) || vus.has(q.v.replace(/se$/, ""))) for (const w of formes(q.v, q.d, Infinity, /se$/.test(q.v))) donnes.add(w); }
    const connu = w => vus.has(w) || donnes.has(w) || vus.has(sansAccent(w)) || PROPRES.has(w)
      || CLITIQUES.some(c => w.endsWith(c) && vus.has(w.slice(0, -c.length)) && /[aeií]r$/.test(w.slice(0, -c.length)) && rang >= debutUnite(3))
      // Lo, la, los, las collés à un verbe connu (*comprarlo, ciérrala, ponlos*) dès l'unité 10, comme test-mots-vus.mjs.
      || rang >= debutUnite(10) && ["los", "las", "lo", "la", "les", "le"].some(c => w.endsWith(c) && w.length - c.length >= 2
        && [w.slice(0, -c.length), sansAccent(w.slice(0, -c.length))].some(b => vus.has(b) || donnes.has(b)))
      // L'impératif avec vosotros d'un verbe déjà vu (*levantad, venid*), appris en U24-L5.
      || rang >= debutUnite(24) && /[aei]d$/.test(w) && vus.has(w.slice(0, -1) + "r")
      // Les unités faites après le plan : le superlatif en -ísimo (U20-L5), les diminutifs (U21-L4), le subjonctif (U22).
      || unite >= 20 && /ísim[oa]s?$/.test(w) && ["o", "e", ""].some(f => vus.has(w.replace(/ísim[oa]s?$/, "").replace(/qu$/, "c") + f))
      || unite >= 21 && /i[tc][oa]s?$/.test(w) && ["o", "a"].some(f => vus.has(w.replace(/i[tc][oa]s?$/, "").replace(/qu$/, "c") + f))
      // Deux petits mots collés à l'infinitif (*explicármelo*, piège de U25-L3), après *se lo* (U18-L4).
      || unite >= 18 && /[áéí]r(me|te|se|nos|os)l[oa]s?$/.test(w) && vus.has(sansAccent(w.replace(/(me|te|se|nos|os)l[oa]s?$/, "")))
      || unite >= 22 && subjonctifs(vus).has(w);
    // Seulement la première réponse, celle que Kevin voit : les autres sont acceptées même avec un mot pas encore vu (*quisiera*).
    const espagnol = [q.fr, G.reponses(q)[0], q.v && !r.verbe ? q.v : ""].join(" ");
    const inconnus = [...new Set(motsDe(espagnol))].filter(w => !connu(w));
    if (inconnus.length) ko(`${id} : « ${q.fr} → ${G.reponses(q)[0]} » : pas encore vu : ${inconnus.join(", ")}`);
  }
}

console.log(erreurs ? `\n${erreurs} erreur(s).` : "Pratiquer la grammaire : états, alertes, tirage, correction, réserves et mots déjà vus, tout est bon.");
process.exit(erreurs ? 1 : 0);
