// « Pratiquer la grammaire » (#/grammaire/U3-L3, chantier 34, maquette .impeccable/mocks/pratiquer-grammaire, validée le 18 déc. 2026).
// Tout sur une page : 6 phrases à trou (une par personne, par groupe ou par forme) + 2 à l'écoute. « Suivant » sur le clavier
// passe au trou d'après ; « Vérifier » une seule fois ; chaque ligne se corrige sur place (vert ou rouge, la bonne forme à côté,
// la règle sous la ligne ratée). En haut, le score des 6 phrases écrites et l'état ; l'écoute a son score à part et ne change
// jamais l'état (prof, 18 déc.). « Pas de son maintenant » enlève les 2 phrases d'écoute. « Encore » : une nouvelle série.
// La logique est dans grammaire.js, les phrases dans grammaire-reserves.js. Rien ne touche à la révision des mots.

import { esc, md, dateCourte, ICONES } from "../ui.js?v=124";
import { RESERVES } from "../grammaire-reserves.js?v=124";
import { tirer, jugerLigne, accentCompte, pourquoi, reponses, phraseEntiere, etatGrammaire, nonValidees, aSuivre, ilYA, ligneTableau, ETATS, NB_ECRIT } from "../grammaire.js?v=124";
import { fichesGrammaire, noterGrammaire, dateAlerte } from "../progression.js?v=124";
import { carnetActuel } from "../carnet.js?v=124";
import { dire } from "../voix.js?v=124";
import { vibrer, son } from "../retours.js?v=124";

let s = null; // la série en cours

// ——— l'état d'une leçon, pour la page de la leçon et le Livre ———
export const aUneReserve = id => !!RESERVES[id];
export function etatDe(ctx, id) {
  const alertes = [];
  const nv = nonValidees(ctx.suivi || [])[id];
  if (nv !== undefined) alertes.push({ date: nv || ctx.jour, texte: "Le prof a écrit « Grammaire non validée » sur cette leçon." });
  for (const a of aSuivre(carnetActuel()).filter(a => a.lecon === id))
    alertes.push({ date: dateAlerte(a.cle, ctx.jour), texte: `Le prof a noté un point « à suivre » dans ton carnet : ${a.bonne}.` });
  return etatGrammaire(fichesGrammaire(id), ctx.jour, alertes);
}
// Les lignes de l'onglet « Grammaire » du tableau : les leçons pratiquées, dans l'ordre de RESERVES.
export const lignesGrammaire = ctx => Object.keys(RESERVES).map(id => ligneTableau(id, RESERVES[id], fichesGrammaire(id), etatDe(ctx, id))).filter(Boolean);
export const pastille = (etat, long = false) => `<span class="pg-etat ${etat}">${esc(long ? ETATS[etat].long : ETATS[etat].nom)}</span>`;

// Le bloc sous « Phrases et mots de la leçon » (page de la leçon).
export function blocLecon(ctx, id) {
  const r = RESERVES[id];
  if (!r) return "";
  const e = etatDe(ctx, id);
  return `<section class="pg-bloc" aria-labelledby="t-pg">
      <div class="tete"><h2 id="t-pg">Pratiquer la grammaire</h2>${pastille(e.etat)}</div>
      <p>${esc(r.desc)} · ${NB_ECRIT} phrases + 2 à l'écoute, 1-2 min${e.le ? ` · pratiquée ${ilYA(e.le, ctx.jour)}` : ""}</p>
      ${e.raison ? `<p class="pg-raison">${esc(e.raison)}</p>` : ""}
      <a class="secondaire" href="#/grammaire/${id}">Pratiquer</a>
    </section>`;
}
// La petite ligne du Livre : la pastille et « pratiquée il y a N j ».
export function ligneLivre(ctx, id) {
  if (!RESERVES[id]) return "";
  const e = etatDe(ctx, id);
  return `<span class="pg-livre">${pastille(e.etat, true)}${e.le ? `<small>${ilYA(e.le, ctx.jour)}</small>` : ""}</span>`;
}

// ——— la série ———
function nouvelleSerie(ctx, id) {
  const r = RESERVES[id];
  const { ecrit, ecoute } = tirer(r, fichesGrammaire(id));
  s = { lecon: id, r, ecrit, ecoute, phase: "question", saisies: {}, sansSon: false, entendu: new Set(), quitte: false, debut: Date.now() };
}
const lignes = () => [...s.ecrit.map((ph, i) => ({ ph, i, ecoute: false })), ...(s.sansSon ? [] : s.ecoute.map((ph, k) => ({ ph, i: NB_ECRIT + k, ecoute: true })))];
const long = ph => Math.max(...reponses(ph).map(x => x.length)) > 9;

// Le trou : un champ pendant la question ; la réponse colorée, et la bonne forme à côté, après « Vérifier ».
function trou({ ph, i }) {
  if (s.phase === "question") {
    const dernier = i === lignes().at(-1).i;
    return `<input class="pg-trou${long(ph) ? " long" : ""}" data-g-champ="${i}" lang="es" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
      enterkeyhint="${dernier ? "done" : "next"}" aria-label="Trou ${i + 1}" value="${esc(s.saisies[i] || "")}">`;
  }
  const r = s.res.lignes[i];
  const bonne = r.ok ? "" : `<span class="pg-bonne">${esc(reponses(ph)[0])}</span>`;
  return `<span class="pg-trou">${esc(r.saisie || "—")}${r.accents ? ` <small>(accent)</small>` : ""}</span>${bonne}`;
}
// Ce qui entoure le trou : la phrase (à l'écoute, en gris : on l'entend) et l'indice (pas à l'écoute : la voix le dit).
function ligne(l) {
  const { ph, i, ecoute } = l;
  const [avant, apres] = ph.fr.split("___");
  const indice = !ecoute || ph.ecouteSeule
    ? ph.indice ? ph.indice : ph.v && !s.r.verbe ? ph.v : ""
    : "";
  const r = s.phase === "correction" ? s.res.lignes[i] : null;
  const contexte = t => t ? `<span class="${ecoute && !r ? "pg-cache" : ""}">${esc(t)}</span>` : "";
  const ecouter = ecoute ? `<button type="button" class="pg-ecouter" data-dire="${esc(phraseEntiere(ph))}" aria-label="Écouter la phrase ${i + 1}" aria-pressed="false">${ICONES.lecture}</button>` : "";
  return `<li class="pg-ligne${r ? (r.ok ? " ok" : " ko") : ""}">
      <span class="num">${i + 1}</span>
      <span class="phrase" lang="es">${ecouter}${contexte(avant)}${trou(l)}${contexte(apres)}${indice ? ` <span class="pg-indice" lang="fr">(${esc(indice)})</span>` : ""}</span>
      ${r && !r.ok ? `<p class="pg-pourquoi">${md(pourquoi(ph, r.saisie, accentCompte(s.lecon)))}</p>` : ""}
    </li>`;
}

function resultat() {
  const e = s.res.etat;
  const msg = e.etat === "vert" ? "Acquise. Refais-la de temps en temps : après 30 jours sans pratique, elle redevient « En bonne voie »."
    : e.etat === "bleu" ? (e.viser > s.res.le ? `Refais-la dans 3 jours ou plus (le ${dateCourte(e.viser)}) pour viser « Acquise ».` : "Refais-la pour viser « Acquise » : il faut 2 séries réussies à 3 jours d'écart.")
    : e.raison ? `${e.raison} Une série à 5 sur 6 ou plus fait passer la leçon en « En bonne voie ».`
    : "Sous 5 sur 6 : la leçon reste « À travailler ». « Encore » te donne d'autres phrases.";
  return `<div class="pg-resultat" role="status">
      <div><span class="score">${s.res.ok} / ${s.res.sur}</span>
        ${s.res.ecoute ? `<span class="pg-score-ecoute">À l'écoute : ${s.res.ecoute[0]} / ${s.res.ecoute[1]}</span>` : ""}
        <p>${esc(msg)}</p></div>
      ${pastille(e.etat)}
    </div>`;
}

function vue() {
  const question = s.phase === "question";
  const ecrit = lignes().filter(l => !l.ecoute), ecoute = lignes().filter(l => l.ecoute);
  return `<header class="pg-haut"><a class="quitter" href="#/lecon/${s.lecon}" data-g="quitter">${ICONES.fermer}Quitter</a><span>${esc(s.lecon)}</span></header>
    ${question ? `<div class="pg-titre"><h1>${md(s.r.titre)}</h1><p>${md(s.r.consigne)}</p></div>` : resultat()}
    <form class="pg-form" data-g-form novalidate>
      <ol class="pg-groupe">${ecrit.map(ligne).join("")}</ol>
      ${ecoute.length ? `<div class="pg-groupe-ecoute"><h2>À l'écoute</h2><ol class="pg-groupe">${ecoute.map(ligne).join("")}</ol>
        ${question ? `<p class="pg-aide">La voix dit toute la phrase ; tu écris seulement ce qui manque. Touche ▶ pour réécouter.</p>
        <button type="button" class="lien pg-sans-son" data-g="sans-son">Pas de son maintenant</button>` : ""}</div>` : ""}
      ${question ? `<button class="primaire" type="submit">Vérifier</button>` : ""}
    </form>
    ${question ? "" : `<div class="pg-duo"><a class="lien" href="#/lecon/${s.lecon}" data-g="quitter">Retour</a><button class="primaire" type="button" data-g="encore">Encore</button></div>`}`;
}

// #/grammaire/U3-L3
export function ecranGrammaire(ctx, idLecon) {
  const id = decodeURIComponent(idLecon || "");
  if (!RESERVES[id] || !ctx.pos.faites.has(id)) {
    return { onglet: null, html: `<main class="colonne vide"><h1>Pas de grammaire à pratiquer ici</h1><a class="lien" href="#/livre">Revenir au livre</a></main>` };
  }
  // Une série reste tant qu'on ne l'a pas quittée (un redessin ne la change pas) ; après « Quitter » ou 20 minutes, une nouvelle.
  if (!s || s.lecon !== id || s.quitte || Date.now() - s.debut > 20 * 60000) nouvelleSerie(ctx, id);
  return {
    onglet: null,
    html: `<main class="colonne pg">${vue()}</main>`,
    apres: () => {
      if (s.phase !== "question") return;
      const champs = [...document.querySelectorAll("[data-g-champ]")];
      champs.forEach((c, k) => {
        c.addEventListener("input", () => { s.saisies[c.dataset.gChamp] = c.value; });
        // « Suivant » : le trou d'après ; au dernier, « Vérifier » (le formulaire part tout seul).
        c.addEventListener("keydown", e => { if (e.key === "Enter" && k < champs.length - 1) { e.preventDefault(); champs[k + 1].focus(); } });
        // À l'écoute : la voix dit la phrase la première fois qu'on arrive sur le trou.
        const n = Number(c.dataset.gChamp);
        if (n >= NB_ECRIT) c.addEventListener("focus", () => {
          if (s.entendu.has(n)) return;
          s.entendu.add(n);
          dire(phraseEntiere(s.ecoute[n - NB_ECRIT]));
        });
      });
    },
  };
}

// « Vérifier ». Renvoie true si l'écran doit être redessiné.
export function verifierGrammaire(ctx) {
  if (!s || s.phase !== "question") return false;
  document.querySelectorAll("[data-g-champ]").forEach(c => { s.saisies[c.dataset.gChamp] = c.value; });
  const res = { lignes: {}, phrases: {}, formes: {} };
  for (const { ph, i } of lignes()) {
    const saisie = (s.saisies[i] || "").trim();
    const j = jugerLigne(ph, saisie, accentCompte(s.lecon));
    res.lignes[i] = { saisie, ...j };
    if (!ph.ecouteSeule) res.phrases[ph.cle] = (res.phrases[ph.cle] ?? true) && j.ok;
    if (ph.f && i < NB_ECRIT) res.formes[ph.f] = (res.formes[ph.f] ?? true) && j.ok;
  }
  const ok = s.ecrit.filter((_, i) => res.lignes[i].ok).length;
  const ecoute = s.sansSon ? null : [s.ecoute.filter((_, k) => res.lignes[NB_ECRIT + k].ok).length, s.ecoute.length];
  // Les phrases fabriquées (nombres, heure, dates) ne gardent rien phrase par phrase : seulement leur forme.
  const phrases = s.r.gen ? {} : Object.fromEntries(Object.entries(res.phrases).filter(([cle]) => !cle.startsWith("n:")));
  noterGrammaire(s.lecon, { le: ctx.jour, ok, sur: s.ecrit.length, ecoute, phrases, formes: res.formes });
  s.res = { ...res, ok, sur: s.ecrit.length, ecoute, le: ctx.jour, etat: etatDe(ctx, s.lecon) };
  s.phase = "correction";
  const tout = ok === s.ecrit.length;
  vibrer(tout ? 12 : [8, 60, 8]); son(tout ? "juste" : "rate");
  return true;
}

// Les boutons d'ici. Renvoie true (redessiner), false, ou null si ce n'est pas un bouton d'ici.
export function actionGrammaire(ctx, e) {
  const b = e.target.closest("[data-g]");
  if (!b || !s) return null;
  if (b.dataset.g === "quitter") { s.quitte = true; return false; } // le lien fait le reste
  if (b.dataset.g === "sans-son") {
    document.querySelectorAll("[data-g-champ]").forEach(c => { s.saisies[c.dataset.gChamp] = c.value; });
    s.sansSon = true;
    return true;
  }
  if (b.dataset.g === "encore") { nouvelleSerie(ctx, s.lecon); return true; }
  return false;
}
