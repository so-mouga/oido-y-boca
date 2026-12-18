// Vérifie « Le cours » (cours.js, chantier 32) :
//   - chaque leçon écrite existe dans le livre, et les unités commencées sont complètes ;
//   - le format : sert, points (piege est facultatif), 6 traductions par verbe, 3 verbes par tableau de groupes ;
//   - l'espagnol (tableaux, exemples, et ce qui est en gras ou en italique dans les textes) n'a que des mots vus à la leçon,
//     sauf 1 mot nouveau par exemple, donné dans son aide (« mot = sens ») ;
//   - quand le livre donne les 6 formes d'un verbe du cours dans la leçon, ce sont celles du moteur (controles.js).
// « Déjà vu » : comme test-exemples.mjs, mais à la leçon même, pas à la fin de l'unité (le cours se lit le jour de la leçon).
// Lancer depuis appli/ : node outils/test-cours.mjs [chemin/vers/vocabulaire.csv]
// Sans chemin, le test lit l'onglet « Vocabulaire » du Sheet directement.
import fs from "fs";
import os from "os";
import path from "path";

const ici = path.dirname(new URL(import.meta.url).pathname);
const racine = path.join(ici, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-cours-"));
for (const f of fs.readdirSync(racine).filter(f => f.endsWith(".js")))
  fs.writeFileSync(path.join(tmp, f), fs.readFileSync(path.join(racine, f), "utf8").replace(/\?v=\d+/g, ""));
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); } };

const { lireCsv, versMots } = await import(path.join(tmp, "donnees.js"));
const { conjuguer, sixFormes, TEMPS } = await import(path.join(tmp, "controles.js"));
const { verbeDe } = await import(path.join(tmp, "dico.js"));
const { LECONS, rangPlan, debutUnite, PLAN_JUIN } = await import(path.join(tmp, "position.js"));
// « Déjà vu » suit l'ordre où Kevin fait les leçons (PLAN_JUIN), comme test-exemples et test-grammaire.
const rangLecon = rangPlan;
const { NOMS } = await import(path.join(tmp, "lectures.js"));
const { COURS } = await import(path.join(tmp, "cours.js"));

const csv = process.argv[2]
  ? fs.readFileSync(process.argv[2], "utf8")
  : await (await fetch("https://docs.google.com/spreadsheets/d/1xG8SU6emfDAjz8Xxh_GTXEgxm5i_G2ixCXKIkcobKxQ/gviz/tq?tqx=out:csv&sheet=Vocabulaire")).text();
const mots = versMots(lireCsv(csv));

let fautes = 0;
const ok = (cond, msg) => { if (!cond) { fautes++; console.log("✗", msg); } };

// ——— les mots déjà vus à une leçon (sans les exemples) ———
const min = s => s.toLocaleLowerCase("es");
const motsDe = s => (min(s || "").match(/\p{L}+/gu) || []);
// « À partir de l'unité N » : dès la première leçon de U(N) dans l'ordre du plan (Noël et U9 viennent avant U4-U8).
const des = (n, rang) => debutUnite(n) <= rang;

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
function formes(v, d, rang, se) {
  const out = new Set();
  const inf = v.replace(/se$/, "");
  for (const [t, def] of Object.entries(TEMPS)) {
    if (rangLecon(def.lecon) > rang) continue;
    for (let p = 0; p < 6; p++) { try { for (const w of motsDe(conjuguer(v, p, d, t))) out.add(w); } catch { /* inconnu du moteur */ } }
  }
  if (des(5, rang)) {
    const r = inf.slice(0, -2);
    out.add(GERONDIFS[inf] || (inf.endsWith("ar") ? r + "ando" : /[aeo]$/.test(r) ? r + "yendo" : r + "iendo"));
  }
  if (se && des(3, rang)) for (const pr of ["me", "te", "se", "nos", "os"]) out.add(inf + pr);
  out.add(inf); out.add(v);
  return out;
}

const cache = new Map();
function vusJusqua(rang) {
  if (cache.has(rang)) return cache.get(rang);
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
      // Un verbe en -se à l'infinitif, avec le petit mot de chaque personne (« vestirnos ») : vu dès U3, même si sa règle vient plus tard.
      if (vb.se && des(3, rang)) for (const pr of ["me", "te", "se", "nos", "os"]) vus.add(vb.v.replace(/se$/, "") + pr);
      continue;
    }
    for (const w of formes(vb.v, vb.d, rang, vb.se)) vus.add(w);
  }
  // La grammaire et la phrase clé des leçons vues (« Los jueves no voy al gimnasio. » en U2-L4).
  for (const l of LECONS.filter(l => rangLecon(l.id) <= rang)) {
    for (const m of (l.grammaire || "").matchAll(/\*+([^*]+)\*+/g)) for (const w of motsDe(m[1])) avecNombres(w);
    for (const w of motsDe(l.phrase)) avecNombres(w);
  }
  for (const [k, v] of Object.entries(OUTILS)) if (des(parseInt(k), rang)) for (const w of v.split(/\s+/).filter(Boolean)) avecNombres(w);
  cache.set(rang, vus);
  return vus;
}

// ——— le contrôle ———
const livre = new Map(LECONS.map(l => [l.id, l]));
const CLES = new Set(["titre", "texte", "verbe", "groupes", "grille", "reperes", "lignes", "deux", "apres", "exemples"]);
let nbEs = 0;

// Ce qui est écrit en espagnol dans un texte : le gras et l'italique (le faux, entre ~~, et les terminaisons « ‑ar » ne comptent pas).
const espagnolDuTexte = t => [...(t || "").replace(/~~.+?~~/g, " ").matchAll(/\*\*(.+?)\*\*|\*(.+?)\*/g)].map(m => (m[1] || m[2]).replace(/[-‑]\p{L}+/gu, " "));

for (const [idL, c] of Object.entries(COURS)) {
  const l = livre.get(idL);
  ok(l, `${idL} : pas dans le livre`);
  if (!l) continue;
  ok(c.sert && c.points?.length, `${idL} : il manque sert ou points`);
  const rang = rangLecon(idL), vus = vusJusqua(rang);
  const simple = w => vus.has(w) || vus.has(sansAccent(w)) || PROPRES.has(w);
  // « comprarlo », « tráela » : dès U10, un infinitif ou un impératif vu, avec lo, la, los, las collé (comme test-exemples).
  const connu = w => { if (simple(w)) return true; const b = w.match(/^(.{2,})(lo|la|los|las)$/)?.[1]; if (b && des(10, rang) && simple(b)) return true;
    // « explicármelo » : deux petits mots collés, vus en U18.
    const d = w.match(/^(.{2,}r)(me|te|se|nos|os)(lo|la|los|las)$/)?.[1]; if (d && des(18, rang) && simple(sansAccent(d))) return true;
    // Le subjonctif en -a (U22) : le livre donne « coma », le cours montre aussi comas, comamos, comáis, coman.
    const j = w.match(/^(.{2,})(as|amos|áis|an)$/)?.[1]; return !!j && des(22, rang) && l.id.startsWith("U22") && vus.has(j + "a"); };
  const controler = (es, aide) => {
    nbEs++;
    const nouveau = aide ? min(aide.split("=")[0].trim()) : null;
    const inconnus = [...new Set(motsDe(es.replace(/\*/g, "")))].filter(w => !connu(w));
    ok(inconnus.every(w => w === nouveau), `${idL} : « ${es} » : pas encore vu : ${inconnus.filter(w => w !== nouveau).join(", ")}`);
    if (aide) ok(/^.+ = .+$/.test(aide) && motsDe(es).includes(nouveau) && inconnus.includes(nouveau), `${idL} : « ${es} » : aide inutile ou mal écrite (${aide})`);
  };
  let nbExemples = 0;
  for (const p of c.points) {
    for (const k of Object.keys(p)) ok(CLES.has(k), `${idL} : clé inconnue « ${k} »`);
    if (p.verbe) {
      ok(p.verbe.fr?.length === 6 && p.verbe.sens, `${idL} : ${p.verbe.v} : 6 traductions et un sens`);
      sixFormes(p.verbe.v, p.verbe.d, p.verbe.t).forEach(f => controler(f));
    }
    if (p.groupes) { ok(p.groupes.length === 3, `${idL} : 3 verbes dans les groupes`); p.groupes.forEach(v => sixFormes(v).forEach(f => controler(f))); }
    for (const [, es] of [...(p.grille || []), ...(p.reperes || [])]) controler(es);
    for (const [es, fr] of p.lignes || []) { ok(fr, `${idL} : « ${es} » sans traduction`); controler(es); }
    for (const d of p.deux || []) for (const [es, fr] of d.ex) { ok(fr, `${idL} : « ${es} » sans traduction`); controler(es); }
    for (const [es, fr, aide] of p.exemples || []) { ok(fr, `${idL} : « ${es} » sans traduction`); controler(es, aide); nbExemples++; }
    for (const t of [p.texte, p.apres]) espagnolDuTexte(t).forEach(es => controler(es));
  }
  // Une traduction ne passe pas par le surligneur : des « ** » s'y verraient à l'écran.
  for (const p of c.points) for (const [, fr] of [...(p.lignes || []), ...(p.deux || []).flatMap(d => d.ex), ...(p.exemples || [])]) ok(!/\*/.test(fr), `${idL} : étoiles visibles dans « ${fr} »`);
  ok(nbExemples >= 3 && nbExemples <= 4, `${idL} : ${nbExemples} exemples (3 ou 4)`);
  espagnolDuTexte(c.piege).forEach(es => controler(es));

  // Les 6 formes données par le livre dans cette leçon : « (*hablo, hablas, habla, hablamos, habláis, hablan*) ».
  for (const m of (l.grammaire || "").matchAll(/\*([^*]+)\*/g)) {
    const f = m[1].split(",").map(x => x.trim());
    if (f.length !== 6 || f.some(x => /\s/.test(x))) continue;
    const verbes = c.points.flatMap(p => p.verbe ? [p.verbe] : []);
    // Le livre donne parfois les terminaisons seules : « -é, -ás, -á… » (U16-L4).
    const colleA = f.every(x => x.startsWith("-")) ? v => sixFormes(v.v, v.d, v.t).every((x, i) => x.endsWith(f[i].slice(1))) : v => sixFormes(v.v, v.d).join() === f.join();
    ok(verbes.some(colleA), `${idL} : le livre donne ${f.join(", ")}, aucun tableau du cours ne les a`);
  }
}
// Une unité commencée est écrite en entier. Une unité coupée en deux par le plan (U16-L1 avant le mariage, la suite après) compte pour deux.
const auPlan = id => PLAN_JUIN.includes(id);
for (const id of Object.keys(COURS))
  for (const l of livre.get(id)?.unite.lecons || []) if (auPlan(l.id) === auPlan(id)) ok(COURS[l.id], `${l.id} : pas de cours, alors que ${id} est écrite`);

console.log(fautes ? `${fautes} faute(s)` : `✓ ${Object.keys(COURS).length} cours, ${nbEs} morceaux d'espagnol vérifiés`);
process.exit(fautes ? 1 : 0);
