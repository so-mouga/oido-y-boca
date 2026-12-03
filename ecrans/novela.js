// Mi novela (chantier 30) : « Un verano en Cádiz », un roman en feuilleton qui suit le livre.
// Décisions : APPLI.md, point 8 septdecies (Q116-Q127, Q30-1 à Q30-14) ; maquette .impeccable/mocks/mi-novela/.
// - Un chapitre s'ouvre quand sa leçon est faite (strict : jamais plus loin que le livre).
// - En haut de l'écran Lectures, le bloc « Mi novela » (blocNovela) montre le chapitre suivant à lire.
// - Un chapitre (#/novela/<n>, /lire ou /ecouter) : le cadre « Mots nouveaux », le texte (chaque mot se touche :
//   la bulle de ecrans/bulle.js, avec la traduction écrite pour le chapitre), le mode Écouter (le lecteur des
//   lectures, puis « Voir le texte »), le pari « ¿Qué va a pasar? » sans note. Pas de questions, pas de résumé.
// - « Antes » : 2 lignes de rappel, seulement si le dernier chapitre lu date de plus de 7 jours.
// - Les 4 parties : leur titre ne se montre qu'une fois la partie commencée.
// Les chapitres sont dans novela.js, fabriqué par roman/vers-appli.mjs.

import { esc, ICONES, barreOnglets } from "../ui.js?v=104";
import { CHAPITRES, PARTIES, TITRE, TOTAL, NOMS, FEMMES } from "../novela.js?v=104";
import { phrases, morceaux } from "../lectures.js?v=104";
import { etatNovela, noterNovela } from "../progression.js?v=104";
import { phraseTouchable } from "../toucher.js?v=104";
import { taire } from "../voix.js?v=104";
import { vibrer } from "../retours.js?v=104";
import { lecteur } from "./lectures.js?v=104";

const svg = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONE_LIVRE = svg('<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>');
const ICONE_OREILLE = svg('<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>');
const ICONE_OEIL = svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>');

// Un chapitre, prêt pour les outils des lectures (morceaux, lecteur) : ses prénoms et ses voix de femme.
const pret = c => ({ ...c, noms: NOMS, femmes: FEMMES });
const chapitre = n => CHAPITRES.find(c => c.n === n) || null;
const ouvert = (ctx, c) => ctx.pos.faites.has(c.lecon);
const uniteDe = c => Number(/^U(\d+)/.exec(c.lecon)[1]);
const partieDe = c => PARTIES.find(p => uniteDe(c) >= p.de && uniteDe(c) <= p.a);
const partieCommencee = (ctx, p) => CHAPITRES.some(c => partieDe(c) === p && ouvert(ctx, c));
const titrePartie = (ctx, p) => partieCommencee(ctx, p) ? `Parte ${p.n} · ${p.titre}` : `Parte ${p.n} · ···`;
const leconCourte = id => id.replace("-", "-");

const joursEntre = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
function derniereLecture() {
  const dates = Object.values(etatNovela().lus);
  return dates.length ? dates.sort().at(-1) : null;
}

// Le chapitre à proposer : le premier ouvert et pas encore lu. Sinon, ce qui vient après.
function prochain(ctx) {
  const lus = etatNovela().lus;
  const aLire = CHAPITRES.find(c => ouvert(ctx, c) && !lus[c.n]);
  if (aLire) return { c: aLire };
  const nb = Object.keys(lus).length;
  const suivantEcrit = CHAPITRES.find(c => !ouvert(ctx, c));
  if (suivantEcrit) return { attente: `Le chapitre ${suivantEcrit.n} s'ouvre après ta leçon ${leconCourte(suivantEcrit.lecon)}.` };
  if (nb >= TOTAL) return { attente: "Fin du roman. ¡Enhorabuena!" };
  return { attente: `Le chapitre ${CHAPITRES.length + 1} arrive bientôt.` };
}

// Le bloc en haut de l'écran Lectures.
export function blocNovela(ctx) {
  const lus = Object.keys(etatNovela().lus).length;
  const p = prochain(ctx);
  const c = p.c;
  const partie = c ? partieDe(c) : null;
  return `<section class="nv-bloc" aria-label="Mi novela">
      <span class="k">Mi novela</span>
      <span class="nv-roman">${esc(TITRE)}</span>
      ${c ? `<a class="nv-chap" href="#/novela/${c.n}">
          <small>${lus ? "" : `<span class="neuf">Nouveau</span>`}Chapitre ${c.n} · ${esc(titrePartie(ctx, partie))}</small>
          <b lang="es">${esc(c.titre)}</b></a>
        <a class="nv-go" href="#/novela/${c.n}">Lire le chapitre ${c.n}</a>`
        : `<p class="nv-attente">${esc(p.attente)}</p>`}
      <div class="nv-barre" aria-hidden="true"><i style="width:${Math.max(1, Math.round(lus / TOTAL * 100))}%"></i></div>
      <div class="nv-pied"><span>${lus} chapitre${lus > 1 ? "s" : ""} lu${lus > 1 ? "s" : ""} sur ${TOTAL}</span><a href="#/novela">Tous les chapitres</a></div>
    </section>`;
}

// Tous les chapitres, partie par partie.
function ecranListe(ctx) {
  const lus = etatNovela().lus;
  const ligne = c => ouvert(ctx, c)
    ? `<li><a class="lx-texte nv-ligne" href="#/novela/${c.n}"><span class="num">${c.n}</span>
        <span class="lx-txt"><b lang="es">${esc(c.titre)}</b><span>${lus[c.n] ? "lu" : "à lire"}</span></span>${lus[c.n] ? `<span class="nv-ok">✓</span>` : ICONES.chevron}</a></li>`
    : "";
  return {
    onglet: "livre",
    html: `<main class="colonne lectures">
        <header class="nav-haut"><a class="retour" href="#/lectures">${ICONES.retour}Lectures</a></header>
        <div><p class="lx-sorte">Mi novela</p><h1 lang="es">${esc(TITRE)}</h1>
          <p class="sous">Un chapitre s'ouvre à chaque leçon faite du livre.</p></div>
        ${PARTIES.map(p => {
          const chs = CHAPITRES.filter(c => partieDe(c) === p);
          const vus = chs.filter(c => ouvert(ctx, c));
          return `<section class="nv-partie" aria-label="Partie ${p.n}"><h2 lang="es">${esc(titrePartie(ctx, p))}</h2>
            ${vus.length ? `<ul class="lx-textes">${vus.map(ligne).join("")}</ul>` : `<p class="sous">Unités ${p.de} à ${p.a} du livre.</p>`}
          </section>`;
        }).join("")}
      </main>${barreOnglets("livre")}`,
  };
}

// Le texte, paragraphe par paragraphe ; chaque mot se touche (la traduction écrite pour le chapitre).
// Un mot appris ou ajouté à Mes mots garde d'où il vient (« Mi novela, ch. 12 »), montré dans « Appris en plus ».
function corps(ctx, c) {
  const t = pret(c);
  return c.texte.map(p => `<p>${phrases(p).map(ph => phraseTouchable(ctx, ph, { gloses: morceaux(ph, t).map(m => ({ ...m, g: m.g ?? undefined })), via: `Mi novela, ch. ${c.n}` })).join(" ")}</p>`).join("");
}

// Le cadre « Mots nouveaux » : toucher un mot le fait entendre.
const cadre = c => `<section class="lx-mn" aria-label="Mots nouveaux"><h2>Mots nouveaux</h2>
    <ul>${Object.entries(c.cadre).map(([es, fr]) => `<li><button class="lx-mn-mot" data-dire="${esc(es)}" lang="es"><b>${esc(es)}</b><span>${esc(fr)}</span></button></li>`).join("")}</ul>
  </section>`;

function fin(ctx, c) {
  const nv = etatNovela();
  const pari = nv.paris[c.n];
  const apres = chapitre(c.n + 1);
  const suite = apres && ouvert(ctx, apres)
    ? `<a class="primaire" href="#/novela/${apres.n}" data-remplace>Chapitre ${apres.n} · <span lang="es">${esc(apres.titre)}</span></a>`
    : `<p class="nv-suite">${apres ? `Le chapitre ${apres.n} s'ouvre <b>après ta leçon ${leconCourte(apres.lecon)}</b>.` : `Le chapitre ${c.n + 1} arrive bientôt.`}</p>`;
  return `<section class="nv-fin" aria-label="Fin du chapitre"><p class="nv-fleuron" aria-hidden="true">· · ·</p>
      ${c.quePasa ? `<div class="nv-pari"><h2 lang="es">¿Qué va a pasar?</h2><p>${esc(c.quePasa.fr)}</p>
        ${c.quePasa.paris.map((x, i) => `<button data-nv-pari="${i}" class="${pari === i ? "choisi" : ""}" aria-pressed="${pari === i}">${esc(x)}</button>`).join("")}
        <small>${pari !== undefined ? "Ton pari est gardé. On verra bien…" : "Pour le plaisir : pas de note."}</small></div>` : ""}
      ${nv.lus[c.n] ? `<p class="nv-lu">✓ Chapitre lu</p>` : `<button class="secondaire cadre" data-nv-fini>J'ai fini le chapitre</button>`}
      ${suite}
      <a class="secondaire" href="#/lectures" data-remplace>Retour aux lectures</a>
    </section>`;
}

function ecranChapitre(ctx, c, demande) {
  const mode = demande === "ecouter" ? "ecouter" : "lire";
  const p = partieDe(c);
  const onglet = (m, ic, nom) => `<a class="${m === mode ? "on" : ""}" href="#/novela/${c.n}/${m}" data-remplace${m === mode ? ' aria-current="page"' : ""}>${ic}${nom}</a>`;
  const derniere = derniereLecture();
  const antes = c.avant && c.n > 1 && derniere && joursEntre(derniere, ctx.jour) > 7 && !etatNovela().lus[c.n]
    ? `<div class="lx-avant nv-antes"><b>Antes · tu n'as pas lu depuis ${joursEntre(derniere, ctx.jour)} jours</b><span lang="es">${esc(c.avant)}</span></div>` : "";
  const entete = `<header class="nav-haut"><a class="retour" href="#/lectures">${ICONES.retour}Lectures</a></header>
      <div><p class="lx-sorte">Mi novela · chapitre ${c.n} · <span lang="es">${esc(titrePartie(ctx, p))}</span></p><h1 class="nv-titre" lang="es">${esc(c.titre)}</h1></div>`;
  if (!ouvert(ctx, c)) {
    return { onglet: "livre", html: `<main class="colonne lectures">${entete}
        <p class="nv-suite">Ce chapitre s'ouvre <b>après ta leçon ${leconCourte(c.lecon)}</b>.</p>
        <a class="secondaire" href="#/novela">Tous les chapitres</a></main>${barreOnglets("livre")}` };
  }
  return {
    onglet: "livre",
    apres: () => brancher(ctx, c, mode),
    html: `<main class="colonne lectures lx-page nv-page" data-mode="${mode}">
        ${entete}
        ${antes}
        <nav class="lx-mode" aria-label="Lire ou écouter">${onglet("lire", ICONE_LIVRE, "Lire")}${onglet("ecouter", ICONE_OREILLE, "Écouter")}</nav>
        ${mode === "lire"
          ? `${cadre(c)}<div class="lx-lire nv-texte">${corps(ctx, c)}</div>`
          : `<p class="sous">Le texte est caché. Écoute une phrase, réécoute-la autant que tu veux, puis passe à la suivante.</p>
             <div class="lx-lecteur" aria-live="polite"></div><div class="lx-mini" hidden></div>
             <button class="primaire" data-nv-voir>${ICONE_OEIL}Voir le texte</button>
             <div class="nv-cache" hidden>${cadre(c)}<div class="lx-lire nv-texte">${corps(ctx, c)}</div></div>`}
        ${fin(ctx, c)}
      </main>${barreOnglets("livre")}`,
  };
}

function brancher(ctx, c, mode) {
  const page = document.querySelector(".nv-page");
  if (mode === "ecouter") lecteur(pret(c), page.querySelector(".lx-lecteur"), page.querySelector(".lx-mini"));
  page.addEventListener("click", e => {
    const voir = e.target.closest("[data-nv-voir]");
    if (voir) {
      taire();
      page.querySelector(".lx-lecteur")?.remove();
      page.querySelector(".lx-mini")?.remove();
      voir.remove();
      const texte = page.querySelector(".nv-cache");
      texte.hidden = false;
      texte.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const pari = e.target.closest("[data-nv-pari]");
    const fini = e.target.closest("[data-nv-fini]");
    if (!pari && !fini) return;
    noterNovela(c.n, ctx.jour, pari ? Number(pari.dataset.nvPari) : undefined);
    vibrer();
    const zone = page.querySelector(".nv-fin");
    zone.outerHTML = fin(ctx, c);
  });
}

export function ecranNovela(ctx, cible, mode) {
  const c = chapitre(Number(cible));
  return c ? ecranChapitre(ctx, c, mode) : ecranListe(ctx);
}
