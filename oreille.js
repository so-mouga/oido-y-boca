// Chantier 24 : la correction des cartes qu'on écrit dans « Tes cartes à revoir » (APPLI.md, point 8 duodecies).
//   - la carte 1, « Dis-le à voix haute, puis écris-le » : ce que j'écris note (article compris) ;
//   - la carte 5, « à l'oreille » : la voix dit l'exemple du mot, je l'écris en entier.
//   - les cartes 3 et 4, les phrases à traduire (jugerPhrase).
// 18 déc. : une carte note son mot, pas toute la phrase ; une faute de frappe ne fait plus repartir de 0.
// Rien ici ne touche l'écran ni la mémoire : ecrans/pratique.js note, outils/test-oreille.mjs vérifie.
// note : 3 = Oui, 2 = Avec peine, 1 = Non (comme les autres cartes). Avec un indice, Avec peine au mieux.

import { corriger, mots } from "./corriger.js?v=122";
import { trouDe } from "./cartes.js?v=122";
import { indexDe, PETITS_MOTS } from "./toucher.js?v=122";
import { motsAMoi, memeMot } from "./dico.js?v=122";
import { apprisEnAvance } from "./progression.js?v=122";

// Les petits mots qu'on n'entend presque pas (« Petit mot oublié : a »).
export const PETITS = new Set(("a al de del en el la lo los las le les un una unos unas y e o u me te se nos os mi tu su mis tus sus "
  + "con por para que es no ya muy sin").split(" "));
const ARTICLES = /^(el|la|los|las|un|una|unos|unas)\s+/i;

// Carte 1 : les réponses acceptées pour un mot du tableau (Q24-17). « el cuñado / la cuñada » : une des deux suffit ;
// « sobre (= environ) » : la parenthèse ne s'écrit pas ; « tener … años » : le « … » s'écrit ou non (corriger l'ignore).
export function reponsesMot(es) {
  const sans = (es || "").replace(/\([^)]*\)/g, " ").replace(/\s{2,}/g, " ").trim();
  const formes = sans.split(/\s+\/\s+|\s*\/\s*/).map(x => x.trim()).filter(Boolean);
  return formes.length ? formes : [es || ""];
}

// Une faute de frappe : un mot de 5 lettres ou plus, avec une seule lettre fausse, oubliée, en trop, ou deux lettres voisines
// inversées. « connu(mot) » dit si ce que j'ai écrit est un autre vrai mot (hambre / hombre) : alors ce n'en est pas une.
export function frappe(tape, attendu, connu = () => false) {
  if (attendu.length < 5 || tape === attendu || connu(tape)) return false;
  const [c, l] = tape.length < attendu.length ? [tape, attendu] : [attendu, tape];
  if (l.length - c.length > 1) return false;
  let i = 0;
  while (i < c.length && c[i] === l[i]) i++;
  if (c.length < l.length) return c.slice(i) === l.slice(i + 1);
  return c.slice(i + 1) === l.slice(i + 1) || (c[i] === l[i + 1] && c[i + 1] === l[i] && c.slice(i + 2) === l.slice(i + 2));
}
// Les mots faux d'une correction : ceux qui manquent, ceux en trop (nus), et les manquants tels qu'ils s'écrivent (à revoir).
function fautesDe(r, sansEnye = false) {
  const nus = morceaux => morceaux.filter(m => !m.juste).flatMap(m => mots(m.brut, true, sansEnye));
  const manquent = nus(r.reponse), enTrop = nus(r.tape);
  return { manquent, enTrop, erreurs: Math.max(manquent.length, enTrop.length), aRevoir: r.reponse.filter(m => !m.juste).flatMap(m => mots(m.brut, false)) };
}

// La note d'une phrase qui a des fautes (cartes 3, 4 et 5). m : le mot de la carte ; motCarte : sa forme dans la phrase.
//   "mot" = Non : le mot de la carte est faux ou oublié ; "faux" = Non : plus de la moitié de la phrase est fausse ;
//   "forme" = Avec peine : le bon mot, à une autre forme (vuelvo / vuelve) ou avec une faute de frappe ;
//   "presque" (une faute) ou "ailleurs" (plusieurs) = Avec peine : le mot de la carte est juste.
// Sans motCarte (l'appli ne l'a pas retrouvé) : une faute = Avec peine, deux ou plus = Non.
function jugerFautes({ manquent, enTrop, erreurs }, total, m, motCarte, connu, sansEnye = false) {
  if (!motCarte) return erreurs <= 1 ? { niveau: "presque", note: 2 } : { niveau: "faux", note: 1 };
  const tous = mots(motCarte, true, sansEnye);
  const pleins = tous.filter(w => !PETITS.has(w));
  const duMot = new Set(pleins.length ? pleins : tous);
  const rates = manquent.filter(w => duMot.has(w));
  const bonMot = w => enTrop.some(x => frappe(x, w, connu) || (m && trouDe({ ...m, ex: x })));
  if (rates.length && !rates.every(bonMot)) return { niveau: "mot", note: 1 };
  if (erreurs > total / 2) return { niveau: "faux", note: 1 };
  return { niveau: rates.length ? "forme" : erreurs > 1 ? "ailleurs" : "presque", note: 2 };
}

// Cartes 3 et 4 : la phrase traduite. reponses : les bonnes réponses ; m : le mot de la carte.
// Renvoie corriger() + { niveau, note, erreurs, aRevoir }.
export function jugerPhrase(tape, reponses, m, { indice = false, connu } = {}) {
  const r = corriger(tape, reponses);
  if (r.niveau === "juste" || r.niveau === "accents") return { ...r, note: indice ? 2 : 3 };
  const f = fautesDe(r);
  return { ...r, ...jugerFautes(f, mots(r.attendu, true).length, m, trouDe({ ...m, ex: r.attendu })?.reponse, connu), erreurs: f.erreurs, aRevoir: f.aRevoir };
}

// Carte 1. Renvoie { niveau, note, attendu, ...corriger } ; niveau : "juste", "accents" (rappel), "article"
// (« Presque : l'article », Q24-15), "frappe" (une faute de frappe = Avec peine), "presque", "faux". Un mauvais article compte faux.
// moi : une phrase à moi de 4 mots ou plus (Mes mots) : une faute = Avec peine ("presque"), deux ou plus = Non.
export function jugerMot(tape, es, { indice = false, moi = false, connu } = {}) {
  const reponses = reponsesMot(es);
  const r = corriger(tape, reponses);
  const plafond = n => indice ? Math.min(n, 2) : n;
  if (r.niveau === "juste" || r.niveau === "accents") return { ...r, note: plafond(3), reponses };
  // L'article oublié : ce que j'ai tapé est juste une fois l'article retiré de la bonne réponse.
  if (!ARTICLES.test(tape.trim())) {
    for (const rep of reponses) {
      if (!ARTICLES.test(rep)) continue;
      const nu = corriger(tape, [rep.replace(ARTICLES, "")]);
      if (nu.niveau === "juste" || nu.niveau === "accents") return { niveau: "article", attendu: rep, note: 2, reponses, accents: nu.niveau === "accents" };
    }
  }
  const { manquent, enTrop, erreurs, aRevoir } = fautesDe(r);
  // Une dernière lettre changée (cansado / cansada) n'est pas une faute de frappe : c'est le genre ou la personne.
  const [w, x] = [manquent[0], enTrop[0]];
  if (manquent.length === 1 && enTrop.length === 1 && frappe(x, w, connu) && !(x.length === w.length && x.slice(0, -1) === w.slice(0, -1)))
    return { ...r, niveau: "frappe", note: 2, reponses, aRevoir };
  if (moi && erreurs === 1 && mots(r.attendu, true).length >= 4) return { ...r, niveau: "presque", note: 2, reponses, aRevoir };
  return { ...r, niveau: "faux", note: 1, reponses };
}

// Carte 5. phrase : l'exemple du mot ; motCarte : le mot caché de la phrase à trou (le mot tel qu'il est dans la phrase, « reunión »).
// Accents et ñ ne comptent pas (réglage du prof). Notation : jugerFautes, comme les cartes 3 et 4 (18 déc. ; avant, 2 fautes = Non).
// Renvoie { niveau, note, attendu, tape, reponse, petits (les petits mots oubliés), accents (les mots écrits sans leur accent),
// motRate, erreurs, aRevoir } ; niveau : "juste", "accents", "petit" (un petit mot oublié), et ceux de jugerFautes.
export function jugerOreille(tape, phrase, motCarte = "", { indice = false, m = null, connu } = {}) {
  const r = corriger(tape, [phrase], { enye: false });
  const accents = motsSansAccent(tape, phrase);
  if (r.niveau === "juste" || r.niveau === "accents") return { ...r, note: indice ? 2 : 3, accents, petits: [], erreurs: 0, motRate: false };
  const f = fautesDe(r, true);
  const j = jugerFautes(f, mots(phrase, true).length, m, motCarte, connu, true);
  // Un petit mot oublié : il manque dans ce que j'ai écrit (je n'ai rien mis à sa place).
  const duMot = new Set(mots(motCarte, true, true));
  const petits = f.manquent.length > f.enTrop.length ? f.manquent.filter(w => PETITS.has(w) && !duMot.has(w)) : [];
  const niveau = j.niveau === "presque" && petits.length ? "petit" : j.niveau;
  return { ...r, ...j, niveau, accents, petits, erreurs: f.erreurs, aRevoir: f.aRevoir, motRate: j.niveau === "mot" };
}

// Les mots de la phrase justes à l'oreille mais écrits sans leur accent ou leur ñ (« Et l'accent : reunión »).
function motsSansAccent(tape, phrase) {
  const tapes = new Set(mots(tape, false));
  const nus = new Set(mots(tape, true, true));
  return [...new Set(mots(phrase, false).filter(w => w !== mots(w, true, true)[0] && !tapes.has(w) && nus.has(mots(w, true, true)[0])))];
}

// L'indice de la carte 5 (Q24-16), une étape par appui : le nombre de mots, le mot de la carte en français, les premières lettres.
export const nbMots = phrase => mots(phrase, true).length;

// ——— Chantier 29 : l'aide du mot nouveau de l'exemple (colonne « exemple (aide) », écrite par le prof) ———
// Format : « mot = sens (leçon) », « pequeña = petite (U4-L1) ». La leçon est celle où j'apprends vraiment le mot
// (pas forcément celle de sa carte). Elle ne s'affiche pas. Un seul mot nouveau par exemple, donc une seule aide.
// Renvoie { es, fr, lecon } ou null (rien d'écrit).
export function lireAide(texte) {
  let t = (texte || "").trim();
  if (!t) return null;
  let lecon = "";
  const l = t.match(/\s*\(((?:U\d+|Noël)-L\d+)\)\s*$/);
  if (l) { lecon = l[1]; t = t.slice(0, l.index).trim(); }
  const i = t.indexOf("=");
  if (i < 0) return { es: "", fr: t, lecon };
  return { es: t.slice(0, i).trim(), fr: t.slice(i + 1).trim(), lecon };
}

// Les cartes que l'aide désigne, retrouvées comme la bulle (toucher.js) : la forme exacte (« pequeña » → pequeño / pequeña),
// un verbe conjugué (« aprendo » → aprender), et, pour un groupe que l'index n'a pas (« me gusta »), chacun de ses mots.
// Sans les cartes trouvées par un seul mot d'une expression (« partiel »).
export function cartesDeLAide(ctx, es) {
  const index = indexDe(ctx);
  const cle = (es || "").toLocaleLowerCase("es").replace(/[¿?¡!.,…«»"]/g, "").replace(/^(el|la|los|las|un|una|unos|unas)\s+/, "").replace(/\s+/g, " ").trim();
  if (!cle) return [];
  const de = k => (index.get(k) || []).flatMap(e => e.sorte === "carte" && !e.partiel ? [e.m] : e.sorte === "verbe" ? [e.x.carte] : []);
  let cartes = de(cle);
  if (!cartes.length && cle.includes(" ")) cartes = cle.split(" ").filter(w => w.length >= 3 && !PETITS_MOTS[w]).flatMap(de);
  return [...new Set(cartes.filter(Boolean))];
}

// L'aide se cache toute seule (Kevin, 1er déc.) quand : la leçon de l'aide est faite ; ou j'ai appris le mot en avance
// (« L'apprendre maintenant », ou « M'entraîner sur ce mot » qui le fait aussi) ; ou le mot est dans Mes mots.
// Sinon elle reste. Pas de bouton « je connais ».
export function aideCachee(ctx, aide) {
  if (aide.lecon && ctx.pos.faites.has(aide.lecon)) return true;
  if (!aide.es) return false;
  const cartes = cartesDeLAide(ctx, aide.es);
  if (cartes.some(c => c.moi || (!c.moi && apprisEnAvance(c.id)))) return true;
  const miens = motsAMoi();
  return [aide.es, ...cartes.map(c => c.es)].some(es => miens.some(m => memeMot(m.es, es)));
}

// L'aide à montrer pour l'exemple du mot m, ou null (pas d'aide, ou cachée). carte : la carte du livre qu'on peut
// « apprendre maintenant » en touchant le mot (pas vue), pour la phrase d'après la réponse.
export function aideOreille(ctx, m) {
  const aide = lireAide(m?.exAide);
  if (!aide || aideCachee(ctx, aide)) return null;
  const carte = cartesDeLAide(ctx, aide.es).find(c => !c.moi && !ctx.pos.faites.has(c.lecon) && !apprisEnAvance(c.id)) || null;
  return { ...aide, carte };
}
