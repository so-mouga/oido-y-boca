// La page d'une leçon faite : la phrase clé, « Phrases et mots de la leçon », « Pratiquer la grammaire » avec son état (chantier 34, si la leçon
// a une réserve dans grammaire-reserves.js), le cours (cours.js, chantier 32), puis les mots avec le son.
// Une leçon sans cours écrit montre sa grammaire en lignes courtes (regles.js).
// Une leçon pas encore faite avec le prof ne s'ouvre pas.
// Ouverte depuis une série, une carte de « Tes mots à revoir » (#/lecon/U1-L3/revision) ou une phrase ratée
// (#/lecon/U1-L3/exercice) : pas de « Phrases et mots de la leçon », les lignes courtes puis le cours plié, et le lien du haut te remet sur la même question.
// Ouverte depuis le Dico (#/lecon/U1-L3/dico) : tout est là, et le lien du haut ramène au mot.

import { esc, md, id, dateLongue, ICONES, barreOnglets } from "../ui.js?v=124";
import { lecon as trouver } from "../position.js?v=124";
import { EXERCICES } from "../exercices.js?v=124";
import { blocLecon } from "./grammaire.js?v=124";
import { htmlCartes } from "./cartesmot.js?v=124";
import { lignesDe, texteDansLaLecon } from "../regles.js?v=124";
import { COURS } from "../cours.js?v=124";
import { PERSONNES, formesSurlignees, sixFormes } from "../controles.js?v=124";

// Chantier 33 : le lien vers « Los números » (la Feria), dans les leçons des nombres et des dates.
const LECONS_NOMBRES = ["U2-L1", "U2-L2", "U2-L5"];

const bouton = (texte, cls = "") =>
  `<button class="ecoute ${cls}" data-dire="${esc(texte)}" aria-label="Écouter : ${esc(texte)}" aria-pressed="false">${ICONES.lecture}</button>`;

// Le cours : ses morceaux (le format est en haut de cours.js). Une ligne de tableau se touche pour l'écouter.
const riche = t => md(t).replace(/~~(.+?)~~/g, "<s>$1</s>");
const surligne = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<span class="term">$1</span>');
const nu = t => t.replace(/\*/g, "");
const dit = (es, cls, dedans) => `<button class="${cls}" data-dire="${esc(nu(es))}" aria-pressed="false">${dedans}</button>`;
const tableau = lignes => `<div class="co-tab">${lignes.join("")}</div>`;
const ligneEs = ([es, fr]) => dit(es, "co-ligne", `<span class="es" lang="es">${surligne(es)}</span><span class="fr">${esc(fr)}</span>`);
const repere = ([g, es]) => dit(es, "co-ligne repere", `<span class="fr">${esc(g)}</span><span class="es" lang="es">${surligne(es)}</span>`);
const tableauVerbe = ({ v, d, t, sens, fr }) => {
  const formes = formesSurlignees(v, d, t);
  return `<div class="co-tab"><div class="co-tete"><span><b lang="es">${esc(v)}</b>, ${esc(sens)}</span>${bouton(sixFormes(v, d, t).join(", "))}</div>${formes.map((f, i) =>
    dit(f, "co-ligne verbe", `<span class="per" lang="es">${PERSONNES[i]}</span><span class="es" lang="es">${surligne(f)}</span><span class="fr">${esc(fr[i])}</span>`)).join("")}</div>`;
};
const tableauGroupes = verbes => {
  const formes = verbes.map(v => formesSurlignees(v));
  return `<div class="co-tab co-groupes"><span></span>${verbes.map(v => `<b lang="es">${esc(v)}</b>`).join("")}${PERSONNES.map((p, i) =>
    `<span class="per" lang="es">${p.replace(", ", "<br>")}</span>${formes.map(f => dit(f[i], "co-case", `<span lang="es">${surligne(f[i])}</span>`)).join("")}`).join("")}</div>`;
};
const exemple = ([es, fr, aide]) => `<li>${bouton(es)}<p lang="es">${esc(es)}<span lang="fr">${esc(fr)}${aide ? ` · ${esc(aide)}` : ""}</span></p></li>`;
const htmlPoint = p => `<div class="co-point">
    ${p.titre ? `<h3>${esc(p.titre)}</h3>` : ""}
    ${p.texte ? `<p>${riche(p.texte)}</p>` : ""}
    ${p.verbe ? tableauVerbe(p.verbe) : ""}
    ${p.groupes ? tableauGroupes(p.groupes) : ""}
    ${p.grille ? `<div class="co-tab co-grille">${p.grille.map(repere).join("")}</div>` : ""}
    ${p.lignes && p.reperes ? tableau([...p.lignes.map(ligneEs), ...p.reperes.map(repere)]) : p.lignes ? tableau(p.lignes.map(ligneEs)) : p.reperes ? tableau(p.reperes.map(repere)) : ""}
    ${p.deux ? `<div class="co-deux">${p.deux.map(c => `<div><b class="nom"${c.es ? ' lang="es"' : ""}>${esc(c.nom)}</b>${c.texte ? `<p>${esc(c.texte)}</p>` : ""}${c.ex.map(([es, fr]) =>
      dit(es, "co-mini", `<span lang="es">${esc(es)}</span><small>${esc(fr)}</small>`)).join("")}</div>`).join("")}</div>` : ""}
    ${p.apres ? `<p>${riche(p.apres)}</p>` : ""}
    ${p.exemples ? `<ul class="co-exemples">${p.exemples.map(exemple).join("")}</ul>` : ""}
  </div>`;
const htmlCours = c => `<p class="co-sert">${esc(c.sert)}</p>${c.points.map(htmlPoint).join("")}${c.piege ? `<div class="co-piege"><b>Le piège</b><p>${riche(c.piege)}</p></div>` : ""}`;

export function ecranLecon(ctx, idLecon, depuis) {
  const l = trouver(decodeURIComponent(idLecon || ""));
  const { pos, motsParLecon } = ctx;
  if (!l) return { onglet: "livre", html: `<main class="colonne vide"><h1>Leçon introuvable</h1><a class="lien" href="#/livre">Revenir au livre</a></main>${barreOnglets("livre")}` };

  const u = l.unite;
  const rang = u.lecons.findIndex(x => x.id === l.id) + 1;
  const serie = { revision: ["#/revision", "Reprendre tes mots"], exercice: [`#/pratique/${l.id}`, "Reprendre l'exercice"] }[depuis];
  // Ouverte depuis une fiche du Dico (#/lecon/U1-L1/dico) : le lien du haut ramène au mot, la barre reste sur Dico.
  const dico = depuis === "dico";
  const lien = serie
    ? `<a class="retour" href="${serie[0]}" data-arriere>${ICONES.retour}${serie[1]}</a>`
    : dico ? `<a class="retour" href="#/dico" data-arriere>${ICONES.retour}Revenir au mot</a>`
    : `<a class="retour" href="#/livre/${u.id}">${ICONES.retour}Le livre</a>`;
  const onglet = dico ? "dico" : "livre";
  const retour = `<header class="nav-haut">${lien}<span class="sous">Unité ${u.n ?? "Noël"} · leçon ${rang} sur ${u.lecons.length}</span></header>`;

  if (!pos.faites.has(l.id)) {
    return {
      onglet,
      html: `<main class="colonne lecon-page">${retour}
          <h1>${esc(l.titre)}</h1>
          <p class="sous">Cette leçon s'ouvre après ta séance avec le prof : il l'écrit dans ton suivi, et elle apparaît ici.</p>
        </main>${barreOnglets(onglet)}`,
    };
  }

  const date = pos.dateFaite[l.id];
  const mots = motsParLecon[l.id] || [];
  const ex = EXERCICES[l.id];
  const nbPhrases = ex ? ex.ecrire.length + ex.dire.length : 0;
  const detail = ex ? `${nbPhrases} phrases et ${mots.length} cartes, environ ${Math.round(nbPhrases * 0.6 + mots.length * 0.25)} min`
    : `les cartes des ${mots.length} mots`;
  const cours = COURS[l.id];
  const courtes = `<ul class="gram">${lignesDe(l.id).map(x => `<li>${md(texteDansLaLecon(x))}</li>`).join("")}</ul>`;
  const leCours = !cours ? `<section aria-labelledby="t-gram"><h2 id="t-gram">La grammaire</h2>${courtes}</section>`
    : `<section class="cours" aria-labelledby="t-cours"><h2 id="t-cours">Le cours</h2>${serie
      ? `${courtes}<details class="co-plier"><summary>Voir tout le cours ${ICONES.chevron}</summary><div class="cours">${htmlCours(cours)}</div></details>`
      : htmlCours(cours)}</section>`;
  return {
    // Ouverte depuis une série : pas de barre du bas, la seule sortie est « Reprendre… » (ou le retour d'Android).
    onglet: serie ? null : onglet,
    html: `<main class="colonne lecon-page">
        ${retour}
        <div>
          <h1>${esc(l.titre)}</h1>
          <p class="sous">${id(l.id)}${date ? ` · faite le ${esc(dateLongue(date))}` : ""}</p>
        </div>
        <div class="cle avec-son">${bouton(l.phrase, "grand")}<p><span>La phrase clé</span>${md(l.phrase)}</p></div>
        ${serie ? "" : `<a class="primaire" href="#/pratique/${l.id}">Phrases et mots de la leçon<small>${detail}</small></a>`}
        ${serie ? "" : blocLecon(ctx, l.id)}
        ${leCours}
        ${serie || !LECONS_NOMBRES.includes(l.id) ? "" : `<a class="secondaire" href="#/jeux/nombres">S'entraîner aux nombres</a>`}
        <section aria-labelledby="t-mots">
          <h2 id="t-mots">Les ${mots.length} mots</h2>
          ${serie ? "" : `<p class="sous">Chaque mot a ses cartes : 1 le mot et 2 la phrase à trou arrivent toutes seules ; touche « + » pour ajouter une phrase à écrire.</p>`}
          <ul class="mots">${mots.map(m => `<li class="mot">
              ${bouton(m.ex ? `${m.es}. ${m.ex}` : m.es)}
              <div class="txt"><b lang="es">${esc(m.es)}</b><span class="fr">${esc(m.fr)}</span>${m.ex ? `<span class="ex" lang="es">${esc(m.ex)}</span>` : ""}${serie ? "" : htmlCartes(ctx, m)}</div>
            </li>`).join("")}</ul>
        </section>
        ${l.soir ? `<p class="note-soir">Ce soir avec Blanca : ${esc(l.soir)}</p>` : ""}
      </main>${serie ? "" : barreOnglets(onglet)}`,
  };
}
