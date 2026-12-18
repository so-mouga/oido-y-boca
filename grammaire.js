// « Pratiquer la grammaire » (chantier 34, maquette .impeccable/mocks/pratiquer-grammaire, validée le 18 déc. 2026) : la logique, sans écran.
// - le tirage d'une série : 6 phrases écrites (une par personne, ou par groupe, ou par forme) + 2 à l'écoute ;
// - les phrases fabriquées pour les nombres, l'heure et les dates (pas de réserve écrite à la main) ;
// - l'état d'une leçon : ⚪ gris, 🟡 jaune, 🔵 bleu, 🟢 vert.
// Les réserves (les phrases écrites à la main) sont dans grammaire-reserves.js ; l'écran dans ecrans/grammaire.js ;
// ce que le téléphone garde dans progression.js (fichesGrammaire, noterGrammaire).
//
// Règles décidées avec Kevin et le prof le 18 déc. :
// - l'état se calcule sur les 6 phrases écrites seulement (80 % = 5 sur 6) ; l'écoute a son score à part et ne change jamais l'état ;
// - 🔵 : 80 % ou plus une fois ; 🟢 : 80 % ou plus deux fois, à 3 jours d'écart au moins (depuis le dernier raté) ;
//   un 🟢 sans pratique depuis 30 jours redevient 🔵 ;
// - 🟡 : la dernière série sous 80 %, ou une alerte du prof (« Grammaire non validée » dans Suivi, ou « (U3-L3, à suivre) »
//   dans le carnet) tant qu'aucune série à 80 % ou plus n'a été faite depuis. Le prof peut faire descendre, jamais monter ;
// - le tirage : les phrases ratées d'abord, puis celles vues il y a le plus longtemps.

import { conjuguer, explicationConjugaison, PERSONNES } from "./controles.js?v=124";
import { enLettres, MOIS } from "./nombres.js?v=124";
import { rangPlan, debutUnite } from "./position.js?v=124";

export const SEUIL = 0.8;
export const ECART_ACQUISE = 3;   // jours entre deux séries réussies pour « Acquise »
export const OUBLI = 30;          // jours sans pratique avant qu'une leçon acquise redevienne « En bonne voie »
export const NB_ECRIT = 6, NB_ECOUTE = 2;

export const ETATS = {
  gris: { nom: "Pas encore", long: "Pas encore pratiquée" },
  jaune: { nom: "À travailler", long: "À travailler" },
  bleu: { nom: "En bonne voie", long: "En bonne voie" },
  vert: { nom: "Acquise", long: "Acquise" },
};

const jours = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);
export const plusJours = (iso, n) => {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const ilYA = (le, jour) => {
  const n = jours(le, jour);
  return n <= 0 ? "aujourd'hui" : n === 1 ? "hier" : `il y a ${n} j`;
};
const reussie = s => s.sur > 0 && s.ok / s.sur >= SEUIL - 1e-9;

// ——— l'état d'une leçon ———
// fiche : { series: [{ le, ok, sur, ecoute? }] } ; alertes : [{ date, texte }] (les alertes du prof sur cette leçon).
// Renvoie { etat, raison, le (la dernière série), viser (la date à partir de laquelle refaire pour viser « Acquise ») }.
export function etatGrammaire(fiche, jour, alertes = []) {
  const series = [...(fiche?.series || [])].sort((a, b) => a.le.localeCompare(b.le));
  const derniere = series.at(-1);
  const le = derniere?.le || "";
  // Une alerte du prof compte tant qu'aucune série réussie n'a été faite le jour même ou après.
  const alerte = alertes.filter(a => !series.some(s => reussie(s) && s.le >= a.date)).sort((a, b) => b.date.localeCompare(a.date))[0];
  if (alerte) return { etat: "jaune", raison: alerte.texte, le };
  if (!derniere) return { etat: "gris", raison: "", le };
  if (!reussie(derniere)) return { etat: "jaune", raison: "", le };
  // Les séries réussies depuis le dernier raté (et depuis la dernière alerte levée : elle a déjà été dépassée par une réussite).
  const iRate = series.findLastIndex(s => !reussie(s));
  const bonnes = series.slice(iRate + 1);
  const premiere = bonnes[0].le;
  const acquise = bonnes.some(s => jours(premiere, s.le) >= ECART_ACQUISE);
  if (acquise) {
    if (jour && jours(le, jour) > OUBLI) return { etat: "bleu", raison: "Pas pratiquée depuis plus de 30 jours.", le, viser: jour };
    return { etat: "vert", raison: "", le };
  }
  return { etat: "bleu", raison: "", le, viser: plusJours(premiere, ECART_ACQUISE) };
}

// ——— les alertes du prof ———
const NON_VALIDEE = /^\s*grammaire\s+non\s+valid[ée]e/i;
const VALIDEE = /^\s*grammaire\s+valid[ée]e/i;
// Suivi : pour chaque leçon, le dernier verdict de grammaire (« Grammaire validée » ou « non validée » au début de la remarque)
// d'une ligne leçon ou consolidation. Renvoie { "U2-L5": "2026-12-11" } pour les leçons dont le dernier verdict est « non validée ».
export function nonValidees(suivi = []) {
  const dernier = {};
  const lignes = suivi.filter(s => (s.type === "leçon" || s.type === "consolidation") && s.lecon && (NON_VALIDEE.test(s.remarque || "") || VALIDEE.test(s.remarque || "")))
    .sort((a, b) => (a.date || "").localeCompare(b.date || "") || (a.rang || 0) - (b.rang || 0));
  for (const s of lignes) dernier[s.lecon] = NON_VALIDEE.test(s.remarque) ? s.date || "" : null;
  return Object.fromEntries(Object.entries(dernier).filter(([, d]) => d !== null));
}
// Le carnet : une règle compte si elle contient le code de la leçon ET « à suivre », n'importe où, dans n'importe quel ordre
// (« (U3-L3, ajouté à ma demande, à suivre) »). Sans code, la ligne est ignorée. Renvoie [{ lecon, cle, bonne }].
const CODE = /\b(U\d+-L\d+|Noël-L\d+)\b/gi;
export function aSuivre(carnet) {
  const r = [];
  for (const e of carnet?.erreurs || []) {
    const regle = e.regle || "";
    if (!/à\s+suivre|a\s+suivre/i.test(regle)) continue;
    const codes = [...new Set([...regle.matchAll(CODE)].map(m => m[1].toUpperCase().replace("NOËL", "Noël")))];
    for (const lecon of codes) r.push({ lecon, cle: `${lecon}|${e.cle}`, bonne: e.bonne });
  }
  return r;
}

// ——— le tirage ———
// La priorité d'une phrase (ou d'une forme) : ratée d'abord, puis jamais vue, puis vue il y a le plus longtemps ; le hasard départage.
const priorite = (f, h) => [f?.rate ? 0 : 1, f?.le || "", h()];
const avant = (a, b) => a[0] - b[0] || a[1].localeCompare(b[1]) || a[2] - b[2];
function trier(liste, fiche, h) {
  return liste.map(x => ({ x, k: priorite(fiche(x), h) })).sort((a, b) => avant(a.k, b.k)).map(o => o.x);
}
function melanger(t, h) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
export const cleDe = ph => ph.cle || ph.fr;

// La réponse d'une phrase : la forme conjuguée (v, p, d), sinon es[0].
export const reponses = ph => ph.es || (ph.v ? [conjuguer(ph.v, ph.p, ph.d, ph.t)] : [ph.bonne || ""]);
// À l'écoute d'une phrase fabriquée, « bonne » est ce qu'il fallait écrire en chiffres (« 10:45 », « 19/06 »).

// Une série : { ecrit: [6 questions], ecoute: [2 questions] }.
// fiches : { phrases: { cle: { le, rate } }, formes: { nom: { le, rate } } } (progression.js).
export function tirer(reserve, fiches = {}, h = Math.random) {
  const fP = x => (fiches.phrases || {})[cleDe(x)];
  const phrases = (reserve.phrases || []).map(ph => ({ ...ph, cle: cleDe(ph) }));
  const pris = new Set();
  const prendre = ph => { pris.add(ph.cle); return ph; };
  let ecrit = [];
  if (reserve.sorte === "formes") {
    // Les formes qui ont attendu le plus longtemps (ou ratées) d'abord : tout le tableau passe en quelques séries.
    const formes = reserve.gen ? GENERATEURS[reserve.gen].formes : [...new Set(phrases.map(ph => ph.f))];
    const choisies = trier(formes, f => (fiches.formes || {})[f], h).slice(0, NB_ECRIT);
    ecrit = choisies.map(f => reserve.gen ? GENERATEURS[reserve.gen].faire(f, "ecrire", h)
      : prendre(trier(phrases.filter(ph => ph.f === f && !pris.has(ph.cle)), fP, h)[0])).filter(Boolean);
  } else if (reserve.sorte === "groupes") {
    // Deux points dans la leçon : n phrases de chaque groupe, sur des personnes différentes quand c'est possible.
    const vues = new Set();
    reserve.groupes.forEach((n, g) => {
      const gen = reserve.gens?.[g];
      if (gen) { const faites = new Set(); for (let i = 0; i < n; i++) ecrit.push(GENERATEURS[gen].faire(null, "ecrire", h, faites)); return; }
      const candidats = trier(phrases.filter(ph => (ph.g || 0) === g), fP, h);
      // Un choix (ser ou estar) : autant de réponses de chaque sorte, à une près.
      const choix = {}, max = Math.ceil(n / 2);
      const libre = x => !pris.has(x.cle) && (!x.choix || (choix[x.choix] || 0) < max);
      for (let i = 0; i < n; i++) {
        const ph = candidats.find(x => libre(x) && (x.p == null || !vues.has(x.p))) || candidats.find(libre) || candidats.find(x => !pris.has(x.cle));
        if (!ph) break;
        if (ph.p != null) vues.add(ph.p);
        if (ph.choix) choix[ph.choix] = (choix[ph.choix] || 0) + 1;
        ecrit.push(prendre(ph));
      }
    });
  } else {
    // Une phrase par personne, de yo à ellos ; une personne sans phrase est remplacée par la meilleure qui reste.
    for (let p = 0; p < 6; p++) {
      const ph = trier(phrases.filter(x => x.p === p && !pris.has(x.cle)), fP, h)[0];
      if (ph) ecrit.push(prendre(ph));
    }
    for (const ph of trier(phrases.filter(x => !pris.has(x.cle)), fP, h)) { if (ecrit.length >= NB_ECRIT) break; ecrit.push(prendre(ph)); }
  }
  ecrit = melanger(ecrit, h);
  // L'écoute : 2 phrases de plus (pas déjà à l'écrit) ; pour les leçons fabriquées, 2 questions « écris ce que tu entends ».
  let ecoute;
  if (reserve.gen) {
    const g = GENERATEURS[reserve.gen], dejaEcoute = new Set();
    const formesEcoute = melanger(g.formesEcoute || g.formes, h);
    ecoute = [0, 1].map(i => g.faire(formesEcoute[i % formesEcoute.length], "ecoute", h, dejaEcoute));
  } else {
    ecoute = trier(phrases.filter(x => !pris.has(x.cle) && !x.pasEcoute), fP, h).slice(0, NB_ECOUTE).map(prendre);
  }
  return { ecrit, ecoute };
}

// ——— la correction d'une ligne ———
// Juste (l'accent oublié compte juste : « accents »), avec la règle à afficher quand c'est faux.
const sansAccents = t => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const nu = t => String(t || "").toLowerCase().replace(/[¿?¡!.,;:«»"()…]/g, " ").replace(/\s+/g, " ").trim();
// À partir de U12 (dans l'ordre du plan), un accent qui donne une autre forme qui existe compte faux (Kevin, 18 déc.) :
// « hablo » (je parle) pour « habló » (il a parlé). Seulement ici, jamais dans les cartes. Les autres accents oubliés
// (« comi », « empezo ») restent justes, avec le rappel « (accent) ».
export const accentCompte = id => rangPlan(id) >= debutUnite(12);
// Les formes qui ne diffèrent que par l'accent, avec leur sens. Une nouvelle phrase à partir de U12 : test-grammaire dit s'il en manque.
const VERBES_ACCENT = { // radical : le sens de [hablo, habló, hablé, hable]
  habl: ["je parle", "a parlé", "ai parlé", "qu'il parle"],
  cocin: ["je cuisine", "a cuisiné", "ai cuisiné", "qu'il cuisine"],
  compr: ["j'achète", "a acheté", "ai acheté", "qu'il achète"],
  entren: ["je m'entraîne", "s'est entraîné(e)", "me suis entraîné", "qu'il s'entraîne"],
  llam: ["j'appelle", "a appelé", "ai appelé", "qu'il appelle"],
  pag: ["je paie", "a payé"],
  prepar: ["je prépare", "a préparé", "ai préparé", "qu'il prépare"],
  pregunt: ["je demande", "a demandé", "ai demandé", "qu'il demande"],
  duch: ["je me douche", "s'est douché(e)", "me suis douché", "qu'il se douche"],
  enamor: ["je tombe amoureux", "est tombé(e) amoureux(se)", "suis tombé amoureux", "qu'il tombe amoureux"],
  mud: ["je déménage", "a déménagé", "ai déménagé", "qu'il déménage"],
  cen: ["je dîne", "a dîné", "ai dîné", "qu'il dîne"],
  trabaj: ["je travaille", "a travaillé", "ai travaillé", "qu'il travaille"],
  llev: ["je porte, j'emporte", "a porté, a emporté", "ai porté, ai emporté", "qu'il porte"],
  levant: ["je me lève", "s'est levé(e)", "me suis levé", "qu'il se lève"],
};
export const SENS_ACCENT = {
  está: "il, elle est", esta: "cette", estás: "tu es", estas: "ces", si: "si", sí: "oui",
  paso: "je passe", pasó: "ça s'est passé",
  // L'orthographe change devant le e : pagué, busqué…
  pagué: "j'ai payé", pague: "qu'il paie", apagué: "j'ai éteint", apague: "qu'il éteigne",
  busqué: "j'ai cherché", busque: "qu'il cherche", llegué: "je suis arrivé", llegue: "qu'il arrive",
  // Les leçons hors du plan : le subjonctif, et les petits mots écrits dans les réponses.
  esté: "qu'il soit", este: "ce", olvidé: "j'ai oublié", olvide: "qu'il oublie", molesté: "j'ai dérangé", moleste: "qu'il dérange",
  maño: "aragonais", mano: "main", quién: "qui (question)", quien: "qui", mí: "moi", mi: "mon, ma", él: "lui", el: "le", qué: "quoi", que: "que", cómo: "comment", como: "comme, ou je mange",
};
for (const [r, [je, il, moi, que]] of Object.entries(VERBES_ACCENT)) {
  SENS_ACCENT[`${r}o`] = je;
  SENS_ACCENT[`${r}ó`] = `il, elle ${il}`;
  if (moi) { SENS_ACCENT[`${r}é`] = /^[aeiouh]/.test(moi) ? `j'${moi}` : `je ${moi}`; SENS_ACCENT[`${r}e`] = que; }
}
// Le premier mot dont l'accent change le sens : ["hablo", "habló"], sinon null.
function accentFaux(saisie, bonne) {
  const a = saisie.split(" "), b = bonne.split(" ");
  const i = b.findIndex((m, k) => a[k] !== m && SENS_ACCENT[m] && SENS_ACCENT[a[k]] && sansAccents(a[k]) === sansAccents(m));
  return i < 0 ? null : [a[i], b[i]];
}
// strict : accentCompte(leçon). Renvoie { ok, accents (oubli signalé, compté juste), sens (l'accent change le sens : faux) }.
export function jugerLigne(ph, saisie, strict = false) {
  const t = nu(saisie).normalize("NFC");
  if (!t) return { ok: false, accents: false };
  if (ph.chiffres) {
    const d = String(saisie).replace(/\D/g, "");
    return { ok: ph.chiffres.includes(d), accents: false };
  }
  let sens = null;
  for (const r of reponses(ph)) {
    if (nu(r) === t) return { ok: true, accents: false };
    if (sansAccents(nu(r)) === sansAccents(t)) {
      const faux = strict && accentFaux(t, nu(r));
      if (!faux) return { ok: true, accents: true };
      sens ||= faux;
    }
  }
  return sens ? { ok: false, accents: false, sens } : { ok: false, accents: false };
}
// La règle sous une ligne ratée : celle de la phrase, sinon l'explication de la conjugaison ; et si la forme tapée
// est celle d'une autre personne (« vamos » pour ellos) : « *vamos*, c'est *nosotros* ». Si seul l'accent est faux : les deux sens.
export function pourquoi(ph, saisie, strict = false) {
  const { sens } = jugerLigne(ph, saisie, strict);
  if (sens) return `L'accent change le sens : **${sens[0]}** = ${SENS_ACCENT[sens[0]]} ; **${sens[1]}** = ${SENS_ACCENT[sens[1]]}.`;
  const plus = ph.aussi ? ` ${ph.aussi}` : "";
  if (ph.expl) return ph.expl + plus;
  if (!ph.v) return plus.trim();
  let texte = explicationConjugaison(ph.v, ph.p, ph.d, ph.t);
  const t = nu(saisie).normalize("NFC");
  const autre = t ? PERSONNES.findIndex((_, p) => p !== ph.p && sansAccents(nu(conjuguer(ph.v, p, ph.d, ph.t))) === sansAccents(t)) : -1;
  // « hablo » tapé pour « hablé » : c'est « je parle », pas *él* (habló).
  if (strict && autre >= 0 && accentFaux(t, nu(conjuguer(ph.v, autre, ph.d, ph.t)))) {
    const mot = t.split(" ").at(-1);
    texte += ` *${mot}* = ${SENS_ACCENT[mot]}.`;
  } else if (autre >= 0) texte += ` *${saisie.trim()}*, c'est *${PERSONNES[autre]}*.`;
  return texte + plus;
}

// La phrase entière (pour la voix) : le trou rempli par la bonne réponse.
export const phraseEntiere = ph => ph.dire || ph.fr.replace("___", reponses(ph)[0]);

// ——— l'onglet « Grammaire » du tableau (décidé avec le prof le 18 déc.) ———
// Une ligne par leçon pratiquée, écrite par l'appli seule ; le prof la lit avant chaque séance. Les mêmes titres sont dans outils/sauvegarde.gs.
export const COLONNES_GRAMMAIRE = ["leçon", "point", "état", "dernière pratique", "dernier score", "scores précédents", "écoute", "nombre de séries", "à reprendre"];
const NB_REPRENDRE = 8;
// e : l'état de la leçon (etatGrammaire). null si la leçon n'a jamais été pratiquée : pas de ligne.
// « à reprendre » : les phrases ratées la dernière fois qu'elles sont tombées (les plus récentes d'abord), avec la bonne réponse entre crochets.
export function ligneTableau(id, reserve, fiche, e) {
  const series = fiche?.series || [];
  if (!reserve || !series.length) return null;
  const s = series.at(-1), sur = x => `${x.ok}/${x.sur}`;
  const ratees = Object.entries(fiche.phrases || {}).filter(([, f]) => f.rate).sort((a, b) => (b[1].le || "").localeCompare(a[1].le || ""))
    .map(([cle]) => (reserve.phrases || []).find(ph => cleDe(ph) === cle)).filter(Boolean)
    .map(ph => ph.fr.replace("___", `[${reponses(ph)[0]}]`));
  // Les phrases fabriquées (nombres, heure, dates) ne gardent que leur forme : « y cuarto », « 60 à 100 ».
  const formes = reserve.gen || reserve.gens ? Object.entries(fiche.formes || {}).filter(([, f]) => f.rate).map(([nom]) => nom) : [];
  const tout = [...formes, ...ratees];
  const reprendre = tout.slice(0, NB_REPRENDRE).join(" | ") + (tout.length > NB_REPRENDRE ? ` | et ${tout.length - NB_REPRENDRE} autre(s)` : "");
  const etat = ETATS[e.etat].long + (e.etat === "jaune" && e.raison ? " (noté par le prof)" : "");
  return [id, reserve.desc, etat, s.le, sur(s), series.slice(-4, -1).map(sur).join(", "), s.ecoute ? `${s.ecoute[0]}/${s.ecoute[1]}` : "", String(series.length), reprendre];
}

// ——— les phrases fabriquées (nombres, heure, dates) ———
// Une question fabriquée : { cle, f (sa forme), fr (avec ___), indice, es (à l'écrit), dire et chiffres (à l'écoute), expl }.
const entre = (h, a, b) => a + Math.floor(h() * (b - a + 1));
const parmi = (h, t) => t[Math.floor(h() * t.length)];
function unique(faites, h, fabriquer) {
  let q, essais = 0;
  do q = fabriquer(); while (faites?.has(q.cle) && essais++ < 30);
  faites?.add(q.cle);
  return q;
}
// À l'écoute : la voix dit le nombre, j'écris les chiffres.
const ecouteNombre = (n, f, expl) => ({ cle: `n:${n}`, f, fr: "___", indice: "écris le nombre en chiffres", dire: enLettres(n), chiffres: [String(n)], bonne: `${n} (${enLettres(n)})`, expl, ecouteSeule: true });

const REGLE_DIECI = "De 16 à 19 : un seul mot, *dieci-* + l'unité (*dieciséis*, avec un accent).";
const NOMBRES_20 = {
  formes: ["0 à 20"],
  faire(f, type, h, faites) {
    return unique(faites, h, () => {
      const n = h() < .4 ? entre(h, 16, 19) : h() < .5 ? entre(h, 11, 15) : entre(h, 0, 20);
      const expl = n >= 16 && n <= 19 ? REGLE_DIECI : n >= 11 && n <= 15 ? "De 11 à 15 : un mot à apprendre par cœur (*once, doce, trece, catorce, quince*)." : `${n} = **${enLettres(n)}**.`;
      if (type === "ecoute") return ecouteNombre(n, "0 à 20", expl);
      return { cle: `n:${n}`, f: "0 à 20", fr: "___", indice: `${n} en lettres`, es: [enLettres(n)], expl, consigne: "Écris le nombre en lettres." };
    });
  },
};
const FORMES_100 = {
  "21 à 29": { tirer: h => entre(h, 21, 29), expl: "De 21 à 29 : un seul mot, *veinti-* + l'unité (*veintidós, veintitrés, veintiséis* prennent un accent)." },
  "dizaine y unité": { tirer: h => entre(h, 3, 9) * 10 + entre(h, 1, 9), expl: "Après 30 : la dizaine, **y**, l'unité (*cuarenta y cinco*). Le *y* seulement entre les deux." },
  "dizaine seule": { tirer: h => entre(h, 3, 9) * 10, expl: "Les dizaines : *treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa*." },
  "60 et 70": { tirer: h => entre(h, 60, 79), expl: "*Sesenta* (60) garde le s de *seis* ; *setenta* (70) le t de *siete*." },
  "80 et 90": { tirer: h => entre(h, 80, 99), expl: "*Ochenta* (80) vient de *ocho* ; *noventa* (90) de *nueve*." },
  "cien": { tirer: h => parmi(h, [100, 100, 20]), expl: "100 = **cien** ; 20 = **veinte** (pas *veinti*)." },
};
const NOMBRES_100 = {
  formes: Object.keys(FORMES_100),
  faire(f, type, h, faites) {
    const forme = FORMES_100[f] || FORMES_100["dizaine y unité"];
    return unique(faites, h, () => {
      const n = forme.tirer(h);
      if (type === "ecoute") return ecouteNombre(n, f, forme.expl);
      return { cle: `n:${n}`, f, fr: "___", indice: `${n} en lettres`, es: [enLettres(n)], expl: forme.expl, consigne: "Écris le nombre en lettres." };
    });
  },
};

// L'heure (U2-L3) : six formes ; h = l'heure de 1 à 12, m = 0, 15, 30 ou 45 (moins le quart : avec l'heure suivante).
const heureLettres = (heure, m) => {
  const hh = m === 45 ? heure % 12 + 1 : heure;
  const base = hh === 1 ? "la una" : `las ${enLettres(hh)}`;
  const fin = m === 15 ? " y cuarto" : m === 30 ? " y media" : m === 45 ? " menos cuarto" : "";
  return { base, fin, una: hh === 1 };
};
const ilEst = (heure, m) => { const x = heureLettres(heure, m); return `${x.una ? "Es" : "Son"} ${x.base}${x.fin}`; };
const affiche = (heure, m) => `${heure} h${m ? ` ${String(m).padStart(2, "0")}` : ""}`;
const chiffresHeure = (heure, m) => { const mm = m ? String(m).padStart(2, "0") : ""; return [`${heure}${mm}`, `${heure + 12}${mm}`, ...(m ? [] : [`${heure}00`, `${heure + 12}00`])]; };
const RDV = ["Tengo una reunión ___.", "Comemos ___.", "Cenamos ___.", "Me levanto ___.", "Desayuno ___."];
const FORMES_HEURE = {
  "l'heure juste": h => { const heure = entre(h, 1, 12), m = 0; return { heure, m, expl: "Une heure : **es la una** ; les autres : **son las** (*son las ocho*)." }; },
  "y cuarto": h => ({ heure: entre(h, 1, 12), m: 15, expl: "Le quart : **y cuarto** (*son las cuatro y cuarto*). Une heure : *es la una y cuarto*." }),
  "y media": h => ({ heure: entre(h, 1, 12), m: 30, expl: "La demie : **y media** (*son las dos y media*). Une heure : *es la una y media*." }),
  "menos cuarto": h => ({ heure: entre(h, 1, 12), m: 45, expl: "Moins le quart : l'heure **suivante** + **menos cuarto** (10 h 45 = *las once menos cuarto*)." }),
  "a las": h => ({ heure: entre(h, 1, 12), m: parmi(h, [0, 0, 30]), rdv: true, expl: "À une heure (un rendez-vous) : **a las** (*a las dos*), et **a la una**." }),
  "de la mañana, de la tarde": h => {
    const moment = parmi(h, ["mañana", "tarde", "noche"]);
    const heure = moment === "mañana" ? entre(h, 7, 11) : moment === "tarde" ? entre(h, 2, 7) : entre(h, 9, 11);
    return { heure, m: 0, rdv: true, moment, expl: "Avec une heure : **de la mañana** (le matin), **de la tarde** (l'après-midi), **de la noche** (le soir) ; *por la mañana* sans heure." };
  },
};
const FR_MOMENT = { mañana: "du matin", tarde: "de l'après-midi", noche: "du soir" };
const HEURE = {
  formes: Object.keys(FORMES_HEURE),
  formesEcoute: ["l'heure juste", "y cuarto", "y media", "menos cuarto"],
  faire(f, type, h, faites) {
    const forme = FORMES_HEURE[f] || FORMES_HEURE["l'heure juste"];
    return unique(faites, h, () => {
      const x = forme(h);
      const cle = `h:${f}:${x.heure}:${x.m}:${x.moment || ""}`;
      if (type === "ecoute") return { cle, f, fr: "___", indice: "écris l'heure en chiffres (9:30)", dire: `${ilEst(x.heure, x.m)}.`, chiffres: chiffresHeure(x.heure, x.m), bonne: `${x.heure}:${String(x.m).padStart(2, "0")} (${ilEst(x.heure, x.m).toLowerCase()})`, expl: x.expl, ecouteSeule: true };
      if (x.rdv) {
        const l = heureLettres(x.heure, x.m);
        const a = `${l.una ? "a la una" : `a ${l.base}`}${l.fin}${x.moment ? ` de la ${x.moment}` : ""}`;
        return { cle, f, fr: parmi(h, RDV), indice: `à ${affiche(x.heure, x.m)}${x.moment ? ` ${FR_MOMENT[x.moment]}` : ""}`, es: [a], expl: x.expl };
      }
      return { cle, f, fr: "¿Qué hora es? ___.", indice: `il est ${affiche(x.heure, x.m)}`, es: [ilEst(x.heure, x.m), ...(x.m ? [] : [`${ilEst(x.heure, x.m)} en punto`])], expl: x.expl };
    });
  },
};

// Les dates (U2-L5) : pas d'années en 1900 (novecientos : U19-L5) ; « en + année » à la place (prof, 18 déc.).
const MOIS_FR = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const JOURS_MOIS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const jourEs = j => j === 1 ? ["uno", "primero"] : [enLettres(j)];
const unJour = h => { const m = entre(h, 1, 12); return { j: entre(h, 1, JOURS_MOIS[m - 1]), m }; };
const frDate = (j, m) => `le ${j === 1 ? "1er" : j} ${MOIS_FR[m - 1]}`;
const REGLE_DATE = "La date : **el** + le jour + **de** + le mois (*el diecinueve de junio*), sans majuscule.";
const FORMES_DATE = {
  "le jour": h => { const { j, m } = unJour(h); return { cle: `d:j:${j}:${m}`, fr: `Mi cumpleaños es ___ de ${MOIS[m - 1]}.`, indice: `le ${j === 1 ? "1er" : j}`, es: jourEs(j).map(x => `el ${x}`), expl: REGLE_DATE }; },
  "le mois": h => { const { j, m } = unJour(h); return { cle: `d:m:${j}:${m}`, fr: `La boda es el ${jourEs(j)[0]} de ___.`, indice: MOIS_FR[m - 1], es: [MOIS[m - 1], ...(m === 9 ? ["setiembre"] : [])], expl: `Les mois s'écrivent sans majuscule : ${MOIS.join(", ")}.` }; },
  "la date": h => { const { j, m } = unJour(h); return { cle: `d:d:${j}:${m}`, fr: "La fecha es ___.", indice: frDate(j, m), es: jourEs(j).map(x => `el ${x} de ${MOIS[m - 1]}`), expl: REGLE_DATE }; },
  "une année": h => { const a = entre(h, 2000, 2035); return { cle: `d:a:${a}`, fr: "___", indice: `${a} en lettres`, es: [enLettres(a)], consigne: "Écris l'année en lettres.", expl: "Les années : *dos mil* + le reste (*dos mil veintisiete*), jamais *dos mil y …*." }; },
  "en + année": h => { const a = entre(h, 2000, 2035); return { cle: `d:e:${a}`, fr: "Nos casamos ___.", indice: `en ${a}`, es: [`en ${enLettres(a)}`, `en el año ${enLettres(a)}`], expl: "« En 2027 » : **en** + l'année (*en dos mil veintisiete*), ou *en el año dos mil veintisiete*." }; },
  "¿qué día es?": h => { const { j, m } = unJour(h); return { cle: `d:q:${j}:${m}`, fr: "¿Qué día es hoy? Hoy es ___.", indice: frDate(j, m), es: jourEs(j).flatMap(x => [`el ${x} de ${MOIS[m - 1]}`, `${x} de ${MOIS[m - 1]}`]), expl: REGLE_DATE }; },
};
const DATES = {
  formes: Object.keys(FORMES_DATE),
  formesEcoute: ["la date", "une année"],
  faire(f, type, h, faites) {
    const forme = FORMES_DATE[f] || FORMES_DATE["la date"];
    return unique(faites, h, () => {
      if (type === "ecoute") {
        if (f === "une année") { const a = entre(h, 2000, 2035); return { cle: `d:a:${a}`, f, fr: "___", indice: "écris l'année en chiffres", dire: enLettres(a), chiffres: [String(a)], bonne: `${a} (${enLettres(a)})`, expl: "Les années : *dos mil* + le reste.", ecouteSeule: true }; }
        const { j, m } = unJour(h);
        const pad = x => String(x).padStart(2, "0");
        return { cle: `d:d:${j}:${m}`, f, fr: "___", indice: "écris la date en chiffres (19/06)", dire: `el ${jourEs(j)[0]} de ${MOIS[m - 1]}`,
          chiffres: [`${j}${m}`, `${pad(j)}${pad(m)}`, `${j}${pad(m)}`, `${pad(j)}${m}`], bonne: `${pad(j)}/${pad(m)} (el ${jourEs(j)[0]} de ${MOIS[m - 1]})`, expl: REGLE_DATE, ecouteSeule: true };
      }
      return { f, ...forme(h) };
    });
  },
};

export const GENERATEURS = { nombres20: NOMBRES_20, nombres100: NOMBRES_100, heure: HEURE, dates: DATES };
