// « Los seis » (#/verbes/seis, maquette .impeccable/mocks/vosotros, validée le 11 déc.) : le tableau entier.
// 6 verbes (2 en -ar, 2 en -er, 2 en -ir, choisis par tirerSeis dans verbes.js) ; pour chacun, j'écris les 6 formes
// dans l'ordre, au présent. Ce qui coince, c'est l'enchaînement : él → nosotros → vosotros → ellos.
// Après chaque verbe : chaque ligne juste ou fausse, la règle ; à la fin : le score sur 36 et la grille personnes × groupes.
// Les verbes ratés reviennent en premier à la série suivante (noterSeis). Rien ne touche à la révision des mots.

import { esc, md, ICONES } from "../ui.js?v=111";
import { corriger } from "../corriger.js?v=111";
import { PERSONNES, sixFormes, regleVerbe } from "../controles.js?v=111";
import { mesVerbes, tirerSeis, groupeDe, sensDe } from "../verbes.js?v=111";
import { fichesSeis, noterSeis } from "../progression.js?v=111";
import { vibrer, son } from "../retours.js?v=111";

const RETOUR = "#/dico/verbes";
const FINS = { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] };
let s = null;

function nouvelleSerie(ctx) {
  const verbes = tirerSeis(mesVerbes(ctx), fichesSeis()).map(x => ({ ...x, g: groupeDe(x), formes: sixFormes(x.v, x.d, "present") }));
  s = { verbes, i: 0, phase: "question", saisies: [], resultats: [], fini: false };
}

const barre = () => `<header class="barre-ex">
    <a class="quitter" href="${RETOUR}" data-remplace>${ICONES.fermer}Quitter</a>
    <span class="piste" role="progressbar" aria-valuemin="0" aria-valuemax="${s.verbes.length}" aria-valuenow="${s.i}"><i style="width:${(s.i / s.verbes.length) * 100}%"></i></span>
    <span class="compte">${s.i + 1} / ${s.verbes.length}</span>
  </header>`;
const sorte = t => `<p class="sorte"><i aria-hidden="true"></i>${t}</p>`;
const tete = x => `<p class="q-verbe" lang="es">${esc(x.v)}</p>${sensDe(x) ? `<p class="q-sens">${esc(sensDe(x).replace(/^[^=]*= /, ""))}</p>` : ""}`;

// La terminaison surlignée, quand la forme garde le radical de l'infinitif (viv + ís) ; sinon la forme entière en gras.
function surligne(x, f) {
  const radical = x.v.slice(0, -2);
  return f.startsWith(radical) && f.length > radical.length ? `${esc(radical)}<mark>${esc(f.slice(radical.length))}</mark>` : esc(f);
}
// Une forme fausse qui est la bonne terminaison d'un autre groupe : « vivéis » → c'est celle des verbes en -er.
function autreGroupe(x, p, saisie) {
  const radical = x.v.slice(0, -2), t = saisie.toLowerCase();
  const g = Object.keys(FINS).find(g => g !== x.g && FINS[g][p] !== FINS[x.g][p] && t === radical + FINS[g][p]);
  return g ? ` (c'est la terminaison des verbes en -${g})` : "";
}
// La règle de chaque personne ratée (une ligne chacune) : pour un verbe régulier ou qui change de voyelle, la terminaison
// de son groupe ; pour un irrégulier, ses 6 formes (la règle du livre).
const POURQUOI = g => [
  `Avec <b>yo</b> : -o, pour les trois groupes.`,
  `Avec <b>tú</b> : -ar → -as ; -er et -ir → -es.`,
  `Avec <b>él, ella</b> : -ar → -a ; -er et -ir → -e.`,
  `Avec <b>nosotros</b>, la voyelle de l'infinitif revient : ${g === "ar" ? "-amos" : g === "er" ? "-emos" : "-imos"}.`,
  `Avec <b>vosotros</b>, la voyelle de l'infinitif revient : -ar → -áis, -er → -éis, -ir → -ís.`,
  `Avec <b>ellos</b> : -ar → -an ; -er et -ir → -en.`,
];
function regle(x, lignes) {
  const rates = lignes.map((l, p) => l.ok ? -1 : p).filter(p => p >= 0);
  if (!rates.length) return "";
  if (x.irr) return `<p class="explication">${md(regleVerbe(x.v, x.d, "present"))}</p>`;
  const voyelle = x.d && rates.some(p => p !== 3 && p !== 4) ? ` <i lang="es">${esc(x.v)}</i> change aussi sa voyelle, sauf avec nosotros et vosotros.` : "";
  return rates.map((p, k) => `<p class="explication">${POURQUOI(x.g)[p]} <span lang="es">${esc(x.v)} → ${surligne(x, x.formes[p])}</span>.${k === rates.length - 1 ? voyelle : ""}</p>`).join("");
}

function vueQuestion() {
  const x = s.verbes[s.i], avant = s.verbes[s.i - 1];
  return `${barre()}${sorte("Los seis · présent")}
    ${avant ? `<p class="rappel-seis">Juste avant : <b lang="es">${esc(avant.v)} → ${avant.formes.slice(3).map(esc).join(", ")}</b></p>` : ""}
    ${tete(x)}
    <form class="tableau" data-s-form>
      <div class="grille">${PERSONNES.map((per, i) => `<label for="seis${i}">${per}</label>
        <input id="seis${i}" data-seis lang="es" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
          enterkeyhint="${i < 5 ? "next" : "done"}" value="${esc(s.saisies[i] || "")}">`).join("")}</div>
      <button class="primaire" type="submit">Vérifier</button>
    </form>`;
}

function vueReponse() {
  const r = s.resultats[s.i], x = r.x;
  const n = r.lignes.filter(l => l.ok).length;
  const lignes = r.lignes.map((l, p) => `<dt>${PERSONNES[p]}</dt><dd lang="es" class="${l.ok ? "ok" : "ko"}">${l.ok
    ? `${surligne(x, x.formes[p])}${l.accents ? ` <small>(accent)</small>` : ""}`
    : `${l.saisie ? `<s>${esc(l.saisie)}</s> ` : ""}<b>${surligne(x, x.formes[p])}</b>${l.saisie ? `<small>${autreGroupe(x, p, l.saisie)}</small>` : ""}`}</dd>`).join("");
  return `${barre()}${sorte(`<span lang="es">${esc(x.v)}</span> · présent`)}
    <div class="verdict ${n === 6 ? "ok" : "ko"}" role="status">
      <b>${n === 6 ? "Tout juste" : `${n} sur 6`}</b>
      <dl class="formes-tableau">${lignes}</dl>
      ${regle(x, r.lignes)}
    </div>
    <div class="espace"></div>
    <button class="primaire" data-s="suivant">${s.i + 1 < s.verbes.length ? "Verbe suivant" : "Voir la fin"}</button>`;
}

function vueFin() {
  const total = s.resultats.reduce((a, r) => a + r.lignes.filter(l => l.ok).length, 0);
  const cases = PERSONNES.map((_, p) => ["ar", "er", "ir"].map(g => {
    const ls = s.resultats.filter(r => r.x.g === g).map(r => r.lignes[p]);
    const ok = ls.filter(l => l.ok).length;
    return ls.length ? `<span class="c${ok === ls.length ? "" : ok ? " mi" : " ko"}">${ok}/${ls.length}</span>` : `<span class="c vide">–</span>`;
  }).join(""));
  const rates = s.resultats.flatMap(r => r.lignes.map((l, p) => l.ok ? "" : `<li><i lang="es">${esc(r.x.v)}</i> · ${PERSONNES[p]} → <b lang="es">${esc(r.x.formes[p])}</b>${l.saisie ? ` <small>(<s lang="es">${esc(l.saisie)}</s>)</small>` : ""}</li>`)).join("");
  return `<div class="fin">
      <h1>${total} / ${s.verbes.length * 6}</h1>
      <p class="sous">Los seis · ${s.verbes.length} verbes au présent${total === s.verbes.length * 6 ? " · ¡Perfecto!" : ""}</p>
      <section aria-labelledby="t-grille"><h2 id="t-grille">Ta grille</h2>
        <div class="grille-seis"><span></span><span class="h">-ar</span><span class="h">-er</span><span class="h">-ir</span>
          ${PERSONNES.map((per, p) => `<span class="p">${per}</span>${cases[p]}`).join("")}</div></section>
      ${rates ? `<section aria-labelledby="t-retenir"><h2 id="t-retenir">À retenir</h2><ul class="a-retenir">${rates}</ul>
        <p class="sous">Les verbes ratés reviennent en premier à la prochaine série.</p></section>` : ""}
    </div>
    <div class="espace"></div>
    <button class="secondaire" data-s="encore">Une autre série</button>
    <a class="primaire" href="${RETOUR}" data-remplace>Retour aux verbes</a>`;
}

// #/verbes/seis
export function ecranSeis(ctx) {
  if (!s || s.fini) nouvelleSerie(ctx);
  if (s.verbes.length < 3) {
    s = null;
    return { onglet: null, html: `<main class="colonne vide"><h1>Pas encore assez de verbes</h1><p class="sous">Il en faut au moins 3 dans « Tous mes verbes ».</p><a class="lien" href="${RETOUR}">Revenir</a></main>` };
  }
  if (s.i >= s.verbes.length) {
    if (!s.fini) {
      s.fini = true;
      son("fin");
      noterSeis(Object.fromEntries(s.resultats.map(r => [r.x.v, r.lignes.every(l => l.ok)])), ctx.jour);
    }
    return { onglet: null, html: `<main class="colonne exo verbes-exo">${vueFin()}</main>` };
  }
  const question = s.phase === "question";
  return {
    onglet: null,
    html: `<main class="colonne exo verbes-exo seis-exo${question ? " ecrire-q tableau-q" : ""}">${question ? vueQuestion() : vueReponse()}</main>`,
    apres: () => {
      if (!question) return;
      // « Entrée » (Suivant sur le clavier) passe à la personne suivante ; à la dernière, elle vérifie.
      const champs = [...document.querySelectorAll("[data-seis]")];
      champs.forEach((c, i) => c.addEventListener("keydown", e => {
        if (e.key === "Enter" && i < champs.length - 1) { e.preventDefault(); champs[i + 1].focus(); }
      }));
      const i = s.i;
      setTimeout(() => { if (s?.i === i && s.phase === "question") champs[0]?.focus({ preventScroll: true }); }, 400);
    },
  };
}

// « Vérifier ». Renvoie true si l'écran doit être redessiné.
export function verifierSeis() {
  if (!s || s.phase !== "question") return false;
  const x = s.verbes[s.i];
  s.saisies = [...document.querySelectorAll("[data-seis]")].map(c => c.value.trim());
  const lignes = x.formes.map((f, p) => {
    const saisie = s.saisies[p] || "";
    const r = saisie ? corriger(saisie, [f]) : { niveau: "faux" };
    return { saisie, ok: r.niveau === "juste" || r.niveau === "accents", accents: r.niveau === "accents" };
  });
  s.resultats[s.i] = { x, lignes };
  s.phase = "reponse";
  const ok = lignes.every(l => l.ok);
  vibrer(ok ? 12 : [8, 60, 8]); son(ok ? "juste" : "rate");
  return true;
}

// Les boutons d'ici. Renvoie "suivant", true, false, ou null si ce n'est pas un bouton d'ici.
export function actionSeis(ctx, e) {
  const b = e.target.closest("[data-s]");
  if (!b || !s) return null;
  if (b.dataset.s === "suivant") { s.i++; s.phase = "question"; s.saisies = []; return "suivant"; }
  if (b.dataset.s === "encore") { nouvelleSerie(ctx); return "suivant"; }
  return false;
}
