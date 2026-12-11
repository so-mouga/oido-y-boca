// Vérifie le choix des verbes de « Los seis » (tirerSeis, verbes.js) sur le vrai vocabulaire du Sheet :
// 6 verbes, 2 en -ar, 2 en -er, 2 en -ir, sans pronominal, l'ordre -ar, -er, -ir alterné, 1 ou 2 irréguliers ;
// un verbe raté revient en premier dans son groupe, un verbe jamais fait passe avant un verbe fait récemment ;
// les 6 formes au présent de chaque verbe choisi gardent bien les terminaisons de nosotros, vosotros, ellos.
// Lancer depuis appli/ : node outils/test-seis.mjs chemin/vers/vocabulaire.csv
import fs from "fs";
import os from "os";
import path from "path";

const ici = path.dirname(new URL(import.meta.url).pathname);
const racine = path.join(ici, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oyb-seis-"));
for (const f of fs.readdirSync(racine).filter(f => f.endsWith(".js"))) fs.copyFileSync(path.join(racine, f), path.join(tmp, f));
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const memoire = {};
globalThis.localStorage = { getItem: k => memoire[k] ?? null, setItem: (k, v) => { memoire[k] = String(v); } };

const { lireCsv, versMots } = await import(path.join(tmp, "donnees.js"));
const V = await import(path.join(tmp, "verbes.js"));
const { sixFormes } = await import(path.join(tmp, "controles.js"));
const { LECONS } = await import(path.join(tmp, "position.js"));

const csv = process.argv[2];
if (!csv) { console.error("Donne le CSV du vocabulaire."); process.exit(1); }
const mots = versMots(lireCsv(fs.readFileSync(csv, "utf8")));
const ctx = { mots, pos: { faites: new Set(LECONS.map(l => l.id)) } };
const tous = V.mesVerbes(ctx);
let erreurs = 0;
const ko = m => { console.log("✗", m); erreurs++; };

for (let essai = 0; essai < 200; essai++) {
  const six = V.tirerSeis(tous, {});
  const g = six.map(V.groupeDe);
  if (six.length !== 6) ko(`${six.length} verbes au lieu de 6`);
  if (g.join() !== "ar,er,ir,ar,er,ir") ko(`ordre des groupes : ${g.join()}`);
  if (new Set(six.map(x => x.v)).size !== 6) ko(`un verbe en double : ${six.map(x => x.v).join()}`);
  if (six.some(x => /se$/.test(x.v))) ko(`un pronominal : ${six.map(x => x.v).join()}`);
  const irr = six.filter(x => x.irr).length;
  if (irr < 1 || irr > 2) ko(`${irr} irrégulier(s) : ${six.map(x => x.v).join()}`);
}
// Un raté revient en premier ; un jamais fait passe avant un fait.
const vivir = tous.find(x => x.v === "vivir"), comer = tous.find(x => x.v === "comer");
if (vivir && comer) {
  const fiches = Object.fromEntries(tous.map(x => [x.v, { le: "2026-12-10", rate: false }]));
  fiches.vivir = { le: "2026-12-10", rate: true };
  delete fiches.comer;
  for (let essai = 0; essai < 50; essai++) {
    const six = V.tirerSeis(tous, fiches);
    if (six[2].v !== "vivir") ko(`vivir raté n'est pas le premier -ir : ${six.map(x => x.v).join()}`);
    if (!six.some(x => x.v === "comer")) ko(`comer jamais fait n'est pas pris : ${six.map(x => x.v).join()}`);
  }
}
// Les terminaisons du pluriel, pour les verbes réguliers.
const FINS = { ar: ["amos", "áis", "an"], er: ["emos", "éis", "en"], ir: ["imos", "ís", "en"] };
for (const x of tous.filter(x => !x.irr && !/se$/.test(x.v) && !x.d)) {
  const f = sixFormes(x.v, x.d, "present"), fins = FINS[V.groupeDe(x)];
  if (!fins) continue;
  [3, 4, 5].forEach((p, k) => { if (!f[p].endsWith(fins[k])) ko(`${x.v} · ${p} : ${f[p]}`); });
}
console.log(`${tous.length} verbes à moi, ${tous.filter(x => !/se$/.test(x.v)).length} sans pronominal.`);
console.log(erreurs ? `${erreurs} erreur(s).` : "Tout est bon : 6 verbes, 2 par groupe, dans l'ordre, ratés d'abord, terminaisons justes.");
process.exit(erreurs ? 1 : 0);
