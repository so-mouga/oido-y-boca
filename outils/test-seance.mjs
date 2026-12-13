// Vérifie la prochaine séance avec le prof (chantier 22). Depuis le 13 déc. 2026, plus de séance orale régulière :
// l'appli n'annonce jamais d'oral. L'ordre du prof : contrôle raté → consolidation ; leçon non validée → consolidation
// (2 au plus) ; unité finie → contrôle ; sinon la leçon suivante. Une ligne « orale » exceptionnelle (ou « oral ») ne change
// ni la dernière ni la prochaine leçon, et s'affiche « faite » dans « Ta journée » (écran Aujourd'hui, rendu en HTML).
// Lancer depuis appli/ : node outils/test-seance.mjs          (avec la copie du « Suivi » du 27 nov. 2026)
//                        node outils/test-seance.mjs --vrai   (lit aussi le vrai « Suivi » en ligne, en lecture seule)
import fs from "fs";
import os from "os";
import path from "path";

const ici = path.dirname(new URL(import.meta.url).pathname);
const racine = path.join(ici, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-seance-"));
// Sans les « ?v=N » des imports : un seul exemplaire de chaque module, quel que soit le numéro de version.
for (const dossier of ["", "ecrans"]) {
  fs.mkdirSync(path.join(tmp, dossier), { recursive: true });
  for (const f of fs.readdirSync(path.join(racine, dossier)).filter(f => f.endsWith(".js")))
    fs.writeFileSync(path.join(tmp, dossier, f), fs.readFileSync(path.join(racine, dossier, f), "utf8").replace(/\?v=\d+/g, ""));
}
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); }, removeItem: k => { delete memoire[k]; } };

const { lireCsv, versSuivi } = await import(path.join(tmp, "donnees.js"));
const { calculerPosition, PLAN_JUIN, MARIAGE } = await import(path.join(tmp, "position.js"));

let fautes = 0;
const ok = (cond, msg) => { if (!cond) { fautes++; console.log("✗", msg); } };
const egal = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} : ${JSON.stringify(a)} au lieu de ${JSON.stringify(b)}`);

// ── Ce que l'appli annonce, en clair ──
function annonce(sea) {
  if (sea.type === "orale") return "SÉANCE ORALE (ne doit plus arriver)";
  if (sea.type === "consolidation") return sea.apresControle ? `consolidation, puis le contrôle de l'unité ${sea.unite?.n} à refaire`
    : `consolidation ${sea.n} de ${sea.idLecon}${sea.n === 2 ? " (une 3e si tu la choisis)" : ""}`;
  if (sea.type === "contrôle") return `contrôle de l'unité ${sea.unite.n}`;
  if (sea.type === "leçon") return `leçon ${sea.lecon.id}`;
  return "livre terminé";
}
const JOURS = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
const jourDe = iso => iso ? `${JOURS[new Date(iso + "T12:00:00").getDay()]} ${iso.slice(8)}/${iso.slice(5, 7)}` : "sans date";
// Rejoue « Suivi » ligne par ligne : après chaque ligne, la prochaine séance annoncée.
function rejouer(suivi) {
  return suivi.map((s, i) => {
    const pos = calculerPosition(suivi.slice(0, i + 1), s.date || "2026-11-27");
    return { ligne: s, ensuite: annonce(pos.seance) };
  });
}
function montrer(titre, suivi) {
  console.log(`\n── ${titre} ──`);
  for (const { ligne: s, ensuite } of rejouer(suivi)) {
    const score = Number.isNaN(s.score) ? "" : ` ${s.score} %`;
    const rem = s.remarque ? ` « ${s.remarque.slice(0, 26)}${s.remarque.length > 26 ? "…" : ""} »` : "";
    console.log(`  ${jourDe(s.date).padEnd(9)} ${s.lecon.padEnd(12)} ${(s.type + score).padEnd(16)}${rem}`.padEnd(78)
      + ` → ${ensuite}`);
  }
}

// ── 1. Le vrai « Suivi », copié le 27 nov. 2026 (dates au format nombre de Google Sheets, comme le vrai) ──
const SUIVI_27NOV = `"date","leçon","type","score (%)","remarque"
"46349","U1-L1","leçon","","1re séance. Échauffement 3,5/6, exercices 9/10, mots 5/5"
"46350","U1-L2","leçon","","Échauffement 5/5 + en/a 4/4, ser série 1 3,5/6, série 2 5/6, phrase clé OK de mémoire"
"46351","U1-L3","leçon","","Échauffement 5/7, vivir série 1 5/6, série 2 2/4 (en et desde hace justes), mots 3/3, phrase clé OK de mémoire"
"46352","U1-L4","leçon","","Échauffement 4/5 + ser/estar 1/3, estar série 1 9/9, série 2 4,5/5, mots 2/3, entraînement en plus 7,5/8 (ser/estar 8/8), phrase clé OK de mémoire. Mission de la veille non faite (fatigue)"
"46353","U1-L4","consolidation","","Rab sur les erreurs et les mots de U1-L3 (pas un contrôle) : tour 1 6/10, tour 2 6,5/8"
"46353","U1-L5","leçon","","Grammaire validée : 86 %. Pas de dictée d'écoute (méthode mise à jour après la séance). Échauffement mots 4/5, erreurs tour 1 3/6, tour 2 6,5/7 ; série 1 10/12, série 2 8/9 (18/21) ; fin en mode vocal : question libre, 5 mots répétés, phrase clé juste de mémoire après 2 essais"`;
const vrai = versSuivi(lireCsv(SUIVI_27NOV));
montrer("Le vrai « Suivi » au 27 nov.", vrai);
const r0 = rejouer(vrai);
egal(r0.at(-1).ensuite, "leçon U1-L6", "lundi 30 nov. : la leçon U1-L6, pas l'oral");
egal(calculerPosition(vrai, "2026-11-27").derniere.id, "U1-L5", "la dernière leçon reste U1-L5");

// ── 2. Les cas inventés (à partir du vrai « Suivi ») ──
let rang = 100;
const V = "Grammaire validée : 86 %. Écoute : 14/18.";
const L = (date, lecon, type, remarque = V, score = NaN) => ({ date, lecon, type, remarque, score, rang: rang++ });

// 2a. U1-L6, contrôle U1 réussi, U2-L1, U2-L2, puis un oral exceptionnel un lundi : jamais d'oral annoncé.
const semaine = [...vrai,
  L("2026-11-30", "U1-L6", "leçon"), L("2026-12-01", "U1-contrôle", "contrôle", "Écoute : 15/18.", 84),
  L("2026-12-02", "U2-L1", "leçon"), L("2026-12-03", "U2-L2", "leçon"), L("2026-12-07", "Oral", "orale", "Écoute : 15/18.")];
montrer("Cas 1 : 4 séances, puis un oral exceptionnel", semaine);
egal(rejouer(semaine).slice(6).map(r => r.ensuite),
  ["contrôle de l'unité 1", "leçon U2-L1", "leçon U2-L2", "leçon U2-L3", "leçon U2-L3"],
  "après 4 séances, la leçon suivante (plus d'oral annoncé)");
const apresOral = calculerPosition(semaine, "2026-12-07");
egal([apresOral.derniere.id, apresOral.prochaine.lecon.id, apresOral.seanceDuJour], ["U2-L2", "U2-L3", true],
  "une ligne orale exceptionnelle ne change ni la dernière ni la prochaine leçon, et coche la séance du jour");

// 2b. Une leçon non validée : la consolidation, puis la leçon suivante.
const nonValidee = [...vrai,
  L("2026-11-30", "U1-L6", "leçon"), L("2026-12-01", "U1-contrôle", "contrôle", "", 90), L("2026-12-02", "U2-L1", "leçon"),
  L("2026-12-03", "U2-L2", "leçon", "GRAMMAIRE NON VALIDÉE : 70 %. Écoute : 12/18."),
  L("2026-12-04", "U2-L2", "consolidation", "Grammaire validée : 82 %. Écoute : 13/18."),
  L("2026-12-07", "Oral", "orale")];
montrer("Cas 2 : leçon non validée", nonValidee);
egal(rejouer(nonValidee).slice(9).map(r => r.ensuite),
  ["consolidation 1 de U2-L2", "leçon U2-L3", "leçon U2-L3"],
  "non validée : consolidation, puis la leçon suivante (casse ignorée)");

// 2c. Jamais validée : 2 consolidations ; une 3e si le prof l'écrit.
const deuxFois = [...vrai,
  L("2026-11-30", "U1-L6", "leçon"), L("2026-12-01", "U1-contrôle", "contrôle", "", 90), L("2026-12-02", "U2-L1", "leçon"),
  L("2026-12-03", "U2-L2", "leçon", "Grammaire non validée : 70 %."), L("2026-12-04", "U2-L2", "consolidation", "Grammaire non validée : 74 %."),
  L("2026-12-07", "U2-L2", "consolidation", "Grammaire non validée : 76 %."), L("2026-12-08", "U2-L2", "consolidation", "Grammaire validée : 80 %."),
  L("2026-12-09", "Oral", "orale")];
montrer("Cas 2 bis : non validée, 2 consolidations, puis une 3e choisie", deuxFois);
egal(rejouer(deuxFois).slice(9).map(r => r.ensuite),
  ["consolidation 1 de U2-L2", "consolidation 2 de U2-L2 (une 3e si tu la choisis)", "leçon U2-L3", "leçon U2-L3", "leçon U2-L3"],
  "2 consolidations au plus, l'appli suit une 3e écrite par le prof");

// 2c bis. Décisions du 28 nov. : seul le début de la remarque compte. Un résumé qui reparle de « grammaire non validée » ne lance pas de consolidation.
const resume = [...vrai,
  L("2026-11-30", "U1-L6", "leçon", "Grammaire validée : 85 %. Écoute : 14/18. Oral : 6/8. Rappel : la grammaire non validée de U1-L5 est revue.")];
montrer("Cas 2 ter : « grammaire non validée » plus loin dans le résumé", resume);
egal(rejouer(resume).at(-1).ensuite, rejouer([...vrai, L("2026-11-30", "U1-L6", "leçon", V)]).at(-1).ensuite,
  "seul le début de la remarque compte : pas de consolidation");
const vieuxFormat = [...vrai, L("2026-11-30", "U1-L6", "leçon", "1re séance. Grammaire non validée : 70 %.")];
egal(rejouer(vieuxFormat).at(-1).ensuite.startsWith("consolidation"), false,
  "une remarque qui ne commence pas par « Grammaire » ne compte pas (le prof commence toujours par elle)");

// 2d. Un contrôle raté : consolidation, puis le contrôle à refaire.
const rate = [...vrai,
  L("2026-11-30", "U1-L6", "leçon"), L("2026-12-01", "U1-contrôle", "contrôle", "Écoute : 11/18.", 72),
  L("2026-12-02", "U1-contrôle", "consolidation"), L("2026-12-03", "U1-contrôle", "contrôle", "", 85)];
montrer("Cas 3 : contrôle raté, consolidation, contrôle refait", rate);
egal(rejouer(rate).slice(6).map(r => r.ensuite),
  ["contrôle de l'unité 1", "consolidation, puis le contrôle de l'unité 1 à refaire", "contrôle de l'unité 1", "leçon U2-L1"],
  "contrôle sous 80 % : consolidation, puis le contrôle à refaire, puis la suite");

// 2e. Une semaine de 5 séances sans oral, un oral exceptionnel le même jour qu'un contrôle, et « oral » sans e.
const zero = [...semaine,
  L("2026-12-08", "U2-L3", "leçon"), L("2026-12-09", "U2-L4", "leçon"), L("2026-12-10", "U2-L5", "leçon"),
  L("2026-12-11", "U2-contrôle", "contrôle", "", 88), L("2026-12-11", "Oral", "oral"), L("2026-12-14", "U3-L1", "leçon")];
montrer("Cas 4 : 5 séances d'affilée (et « oral » sans e)", zero);
egal(rejouer(zero).slice(10).map(r => r.ensuite),
  ["leçon U2-L3", "leçon U2-L4", "leçon U2-L5", "contrôle de l'unité 2", "leçon U3-L1", "leçon U3-L1", "leçon U3-L2"],
  "jamais d'oral annoncé, même après 5 séances ; une ligne « oral » ne change rien");

// 2f. Les lignes « bilan » ne cachent pas un contrôle raté.
const bilan = [...vrai, L("2026-11-30", "U1-L6", "leçon"), L("2026-12-01", "U1-contrôle", "contrôle", "", 60), L("2026-12-01", "Bilan U1", "bilan")];
egal(calculerPosition(bilan, "2026-12-01").seance.type, "consolidation", "une ligne bilan laisse voir le contrôle raté");

// ── 4. La ligne de « Ta journée » (rendu HTML de l'écran Aujourd'hui) ──
const A = await import(path.join(tmp, "ecrans", "aujourdhui.js"));
const html = (suivi, jour) => {
  const ctx = { jour, pos: calculerPosition(suivi, jour), soir: {}, motsParLecon: {}, mots: [], suivi };
  const h = A.ecranAujourdhui(ctx).html;
  const li = h.match(/<li class="tache[^]*?<\/li>/)?.[0] || "";
  return li.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
};
const avantOral = semaine.slice(0, 10);
const lignesAffichees = [
  ["ven 27/11 (aujourd'hui)", html(vrai, "2026-11-27")],
  ["lun 30/11, avant la séance", html(vrai, "2026-11-30")],
  ["mar 01/12, avant", html(semaine.slice(0, 7), "2026-12-01")],
  ["jeu 03/12, après U2-L2", html(semaine.slice(0, 10), "2026-12-03")],
  ["ven 04/12, après 4 séances", html(avantOral, "2026-12-04")],
  ["lun 07/12, après l'oral", html(semaine, "2026-12-07")],
  ["jeu 03/12, U2-L2 non validée, après", html(nonValidee.slice(0, 10), "2026-12-03")],
  ["ven 04/12, consolidation à faire", html(nonValidee.slice(0, 10), "2026-12-04")],
  ["mer 02/12, contrôle raté la veille", html(rate.slice(0, 8), "2026-12-02")],
  ["sam 05/12 (week-end)", html(avantOral, "2026-12-05")],
];
console.log("\n── Ce que montre la 1re ligne de « Ta journée » ──");
for (const [quand, texte] of lignesAffichees) console.log(`  ${quand.padEnd(38)} ${texte || "(pas de ligne)"}`);
const t = Object.fromEntries(lignesAffichees);
ok(t["lun 30/11, avant la séance"].includes("Leçon avec le prof") && t["lun 30/11, avant la séance"].includes("U1-L6"), "lundi 30 nov. : Leçon U1-L6");
ok(t["mar 01/12, avant"].includes("Contrôle de l'unité 1 avec le prof"), "mardi 1er déc. : le contrôle de l'unité 1");
ok(!t["jeu 03/12, après U2-L2"].includes("oral"), "le jour de la 4e séance : pas d'« oral » annoncé");
ok(t["ven 04/12, après 4 séances"].includes("Leçon avec le prof") && t["ven 04/12, après 4 séances"].includes("U2-L3"), "après 4 séances : la leçon U2-L3, pas l'oral");
ok(t["lun 07/12, après l'oral"].includes("Séance orale avec le prof") && t["lun 07/12, après l'oral"].includes("faite"), "un oral exceptionnel : affiché « faite »");
ok(t["ven 04/12, consolidation à faire"].includes("Consolidation avec le prof"), "la consolidation annoncée");
ok(t["mer 02/12, contrôle raté la veille"].includes("refaire le contrôle de l'unité 1"), "après un contrôle raté");
ok(!t["sam 05/12 (week-end)"].includes("Séance orale"), "pas de ligne d'oral le week-end");
ok(!lignesAffichees.some(([q, x]) => !q.includes("après l'oral") && /Séance orale|Copi/.test(x)), "aucune séance orale annoncée, plus de « Copier »");
const tout = lignesAffichees.map(x => x[1]).join(" ");
ok(!/jeudi|12 h/.test(tout), "plus de « jeudi » ni de « 12 h »");

// ── 4 bis. L'ordre jusqu'au mariage (claude/PLAN_JUIN.md, 3 déc. 2026) ──
// « Suivi » rempli dans l'ordre du plan jusqu'à une étape : ce que l'appli annonce ensuite.
const suiviJusqua = (fin, { sansNoel = true, en = PLAN_JUIN, score = 85 } = {}) => {
  const ids = en.slice(0, en.indexOf(fin) + 1).filter(id => !(sansNoel && id.startsWith("Noël")));
  return ids.map((id, rang) => ({ date: "2026-12-01", lecon: id, rang, remarque: "", type: id.endsWith("-contrôle") ? "contrôle" : "leçon",
    score: id.endsWith("-contrôle") ? score : NaN }));
};
const suite = (suivi, jour = "2026-12-30") => {
  const p = calculerPosition(suivi, jour).prochaine;
  return !p ? "rien" : p.type === "contrôle" ? `${p.unite.id}-contrôle` : p.lecon.id;
};
egal(suite(suiviJusqua("U2-L2"), "2026-12-04"), "U2-L3", "plan : après U2-L2, U2-L3");
egal(suite(suiviJusqua("U3-L4"), "2026-12-18"), "U3-L5", "plan : Noël n'est proposé que la semaine du 21 déc.");
egal(suite(suiviJusqua("U3-L4"), "2026-12-21"), "Noël-L1", "plan : la semaine de Noël, Noël d'abord");
egal(suite(suiviJusqua("Noël-L2", { sansNoel: false }), "2026-12-23"), "Noël-L3", "plan : Noël-L2 → Noël-L3");
egal(suite(suiviJusqua("Noël-L3", { sansNoel: false }), "2026-12-28"), "U3-L5", "plan : après Noël, U3-L5");
egal(suite(suiviJusqua("U3-L6")), "U16-L1", "plan : après U3-L6, U16-L1 (ir a)");
egal(suite(suiviJusqua("U16-L1")), "U3-contrôle", "plan : après U16-L1, le contrôle U3");
egal(suite(suiviJusqua("U3-contrôle")), "U9-L1", "plan : après le contrôle U3, l'unité 9");
egal(suite(suiviJusqua("U9-contrôle")), "U5-L1", "plan : après l'unité 9, l'unité 5");
egal(suite(suiviJusqua("U5-contrôle")), "U4-L1", "plan : l'unité 4 après l'unité 5");
egal(suite(suiviJusqua("U7-L1")), "U7-L4", "plan : U7-L2 et L3 sont sautées");
egal(suite(suiviJusqua("U7-L6")), "U8-L1", "plan : pas de contrôle U7 à part, U8-L1");
egal(suite(suiviJusqua("U8-L5")), "U8-contrôle", "plan : le contrôle commun U7 + U8 s'écrit U8-contrôle");
egal(suite(suiviJusqua("U8-contrôle", { score: 70 })), "U8-contrôle", "plan : un contrôle raté reste à refaire");
egal(calculerPosition(suiviJusqua("U8-contrôle", { score: 70 }), "2026-12-30").seance.type, "consolidation", "plan : contrôle raté → consolidation d'abord");
egal(suite(suiviJusqua("U8-contrôle")), "U10-L1", "plan : après le contrôle U8, l'unité 10");
egal(suite(suiviJusqua("U13-L4")), "U13-contrôle", "plan : contrôle U13 raccourci après U13-L4");
egal(suite(suiviJusqua("U14-L3")), "U14-L5", "plan : U14-L4 sautée");
egal(suite(suiviJusqua("U14-L5")), "U14-contrôle", "plan : contrôle U14 raccourci après U14-L5");
egal(suite(suiviJusqua("U15-contrôle")), "U23-L1", "plan : après l'unité 15, le mariage");
// La bascule de la mi-mai : U15 pas finie, le prof passe à U23 ; l'appli ne revient pas en arrière.
const bascule = [...suiviJusqua("U15-L2"), { date: "2027-05-17", lecon: "U23-L1", rang: 999, remarque: "", type: "leçon", score: NaN }];
egal(suite(bascule, "2027-05-18"), "U23-L2", "plan : après la bascule vers U23, pas de retour à U15");
egal(suite(suiviJusqua("U24-contrôle", { score: 90 }).concat(), "2027-06-10"), "rien", "plan : tout fait avant le mariage, plus de leçon");
egal(suite(suiviJusqua("U24-contrôle"), "2027-06-20"), "U7-L2", "après le mariage : les leçons reportées, dans l'ordre du livre");
// Jamais une leçon reportée avant le mariage, quelle que soit l'étape du plan.
const reportees = new Set(["U7-L2", "U7-L3", "U13-L5", "U13-L6", "U14-L4", "U14-L6", "U16-L2", "U16-L5"]);
let horsPlan = 0;
for (const id of PLAN_JUIN) {
  const s = suite(suiviJusqua(id, { sansNoel: false }), "2027-01-10");
  if (s !== "rien" && (!PLAN_JUIN.includes(s) || reportees.has(s))) { horsPlan++; console.log(`✗ après ${id}, l'appli propose ${s}, hors du plan`); }
}
ok(!horsPlan, "plan : aucune leçon reportée proposée avant le mariage");
ok(MARIAGE === "2027-06-19", "le mariage : le 19 juin 2027");
// Après le mariage, l'unité 7 est réussie avec « U8-contrôle » : U7-L2, U7-L3, puis U8, sans contrôle U7.
const apres = [...suiviJusqua("U24-contrôle"), ...["U7-L2", "U7-L3"].map((lecon, i) => ({ date: "2027-06-21", lecon, rang: 2000 + i, remarque: "", type: "leçon", score: NaN }))];
egal(suite(apres, "2027-06-22"), "U13-L5", "après le mariage : U7 finie avec le contrôle U8, on passe à la suite du livre");

// ── 5. Avec --vrai : le « Suivi » en ligne, en lecture seule ──
if (process.argv.includes("--vrai")) {
  const url = "https://docs.google.com/spreadsheets/d/1xG8SU6emfDAjz8Xxh_GTXEgxm5i_G2ixCXKIkcobKxQ/gviz/tq?tqx=out:csv&sheet=Suivi";
  const enLigne = versSuivi(lireCsv(await (await fetch(url)).text()));
  montrer(`Le vrai « Suivi » en ligne (${enLigne.length} lignes)`, enLigne);
  const auj = new Date().toISOString().slice(0, 10);
  const sea = calculerPosition(enLigne, auj).seance;
  console.log(`  → aujourd'hui (${auj}), l'appli annonce : ${annonce(sea)}`);
  ok(sea.type !== "orale", "le vrai « Suivi » : pas d'oral annoncé");
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(fautes ? `\n${fautes} faute(s)` : "\nTout est bon : la prochaine séance suit « Suivi » et l'ordre du prof, sans oral annoncé.");
process.exit(fautes ? 1 : 0);
