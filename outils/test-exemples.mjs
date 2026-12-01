// Vérifie la colonne « exemple » du Vocabulaire et son aide (chantier 29, carte 5 « à l'oreille ») :
//   - chaque exemple a au plus 1 mot pas encore vu à la fin de l'unité de sa carte, et ce mot a son aide (« exemple (aide) ») :
//     « mot = sens (leçon) », le mot présent dans l'exemple, la leçon connue du livre ;
//   - chaque carte 5 retrouve son mot dans l'exemple (trouDe), sinon elle n'existe pas ;
//   - l'aide s'affiche, puis disparaît dans les 3 cas : la leçon de l'aide faite, le mot appris en avance, le mot dans Mes mots.
// « Déjà vu » à une leçon (comme test-mots-vus.mjs, mais SANS les exemples eux-mêmes, sinon c'est circulaire) :
// les cartes du Sheet jusqu'à cette leçon (avec pluriel et singulier), leurs verbes conjugués aux temps déjà vus,
// les petits mots de grammaire (OUTILS, par unité : jours, mois, nombres, heure…), les exemples de la grammaire du livre
// et la phrase clé des leçons vues, plus mes mots connus (connus.js). Les prénoms et les villes ne comptent pas.
// Seules les unités 1 et 2 (corrigées par le prof le 1er déc.) font échouer le test. Les autres sont listées dans
// ../EXEMPLES-A-CORRIGER.md, unité par unité, à donner au prof avant d'y arriver.
// Lancer depuis appli/ : node outils/test-exemples.mjs [chemin/vers/vocabulaire.csv]
// Sans chemin, le test lit l'onglet « Vocabulaire » du Sheet directement.
import fs from "fs";
import os from "os";
import path from "path";

const ici = path.dirname(new URL(import.meta.url).pathname);
const racine = path.join(ici, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-exemples-"));
for (const f of fs.readdirSync(racine).filter(f => f.endsWith(".js")))
  fs.writeFileSync(path.join(tmp, f), fs.readFileSync(path.join(racine, f), "utf8").replace(/\?v=\d+/g, ""));
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); } };

const { lireCsv, versMots } = await import(path.join(tmp, "donnees.js"));
const { conjuguer, TEMPS } = await import(path.join(tmp, "controles.js"));
const { verbeDe, rangLecon } = await import(path.join(tmp, "dico.js"));
const { LECONS } = await import(path.join(tmp, "position.js"));
const { NOMS } = await import(path.join(tmp, "lectures.js"));
const { trouDe } = await import(path.join(tmp, "cartes.js"));
const O = await import(path.join(tmp, "oreille.js"));
const P = await import(path.join(tmp, "progression.js"));
const { estConnu, CONNUS } = await import(path.join(tmp, "connus.js"));

const csv = process.argv[2]
  ? fs.readFileSync(process.argv[2], "utf8")
  : await (await fetch("https://docs.google.com/spreadsheets/d/1xG8SU6emfDAjz8Xxh_GTXEgxm5i_G2ixCXKIkcobKxQ/gviz/tq?tqx=out:csv&sheet=Vocabulaire")).text();
const mots = versMots(lireCsv(csv));

let fautes = 0;
const ok = (cond, msg) => { if (!cond) { fautes++; console.log("✗", msg); } };

// ——— lireAide : le format du prof ———
const egal = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} : ${JSON.stringify(a)} au lieu de ${JSON.stringify(b)}`);
egal(O.lireAide("perdona = pardon, excuse-moi (U25-L4)"), { es: "perdona", fr: "pardon, excuse-moi", lecon: "U25-L4" }, "lireAide : mot, sens, leçon");
egal(O.lireAide("cerca de = près de (U7-L3)"), { es: "cerca de", fr: "près de", lecon: "U7-L3" }, "lireAide : un groupe de mots");
egal(O.lireAide("me gusta = j'aime (ça me plaît)"), { es: "me gusta", fr: "j'aime (ça me plaît)", lecon: "" }, "lireAide : une parenthèse qui n'est pas une leçon reste dans le sens");
egal(O.lireAide("  "), null, "lireAide : rien d'écrit");
egal(versMots([["espagnol", "français", "exemple", "leçon"], ["la casa", "la maison", "Mi casa.", "U1-L1"]])[0].exAide, "", "une vieille copie sans la colonne : pas d'aide");

// ——— les mots déjà vus à une leçon (sans les exemples) ———
const min = s => s.toLocaleLowerCase("es");
const motsDe = s => (min(s || "").match(/\p{L}+/gu) || []);
const uniteDe = lecon => { const m = lecon.match(/^U(\d+)/); return m ? Number(m[1]) : 8.5; }; // Noël : entre U8 et U9

// Les petits mots de grammaire, par unité : la même liste que test-mots-vus.mjs (à garder pareilles).
const OUTILS = {
  1: `el la los las un una y o de del al a con en por para no sí muy mucho mucha muchos muchas poco más cómo qué dónde
      mi mis tu tus su sus yo tú él ella nosotros me te se hola adiós gracias favor español española inglés cinco francia`,
  "1b": `nosotras vosotros vosotras ellos ellas`,
  "1c": `cuatro siete`,
  "1d": `poca pocos pocas`,
  2: `cero uno una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete
      dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve treinta cuarenta cincuenta sesenta
      setenta ochenta noventa cien mil menos cuarto media
      lunes martes miércoles jueves viernes sábado domingo sábados domingos
      enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre`,
  9: `toda todas`,
  4: `nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras que`,
  5: `usted ustedes vosotros vosotras`,
  6: `le les mí ti tampoco quería pones demasiado demasiada demasiados demasiadas`,
  7: `hay aquí ahí allí este esta estos estas ese esa esos esas eso esto aquel aquella aquellos aquellas`,
  8: `ven pon sal haz di ve ten sé lávate siéntate ponte quítate báñate dúchate vístete acuéstate levántate despiértate date
      toques corras grites hagas lo`,
};
const sansAccent = w => w.normalize("NFD").replace(/[́]/g, "").normalize("NFC");
const nombres = w => [/[aeiouáéó]$/.test(w) ? w + "s" : /[áéíóú][ns]$/.test(w) ? sansAccent(w) + "es" : /z$/.test(w) ? w.slice(0, -1) + "ces" : w + "es",
  w.endsWith("s") && w.slice(0, -1), w.endsWith("es") && w.slice(0, -2), w.endsWith("eses") && w.slice(0, -4) + "és"].filter(Boolean);
const PROPRES = new Set([...NOMS, "navidad", "nochebuena", "galicia", "valencia", "francia", "hyères", "toulon", "marignane", "carpentras", "españa", "dragon", "ball",
  "internet", "metro", "zaragoza", "huesca"]);

const GERONDIFS = { dormir: "durmiendo", pedir: "pidiendo", servir: "sirviendo", vestir: "vistiendo", decir: "diciendo", venir: "viniendo", poder: "pudiendo", preferir: "prefiriendo", ir: "yendo" };
function formes(v, d, rang, u, se) {
  const out = new Set();
  const inf = v.replace(/se$/, "");
  for (const [t, def] of Object.entries(TEMPS)) {
    if (rangLecon(def.lecon) > rang) continue;
    for (let p = 0; p < 6; p++) { try { for (const w of motsDe(conjuguer(v, p, d, t))) out.add(w); } catch { /* inconnu du moteur */ } }
  }
  if (u >= 5) {
    const r = inf.slice(0, -2);
    out.add(GERONDIFS[inf] || (inf.endsWith("ar") ? r + "ando" : /[aeo]$/.test(r) ? r + "yendo" : r + "iendo"));
  }
  if (se && u >= 3) for (const pr of ["me", "te", "se", "nos", "os"]) out.add(inf + pr);
  out.add(inf); out.add(v);
  return out;
}

const cache = new Map();
function vusJusqua(rang) {
  if (cache.has(rang)) return cache.get(rang);
  const u = uniteDe(LECONS.find(l => rangLecon(l.id) === rang)?.id || "U25");
  const vus = new Set();
  const avecNombres = w => { vus.add(w); for (const f of nombres(w)) vus.add(f); };
  for (const m of mots.filter(m => rangLecon(m.lecon) <= rang)) {
    const es = m.es.replace(/\([^)]*\)/g, " ").replace(/=.*/, " ");
    for (const p of m.es.matchAll(/\(([^)=]*)\)/g)) for (const w of motsDe(p[1])) vus.add(w);
    motsDe(es).forEach((w, i) => { if (m.categorie !== "verbe" || i > 0) avecNombres(w); else vus.add(w); });
    const premier = min(es.trim().split(/[\s…]+/)[0] || "");
    if (!/^\p{L}*[aeií]r(se)?$/u.test(premier)) continue;
    const vb = verbeDe({ ...m, categorie: "verbe" });
    if (!vb) continue;
    if (vb.regles.some(r => r.lecon && !r.texte.startsWith("Un verbe en -se") && rangLecon(r.lecon) > rang)) {
      if (/\s/.test(es.trim())) for (let p = 0; p < 6; p++) { try { for (const w of motsDe(conjuguer(vb.v, p, vb.d))) vus.add(w); } catch { /* */ } }
      continue;
    }
    for (const w of formes(vb.v, vb.d, rang, u, vb.se)) vus.add(w);
  }
  // La grammaire et la phrase clé des leçons vues (« Los jueves no voy al gimnasio. » en U2-L4).
  for (const l of LECONS.filter(l => rangLecon(l.id) <= rang)) {
    for (const m of (l.grammaire || "").matchAll(/\*+([^*]+)\*+/g)) for (const w of motsDe(m[1])) avecNombres(w);
    for (const w of motsDe(l.phrase)) avecNombres(w);
  }
  for (const [k, v] of Object.entries(OUTILS)) if (parseInt(k) <= u) for (const w of v.split(/\s+/).filter(Boolean)) avecNombres(w);
  cache.set(rang, vus);
  return vus;
}
const CLITIQUES = ["los", "las", "lo", "la", "les", "le", "me", "te", "nos", "os", "se"];
function colle(w, connu, u) {
  for (const c of CLITIQUES) {
    if (!w.endsWith(c) || w.length - c.length < 2) continue;
    const base = w.slice(0, -c.length);
    if (u >= 10 && (connu(base) || connu(sansAccent(base)))) return true;
  }
  return false;
}

// ——— chaque exemple ———
const corriges = lecon => uniteDe(lecon) <= 2; // les unités déjà corrigées par le prof : elles font échouer le test
const aCorriger = []; // { lecon, mot, ex, aide, probleme }
const lecons = new Set(LECONS.map(l => l.id));
let nbEx = 0, nbAides = 0;
for (const m of mots) {
  if (!m.ex) continue;
  nbEx++;
  // Un mot d'une leçon plus loin dans la même unité compte comme vu (Kevin, 1er déc. : « Toute l'unité ») : la carte 5 arrive
  // au plus tôt 4 ou 5 jours après la leçon du mot, l'unité est alors bien avancée (comme test-mots-vus, Q10-12).
  const u = uniteDe(m.lecon);
  const rang = Math.max(rangLecon(m.lecon), ...LECONS.filter(l => uniteDe(l.id) === u).map(l => rangLecon(l.id)));
  const vus = vusJusqua(rang);
  // Le mot de la carte, même conjugué à un temps ou une forme pas encore vus (« Me visto… », « meriendan ») : c'est lui qu'on apprend.
  const duMot = new Set(motsDe(trouDe(m)?.reponse));
  // Et les mots que je connais déjà, hors du livre (connus.js).
  const connu = w => vus.has(w) || vus.has(sansAccent(w)) || duMot.has(w) || estConnu(w);
  const inconnus = [...new Set(motsDe(m.ex))].filter(w => !connu(w) && !colle(w, connu, u) && !PROPRES.has(w));
  const aide = O.lireAide(m.exAide);
  const problemes = [];
  if (aide) {
    nbAides++;
    if (!aide.es) problemes.push(`aide sans « = » : « ${m.exAide} »`);
    if (!aide.lecon) problemes.push(`aide sans sa leçon entre parenthèses : « ${m.exAide} »`);
    else if (!lecons.has(aide.lecon)) problemes.push(`aide : leçon inconnue du livre (${aide.lecon})`);
    const exMots = new Set(motsDe(m.ex));
    if (aide.es && !motsDe(aide.es).some(w => exMots.has(w))) problemes.push(`le mot de l'aide (« ${aide.es} ») n'est pas dans l'exemple`);
  }
  // Les mots couverts par l'aide : ses mots, au pluriel ou au singulier.
  const couverts = new Set(motsDe(aide?.es).flatMap(w => [w, ...nombres(w)]));
  const restent = inconnus.filter(w => !couverts.has(w));
  if (restent.length) problemes.push(`${restent.length > 1 || aide ? "mots" : "mot"} pas encore vu${restent.length > 1 ? "s" : ""} sans aide : ${restent.join(", ")}${aide ? ` (l'aide donne déjà « ${aide.es} » : à réécrire)` : restent.length > 1 ? " (à réécrire)" : ""}`);
  if (!trouDe(m)) problemes.push(`la carte 5 ne retrouve pas le mot « ${m.es} » dans l'exemple`);
  if (!problemes.length) continue;
  if (corriges(m.lecon)) for (const p of problemes) ok(false, `${m.lecon} · ${m.es} · « ${m.ex} » : ${p}`);
  else aCorriger.push({ lecon: m.lecon, mot: m.es, ex: m.ex, aide: m.exAide, problemes });
}

// ——— l'aide s'affiche, puis disparaît dans les 3 cas ———
const JOUR = "2026-12-01";
const vide = P.lireSauvegarde(P.donneesSauvegarde(JOUR));
const ctx = faites => ({ mots, pos: { faites: new Set(faites), dateFaite: {} } });
const avecAide = mots.filter(m => O.lireAide(m.exAide)?.es && O.lireAide(m.exAide).lecon && corriges(m.lecon));
ok(avecAide.length > 0, "aucune aide dans les unités 1 et 2 : la colonne « exemple (aide) » est-elle lue ?");
const sansCarte = [];
for (const m of avecAide) {
  const aide = O.lireAide(m.exAide);
  // Kevin en est à la leçon du mot : la leçon de l'aide pas encore faite.
  const avant = LECONS.filter(l => rangLecon(l.id) <= rangLecon(m.lecon) && l.id !== aide.lecon).map(l => l.id);
  P.restaurer(vide);
  const montree = O.aideOreille(ctx(avant), m);
  if (motsDe(aide.es).every(estConnu)) { ok(montree === null, `${m.lecon} · ${m.es} : « ${aide.es} » est dans mes mots connus, l'aide ne devrait pas s'afficher`); continue; }
  if (rangLecon(aide.lecon) > rangLecon(m.lecon)) {
    ok(montree && montree.es === aide.es && montree.fr === aide.fr, `${m.lecon} · ${m.es} : l'aide « ${m.exAide} » devrait s'afficher`);
  }
  // 1. La leçon de l'aide faite.
  ok(O.aideOreille(ctx([...avant, aide.lecon]), m) === null, `${m.lecon} · ${m.es} : l'aide devrait disparaître une fois ${aide.lecon} faite`);
  // 2. Le mot appris en avance (« L'apprendre maintenant »), s'il a une carte dans le Vocabulaire.
  const cartes = O.cartesDeLAide(ctx(avant), aide.es);
  const duLivre = cartes.filter(c => !c.moi);
  if (!duLivre.length) sansCarte.push(`${aide.es} (${m.lecon} · ${m.es})`);
  else {
    P.restaurer(vide);
    P.apprendreEnAvance(duLivre[0].id, JOUR);
    ok(O.aideOreille(ctx(avant), m) === null, `${m.lecon} · ${m.es} : l'aide devrait disparaître une fois « ${duLivre[0].es} » appris en avance`);
    ok(montree === null || rangLecon(aide.lecon) <= rangLecon(m.lecon) || montree.carte, `${m.lecon} · ${m.es} : après la réponse, l'aide devrait proposer de toucher « ${aide.es} » pour l'apprendre`);
  }
  // 3. Le mot dans Mes mots (tel que l'aide l'écrit).
  P.restaurer(vide);
  P.ajouterMonMot(aide.es, aide.fr, "", JOUR, "toucher");
  ok(O.aideOreille(ctx(avant), m) === null, `${m.lecon} · ${m.es} : l'aide devrait disparaître une fois « ${aide.es} » dans Mes mots`);
}
// Mes mots sous une autre forme que l'aide : « pequeño / pequeña » dans le Sheet, « pequeño » dans Mes mots.
{
  const m = { id: "x", es: "la ciudad", lecon: "U1-L3", ex: "Huesca es una ciudad pequeña.", exAide: "pequeña = petite (U4-L1)" };
  const c = ctx(["U1-L1", "U1-L2", "U1-L3"]);
  P.restaurer(vide);
  ok(O.aideOreille(c, m)?.es === "pequeña", "pequeña : l'aide s'affiche en U1-L3");
  P.ajouterMonMot("pequeño", "petit", "", JOUR, "toucher");
  ok(O.aideOreille(c, m) === null, "pequeña : l'aide disparaît quand « pequeño » est dans Mes mots (autre forme, même carte)");
  P.restaurer(vide);
}

// Mes mots connus (connus.js) : leurs formes, et l'aide cachée.
for (const [w, attendu] of [["domingos", true], ["Domingo", true], ["cuantas", true], ["tardes", true], ["perdona", true], ["perdón", false], ["lunes", false]]) {
  ok(estConnu(w) === attendu, `connus.js : « ${w} » ${attendu ? "devrait" : "ne devrait pas"} être connu`);
}
{
  P.restaurer(vide);
  const c = ctx(["U1-L1"]);
  ok(O.aideOreille(c, { id: "y", es: "no entiendo", lecon: "U1-L1", ex: "Perdona, no entiendo.", exAide: "perdona = pardon (U25-L4)" }) === null,
    "perdona est dans mes mots connus : pas d'aide sur la carte 5");
  ok(O.aideOreille(c, { id: "z", es: "más despacio", lecon: "U1-L1", ex: "Hablas muy rápido.", exAide: "rápido = vite (U8-L1)" })?.es === "rápido",
    "rápido n'est pas dans mes mots connus : l'aide reste");
}

// ——— la liste des unités 3 à 25, pour le prof ———
const fichier = path.join(racine, "..", "EXEMPLES-A-CORRIGER.md");
const parUnite = Object.groupBy(aCorriger, x => x.lecon.replace(/-L\d+$/, ""));
const lignes = [
  "# Les exemples du Vocabulaire à corriger (unités 3 à 25)",
  "",
  `*Écrit par \`appli/outils/test-exemples.mjs\` le ${new Date().toISOString().slice(0, 10)}, à relancer après chaque correction du prof.*`,
  "",
  "La règle (1er déc.) : **au plus 1 mot nouveau** très courant par exemple, avec son aide dans « exemple (aide) » : `mot = sens (leçon où il arrive)`. "
    + "2 mots nouveaux ou plus : **réécrire l'exemple** avec des mots déjà vus à la leçon du mot. Ne pas toucher la colonne « espagnol ». "
    + "« Pas encore vu » veut dire : pas dans une carte, une phrase clé, la grammaire ou les petits mots d'une leçon déjà faite. Certains sont peut-être de faux problèmes : au prof de juger.",
  "",
  `${aCorriger.length} exemples à revoir.`,
  "",
];
for (const [unite, liste] of Object.entries(parUnite).sort((a, b) => rangLecon(a[1][0].lecon) - rangLecon(b[1][0].lecon))) {
  lignes.push(`## ${unite} (${liste.length})`, "", "| Leçon | Mot | Exemple | Aide actuelle | À faire |", "|---|---|---|---|---|");
  const cell = t => (t || "").replace(/\|/g, "\\|");
  for (const x of liste) lignes.push(`| ${x.lecon} | ${cell(x.mot)} | ${cell(x.ex)} | ${cell(x.aide)} | ${cell(x.problemes.join(" ; "))} |`);
  lignes.push("");
}
fs.writeFileSync(fichier, lignes.join("\n"));

console.log(`${nbEx} exemples, ${nbAides} aides, ${avecAide.length} aides vérifiées (unités 1 et 2).`);
if (sansCarte.length) console.log(`Aides sans carte dans le Vocabulaire (seuls la leçon, Mes mots et mes mots connus les cachent) : ${sansCarte.join(" · ")}`);
console.log(`Unités 3 à 25 : ${aCorriger.length} exemples à revoir, listés dans EXEMPLES-A-CORRIGER.md.`);
console.log(fautes ? `\n${fautes} problème(s).` : "Tout est bon : unités 1 et 2 corrigées, l'aide s'affiche et disparaît dans les 3 cas.");
process.exit(fautes ? 1 : 0);
