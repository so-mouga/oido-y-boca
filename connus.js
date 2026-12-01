// Les mots que je connais déjà, en dehors de l'ordre du livre (Kevin, 1er déc.). Pour eux :
//   - l'aide de la carte 5 (« exemple (aide) ») ne s'affiche pas (oreille.js, aideCachee) ;
//   - outils/test-exemples.mjs ne les compte pas comme « pas encore vus ».
// On écrit la forme de base : le pluriel et le singulier, le masculin et le féminin sont reconnus tout seuls
// (« domingo » couvre « domingos », « cuántos » couvre « cuántas »). Les accents comptent pour écrire la liste, pas pour la lire.
// Pour en ajouter un : Kevin le demande à Claude, qui l'ajoute ici et passe à la version suivante (?v=).

export const CONNUS = [
  "cuántos", "cuántas", "diez", "domingo", "tarde", "perdona",
];

const nu = w => (w || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
// Les formes voisines d'un mot : pluriel ↔ singulier, masculin ↔ féminin.
function formes(w) {
  const f = new Set([w]);
  if (w.endsWith("es")) f.add(w.slice(0, -2));
  if (w.endsWith("s")) f.add(w.slice(0, -1));
  for (const x of [...f]) {
    f.add(/[aeiou]$/.test(x) ? x + "s" : x + "es");
    if (/o$/.test(x)) { f.add(x.slice(0, -1) + "a"); f.add(x.slice(0, -1) + "as"); }
    if (/a$/.test(x)) { f.add(x.slice(0, -1) + "o"); f.add(x.slice(0, -1) + "os"); }
  }
  return f;
}
const TOUS = new Set(CONNUS.flatMap(w => [...formes(nu(w))]));

// Un mot espagnol (une forme, accents et majuscules sans importance) est-il dans ma liste ?
export const estConnu = w => TOUS.has(nu(w));
