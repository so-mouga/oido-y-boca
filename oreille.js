// Chantier 24 : la correction des cartes qu'on écrit dans « Tes cartes à revoir » (APPLI.md, point 8 duodecies).
//   - la carte 1, « Dis-le à voix haute, puis écris-le » : ce que j'écris note (article compris) ;
//   - la carte 5, « à l'oreille » : la voix dit l'exemple du mot, je l'écris en entier.
// Rien ici ne touche l'écran ni la mémoire : ecrans/pratique.js note, outils/test-oreille.mjs vérifie.
// note : 3 = Oui, 2 = Avec peine, 1 = Non (comme les autres cartes). Avec un indice, Avec peine au mieux.

import { corriger, mots } from "./corriger.js?v=92";
import { indexDe, PETITS_MOTS } from "./toucher.js?v=92";
import { motsAMoi, memeMot } from "./dico.js?v=92";
import { apprisEnAvance } from "./progression.js?v=92";
import { estConnu } from "./connus.js?v=92";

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

// Carte 1. Renvoie { niveau, note, attendu, ...corriger } ; niveau : "juste", "accents" (rappel), "article"
// (« Presque : l'article », Q24-15), "faux". Un mauvais article compte faux.
export function jugerMot(tape, es, { indice = false } = {}) {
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
  return { ...r, niveau: "faux", note: 1, reponses };
}

// Carte 5. phrase : l'exemple du mot ; motCarte : le mot caché de la phrase à trou (le mot tel qu'il est dans la phrase, « reunión »).
// Accents et ñ ne comptent pas (réglage du prof). Notation (Kevin, 27 nov.) : juste = Oui ; 1 petit mot raté ou une seule
// autre erreur = Avec peine ; 2 erreurs ou plus, ou le mot de la carte raté = Non.
// Renvoie { niveau, note, attendu, tape, reponse, petits (les petits mots oubliés), accents (les mots écrits sans leur accent),
// motRate, erreurs } ; niveau : "juste", "accents", "petit" (un petit mot), "presque" (une autre erreur), "mot" (le mot de la carte), "faux".
export function jugerOreille(tape, phrase, motCarte = "", { indice = false } = {}) {
  const r = corriger(tape, [phrase], { enye: false });
  const plafond = n => indice ? Math.min(n, 2) : n;
  const accents = motsSansAccent(tape, phrase);
  if (r.niveau === "juste" || r.niveau === "accents") return { ...r, niveau: r.niveau, note: plafond(3), accents, petits: [], erreurs: 0, motRate: false };
  const nus = morceaux => morceaux.filter(m => !m.juste).flatMap(m => mots(m.brut, true, true));
  const manquent = nus(r.reponse), enTrop = nus(r.tape);
  const erreurs = Math.max(manquent.length, enTrop.length);
  const duMot = new Set(mots(motCarte, true, true));
  const motRate = manquent.some(w => duMot.has(w));
  // Un petit mot oublié : il manque dans ce que j'ai écrit (je n'ai rien mis à sa place).
  const petits = manquent.filter(w => PETITS.has(w) && !duMot.has(w));
  const oubli = manquent.length > enTrop.length;
  const niveau = motRate ? "mot" : erreurs >= 2 ? "faux" : petits.length && oubli ? "petit" : "presque";
  const note = motRate || erreurs >= 2 ? 1 : plafond(2);
  return { ...r, niveau, note, accents, petits: oubli ? petits : [], erreurs, motRate };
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
// Et aussi quand le mot est dans « mes mots connus » (connus.js) : tous ses mots, sauf les tout petits (« cerca de » : cerca).
export function aideCachee(ctx, aide) {
  if (aide.lecon && ctx.pos.faites.has(aide.lecon)) return true;
  if (!aide.es) return false;
  const pleins = mots(aide.es, false).filter(w => !PETITS.has(w));
  if (pleins.length && pleins.every(estConnu)) return true;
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
