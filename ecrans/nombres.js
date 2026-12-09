// « Los números » dans la Feria (chantier 33, maquette .impeccable/mocks/nombres/index.html, validée le 5 déc.).
//   #/jeux/nombres          l'accueil : Mezcla, Escribe en letras ou Escucha ; les niveaux (ouverts quand leur leçon est faite)
//   #/jeux/nombres/partie   la série : 20 questions ; « Escribe en letras » (67 → sesenta y siete) ou « Escucha » (la voix dit
//                           le nombre, le prix, le numéro ou la date ; on tape les chiffres)
//   #/jeux/nombres/fin      le score, les erreurs avec la bonne forme, le suivi par piège sur les 5 dernières séries
// Pas de record, pas de trophée, pas d'ampoule : c'est un entraînement. Les séries vont dans jeux().nombres (la sauvegarde).
// Le moteur (lettres, niveaux, série, correction, suivi) est dans nombres.js.

import { esc, ICONES } from "../ui.js?v=109";
import { etatJeux, garderJeux } from "../progression.js?v=109";
import { dire, taire } from "../voix.js?v=109";
import * as J from "../jeux.js?v=109";
import * as N from "../nombres.js?v=109";

const $ = (s, r = document) => r.querySelector(s);
const jeux = () => ({ ...J.JEUX_VIDE(), ...etatJeux() });
const etatN = () => jeux().nombres || {};
const garderN = champs => garderJeux({ ...jeux(), nombres: { ...etatN(), ...champs } });
// Les règles : du texte avec *…* en italique.
const md = t => esc(t).replace(/\*([^*]+)\*/g, "<i>$1</i>");

const MODES = [
  { id: "mezcla", nom: "Mezcla", quoi: "Moitié à lire, moitié à écouter", pic: "⇄" },
  { id: "ecrire", nom: "Escribe en letras", quoi: "Je vois 67, j'écris sesenta y siete", pic: "67" },
  { id: "ecoute", nom: "Escucha", quoi: "J'entends, j'écris les chiffres", pic: "♪" },
];
const ouverts = ctx => N.NIVEAUX.filter(n => N.niveauOuvert(n, ctx.pos.faites));
// Le niveau choisi (s'il est ouvert), sinon le premier ouvert.
function choisi(ctx) {
  const o = ouverts(ctx);
  return o.find(n => n.n === etatN().niveau) || o[0] || null;
}
const modeChoisi = () => MODES.find(m => m.id === etatN().mode)?.id || "mezcla";

let P = null, derniere = null, minuteurs = [];
const plusTard = (f, ms) => minuteurs.push(setTimeout(f, ms));
function arreter() { minuteurs.forEach(clearTimeout); minuteurs = []; P = null; taire(); }

// ——— les petits sons (coupés avec le bouton muet de la Feria) ; la voix des questions, elle, parle toujours ———
let audio = null;
function note(freq, debut = 0, duree = .2, volume = .07, type = "sine") {
  if (jeux().muet) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    const t = audio.currentTime + .02 + debut, o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + duree);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + duree + .05);
  } catch { /* le son est un bonus */ }
}
const bien = () => { note(660, 0, .12, .06, "triangle"); note(880, .09, .16, .06, "triangle"); };
const pas = () => note(220, 0, .22, .06);
const vibrer = ms => { try { navigator.vibrate?.(ms); } catch { /* rien */ } };

// ——— le bandeau de la salle, sous la Misión ———
export function standNombres(ctx) {
  const niv = choisi(ctx);
  if (!niv) return `<div class="s-jour nombres attend"><span class="m-pic n-pic">67</span><div><small>Los números</small><b>Nivel 1 · ${esc(N.niveau(1).court)}</b><span>S'ouvre après ${esc(N.niveau(1).lecon)}</span></div></div>`;
  const d = N.derniereSerie(etatN(), niv.n);
  return `<a class="s-jour nombres" href="#/jeux/nombres"><span class="m-pic n-pic">67</span><div><small>Los números</small><b>Nivel ${niv.n} · ${esc(niv.court)}</b>
    <span>Écoute et écris · ${d ? `la dernière : ${d.ok}/${d.sur}` : "20 preguntas"}</span></div><em>Empezar</em></a>`;
}

// ——— l'accueil ———
function vueAccueil(ctx) {
  const niv = choisi(ctx), mode = modeChoisi();
  const modes = MODES.map(m => `<button class="n-mode" data-n="mode" data-v="${m.id}" aria-pressed="${m.id === mode}">
      <span class="n-pic ${m.id}">${m.pic}</span><span><b lang="es">${m.nom}</b><small>${m.quoi}</small></span></button>`).join("");
  const niveaux = N.NIVEAUX.map(x => {
    const ouvert = N.niveauOuvert(x, ctx.pos.faites);
    const sous = ouvert ? x.sous : x.lecon ? `S'ouvre après ${x.lecon}` : x.sous;
    return `<li><button data-n="niveau" data-v="${x.n}" aria-pressed="${niv?.n === x.n}" ${ouvert ? "" : "disabled"}><i></i>
      <span><b lang="es">${x.n} · ${esc(x.nom)}</b><small>${esc(sous)}</small></span></button></li>`;
  }).join("");
  return {
    onglet: null,
    html: `<div class="feria f-pret n-accueil">
        <div class="f-tete"><a class="f-rond" href="#/jeux" aria-label="Retour à la Feria">${ICONES.retour}</a><h1 lang="es">Los números</h1></div>
        <div class="n-modes">${modes}</div>
        <div><h2 lang="es">Niveles</h2><ul class="n-niveaux">${niveaux}</ul></div>
        <div class="c-bas">${niv ? `<a class="f-btn gros" href="#/jeux/nombres/partie" lang="es">¡Vamos! · 20 preguntas</a>`
          : `<small>Le niveau 1 s'ouvre après ta leçon ${esc(N.niveau(1).lecon)}.</small>`}</div>
      </div>`,
    apres: brancher,
  };
}

// ——— la série ———
const CONSIGNES = {
  ecrire: { nombre: "Escribe en letras", un: "Escribe en letras", annee: "Escribe el año en letras", date: "Escribe la fecha en letras" },
  ecoute: { nombre: "Escucha", prix: "Escucha el precio", tel: "Escucha el número de teléfono", annee: "Escucha el año", date: "Escucha la fecha" },
};
const AIDES = { prix: "12,50", tel: "6.. .. .. ..", date: "jour mois (année)", annee: "l'année", nombre: "le nombre" };
const REVIENT = { "6070": "Un autre nombre en 60 ou 70", veinte: "Le 20", veinti: "Un autre nombre de 21 à 29", y: "Un autre nombre de 31 à 99",
  un: "Une autre question avec un nom", prix: "Un autre prix", tel: "Un autre numéro", a2000: "Une autre année", a1900: "Une autre année",
  mois: "Une autre date", date: "Une autre date" };

function vuePartie(ctx) {
  const niv = choisi(ctx);
  if (!niv) return vueAccueil(ctx);
  return {
    onglet: null,
    html: `<div class="feria n-partie ecrire-q">
        <div class="m-hud"><a class="f-rond" href="#/jeux/nombres" data-arriere aria-label="Arrêter">${ICONES.fermer}</a>
          <span class="n-piste"><i></i></span><span class="n-compte">1 / ${N.NB_QUESTIONS}</span></div>
        <div class="n-zone"><p class="n-consigne" lang="es"></p><div class="n-carte"></div><div class="n-verdict" aria-live="polite"></div></div>
        <form class="n-saisie" data-n="form">
          <div class="n-champ"><input id="n-in" lang="es" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><span class="n-suffixe"></span></div>
          <button class="f-btn" type="submit" lang="es">Comprobar</button>
        </form>
      </div>`,
    apres: () => {
      brancher();
      P = { ctx, niv: niv.n, mode: modeChoisi(), qs: N.serie({ niveau: niv.n, mode: modeChoisi(), etat: etatN() }), i: 0, res: [], rates: [], attend: false };
      poser();
    },
  };
}

const SON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h4l5 4.5v-14L8 9.5zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
const ENCORE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>';
const direQuestion = (lent = false) => { const q = P?.qs[P.i]; if (q) dire(q.dire, { lent }); };

function poser() {
  const p = P, q = p?.qs[p.i];
  if (!q) return;
  p.attend = false;
  $(".n-compte").textContent = `${p.i + 1} / ${p.qs.length}`;
  $(".n-piste i").style.width = `${(p.i / p.qs.length) * 100}%`;
  $(".n-consigne").textContent = CONSIGNES[q.type][q.sorte];
  $(".n-carte").innerHTML = q.type === "ecrire"
    ? `<span class="n-nombre${q.montre.length > 6 ? " long" : ""}">${esc(q.montre)}</span>`
    : `<button class="n-gros-son" data-n="ecouter" aria-label="Écouter">${SON}</button>
       <div class="n-petits"><button data-n="ecouter" lang="es">${ENCORE}Otra vez</button><button data-n="lent" lang="es">🐢 Más despacio</button></div>`;
  $(".n-verdict").innerHTML = "";
  const form = $(".n-saisie"), input = $("#n-in");
  form.classList.remove("suite");
  input.disabled = false;
  input.className = "";
  input.value = "";
  input.inputMode = q.type === "ecrire" ? "text" : q.sorte === "prix" ? "decimal" : "numeric";
  input.placeholder = q.type === "ecrire" ? "en letras…" : AIDES[q.sorte];
  $(".n-suffixe").textContent = q.suffixe || "";
  $("button", form).textContent = "Comprobar";
  $("button", form).classList.remove("gros");
  input.focus({ preventScroll: true });
  if (q.type === "ecoute") plusTard(() => direQuestion(), 250);
}

function comprobar() {
  const p = P;
  if (!p) return;
  if (p.attend) return seguir();
  const q = p.qs[p.i], input = $("#n-in");
  const r = N.corriger(q, input.value);
  if (!r) return input.focus();
  p.attend = true;
  p.res.push({ q, juste: r.juste });
  const tape = input.value.trim();
  const chiffres = q.type === "ecoute" ? `<span class="n-chiffres">${esc(q.montre)}</span> · ` : "";
  if (r.juste) {
    bien(); vibrer(10);
    input.classList.add("ok");
    const note = [r.accent ? `Attention à l'accent : <i lang="es">${esc(r.attendu)}</i>.` : "", q.sorte === "un" ? md(N.PIEGES.un.regle) : ""].filter(Boolean).join(" ");
    $(".n-verdict").innerHTML = `<div class="n-bien"><b lang="es">¡Muy bien!</b><span lang="es">${chiffres}${esc(q.type === "ecoute" ? q.lettres : r.attendu)}</span>${note ? `<small>${note}</small>` : ""}</div>`;
    // On passe tout seul (le clavier reste ouvert) ; plus longtemps s'il y a quelque chose à lire.
    plusTard(seguir, note ? 2200 : 1100);
    return;
  }
  pas(); vibrer([30, 40, 30]);
  input.blur(); input.disabled = true; input.classList.add("ko");
  const k = N.faireRevenir(p.qs, p.i);
  p.rates.push({ q, tape, attendu: r.attendu });
  const bonne = r.marques ? r.marques.map(m => m.diff ? `<u>${esc(m.t)}</u>` : esc(m.t)).join("") : esc(r.attendu);
  $(".n-verdict").innerHTML = `<div class="n-casi">
      <b lang="es">Casi</b>
      <p class="n-bonne" lang="es"><span>${chiffres}${bonne}</span><button class="n-son" data-n="redire" aria-label="Réécouter">${SON}</button></p>
      <p class="n-ta">Tu as écrit : <s lang="es">${esc(tape)}</s></p>
      ${r.regle ? `<p class="n-regle"><span aria-hidden="true">!</span><span>${md(r.regle)}</span></p>` : ""}
      ${k >= 0 ? `<p class="n-revient">↻ ${REVIENT[q.piege] || "Une autre question"} reviendra plus tard.</p>` : ""}
    </div>`;
  $(".n-saisie").classList.add("suite");
  const b = $(".n-saisie button");
  b.textContent = p.i + 1 >= p.qs.length ? "Ver el resultado" : "Seguir";
  b.classList.add("gros");
  // La bonne forme, dite : lentement à l'écoute (une fois), normalement à l'écrit (sauf son coupé).
  p.redire = q.type === "ecoute" ? q.dire : r.attendu;
  if (q.type === "ecoute") dire(q.dire, { lent: true });
  else if (!jeux().muet) dire(r.attendu);
}

function seguir() {
  const p = P;
  if (!p || !p.attend) return;
  minuteurs.forEach(clearTimeout); minuteurs = [];
  p.i++;
  if (p.i >= p.qs.length) return finir();
  poser();
}

// ——— la fin ———
function finir() {
  const p = P;
  const ok = p.res.filter(r => r.juste).length, sur = p.res.length;
  garderN({ series: N.apresSerie(etatN(), { niv: p.niv, mode: p.mode, le: p.ctx.jour, res: p.res }).series });
  derniere = { ok, sur, rates: p.rates, niv: p.niv };
  arreter();
  location.replace("#/jeux/nombres/fin");
}
function vueFin() {
  const g = derniere;
  const titre = g.ok === g.sur ? "¡Perfecto!" : g.ok >= 16 ? "¡Muy bien, Kevin!" : g.ok >= 12 ? "¡Bien!" : "La próxima, mejor.";
  const rates = g.rates.length ? `<div class="f-rates n-rates"><h2>À retenir</h2><ul>${g.rates.map(r =>
    `<li><span class="n-q">${r.q.type === "ecoute" ? "♪" : esc(r.q.montre)}</span><div><b lang="es">${r.q.type === "ecoute" ? `${esc(r.q.montre)} · ` : ""}${esc(r.attendu)}</b><s lang="es">${esc(r.tape)}</s></div>
      <button data-dire="${esc(r.q.type === "ecoute" ? r.q.dire : r.attendu)}" aria-label="Écouter" aria-pressed="false">${ICONES.play}</button></li>`).join("")}</ul></div>` : "";
  const lignes = N.suivi(etatN(), g.niv);
  const suivi = lignes.length ? `<div class="n-suivi"><h2>Mes pièges · 5 dernières séries</h2><ul>${lignes.map(l => `<li>
      <span class="n-nom">${esc(l.nom)}${l.sous ? `<small lang="es">${esc(l.sous)}</small>` : ""}</span>
      <span class="n-barres" aria-label="${l.barres.map(b => `${b[0]} sur ${b[1]}`).join(", ")}">${l.barres.map((b, i) =>
        `<i class="${i === l.barres.length - 1 && b[0] < b[1] ? "rate" : ""}"><b style="height:${Math.round((b[0] / b[1]) * 100)}%"></b></i>`).join("")}</span>
      <span class="n-tx">${l.acquis ? `<span class="n-acquis">acquis</span>` : `${l.ok}/${l.sur}`}</span></li>`).join("")}</ul></div>` : "";
  return {
    onglet: null,
    html: `<div class="feria f-fin n-fin"><div class="f-corps">
        <div class="c-total"><b>${g.ok}/${g.sur}</b><span lang="es">${titre}<br><small>Nivel ${g.niv} · ${esc(N.niveau(g.niv).nom)}</small></span></div>
        ${rates}${suivi}
      </div><div class="f-bas"><a class="f-btn gros" href="#/jeux/nombres/partie" data-remplace lang="es">Otra serie</a><a class="f-retour" href="#/jeux" data-remplace>Retour à la Feria</a></div></div>`,
    apres: () => { brancher(); if (g.ok >= 16 && !matchMedia("(prefers-reduced-motion: reduce)").matches) [0, 4, 7].forEach((k, i) => note(523.25 * Math.pow(2, k / 12), i * .12, .45, .07)); },
  };
}

// ——— les touchers ———
function brancher() {
  document.querySelector('meta[name="theme-color"]').content = "#F7B91C";
  const racine = $(".feria");
  racine?.addEventListener("click", e => {
    const b = e.target.closest("[data-n]");
    if (!b || b.tagName === "FORM") return;
    const quoi = b.dataset.n;
    if (quoi === "ecouter") { direQuestion(); $("#n-in")?.focus({ preventScroll: true }); return; }
    if (quoi === "lent") { direQuestion(true); $("#n-in")?.focus({ preventScroll: true }); return; }
    if (quoi === "redire") { if (P?.redire) dire(P.redire, { lent: P.qs[P.i]?.type === "ecoute" }); return; }
    if (quoi === "mode" || quoi === "niveau") {
      garderN(quoi === "mode" ? { mode: b.dataset.v } : { niveau: Number(b.dataset.v) });
      racine.querySelectorAll(`[data-n="${quoi}"]`).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    }
  });
  // « Entrée » sur le clavier : Comprobar, puis Seguir.
  racine?.addEventListener("submit", e => { e.preventDefault(); comprobar(); });
}

export function ecranNombres(ctx, etape) {
  arreter();
  if (etape === "partie") return vuePartie(ctx);
  if (etape === "fin" && derniere) return vueFin();
  return vueAccueil(ctx);
}
