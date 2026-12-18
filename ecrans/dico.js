// L'onglet « Dico » (#/dico) : le sommaire avec la recherche, une page par sorte (#/dico/verbes…),
// et la fiche d'un mot (#/dico/mot/ID/verbes : la fin dit d'où l'on vient, pour le lien du haut).
// Les mots vus (leçons faites, appris en avance, mes mots) ; ceux des leçons à venir seulement dans la recherche,
// sous « Plus loin dans le livre », et en bas de chaque page, dans « Pas encore vus ». Pas de révision ici : on revoit les mots mélangés, dans « Tes mots à revoir ».

import { esc, md, id, titre, ICONES, barreOnglets, dateCourte } from "../ui.js?v=119";
import { lecon as trouver } from "../position.js?v=119";
import { PERSONNES, formesSurlignees, conjuguer, TEMPS, ORDRE_TEMPS, reglesDetaillees } from "../controles.js?v=119";
import { etatRevision, apprisEnAvance, difficile, sourceAvance, tousAppris, oublierAvance, remettreAvance } from "../progression.js?v=119";
import { SORTES, sorteDe, motsDuDico, motsAVenir, motVu, chercher, verbeDe, etiquette, REGLES, origineMonMot, rangLecon, motsHors, dansMesExemples } from "../dico.js?v=119";
import { mesVerbes, suggestions } from "../verbes.js?v=119";
import { motsEnCours, motEnCours, cleDe, MOTS_PAR_SEANCE, nbQuestions, PAR_MOT } from "../motsencours.js?v=119";
import { htmlCartes } from "./cartesmot.js?v=119";
import { ligneDe, nouvellesDuProf, blocages } from "../astuces.js?v=119";
import { phraseTouchable } from "../toucher.js?v=119";
import { pastilleCarte } from "./mesmots.js?v=119";

// La recherche tapée reste là quand on revient d'une fiche.
let recherche = "";

const loupe = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></svg>`;
const lienMot = (m, depuis) => `#/dico/mot/${encodeURIComponent(m.id)}/${depuis}`;
const ligneMot = (m, depuis, tag = "") => `<li><a href="${lienMot(m, depuis)}">
    <span class="es" lang="es">${esc(m.es)}</span><span class="fr">${esc(m.fr)}</span>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}
  </a></li>`;
// Un mot pas encore vu : l'espagnol et le français sur une ligne, « arrive en U3-L2 » dessous (pas de bulle).
const ligneAVenir = (m, depuis) => `<li class="a-venir"><a href="${lienMot(m, depuis)}">
    <span class="l1"><span class="es" lang="es">${esc(m.es)}</span><span class="fr">${esc(m.fr)}</span></span>
    <small>arrive en ${id(m.lecon)}</small>
  </a></li>`;
// Chantier 31 : un mot « Hors du livre » pas encore appris : où je vais le croiser, à la place de la leçon.
const ligneHors = ctx => (m, depuis) => `<li class="a-venir"><a href="${lienMot(m, depuis)}">
    <span class="l1"><span class="es" lang="es">${esc(m.es)}</span><span class="fr">${esc(m.fr)}</span></span>
    <small>${dansMesExemples(ctx, m) ? "dans tes exemples de cartes" : "mot courant, pas dans ton livre"}</small>
  </a></li>`;
// Les 8 premiers, puis « Voir les N autres » qui déplie le reste.
const MONTRES = 8;
function listeAVenir(mots, depuis, ligne = ligneAVenir) {
  const lignes = mots.map(m => ligne(m, depuis));
  return `<ul class="liste">${lignes.slice(0, MONTRES).join("")}</ul>${mots.length > MONTRES
    ? `<details class="autres"><summary>Voir les ${mots.length - MONTRES} autres</summary><ul class="liste">${lignes.slice(MONTRES).join("")}</ul></details>` : ""}`;
}
const parSorte = mots => Object.fromEntries(SORTES.map(s => [s.cle, mots.filter(m => sorteDe(m) === s)]));

// Une leçon : un lien si elle est faite, sinon son nom estompé (elle ne s'ouvre pas encore).
function lienLecon(ctx, idLecon, avant) {
  const l = trouver(idLecon);
  if (!l) return "";
  const nom = `${avant}${id(l.id)} · ${esc(l.titre)}`;
  return ctx.pos.faites.has(l.id)
    ? `<a class="lk" href="#/lecon/${l.id}/dico">${nom}</a>`
    : `<span class="lk avenir">${nom} <small>· pas encore vue</small></span>`;
}

// ── Le sommaire ──
function zoneSommaire(ctx) {
  const mots = motsDuDico(ctx);
  if (recherche.trim()) {
    const trouves = chercher(mots, recherche);
    // Puis les mots des leçons à venir, de la plus proche à la plus lointaine.
    const plusLoin = chercher(motsAVenir(ctx), recherche, m => rangLecon(m.lecon));
    // Puis les mots « Hors du livre » pas encore appris (chantier 31).
    const hors = chercher(motsHors(ctx), recherche);
    if (!trouves.length && !plusLoin.length && !hors.length) return `<p class="sous">Aucun mot trouvé, ni dans tes leçons, ni plus loin dans le livre.</p>`;
    return `${trouves.length ? `<ul class="liste res">${trouves.map(m => ligneMot(m, "dico", sorteDe(m).tag)).join("")}</ul>`
        : `<p class="sous">Rien dans tes leçons faites.</p>`}
      ${plusLoin.length ? `<section class="plus-loin"><h2>Plus loin dans le livre</h2>${listeAVenir(plusLoin, "dico")}</section>` : ""}
      ${hors.length ? `<section class="plus-loin"><h2>Hors du livre</h2>${listeAVenir(hors, "dico", ligneHors(ctx))}</section>` : ""}`;
  }
  const groupes = parSorte(mots);
  const aVenir = parSorte(motsAVenir(ctx));
  // « Mes mots » est toujours là, même vide : c'est par là qu'on ajoute un mot (entendu, ou donné par le prof).
  // Une sorte sans mot vu reste là si le livre en a plus loin (sa page montre « Pas encore vus ») ; le nombre ne compte que les vus.
  // Chantier 31 : « Mes mots » compte aussi les mots appris en plus (en avance ou hors du livre), et le dit.
  const enPlus = appris(ctx).length;
  const lignes = SORTES.filter(s => groupes[s.cle].length || aVenir[s.cle].length || s.cle === "mes-mots").map(s => {
    const g = groupes[s.cle];
    const n = s.cle === "mes-mots" ? g.length + enPlus : g.length;
    const apercu = s.cle === "mes-mots" && n ? `<small>Tes mots et ceux appris en plus</small>`
      : g.length ? `<small lang="es">${esc(g.slice(0, 3).map(m => m.es).join(", "))}${g.length > 3 ? "…" : ""}</small>`
      : s.cle === "mes-mots" ? `<small>Ajoute un mot entendu ou donné par le prof</small>` : `<small>Aucun vu pour l'instant</small>`;
    return `<li><a href="#/dico/${s.cle}">
        <span class="t">${esc(s.nom)}${apercu}</span>
        ${n ? `<span class="n">${n}</span>` : ""}${ICONES.chevron}
      </a></li>`;
  }).join("");
  const vide = mots.some(m => !m.moi) ? "" : `<p class="sous">Ton dico se remplit à chaque leçon faite avec le prof.</p>`;
  return `${vide}<ul class="cats">${lignes}</ul>`;
}

// Appelé à chaque lettre tapée : on ne redessine que la zone sous le champ, le clavier reste ouvert.
export function majRecherche(ctx, texte) {
  recherche = texte;
  const zone = document.querySelector("[data-dico-zone]");
  if (zone) zone.innerHTML = zoneSommaire(ctx);
}

function sommaire(ctx) {
  const n = motsDuDico(ctx).length;
  return {
    onglet: "dico",
    html: `<main class="colonne dico">
        <header class="tete"><h1>Ton dico</h1>
          <p class="sous">Les mots et expressions de tes leçons${n ? ` · ${n} mot${n > 1 ? "s" : ""}` : ""}.</p></header>
        ${carteMesMots(ctx)}
        <label class="cherche">${loupe}<input type="search" data-cherche placeholder="Chercher un mot" value="${esc(recherche)}"
          lang="es" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"
          aria-label="Chercher un mot, en espagnol ou en français"></label>
        <div data-dico-zone>${zoneSommaire(ctx)}</div>
      </main>${barreOnglets("dico")}`,
  };
}

// ── La page d'une sorte ──
const FAMILLES = [
  { cle: "ar", nom: "En -ar" }, { cle: "ir", nom: "En -ir" }, { cle: "er", nom: "En -er" }, { cle: "irr", nom: "Irréguliers" },
  { cle: "autres", nom: "Autres verbes" }, // ajoutés au Sheet après la vérification, ou « llueve »
];

// Une section : un en-tête collé en haut pendant le défilement, puis ses mots.
// replie : true = fermée (on l'ouvre d'un toucher), false = ouverte et repliable, null = toujours ouverte.
function section(ctx, titreSection, mots, depuis, regle = "", tag = () => "", replie = null) {
  const tete = `<span>${titreSection} · ${mots.length}</span>${regle}`;
  const liste = `<ul class="liste">${mots.map(m => ligneMot(m, depuis, tag(m))).join("")}</ul>`;
  if (replie === null) return `<section class="sec"><h2>${tete}</h2>${liste}</section>`;
  return `<details class="sec"${replie ? "" : " open"}><summary><h2>${tete}${ICONES.chevron}</h2></summary>${liste}</details>`;
}

// La recherche dans une page : elle reste quand on revient d'une fiche (une par page).
const recherchePage = {};
const NOMS_RECHERCHE = { verbes: "les verbes", noms: "les noms", adjectifs: "les adjectifs", expressions: "les expressions", "petits-mots": "les petits mots", "mes-mots": "tes mots" };
// L'article tapé ne compte pas : « el piso » et « piso » trouvent la même chose.
const sansArticle = q => q.trim().replace(/^(el|la|los|las|un|una|unos|unas)\s+/i, "");
const tagVerbe = m => { const vb = verbeDe(m); return [m.hors && "hors du livre", vb && etiquette(vb)].filter(Boolean).join(" · "); };

// ── « Appris en plus » (chantier 31, Kevin le 1er déc. : pas de limite par jour, mais un seul endroit pour tout retrouver) ──
// Les mots appris avec « L'apprendre maintenant » (Dico, bulle, roman, jeux…) : un mot du livre dont la leçon n'est pas faite,
// ou un mot « Hors du livre ». Du plus récent au plus ancien, avec d'où il vient et une croix qui le sort de mes cartes.
export function appris(ctx) {
  const dates = tousAppris();
  return [...ctx.mots.filter(m => !ctx.pos.faites.has(m.lecon)), ...(ctx.hors || [])]
    .filter(m => dates[m.id]).sort((a, b) => (dates[b.id] > dates[a.id]) - (dates[b.id] < dates[a.id]));
}
const SOURCES = { bulle: "en touchant un mot", Dico: "Dico", Jeu: "Jeu", Verbes: "Verbes", "Mes mots en cours": "Mes mots en cours" };
// Dico → Mes mots (maquette du 16 déc.) : le français sous l'espagnol, puis la pastille (où en est la carte) et d'où vient le mot.
function ligneAppris(ctx, m) {
  const quoi = m.hors ? "Hors du livre" : `${esc(m.lecon)}, en avance`;
  const via = sourceAvance(m.id);
  const petit = [quoi, via && esc(SOURCES[via] || via), `le ${dateCourte(apprisEnAvance(m.id))}`].filter(Boolean).join(" · ");
  return `<li class="a-venir appris mm-ligne"><a href="${lienMot(m, "mes-mots")}">
      <span class="es" lang="es">${esc(m.es)}</span><span class="fr">${esc(m.fr)}</span>
      <span class="etat">${pastilleCarte(m.id, apprisEnAvance(m.id), ctx.jour)}<small>${petit}</small></span></a>
    <button class="oublier" data-avance-oublier="${esc(m.id)}" aria-label="Sortir ${esc(m.es)} de mes cartes">×</button></li>`;
}
const ligneMonMot = (ctx, m) => `<li class="a-venir mm-ligne"><a href="${lienMot(m, "mes-mots")}">
    <span class="es" lang="es">${esc(m.es)}</span><span class="fr">${esc(m.fr)}</span>
    <span class="etat">${pastilleCarte(m.id, m.le, ctx.jour)}<small>${esc(origineMonMot(m))}${
      m.via && !["ecoute", "dico", "toucher"].includes(m.via) ? ` · ${esc(m.via)}` : ""}</small></span></a></li>`;
// La croix, et « Annuler » juste après (tant qu'on reste sur la page).
let dernierOubli = null;
const toastOubli = () => dernierOubli ? `<p class="toast-oubli" role="status">« <span lang="es">${esc(dernierOubli.es)}</span> » sort de tes cartes · <button data-avance-remettre>Annuler</button></p>` : "";
export function actionDico(ctx, e) {
  const oubli = e.target.closest("[data-avance-oublier]");
  if (oubli) {
    const m = [...ctx.mots, ...(ctx.hors || [])].find(x => x.id === oubli.dataset.avanceOublier);
    const avant = oublierAvance(oubli.dataset.avanceOublier);
    dernierOubli = avant && { ...avant, es: m?.es || "" };
    return true;
  }
  if (e.target.closest("[data-avance-remettre]")) { remettreAvance(dernierOubli); dernierOubli = null; return true; }
  return null;
}

// Le corps d'une page, sans ou avec recherche.
function corpsPage(ctx, sorte) {
  const texte = sansArticle(recherchePage[sorte.cle] || "");
  const tous = parSorte(motsDuDico(ctx))[sorte.cle];
  const mots = texte ? chercher(tous, texte) : tous;
  const aVenirTous = sorte.cle === "mes-mots" ? [] : parSorte(motsAVenir(ctx))[sorte.cle];
  const horsTous = sorte.cle === "mes-mots" ? [] : parSorte(motsHors(ctx))[sorte.cle];
  let corps;
  if (sorte.cle === "mes-mots") {
    // Chantier 31 : « Appris en plus » (en avance ou hors du livre, d'où qu'ils viennent), puis mes mots, du plus récent au plus ancien.
    const plus = texte ? chercher(appris(ctx), texte) : appris(ctx);
    corps = `${toastOubli()}${plus.length ? `<details class="sec" open><summary><h2><span>Appris en plus · ${plus.length}</span><small>mots du livre</small>${ICONES.chevron}</h2></summary>
        <ul class="liste">${plus.map(m => ligneAppris(ctx, m)).join("")}</ul></details>` : ""}
      ${mots.length ? `<section class="sec"><h2><span>Mes mots à moi · ${mots.length}</span><small>écrits par toi</small></h2>
        <ul class="liste">${mots.map(m => ligneMonMot(ctx, m)).join("")}</ul></section>` : ""}`.trim();
  } else if (sorte.cle === "verbes") {
    // Rangés par famille de conjugaison, chacune avec la leçon de sa règle.
    corps = FAMILLES.map(f => {
      const dedans = mots.filter(m => (verbeDe(m)?.famille || "autres") === f.cle);
      if (!dedans.length) return "";
      const regle = REGLES[f.cle] ? regleCourte(ctx, REGLES[f.cle].lecon) : "";
      return section(ctx, f.nom, dedans, sorte.cle, regle, tagVerbe);
    }).join("");
  } else {
    // Par unité, la plus récente d'abord. Les 2 dernières ouvertes, les autres fermées (sauf pendant une recherche).
    const unites = [];
    for (const m of mots) {
      const u = trouver(m.lecon)?.unite;
      if (!u) continue;
      let g = unites.find(x => x.u === u);
      if (!g) unites.push(g = { u, mots: [], rang: rangLecon(m.lecon) });
      g.mots.push(m);
    }
    unites.sort((a, b) => b.rang - a.rang);
    // Chantier 31 : les mots « Hors du livre » que j'ai appris, en haut, comme une unité.
    const horsVus = mots.filter(m => m.hors);
    corps = (horsVus.length ? section(ctx, "Hors du livre", horsVus, sorte.cle, `<small>appris par toi</small>`) : "")
      + unites.map((g, i) => section(ctx, g.u.n ? `Unité ${g.u.n} · ${titre(g.u.titre)}` : titre(g.u.titre), g.mots, sorte.cle, "", () => "",
      texte ? null : i >= 2)).join("");
  }
  if (texte) {
    // Pendant une recherche : à la suite, les mots pas encore vus qui correspondent, les plus proches d'abord.
    const plusLoin = chercher(aVenirTous, texte, m => rangLecon(m.lecon));
    const hors = chercher(horsTous, texte);
    if (!corps && !plusLoin.length && !hors.length) return `<p class="sous">Aucun mot trouvé.</p>`;
    return `${corps || `<p class="sous">Rien dans tes leçons faites.</p>`}
      ${plusLoin.length ? `<section class="plus-loin"><h2>Plus loin dans le livre</h2>${listeAVenir(plusLoin, sorte.cle)}</section>` : ""}
      ${hors.length ? `<section class="plus-loin"><h2>Hors du livre</h2>${listeAVenir(hors, sorte.cle, ligneHors(ctx))}</section>` : ""}`;
  }
  if (sorte.cle === "mes-mots" && !corps) {
    corps = `<p class="sous">Pas encore de mots à toi. Après l'écoute du jour, tu peux garder 2 ou 3 mots entendus ; ceux que le prof te donne s'ajoutent ici.</p>`;
  }
  // En bas, fermé : les mots de cette sorte qui arrivent plus tard, de la leçon la plus proche à la plus lointaine.
  if (aVenirTous.length) {
    corps = `${corps || `<p class="sous">Pas encore de mots vus ici.</p>`}
      <details class="pas-vus"><summary><span>Pas encore vus · ${aVenirTous.length}</span>${ICONES.chevron}</summary>${listeAVenir(aVenirTous, sorte.cle)}</details>`;
  }
  // Chantier 31 : à côté, fermé aussi, les mots courants que le livre n'enseigne pas, à apprendre si je veux.
  if (horsTous.length) {
    corps = `${corps || `<p class="sous">Pas encore de mots vus ici.</p>`}
      <details class="pas-vus hors"><summary><span>Hors du livre · ${horsTous.length}</span>${ICONES.chevron}</summary>
        <p class="petit">Des mots courants que ton livre n'enseigne pas. Touche-en un pour l'apprendre.</p>${listeAVenir(horsTous, sorte.cle, ligneHors(ctx))}</details>`;
  }
  return corps || `<p class="sous">Pas encore de mots ici.</p>`;
}

// Appelé à chaque lettre tapée dans la recherche d'une page : seule la liste est redessinée, le clavier reste ouvert.
export function majRecherchePage(ctx, cle, texte) {
  recherchePage[cle] = texte;
  const sorte = SORTES.find(s => s.cle === cle);
  const zone = document.querySelector("[data-page-zone]");
  if (sorte && zone) zone.innerHTML = corpsPage(ctx, sorte);
}

function pageSorte(ctx, sorte) {
  const vide = sorte.cle === "mes-mots" && !parSorte(motsDuDico(ctx))[sorte.cle].length && !appris(ctx).length;
  if (sorte.cle !== "mes-mots") dernierOubli = null;
  return {
    onglet: "dico",
    html: `<main class="colonne dico">
        <header class="nav-haut"><a class="retour" href="#/dico">${ICONES.retour}Ton dico</a></header>
        <h1>${esc(sorte.nom)}</h1>
        ${sorte.cle === "mes-mots" ? `<a class="primaire ajouter" href="#/mes-mots/ajouter">Ajouter un mot</a>
          ${(ctx.hors || []).length ? `<p class="petit lien-hors">Les mots courants hors du livre sont en bas de chaque page du Dico, et dans la recherche.</p>` : ""}` : ""}
        ${sorte.cle === "verbes" ? carteEntrainement(ctx) : ""}
        ${vide ? "" : `<label class="cherche">${loupe}<input type="search" data-cherche-page="${sorte.cle}" placeholder="Chercher dans ${NOMS_RECHERCHE[sorte.cle]}"
          value="${esc(recherchePage[sorte.cle] || "")}" lang="es" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
          enterkeyhint="search" aria-label="Chercher dans ${NOMS_RECHERCHE[sorte.cle]}, en espagnol ou en français"></label>`}
        <div class="page-zone" data-page-zone>${corpsPage(ctx, sorte)}</div>
      </main>${barreOnglets("dico")}`,
  };
}

// ── « Mes mots en cours » (chantier 19) : la carte du haut du Dico ──
// Les mots qui ne rentrent pas (verbes compris) : l'appli les ajoute quand je bloque, je peux en ajouter ou en retirer (la croix).
// La séance : 3 questions par mot, 10 au plus (étape 4, ecrans/motsencours.js).
// Ce que le prof a changé aujourd'hui (étape 6) : un mot noté en séance arrive, un mot mis de côté sort.
function nouvelles(ctx) {
  const n = nouvellesDuProf(ctx);
  const liste = l => l.map(es => `<b lang="es">${esc(es)}</b>`).join(", ");
  const l = [n.arrives.length ? `Arrivé${n.arrives.length > 1 ? "s" : ""} ce matin, noté${n.arrives.length > 1 ? "s" : ""} par le prof en séance : ${liste(n.arrives)}.` : "",
    n.deCote.length ? `Mis de côté par le prof : ${liste(n.deCote)}.` : ""].filter(Boolean);
  return l.length ? `<p class="du-prof">${l.join(" ")}</p>` : "";
}
function carteMesMots(ctx) {
  const cours = motsEnCours(ctx);
  const puce = it => `<span class="puce-verbe">${it.m ? `<a href="${lienMot(it.m, "dico")}" lang="es">${esc(it.es)}</a>` : `<span lang="es">${esc(it.es)}</span>`}<button class="retirer-verbe" data-mc-retirer="${esc(it.cle)}" aria-label="Retirer ${esc(it.es)} de mes mots en cours">×</button></span>`;
  return `<section class="entrainement mots-cours" aria-labelledby="t-cours">
      <div class="encours">
        <h2 id="t-cours">Mes mots en cours${cours.length ? ` · ${cours.length}` : ""}</h2>
        ${cours.length ? `<div class="puces">${cours.map(puce).join("")}</div>
          <a class="primaire soleil" href="#/mots/cours">S'entraîner · ${nbQuestions(cours.length)} questions</a>
          <p>Les mots qui ne rentrent pas. L'appli les ajoute quand tu bloques, ton prof aussi, et tu peux en ajouter ou en retirer.${cours.length > MOTS_PAR_SEANCE ? ` Chaque séance en prend ${MOTS_PAR_SEANCE} : ceux que tu n'as pas travaillés depuis longtemps passent d'abord.` : ""}</p>`
          : `<p>Les mots qui ne rentrent pas. L'appli les ajoute quand tu bloques, ton prof aussi, et tu peux en ajouter ou en retirer.</p>`}
        ${nouvelles(ctx)}
      </div>
    </section>`;
}

// ── La page Verbes : « À apprendre ensuite » et « Tous mes verbes » ──
// Les 3 prochains verbes du livre, avec « + » (il passe dans « Mes mots en cours ») ; puis la série de conjugaison sur tous mes verbes.
function carteEntrainement(ctx) {
  const tous = mesVerbes(ctx);
  const ensuite = suggestions(ctx);
  if (!ensuite.length && !tous.length) return "";
  return `<section class="entrainement" aria-label="S'entraîner aux verbes">
      ${ensuite.length ? `<div class="ensuite"><h3>À apprendre ensuite</h3><ul>${ensuite.map(x => `<li>
          <a href="${lienMot(x.carte, "verbes")}"><span class="es" lang="es">${esc(x.v)}</span><span class="fr">${esc(x.fr || `dans « ${x.carte.es} »`)}<small>arrive en ${id(x.carte.lecon)}</small></span></a>
          <button class="ajout-verbe" data-mc-ajouter="${esc(x.carte.id)}" aria-label="Mettre ${esc(x.v)} dans mes mots en cours">+</button>
        </li>`).join("")}</ul><p class="petit">Le « + » le met dans « Mes mots en cours », en haut du Dico.</p></div>` : ""}
      ${tous.length ? `<a class="tous" href="#/verbes/tous">Conjuguer tous mes verbes · ${tous.length}</a>` : ""}
      ${tous.length >= 3 ? `<a class="lien-seis" href="#/verbes/seis"><b>Los seis · 6 verbes</b><small>Tu écris tout le tableau, de yo à ellos</small></a>` : ""}
    </section>`;
}


function regleCourte(ctx, idLecon) {
  const texte = `La règle : ${id(idLecon)}`;
  return ctx.pos.faites.has(idLecon) ? `<a href="#/lecon/${idLecon}/dico">${texte}</a>` : `<span class="avenir">${texte}</span>`;
}

// ── La fiche d'un mot ──
const A_QUI = [["à moi", "me"], ["à toi", "te"], ["à lui, à elle", "le"], ["à nous", "nos"], ["à vous", "os"], ["à eux, à elles", "les"]];
const surligne = f => esc(f).replace(/\*\*(.+?)\*\*/g, `<span class="term">$1</span>`);

// Tous les temps, sur WordReference (Q86) : l'appli connaît le présent et les 3 passés.
const lienWR = vb => `<a class="lk wr" href="https://www.wordreference.com/conj/esverbs.aspx?v=${encodeURIComponent(vb.inf)}" target="_blank" rel="noopener">Toutes les conjugaisons (WordReference)${ICONES.sortie}</a>`;

// Le bas de la fiche (chantier 19, Q19-2, Q19-7 ; étape 4) : « M'entraîner sur ce mot » le met dans « Mes mots en cours »
// (ses cartes ne changent pas ; s'il n'est pas vu, sa carte 1 arrive). En cours : « Séance sur ce mot seul » (3 questions)
// et « Je le sais » (retenu aujourd'hui). Mon astuce, si j'en ai écrit une. Un verbe que l'appli sait conjuguer garde « Conjuguer seulement » (l'ancienne série, au temps de l'onglet).
function actionsMot(ctx, m, vb, vu, depuis) {
  const conj = vb?.formes && !vb.gustar && !m.moi;
  const base = conj ? `#/verbes/un/${encodeURIComponent(vb.v)}/${encodeURIComponent(m.id)}/${depuis || "verbes"}` : "";
  const lienConj = conj ? `<a class="secondaire" href="${base}/present" data-serie="${base}">Conjuguer seulement</a>` : "";
  const cle = cleDe(ctx, m);
  const astuce = difficile(cle).astuce;
  // Étape 6 (Q26-31) : la fiche montre tout : mon astuce, celle du prof, la phrase perso, et d'où vient le mot.
  const p = ligneDe(ctx, cle) || {};
  const d = difficile(m.id);
  const qui = { prof: "le prof", kevin: "toi", appli: "l'appli" }[(p.origine || d.origine || "").toLowerCase()];
  const bloque = p.cle ? blocages(p).dernierBlocage : "";
  const ajoute = p.cle ? blocages({ ajoute: p.ajoute }).dernier : "";
  const origine = [bloque && `Bloqué en séance le ${dateCourte(bloque)}`, qui && ajoute && `ajouté par ${qui} le ${dateCourte(ajoute)}`]
    .filter(Boolean).join(" · ").replace(/^./, c => c.toUpperCase());
  const monAstuce = (astuce ? `<div class="astuce-mc"><span class="k">Mon astuce</span><span>${esc(astuce)}</span></div>` : "")
    + (p.prof ? `<div class="astuce-mc prof"><span class="k">Astuce du prof</span><span>${esc(p.prof)}</span></div>` : "")
    + (p.phrase ? `<div class="phrase-perso"><span class="k">Ta phrase</span><span lang="es">${esc(p.phrase)}</span></div>` : "")
    + (origine && motEnCours(ctx, m) ? `<p class="petit origine">${esc(origine)}</p>` : "");
  if (motEnCours(ctx, m)) {
    return `${monAstuce}<div class="espace"></div><p class="en-cours"><b lang="es">${esc(m.es)}</b> est dans tes mots en cours.</p>
      <a class="primaire soleil" href="#/mots/un/${encodeURIComponent(cle)}/${encodeURIComponent(m.id)}/${depuis || "dico"}">Séance sur ce mot seul · ${PAR_MOT} questions</a>
      ${lienConj}
      <button class="secondaire" data-mc-sais="${esc(cle)}">Je le sais</button>`;
  }
  // Chantier 31 : un mot « Hors du livre » pas encore appris : un seul bouton, le même que dans la bulle.
  if (m.hors && !vu) {
    return `<div class="espace"></div><button class="primaire soleil" data-apprendre="${esc(m.id)}">L'apprendre maintenant<small>Tu le revois demain dans tes cartes.</small></button>`;
  }
  // 9 déc. (Kevin) : un mot pas encore vu, le bouton dit les deux choses qu'il fait (« M'entraîner » seul laissait croire
  // qu'on ne pouvait pas apprendre un verbe en avance).
  return `${monAstuce}<div class="espace"></div>
    <button class="primaire soleil" data-mc-ajouter="${esc(m.id)}">${vu ? "M'entraîner sur ce mot" : "L'apprendre et m'entraîner"}</button>
    <p class="petit">${vu ? "Il passe dans tes mots en cours." : "Sa carte arrive demain dans tes cartes à revoir ; tu peux t'entraîner dessus tout de suite."}</p>
    ${!vu && !conj ? `<button class="secondaire" data-apprendre="${esc(m.id)}">L'apprendre maintenant</button>` : ""}
    ${lienConj}`;
}

function blocVerbe(ctx, vb) {
  if (!vb.formes) {
    return `<div class="bloc"><h3>${vb.famille === "irr" ? "Verbe irrégulier" : "Verbe"}</h3>
        <p class="regle">L'appli ne connaît pas encore ses formes : tu les verras avec le prof.</p>${lienWR(vb)}</div>`;
  }
  const quoi = vb.famille === "irr" ? "Verbe irrégulier" : `Verbe en -${vb.g} · ${etiquette(vb) || "régulier"}`;
  const vu = t => t === "present" || ctx.pos.faites.has(TEMPS[t].lecon);
  const onglets = ORDRE_TEMPS.map(t => `<button type="button" role="tab" data-temps="${t}" data-nom="${esc(TEMPS[t].nom)}" aria-selected="${t === "present"}">${
    esc(TEMPS[t].nom.replace(/^./, c => c.toUpperCase()))}${vu(t) ? "" : `<small>pas vu · ${TEMPS[t].lecon.split("-")[0]}</small>`}</button>`).join("");
  return `<div class="bloc"><h3>${esc(quoi)}</h3>
      <div class="temps" role="tablist" aria-label="Les temps">${onglets}</div>
      ${ORDRE_TEMPS.map(t => panneauTemps(ctx, vb, t, vu(t))).join("")}
      ${lienWR(vb)}
    </div>`;
}

// Les onglets par temps (Q85, revu par Kevin le 23 nov.) : tous s'ouvrent, même les temps pas encore vus,
// qui disent « pas vu · U12 » sur l'onglet et, dedans, « Pas encore vu : … arrive en U12-L1 ». La fiche s'ouvre sur le présent.
const QUAND = {
  pc: "pour aujourd'hui, ce matin, cette semaine : un temps pas encore fini",
  ps: "pour hier, samedi dernier, l'an dernier : un moment fini",
  imp: "pour décrire et pour les habitudes : ce que je faisais, comment c'était",
  fut: "pour ce qui est plus loin ou moins sûr : algún día, el año que viene (sinon, voy a…)",
  cond: "pour demander poliment : ¿podría…?, me gustaría…, debería…",
};
function panneauTemps(ctx, vb, t, vu) {
  // Comme gustar : la même forme du verbe, avec le petit mot qui dit à qui (me gusta, te gusta… ; me ha gustado…).
  const formes = vb.gustar ? A_QUI.map(([, pr]) => `**${pr}** ${conjuguer(vb.v, 2, vb.d, t)}`) : formesSurlignees(vb.v, vb.d, t);
  const personnes = vb.gustar ? A_QUI.map(([a]) => a) : PERSONNES;
  const regles = t === "present" || vb.gustar ? (t === "present" ? vb.regles : [REGLES.gustar]) : reglesDetaillees(vb.v, vb.d, t);
  const T = TEMPS[t], l = trouver(T.lecon);
  const tete = t === "present" ? "" : `${vu ? "" : `<p class="pas-vu">Pas encore vu : ${t === "imp" ? "l'" : "le "}${esc(T.nom)} arrive en ${id(T.lecon)}${l ? ` · ${esc(l.titre)}` : ""}. Tu peux regarder, le prof l'expliquera.</p>`}
      <p class="nom-temps">${esc(QUAND[t].replace(/^./, c => c.toUpperCase()))} · <i lang="es">${esc(T.livre)}</i></p>`;
  return `<div role="tabpanel" data-panneau="${t}"${t === "present" ? "" : " hidden"}>${tete}
      <dl class="formes">${personnes.map((p, i) => `<dt>${p}</dt><dd lang="es">${surligne(formes[i])}</dd>`).join("")}</dl>
      ${regles.map(r => `<p class="regle">${md(r.texte)}</p>${r.lecon ? lienLecon(ctx, r.lecon, "La règle : ") : ""}`).join("")}
    </div>`;
}

function etat(ctx, m) {
  const e = etatRevision(m.id, ctx.jour);
  const depuis = m.moi ? m.le : apprisEnAvance(m.id);
  if (!e && depuis) return depuis >= ctx.jour ? "À revoir demain" : "À revoir aujourd'hui";
  if (!e) return "Pas encore revu dans tes cartes à revoir.";
  return e.dans === 0 ? "À revoir aujourd'hui" : e.dans === 1 ? "À revoir demain" : `À revoir dans ${e.dans} jours`;
}

function fiche(ctx, idMot, depuis) {
  const cherche = decodeURIComponent(idMot || "");
  const m = motsDuDico(ctx).find(x => x.id === cherche) || ctx.mots.find(x => x.id === cherche) || (ctx.hors || []).find(x => x.id === cherche);
  const sorte = SORTES.find(s => s.cle === depuis);
  const retour = `<header class="nav-haut"><a class="retour" href="${sorte ? `#/dico/${sorte.cle}` : "#/dico"}" data-arriere>${ICONES.retour}${sorte ? esc(sorte.nom) : "Ton dico"}</a></header>`;
  if (!m) return { onglet: "dico", html: `<main class="colonne dico">${retour}<h1>Mot introuvable</h1><p class="sous">Il a peut-être été supprimé.</p></main>${barreOnglets("dico")}` };
  const vb = verbeDe(m);
  const vu = m.moi || motVu(ctx, m);
  const l = !m.moi && trouver(m.lecon);
  const enAvance = !m.moi && !ctx.pos.faites.has(m.lecon) && apprisEnAvance(m.id);
  const aDire = m.ex ? `${m.es}. ${m.ex}` : m.es;
  return {
    onglet: "dico",
    html: `<main class="colonne dico fiche-page">
        ${retour}
        <div class="fiche">
          <div class="ligne-son"><h1 lang="es">${esc(m.es)}</h1>
            <button class="ecoute grand" data-dire="${esc(aDire)}" aria-label="Écouter : ${esc(m.es)}" aria-pressed="false">${ICONES.lecture}</button></div>
          <p class="fr">${esc(m.fr)}</p>
          ${m.ex ? `<p class="ex" lang="es">${phraseTouchable(ctx, m.ex)}</p>` : ""}
        </div>
        ${enAvance ? `<span class="avance">${m.hors ? `Hors du livre · appris le ${dateCourte(apprisEnAvance(m.id))}` : `${id(m.lecon)} · appris en avance`}</span>` : ""}
        ${vu && !m.moi ? `<div class="bloc cartes-bloc"><h3>Ses cartes</h3>${htmlCartes(ctx, m)}</div>` : ""}
        ${vb ? blocVerbe(ctx, vb) : ""}
        ${m.moi ? `<div class="bloc"><h3>Mes mots</h3><p class="regle">${esc(`${origineMonMot(m).replace(/^./, c => c.toUpperCase())}${m.via === "ecoute" ? ", à l'écoute du jour" : ""}`.replace(/\.?$/, "."))}</p></div>`
          : m.hors && !vu ? `<div class="bloc"><h3>Hors du livre</h3><p class="regle">Un mot courant que ton livre n'enseigne pas.${
            dansMesExemples(ctx, m) ? " Tu le croises dans tes exemples de cartes." : ""}</p></div>`
          : !vu ? `<div class="bloc"><h3>Pas encore vu</h3><p class="regle">Arrive en ${id(m.lecon)}${l ? ` · ${esc(l.titre)}` : ""}.</p></div>`
          : enAvance ? "" : `<div class="bloc"><h3>Ce mot vient de</h3>${lienLecon(ctx, m.lecon, "")}</div>`}
        ${vu ? `<p class="etat">${etat(ctx, m)}</p>` : ""}${actionsMot(ctx, m, vb, vu, depuis)}
        ${m.moi ? `<div class="espace"></div><div class="duo">
            <a class="secondaire cadre" href="#/mes-mots/modifier/${encodeURIComponent(m.id)}">Modifier</a>
            <button class="secondaire supprimer" data-mm-suppr="${esc(m.id)}" data-retour>Supprimer</button></div>` : ""}
      </main>${barreOnglets("dico")}`,
  };
}

export function ecranDico(ctx, a, b, c) {
  if (a === "mot") return fiche(ctx, b, c);
  const sorte = SORTES.find(s => s.cle === a);
  return sorte ? pageSorte(ctx, sorte) : sommaire(ctx);
}
