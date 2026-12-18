// Sauvegarde automatique sur Google Drive, par le petit script du tableau (outils/sauvegarde.gs).
// L'appli envoie la progression quand elle s'ouvre et quand on la quitte, seulement si elle a changé.
// Le lien du script (adresse + « #clé ») est collé une fois et gardé sur le téléphone : jamais dans le code.

import { donneesSauvegarde, noterSauvegarde, lireSauvegarde, restaurer, enApercu, fichesErreurs, remplacerErreurs, cases } from "./progression.js?v=124";
import { ligneSoir } from "./donnees.js?v=124";
import { dateCourte } from "./ui.js?v=124";
import { lireCarnet, garderCarnet, carnetActuel, synchroniser } from "./carnet.js?v=124";
import { lignesAstuces } from "./astuces.js?v=124";
import { lignesGrammaire } from "./ecrans/grammaire.js?v=124";

const CLE_LIEN = "oyb.google";           // { url, cle }
const CLE_ENVOI = "oyb.google.envoi";    // { empreinte, echec } : le dernier envoi réussi, et s'il a raté depuis
const CLE_SOIRS = "oyb.google.soirs";    // { "2026-11-27": empreinte } : les lignes « Soirs » déjà écrites dans le tableau
const CLE_ASTUCES = "oyb.google.astuces"; // { clé: empreinte } : les lignes « Astuces » déjà écrites (étape 6)

const CLE_GRAMMAIRE = "oyb.google.grammaire"; // { "U3-L3": empreinte } : les lignes « Grammaire » déjà écrites

const lireJson = (cle, defaut) => { try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; } catch { return defaut; } };
const ecrireJson = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* stockage indisponible */ } };

const lien = () => lireJson(CLE_LIEN, null);
export const googleBranche = () => !!lien();
export const envoiRate = () => !!lireJson(CLE_ENVOI, {}).echec;

// Une empreinte courte du texte, pour savoir s'il a changé depuis le dernier envoi sans tout garder en double.
function empreinte(texte) {
  let h = 5381;
  for (let i = 0; i < texte.length; i++) h = (h * 33 + texte.charCodeAt(i)) | 0;
  return `${texte.length}:${h}`;
}

// « https://script.google.com/macros/s/…/exec#clé » → { url, cle }, ou une erreur.
function lireLien(texte) {
  const m = (texte || "").trim().match(/^(https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)#(\w{16,})$/);
  if (!m) throw new Error("ce n'est pas le lien donné par le script (il finit par « /exec# » suivi de la clé)");
  return { url: m[1], cle: m[2] };
}

async function appeler(requete) {
  const rep = await requete;
  if (!rep.ok) throw new Error(`Google répond ${rep.status}`);
  const d = await rep.json().catch(() => { throw new Error("réponse illisible : le script est-il bien déployé pour « tout le monde » ?"); });
  if (!d.ok) throw new Error(d.erreur || "refus du script");
  return d;
}

// La dernière sauvegarde sur Google : { le, etat } (au format de lireSauvegarde), ou null s'il n'y en a pas.
async function lireGoogle(l = lien()) {
  const d = await appeler(fetch(`${l.url}?cle=${encodeURIComponent(l.cle)}`));
  if (!d.le) return null;
  return { ...lireSauvegarde(JSON.stringify(d.progression)), le: d.le };
}

// « Mes erreurs » (chantier 11) : le même script lit le carnet du prof (?quoi=carnet, avec la même clé).
// Un script pas encore mis à jour renvoie la sauvegarde à la place : sans « tableau », on ne fait rien.
// Renvoie true si un nouveau carnet est arrivé (l'écran peut se redessiner). Sans réseau, la copie du téléphone reste.
export async function rafraichirCarnet() {
  const l = lien();
  if (!l) return false;
  try {
    const d = await appeler(fetch(`${l.url}?cle=${encodeURIComponent(l.cle)}&quoi=carnet`, { cache: "no-store" }));
    if (!Array.isArray(d.tableau)) return false;
    const carnet = lireCarnet(d);
    // Un carnet sans aucune carte (tableau cassé, section renommée) ne remplace pas la copie : on garde les cartes d'avant.
    if (!carnet.erreurs.length && !carnet.phrases.length && carnetActuel()) return false;
    garderCarnet(carnet, new Date().toISOString());
    if (!enApercu()) remplacerErreurs(synchroniser(fichesErreurs(), carnet));
    return true;
  } catch (err) {
    console.warn("Carnet du prof :", err.message);
    return false;
  }
}

// L'onglet « Soirs » (chantier 20) : la ligne des 7 derniers soirs, seulement celles qui ont changé depuis leur dernier envoi
// (la nota de Blanca, ou l'écoute cochée plus tard). Un échec n'abîme pas la sauvegarde : on réessaiera au prochain envoi.
// Un script pas encore mis à jour répond « sauvegarde incomplète » : rien n'est noté, la ligne repartira après le nouveau déploiement.
export async function envoyerSoirs(jour, { enPartant = false } = {}) {
  const l = lien();
  if (!l || enApercu() || !jour) return false;
  const faits = lireJson(CLE_SOIRS, {});
  let ok = false;
  for (let k = 0; k < 7; k++) {
    const d = new Date(jour + "T12:00:00"); d.setDate(d.getDate() - k);
    const j = d.toISOString().slice(0, 10);
    const ligne = ligneSoir(j, cases(j));
    if (!ligne) continue;
    const e = empreinte(JSON.stringify(ligne));
    if (faits[j] === e) continue;
    try {
      await appeler(fetch(l.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ cle: l.cle, quoi: "soir", ligne }),
        keepalive: enPartant,
      }));
      faits[j] = e;
      ok = true;
    } catch (err) {
      console.warn("Onglet Soirs :", err.message);
      break;
    }
  }
  const garder = Object.keys(faits).sort().slice(-14);
  ecrireJson(CLE_SOIRS, Object.fromEntries(garder.map(j => [j, faits[j]])));
  return ok;
}

// L'onglet « Astuces » (étape 6, Q26-32) : les lignes des mots difficiles qui ont changé depuis leur dernier envoi, en un seul appel.
// Le script ne touche qu'aux colonnes de l'appli (il ne crée clé, mot, origine, ajouté le que pour une ligne nouvelle).
// app.js donne le contexte (les mots du Sheet) par brancherAstuces. Un script pas encore mis à jour répond « sauvegarde incomplète » :
// rien n'est noté, les lignes repartiront après le nouveau déploiement.
let contexteAstuces = null;
export const brancherAstuces = f => { contexteAstuces = f; };
export async function envoyerAstuces({ enPartant = false } = {}) {
  const l = lien();
  const ctx = contexteAstuces?.();
  if (!l || enApercu() || !ctx) return false;
  const faits = lireJson(CLE_ASTUCES, {});
  const lignes = lignesAstuces(ctx).filter(x => faits[x.cle] !== empreinte(JSON.stringify(x)));
  if (!lignes.length) return false;
  try {
    await appeler(fetch(l.url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ cle: l.cle, quoi: "astuces", lignes }),
      keepalive: enPartant,
    }));
    for (const x of lignes) faits[x.cle] = empreinte(JSON.stringify(x));
    ecrireJson(CLE_ASTUCES, faits);
    return true;
  } catch (err) {
    console.warn("Onglet Astuces :", err.message);
    return false;
  }
}

// L'onglet « Grammaire » : une ligne par leçon pratiquée (état, scores, phrases à reprendre), que le prof lit avant chaque séance.
// Seulement les lignes qui ont changé, en un seul appel. Un script pas encore mis à jour répond « sauvegarde incomplète » :
// rien n'est noté, les lignes repartiront après le nouveau déploiement.
export async function envoyerGrammaire({ enPartant = false } = {}) {
  const l = lien();
  const ctx = contexteAstuces?.();
  if (!l || enApercu() || !ctx) return false;
  const faits = lireJson(CLE_GRAMMAIRE, {});
  const lignes = lignesGrammaire(ctx).filter(x => faits[x[0]] !== empreinte(JSON.stringify(x)));
  if (!lignes.length) return false;
  try {
    await appeler(fetch(l.url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ cle: l.cle, quoi: "grammaire", lignes }),
      keepalive: enPartant,
    }));
    for (const x of lignes) faits[x[0]] = empreinte(JSON.stringify(x));
    ecrireJson(CLE_GRAMMAIRE, faits);
    return true;
  } catch (err) {
    console.warn("Onglet Grammaire :", err.message);
    return false;
  }
}

// Envoie la progression si elle a changé. « enPartant » : l'appli passe en arrière-plan, la requête doit survivre.
// Renvoie true si un envoi a réussi (l'écran peut alors afficher la nouvelle date).
export async function envoyerGoogle(jour, { force = false, enPartant = false } = {}) {
  const l = lien();
  if (!l || enApercu() || !jour) return false;
  envoyerSoirs(jour, { enPartant });
  envoyerAstuces({ enPartant });
  envoyerGrammaire({ enPartant });
  const texte = donneesSauvegarde(jour);
  const e = empreinte(texte);
  const avant = lireJson(CLE_ENVOI, {});
  if (!force && avant.empreinte === e && !avant.echec) return false;
  try {
    await appeler(fetch(l.url, {
      method: "POST",
      // text/plain : pas de requête préalable du navigateur, que le script Google ne sait pas traiter.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ cle: l.cle, le: jour, progression: JSON.parse(texte) }),
      keepalive: enPartant && texte.length < 60000,
    }));
    ecrireJson(CLE_ENVOI, { empreinte: e });
    noterSauvegarde(jour);
    return true;
  } catch (err) {
    console.warn("Sauvegarde Google :", err.message);
    ecrireJson(CLE_ENVOI, { ...avant, echec: true });
    return false;
  }
}

// Quand on quitte l'appli (écran éteint, autre appli), on envoie ce qui a changé.
export function surveillerGoogle(jourCourant) {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") envoyerGoogle(jourCourant(), { enPartant: true });
  });
}

// Les deux liens du bas d'Aujourd'hui. Renvoie true si l'écran doit être redessiné.
export async function actionGoogle(ctx, quoi) {
  if (enApercu()) { alert("Pas en mode aperçu : rien n'y est enregistré."); return false; }
  try {
    if (quoi === "brancher") {
      const texte = prompt("Colle le lien donné par la fonction « lien » du script Google :");
      if (!texte) return false;
      const l = lireLien(texte);
      // Avant tout envoi : s'il y a déjà une sauvegarde (un nouveau téléphone, par exemple), proposer de la reprendre,
      // pour ne pas écraser la bonne progression par celle, vide, de ce téléphone.
      const existante = await lireGoogle(l);
      ecrireJson(CLE_LIEN, l);
      ecrireJson(CLE_ENVOI, {});
      if (existante && confirm(`Une sauvegarde du ${dateCourte(existante.le)} existe sur Google. La reprendre sur ce téléphone ?`)) {
        restaurer(existante);
      }
      await envoyerGoogle(ctx.jour, { force: true });
      alert(envoiRate() ? "Lien gardé, mais l'envoi a échoué : l'appli réessaiera." : "C'est branché : ta progression part sur Google toute seule.");
      return true;
    }
    if (quoi === "restaurer") {
      const s = await lireGoogle();
      if (!s) { alert("Il n'y a encore aucune sauvegarde sur Google."); return false; }
      if (!confirm(`Remplacer ta progression actuelle par la sauvegarde Google du ${dateCourte(s.le)} ?`)) return false;
      restaurer(s);
      return true;
    }
  } catch (err) {
    alert(`Sauvegarde Google impossible : ${err.message}.`);
  }
  return false;
}
