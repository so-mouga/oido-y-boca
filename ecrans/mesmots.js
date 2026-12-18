// « Mes mots » : les mots que j'ajoute moi-même, gardés sur le téléphone (jamais dans le Sheet).
// - #/mes-mots/ecoute : « Tu as gardé des mots ? », juste après « C'est fait » sur l'écoute (« entendu le… ») ;
// - #/mes-mots/ajouter : le même écran, depuis la page « Mes mots » du Dico (« ajouté le… », pour les mots du prof) ;
// - #/mes-mots/modifier/ID : corriger ou supprimer un mot (depuis une carte, une liste ou le Dico) ;
// Un mot ajouté va dans « Tes mots à revoir » dès le lendemain, toujours appris : si je n'en veux plus, je le supprime.

import { esc, ICONES, barreOnglets, dateCourte } from "../ui.js?v=120";
import { mesMots, monMot, ajouterMonMot, modifierMonMot, supprimerMonMot, apprendreEnAvance, difficile, garderAstuce, etatRevision } from "../progression.js?v=120";
import { memeMot, motVu } from "../dico.js?v=120";
import { lecon as trouverLecon } from "../position.js?v=120";
import { vibrer } from "../retours.js?v=120";
import { cleDe } from "../motsencours.js?v=120";

const svg = corps => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${corps}</svg>`;
const CRAYON = svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>');
const POUBELLE = svg('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>');

const pluriel = n => `${n} mot${n > 1 ? "s" : ""}`;
// « Tu as déjà… », « … est déjà dans le livre » : affiché une fois sous les champs, qui gardent ce qui était tapé.
let message = "";
let messageOk = false; // la confirmation verte (mot ajouté), à la place du message jaune
let saisie = null;

// Où en est un mot dans mes cartes (sa carte 1) : la pastille de Dico → Mes mots et de « Déjà ajouté aujourd'hui ».
// entre = le jour où il est entré (ajouté, ou appris en avance) : il arrive dans les cartes le lendemain (motsDus).
export function pastilleCarte(idMot, entre, jour) {
  if (!entre || entre >= jour) return `<span class="pastille demain">Arrive dans tes cartes demain</span>`;
  const r = etatRevision(idMot, jour);
  const dans = r ? r.dans : 0;
  if (dans <= 0) return `<span class="pastille maint">À revoir aujourd'hui</span>`;
  if (dans === 1) return `<span class="pastille dans">Revient demain</span>`;
  if (dans <= 6) return `<span class="pastille dans">Revient dans ${dans} jours</span>`;
  const d = new Date(jour + "T12:00:00"); d.setDate(d.getDate() + dans);
  return `<span class="pastille dans">Revient le ${dateCourte(d.toISOString().slice(0, 10))}</span>`;
}

// Une ligne de liste : le mot, ce qu'il veut dire, modifier, supprimer.
const ligne = (m, jour) => `<li>
    <span class="mm-corps"><span class="es" lang="es">${esc(m.es)}</span><span class="fr">${esc(m.fr)}</span>${pastilleCarte(m.id, m.le, jour)}</span>
    <a class="act" href="#/mes-mots/modifier/${encodeURIComponent(m.id)}" aria-label="Modifier ${esc(m.es)}">${CRAYON}</a>
    <button class="act" data-mm-suppr="${esc(m.id)}" aria-label="Supprimer ${esc(m.es)}">${POUBELLE}</button>
  </li>`;

const champs = (m = {}) => `
    <label class="champ"><span>En espagnol</span>
      <input name="es" lang="es" required value="${esc(m.es)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next"></label>
    <label class="champ"><span>En français</span>
      <input name="fr" required value="${esc(m.fr)}" placeholder="ce que ça veut dire" autocomplete="off" enterkeyhint="done"></label>
    <details class="plus"${m.ex ? " open" : ""}><summary>+ Ajouter une phrase d'exemple</summary>
      <label class="champ"><span>Une phrase d'exemple <small>(facultatif)</small></span>
        <input name="ex" lang="es" value="${esc(m.ex)}" placeholder="Este café es muy barato." autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done"></label>
    </details>
    <label class="champ"><span>Mon astuce <small>(facultatif)</small></span>
      <input name="astuce" value="${esc(m.astuce)}" placeholder="La semana est féminin → a la semana" autocomplete="off" enterkeyhint="done">
      <small class="aide-champ">Elle s'affichera quand tu te trompes sur cette carte.</small></label>`;

// ── Ajouter : après l'écoute, ou depuis le Dico ──
function ecranAjout(ctx, via) {
  const ecoute = via === "ecoute";
  const aujourdhui = mesMots().filter(m => m.le === ctx.jour).reverse();
  const fin = ecoute ? "#/" : "#/dico/mes-mots";
  const msg = message, ok = messageOk, tape = saisie || {};
  message = ""; messageOk = false; saisie = null;
  return {
    onglet: null,
    apres: () => document.querySelector('.mes-mots input[name="es"]')?.focus({ preventScroll: true }),
    html: `<main class="colonne mes-mots">
        ${ecoute ? `<p class="bravo"><span class="pt ok">${ICONES.coche}</span>Écoute faite. ¡Muy bien!</p>`
          : `<header class="nav-haut"><a class="retour" href="${fin}" data-remplace>${ICONES.retour}Mes mots</a></header>`}
        <h1>${ecoute ? "Tu as gardé des mots ?" : "Ajouter un mot"}</h1>
        <p class="conseil">${ecoute ? "2 ou 3 au plus : ceux que tu as entendus plusieurs fois. Ils arrivent"
          : "Un mot entendu, ou donné par le prof. Il arrive"} dans tes cartes à revoir dès demain.</p>
        <form class="formulaire" data-mm-form="${ecoute ? "ecoute" : "dico"}">
          ${champs(tape)}
          ${msg ? `<div class="mm-msg${ok ? " ok" : ""}" role="status">${ok ? `<span class="coche">${ICONES.coche}</span>` : ""}${msg}</div>` : ""}
          <button class="primaire" type="submit">Ajouter</button>
        </form>
        ${aujourdhui.length ? `<section><h2>Déjà ajouté aujourd'hui</h2><ul class="mm-liste">${aujourdhui.map(m => ligne(m, ctx.jour)).join("")}</ul></section>` : ""}
        <div class="espace"></div>
        <a class="secondaire cadre" href="${fin}" data-remplace>${ecoute ? (aujourdhui.length ? "Pas d'autre mot · Terminer" : "Pas de mot · Terminer") : "Terminer"}</a>
      </main>`,
  };
}

// ── Modifier un mot ──
function ecranModifier(ctx, idMot) {
  const m = monMot(decodeURIComponent(idMot || ""));
  const retour = `<header class="nav-haut"><a class="retour" href="#/dico/mes-mots" data-arriere>${ICONES.retour}Revenir</a></header>`;
  if (!m) return { onglet: null, html: `<main class="colonne mes-mots">${retour}<h1>Mot introuvable</h1><p class="sous">Il a peut-être été supprimé.</p></main>` };
  return {
    onglet: null,
    html: `<main class="colonne mes-mots">
        ${retour}
        <h1>Modifier ton mot</h1>
        <p class="conseil">Le prof t'a corrigé ? Change le mot : il garde sa place dans tes cartes à revoir.</p>
        <form class="formulaire" data-mm-form="modifier" data-id="${esc(m.id)}">
          ${champs({ ...m, astuce: difficile(cleDe(ctx, m)).astuce })}
          <button class="primaire" type="submit">Enregistrer</button>
        </form>
        <div class="espace"></div>
        <button class="secondaire supprimer" data-mm-suppr="${esc(m.id)}" data-retour>Supprimer ce mot</button>
      </main>`,
  };
}

export function ecranMesMots(ctx, a, b) {
  if (a === "modifier") return ecranModifier(ctx, b);
  return ecranAjout(ctx, a === "ecoute" ? "ecoute" : "dico");
}

// ── Les actions ──
const revenir = (secours) => { if (history.length > 1) history.back(); else location.replace(secours); };

// Le formulaire envoyé : ajoute ou enregistre. Renvoie true si l'écran doit être redessiné.
export function envoiMesMots(ctx, form) {
  const es = form.es.value.trim().replace(/\s+/g, " ");
  const fr = form.fr.value.trim().replace(/\s+/g, " ");
  const ex = (form.ex?.value || "").trim().replace(/\s+/g, " ");
  const astuce = (form.astuce?.value || "").trim().replace(/\s+/g, " ");
  if (!es || !fr) return false;
  const mode = form.dataset.mmForm;
  if (mode === "modifier") {
    modifierMonMot(form.dataset.id, es, fr, ex);
    // Mon astuce : la même que dans Mes mots en cours et après une erreur (clé cleDe). Vide = effacée, si elle existait.
    const cle = cleDe(ctx, monMot(form.dataset.id));
    if (astuce || difficile(cle).astuce) garderAstuce(cle, astuce, ctx.jour);
    vibrer();
    revenir("#/dico/mes-mots");
    return false;
  }
  // Déjà là ? On compare sans accents, majuscules, ni article (el, la…) : « El Piso » = « el piso ».
  const deja = mesMots().find(m => memeMot(m.es, es));
  if (deja) {
    message = `<span>Tu as déjà <b lang="es">${esc(deja.es)}</b> dans tes mots : « ${esc(deja.fr)} ».</span>`;
    saisie = { es, fr, ex, astuce };
    return true;
  }
  // Chantier 31 : un mot de la liste « Hors du livre » se propose comme un mot du livre (« L'apprendre maintenant »).
  const livre = ctx.mots.find(m => memeMot(m.es, es)) || ctx.hors.find(m => memeMot(m.es, es));
  if (livre) {
    saisie = { es, fr, ex, astuce };
    const ou = livre.hors ? "hors du livre, un mot courant" : `${esc(livre.lecon)}`;
    message = motVu(ctx, livre)
      ? `<span><b lang="es">${esc(livre.es)}</b> est déjà dans ${livre.hors ? "tes mots appris en plus" : "tes mots du livre"} (${ou}) : « ${esc(livre.fr)} ». Il est déjà dans ta révision.</span>`
      : `<span><b lang="es">${esc(livre.es)}</b> est déjà dans ${livre.hors ? "ton Dico" : "le livre"} (${ou}${trouverLecon(livre.lecon) ? ` · ${esc(trouverLecon(livre.lecon).titre)}` : ""}) : « ${esc(livre.fr)} ». Il n'est pas encore dans tes cartes.</span>
        <span class="deux"><button type="button" class="oui" data-apprendre="${esc(livre.id)}">L'ajouter à mes cartes</button>
        <button type="button" class="non" data-mm-annuler>Annuler</button></span>`;
    return true;
  }
  const nouveau = ajouterMonMot(es, fr, ex, ctx.jour, mode === "ecoute" ? "ecoute" : "dico");
  if (astuce) garderAstuce(cleDe(ctx, nouveau), astuce, ctx.jour);
  message = `<span>C'est ajouté : <b lang="es">${esc(nouveau.es)}</b> arrive dans tes cartes à revoir <b>demain</b>.</span>`;
  messageOk = true;
  vibrer();
  return true;
}

// Les boutons. Renvoie true si l'écran doit être redessiné, null si ce n'est pas un bouton d'ici.
export async function actionMesMots(ctx, e) {
  const suppr = e.target.closest("[data-mm-suppr]");
  if (suppr) {
    const m = monMot(suppr.dataset.mmSuppr);
    if (!m || !confirm(`Supprimer « ${m.es} » ? Il sort aussi de tes cartes à revoir.`)) return false;
    supprimerMonMot(m.id);
    vibrer();
    if (suppr.hasAttribute("data-retour")) { revenir("#/dico/mes-mots"); return false; }
    return true;
  }
  // « L'apprendre maintenant » : la carte du livre entre dans « Tes mots à revoir » (depuis une fiche ou « Ajouter un mot »).
  const apprendre = e.target.closest("[data-apprendre]");
  if (apprendre) {
    const m = ctx.mots.find(x => x.id === apprendre.dataset.apprendre) || ctx.hors.find(x => x.id === apprendre.dataset.apprendre);
    if (!m) return false;
    apprendreEnAvance(m.id, ctx.jour, "Dico");
    // L'astuce tapée dans « Ajouter un mot » suit le mot du livre.
    const astuce = (apprendre.closest("[data-mm-form]")?.astuce?.value || "").trim().replace(/\s+/g, " ");
    if (astuce) garderAstuce(cleDe(ctx, m), astuce, ctx.jour);
    if (apprendre.closest("[data-mm-form]")) {
      message = `<span><b lang="es">${esc(m.es)}</b> est dans tes cartes à partir de <b>demain</b>. Tu le retrouves dans Mes mots → « Appris en plus ».</span>`;
      messageOk = true;
    }
    vibrer();
    return true;
  }
  if (e.target.closest("[data-mm-annuler]")) {
    message = ""; saisie = null;
    return true;
  }
  return null;
}
