// Où j'en suis dans le livre, d'après l'onglet « Suivi » (écrit seulement par le prof).
// Fait = une ligne de type « leçon » pour cette leçon. L'appli n'ouvre que ce qui est fait.
// Chantier 22 : la prochaine séance avec le prof (leçon, contrôle, consolidation ou oral), dans l'ordre du prof (prochaineSeance).

import { PARTIES } from "./livre.js?v=108";

export const UNITES = PARTIES.flatMap(p => p.unites.map(u => ({ ...u, partie: p.n })));
export const LECONS = UNITES.flatMap(u => u.lecons.map(l => ({ ...l, unite: u, partie: u.partie })));
const PAR_ID = Object.fromEntries(LECONS.map(l => [l.id, l]));
export const lecon = id => PAR_ID[id] || null;

const SEUIL_CONTROLE = 80;
const NOEL = { debut: "2026-12-21", fin: "2026-12-27" };

export const isoDuJour = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Lit « Suivi » et renvoie tout ce que les écrans ont besoin de savoir.
export function calculerPosition(suivi, aujourdhui = isoDuJour()) {
  const lignesLecon = suivi.filter(s => s.type === "leçon" && PAR_ID[s.lecon]);
  const faites = new Set(lignesLecon.map(s => s.lecon));
  const dateFaite = {};
  for (const s of lignesLecon) if (s.date && (!dateFaite[s.lecon] || s.date > dateFaite[s.lecon])) dateFaite[s.lecon] = s.date;

  // Contrôles : meilleur score par unité (« U3-contrôle »).
  const controles = {};
  for (const s of suivi.filter(s => s.type === "contrôle")) {
    const id = s.lecon.replace(/-contr[oô]le$/i, "");
    if (!Number.isNaN(s.score)) controles[id] = Math.max(controles[id] ?? 0, s.score);
  }
  const controleReussi = id => (controles[id] ?? -1) >= SEUIL_CONTROLE;

  // La dernière leçon faite : la plus récente par date, puis par ordre des lignes.
  const derniere = lignesLecon.length
    ? lignesLecon.reduce((a, b) => ((b.date || "") > (a.date || "") || ((b.date || "") === (a.date || "") && b.rang > a.rang)) ? b : a)
    : null;

  const prochaine = prochaineEtape(faites, controleReussi, aujourdhui);

  return {
    faites, dateFaite, controles, controleReussi,
    derniere: derniere ? PAR_ID[derniere.lecon] : null,
    prochaine,
    seanceDuJour: suivi.some(s => s.date === aujourdhui),
    // La ligne du jour (la dernière s'il y en a plusieurs) : l'accueil dit quelle séance a été faite.
    ligneDuJour: suivi.filter(s => s.date === aujourdhui).sort(ordreSuivi).at(-1) || null,
    seance: prochaineSeance(suivi, prochaine),
    nbFaites: faites.size,
  };
}

// ── Chantier 22 : la séance orale (règle du prof, 27 nov. 2026) ──
// Plus de jour fixe : après 4 séances de travail (lignes leçon, consolidation, contrôle ou reprise ; pas orale ni bilan),
// la suivante est orale, quel que soit le jour. On compte depuis la dernière ligne « orale », ou, s'il n'y en a pas encore,
// les lignes datées du 30 nov. 2026 ou après (ce lundi-là, c'est une leçon). « oral » sans e est accepté aussi.
// L'ordre du prof, pour la prochaine séance :
//   1. la dernière séance est un contrôle sous 80 % → une consolidation, puis on refait le contrôle ;
//   2. sinon, la dernière leçon a « Grammaire non validée » et moins de 2 consolidations depuis (aucune « Grammaire validée »)
//      → une consolidation (une 3e si je la choisis : le prof écrit sa ligne, l'appli suit le lendemain) ;
//   3. sinon, 4 séances de travail depuis le dernier oral → l'oral ;
//   4-5. sinon, le contrôle de l'unité terminée, ou la leçon suivante (prochaineEtape).
// L'appli ne fait qu'annoncer : c'est le prof qui décide, et sa ligne du lendemain fait foi.
export const DEBUT_ORAL = "2026-11-30";
export const SEANCES_AVANT_ORAL = 4;
const TRAVAIL = new Set(["leçon", "consolidation", "contrôle", "reprise"]);
export const estOrale = s => s.type === "orale" || s.type === "oral";
// La remarque commence toujours par « Grammaire validée : 85 %. » ou « Grammaire non validée : 70 %. » (règle du prof, 28 nov.) :
// on ne regarde que le début, pour qu'un résumé qui en reparle (« la grammaire non validée hier… ») ne compte pas.
const NON_VALIDEE = /^\s*grammaire\s+non\s+valid[ée]e/i;
const VALIDEE = /^\s*grammaire\s+valid[ée]e/i;

// Les lignes dans l'ordre des séances : par date, puis par ordre dans l'onglet.
const ordreSuivi = (a, b) => (a.date || "").localeCompare(b.date || "") || a.rang - b.rang;

export function prochaineSeance(suivi, prochaine) {
  const lignes = [...suivi].sort(ordreSuivi);
  const iOrale = lignes.findLastIndex(estOrale);
  const derniereOrale = iOrale >= 0 ? lignes[iOrale].date : "";
  const depuis = iOrale >= 0 ? lignes.slice(iOrale + 1) : lignes.filter(s => s.date >= DEBUT_ORAL);
  const compteur = depuis.filter(s => TRAVAIL.has(s.type)).length;
  const base = { compteur, derniereOrale };

  // 1. Un contrôle raté juste avant (les lignes « bilan » ne comptent pas comme séance).
  const derniere = lignes.filter(s => TRAVAIL.has(s.type) || estOrale(s)).at(-1);
  if (derniere?.type === "contrôle" && !Number.isNaN(derniere.score) && derniere.score < SEUIL_CONTROLE) {
    const unite = UNITES.find(u => u.id === derniere.lecon.replace(/-contr[oô]le$/i, "")) || null;
    return { ...base, type: "consolidation", apresControle: true, unite };
  }

  // 2. La consolidation d'une leçon dont la grammaire n'est pas validée.
  const iLecon = lignes.findLastIndex(s => s.type === "leçon");
  if (iLecon >= 0 && NON_VALIDEE.test(lignes[iLecon].remarque || "")) {
    const idLecon = lignes[iLecon].lecon;
    const conso = lignes.slice(iLecon + 1).filter(s => s.type === "consolidation" && s.lecon === idLecon);
    if (conso.length < 2 && !conso.some(s => VALIDEE.test(s.remarque || "")))
      return { ...base, type: "consolidation", idLecon, lecon: PAR_ID[idLecon] || null, n: conso.length + 1 };
  }

  // 3. L'oral.
  if (compteur >= SEANCES_AVANT_ORAL) return { ...base, type: "orale" };

  // 4-5. Le contrôle de l'unité, ou la leçon suivante (rien si le livre est fini).
  return prochaine ? { ...base, ...prochaine } : { ...base, type: "fin" };
}

// ── L'ordre jusqu'au mariage (décidé le 3 déc. 2026) ──
// Il vient de claude/PLAN_JUIN.md (dans le projet du prof), pas du sommaire du livre. SI LE PLAN CHANGE, IL FAUT CHANGER LES DEUX :
// ce tableau et PLAN_JUIN.md. Le contenu des leçons, lui, reste celui du livre (PROGRAMME.md).
//   - U16-L1 (ir a) juste après U3-L6, puis l'unité 9, puis l'unité 5 avant la 4 ;
//   - l'unité 7 réduite à L1, L4, L5, L6, et un seul contrôle pour U7 et U8, écrit « U8-contrôle » dans « Suivi » ;
//   - les unités 13 et 14 raccourcies, leurs contrôles (« U13-contrôle », « U14-contrôle ») sur les seules leçons faites ;
//   - puis U15, et les unités du mariage (23 et 24).
// Tout ce qui n'est pas ici (U7-L2 et L3, U13-L5 et L6, U14-L4 et L6, U16-L2 à L5, les unités 17 à 22 et 25) est reporté :
// jamais proposé avant le mariage. Après, l'appli reprend l'ordre du livre (prochaineDuLivre).
export const MARIAGE = "2027-06-19";
const L = (u, ...n) => n.map(x => `${u}-L${x}`);
const C = u => `${u}-contrôle`;
export const PLAN_JUIN = [
  ...L("U1", 1, 2, 3, 4, 5, 6), C("U1"), ...L("U2", 1, 2, 3, 4, 5), C("U2"),
  ...L("U3", 1, 2, 3, 4), ...L("Noël", 1, 2, 3), ...L("U3", 5, 6), "U16-L1", C("U3"),
  ...L("U9", 1, 2, 3, 4, 5), C("U9"), ...L("U5", 1, 2, 3, 4, 5, 6), C("U5"), ...L("U4", 1, 2, 3, 4, 5, 6), C("U4"),
  ...L("U6", 1, 2, 3, 4, 5, 6), C("U6"), ...L("U7", 1, 4, 5, 6), ...L("U8", 1, 2, 3, 4, 5), C("U8"),
  ...L("U10", 1, 2, 3, 4, 5, 6), C("U10"), ...L("U11", 1, 2, 3, 4, 5, 6), C("U11"), ...L("U12", 1, 2, 3, 4, 5, 6), C("U12"),
  ...L("U13", 1, 2, 3, 4), C("U13"), ...L("U14", 1, 2, 3, 5), C("U14"), ...L("U15", 1, 2, 3, 4, 5), C("U15"),
  ...L("U23", 1, 2, 3, 4, 5), C("U23"), ...L("U24", 1, 2, 3, 4, 5), C("U24"),
];
// ── « Déjà vu » dans l'ordre où Kevin fait les leçons (décidé le 3 déc. 2026) ──
// Le rang d'une leçon : sa place dans le plan, puis les leçons reportées dans l'ordre du livre. À utiliser partout à la place
// du numéro du livre pour décider si un mot est déjà vu. Pour l'instant : test-exemples et test-mots-vus.
const ORDRE_FAIT = [...PLAN_JUIN.filter(id => PAR_ID[id]), ...LECONS.map(l => l.id).filter(id => !PLAN_JUIN.includes(id))];
const RANG_PLAN = Object.fromEntries(ORDRE_FAIT.map((id, i) => [id, i]));
export const rangPlan = id => RANG_PLAN[id] ?? 1e6;
// « Toute l'unité compte comme vue » (Q10-12) : le rang de la dernière leçon de la même unité faite d'un seul tenant
// (U7-L1 : jusqu'à U7-L6, sans U7-L2 et L3, reportées ; U16-L1 : elle seule ; U16-L2 : jusqu'à U16-L5, après le mariage).
export function finUnitePlan(id) {
  const l = PAR_ID[id];
  if (!l) return rangPlan(id);
  const dansLePlan = PLAN_JUIN.includes(id);
  return Math.max(rangPlan(id), ...l.unite.lecons.filter(x => PLAN_JUIN.includes(x.id) === dansLePlan).map(x => rangPlan(x.id)));
}
// « À partir de l'unité N » (le gérondif dès U5, les pronoms collés dès U10…) : le rang de sa première leçon faite.
export const debutUnite = n => Math.min(...LECONS.filter(l => l.unite.id === `U${n}`).map(l => rangPlan(l.id)));

const UNITE_PAR_ID = Object.fromEntries(UNITES.map(u => [u.id, u]));
const ETAPES_PLAN = PLAN_JUIN.map(id => {
  const c = id.match(/^(.+)-contrôle$/);
  return c ? { type: "contrôle", unite: UNITE_PAR_ID[c[1]] } : { type: "leçon", lecon: PAR_ID[id], unite: PAR_ID[id].unite };
});

// La prochaine séance avec le prof (leçon ou contrôle d'unité). Noël seulement la semaine du 21 déc., et d'abord cette semaine-là.
// null : plus rien à proposer (avant le mariage : le discours et les vœux ; après : le livre est fini).
function prochaineEtape(faites, controleReussi, aujourdhui) {
  const semaineNoel = aujourdhui >= NOEL.debut && aujourdhui <= NOEL.fin;
  if (aujourdhui >= MARIAGE) return prochaineDuLivre(faites, controleReussi, semaineNoel);
  const faite = e => e.type === "leçon" ? faites.has(e.lecon.id) : controleReussi(e.unite.id);
  if (semaineNoel) {
    const noel = ETAPES_PLAN.find(e => e.unite.id === "Noël" && !faite(e));
    if (noel) return noel;
  }
  // L'étape qui suit la dernière faite dans le plan : si le prof a sauté des leçons (la bascule vers le mariage, vers la mi-mai),
  // l'appli ne revient pas en arrière. S'il n'y a plus rien après, la première étape du plan pas encore faite.
  const derniere = ETAPES_PLAN.findLastIndex(e => e.unite.id !== "Noël" && faite(e));
  const reste = e => (e.unite.id !== "Noël" || semaineNoel) && !faite(e);
  return ETAPES_PLAN.slice(derniere + 1).find(reste) || ETAPES_PLAN.find(reste) || null;
}

// Après le mariage : la première leçon non faite dans l'ordre du livre, ou le contrôle d'une unité terminée mais pas encore réussie.
// L'unité 7 est réussie avec « U8-contrôle » (le contrôle commun du plan).
function prochaineDuLivre(faites, controleReussi, semaineNoel) {
  const reussi = id => controleReussi(id) || (id === "U7" && controleReussi("U8"));
  for (const u of UNITES) {
    if (u.id === "Noël" && !semaineNoel) continue;
    const reste = u.lecons.find(l => !faites.has(l.id));
    if (reste) return { type: "leçon", lecon: reste, unite: u };
    if (u.controle && !reussi(u.id)) return { type: "contrôle", unite: u };
  }
  return null;
}

// État d'une leçon dans le livre : faite, ici (la dernière faite), prochaine, ou à venir.
export function etatLecon(id, pos) {
  if (pos.derniere?.id === id) return "ici";
  if (pos.faites.has(id)) return "faite";
  if (pos.prochaine?.type === "leçon" && pos.prochaine.lecon.id === id) return "prochaine";
  return "avenir";
}

// L'unité à mettre en avant : celle de la prochaine étape, sinon celle de la dernière leçon, sinon la 1.
export function uniteCourante(pos) {
  return pos.prochaine?.unite || pos.derniere?.unite || UNITES[0];
}
