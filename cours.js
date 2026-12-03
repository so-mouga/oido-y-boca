// « Le cours » d'une leçon (chantier 32) : ce que le prof a expliqué, pour le revoir dans la page de la leçon.
// Les règles viennent du livre (PROGRAMME.md) et ne le contredisent jamais ; les formes des verbes viennent du moteur
// (controles.js), jamais recopiées ici. Les lignes courtes de regles.js restent à part (cartes, exercices ratés, Dico).
// Une leçon sans cours montre ses lignes courtes, comme avant.
//
// Un cours : { sert, points, piege }. Un point, dans cet ordre, un morceau absent n'apparaît pas :
//   titre ; texte ; verbe { v, d, sens, fr: les 6 personnes } ; groupes [3 verbes] ; grille [[gauche, espagnol]] (deux colonnes) ;
//   reperes [[gauche, espagnol]] (une ligne chacun) ; lignes [[espagnol, français]] ; deux [{ nom, texte, ex }] ; apres (une phrase) ;
//   exemples [[espagnol, français, aide]] : seulement des mots déjà vus à la leçon, ou 1 mot nouveau dans l'aide (« mot = sens »).
// Texte en markdown léger : **gras** et *italique* (dans texte, apres et piege : de l'espagnol), ~~faux~~. Dans l'espagnol, **surligné**.
// outils/test-cours.mjs vérifie tout cela. Le tiret des terminaisons est insécable (‑).

export const COURS = {
  "U1-L1": {
    sert: "Pour dire ce que tu fais avec un verbe en ‑ar : parler, travailler…",
    points: [
      { titre: "Les verbes en ‑ar", texte: "On enlève ‑ar, on ajoute la fin en jaune.",
        verbe: { v: "hablar", sens: "parler", fr: ["je parle", "tu parles", "il, elle parle", "nous parlons", "vous parlez", "ils, elles parlent"] },
        exemples: [
          ["Hablo un poco de español.", "Je parle un peu espagnol."],
          ["¿Hablas inglés?", "Tu parles anglais ?"],
          ["Léo y Dorian hablan español.", "Léo et Dorian parlent espagnol."],
        ] },
    ],
    piege: "« Il parle » et « ils parlent » sonnent pareil en français. En espagnol, on entend la différence : **habla**, **hablan**.",
  },
  "U1-L2": {
    sert: "Pour dire qui tu es : ton prénom, ton pays, ton âge.",
    points: [
      { titre: "1. ser", texte: "Pour dire qui on est et comment on est. Ses 6 formes s'apprennent par cœur.",
        verbe: { v: "ser", sens: "être", fr: ["je suis", "tu es", "il, elle est", "nous sommes", "vous êtes", "ils, elles sont"] },
        exemples: [["Soy francés y Blanca es española.", "Je suis français et Blanca est espagnole."]] },
      { titre: "2. Le prénom",
        lignes: [["**Me llamo** Kevin.", "Je m'appelle Kevin."], ["¿Cómo **te llamas**?", "Tu t'appelles comment ?"], ["**Se llama** Blanca.", "Elle s'appelle Blanca."]] },
      { titre: "3. L'âge", texte: "Avec **tener** : **tengo**, **tienes**, **tiene**… puis *años*.",
        exemples: [["¿Cuántos años tienes?", "Tu as quel âge ?", "cuántos = combien"], ["Dorian tiene siete años.", "Dorian a sept ans."]] },
    ],
    piege: "L'âge, c'est *tener*, jamais *ser* : **tiene siete años**, pas ~~es siete años~~.",
  },
  "U1-L3": {
    sert: "Pour dire où tu habites, et depuis combien de temps.",
    points: [
      { titre: "1. Les verbes en ‑ir", texte: "On enlève ‑ir, on ajoute la fin en jaune.",
        verbe: { v: "vivir", sens: "vivre, habiter", fr: ["j'habite", "tu habites", "il, elle habite", "nous habitons", "vous habitez", "ils, elles habitent"] },
        exemples: [["¿Vives en un pueblo?", "Tu habites dans un village ?"], ["Blanca y Dorian viven en Huesca.", "Blanca et Dorian habitent à Huesca."]] },
      { titre: "2. Où : en",
        lignes: [["Vivo **en** Huesca.", "J'habite à Huesca."], ["Vivimos **en** un piso.", "Nous habitons dans un appartement."]] },
      { titre: "3. Depuis quand : desde hace", texte: "**desde hace** + une durée. Le verbe est au présent, et jamais ~~durante~~.",
        exemples: [["Vivo en Huesca desde hace cinco años.", "J'habite à Huesca depuis cinq ans."]] },
    ],
    piege: "« J'habite à Huesca » : **vivo en Huesca**, pas ~~vivo a Huesca~~.",
  },
  "U1-L4": {
    sert: "Pour dire où tu es, et comment tu vas.",
    points: [
      { titre: "estar", texte: "Il est irrégulier : ses 6 formes s'apprennent par cœur.",
        verbe: { v: "estar", sens: "être", fr: ["je suis", "tu es", "il, elle est", "nous sommes", "vous êtes", "ils, elles sont"] },
        deux: [
          { nom: "Où on est", ex: [["Estoy en casa.", "Je suis à la maison."], ["Estoy en mi despacho.", "Je suis dans mon bureau."]] },
          { nom: "Comment on va", ex: [["Estoy cansado.", "Je suis fatigué."]] },
        ],
        exemples: [["¿Estás en una reunión?", "Tu es en réunion ?"], ["Mi jefe está en Francia.", "Mon chef est en France."], ["Blanca y Léo están en casa.", "Blanca et Léo sont à la maison."]] },
    ],
    piege: "« Je suis à la maison » : **estoy en casa**, pas ~~soy en casa~~. *Soy*, c'est pour dire qui tu es.",
  },
  "U1-L5": {
    sert: "Deux choses : dire ce qu'on fait avec un verbe en ‑er, et choisir entre ser et estar.",
    points: [
      { titre: "1. Les verbes en ‑er", texte: "On enlève ‑er, on ajoute la fin en jaune.",
        verbe: { v: "comer", sens: "manger", fr: ["je mange", "tu manges", "il, elle mange", "nous mangeons", "vous mangez", "ils, elles mangent"] },
        apres: "Comme les ‑ir (*vivir*), sauf **nosotros** et **vosotros** : *comemos*, *vivimos* ; *coméis*, *vivís*.",
        exemples: [["Comemos con amigos en casa.", "Nous mangeons avec des amis à la maison."], ["¿Comes con tus suegros?", "Tu manges avec tes beaux-parents ?"]] },
      { titre: "2. ser ou estar ?", texte: "En français, les deux se disent « être ».",
        deux: [
          { nom: "ser", es: true, texte: "Qui on est, comment on est.", ex: [["Soy francés.", "Je suis français."], ["Blanca es mi pareja.", "Blanca est ma compagne."]] },
          { nom: "estar", es: true, texte: "Où on est, comment on va.", ex: [["Estoy en casa.", "Je suis à la maison."], ["Estoy cansado.", "Je suis fatigué."]] },
        ],
        exemples: [["Blanca es española y está en casa.", "Blanca est espagnole et elle est à la maison."]] },
    ],
    piege: "« Je suis fatigué » : **estoy cansado**, pas ~~soy cansado~~. C'est comment tu vas.",
  },
  "U1-L6": {
    sert: "Pour revoir les 3 groupes de verbes, et relier tes phrases avec des petits mots.",
    points: [
      { titre: "1. Les 3 groupes", texte: "Touche une forme pour l'entendre.",
        groupes: ["hablar", "comer", "vivir"],
        apres: "Les ‑er et les ‑ir sont pareils, sauf avec **nosotros** et **vosotros**." },
      { titre: "2. Les petits mots",
        exemples: [
          ["Vivo en Huesca, pero no hablo mucho español.", "J'habite à Huesca, mais je ne parle pas beaucoup espagnol."],
          ["Yo también trabajo desde casa.", "Moi aussi, je travaille à la maison."],
          ["Todavía no entiendo mucho.", "Je ne comprends pas encore beaucoup."],
        ] },
      { titre: "3. pero, perro", texte: "Un seul r, ou deux r : ce n'est pas le même mot.",
        lignes: [["pe**r**o", "mais"], ["pe**rr**o", "chien"]] },
    ],
  },
  "U2-L1": {
    sert: "Pour compter jusqu'à 20, et dire l'âge de quelqu'un.",
    points: [
      { titre: "1. Les nombres de 0 à 20",
        grille: [["0", "cero"], ["1", "uno"], ["2", "dos"], ["3", "tres"], ["4", "cuatro"], ["5", "cinco"], ["6", "seis"], ["7", "siete"], ["8", "ocho"], ["9", "nueve"], ["10", "diez"],
          ["11", "once"], ["12", "doce"], ["13", "trece"], ["14", "catorce"], ["15", "quince"], ["16", "dieciséis"], ["17", "diecisiete"], ["18", "dieciocho"], ["19", "diecinueve"], ["20", "veinte"]] },
      { titre: "2. tener",
        verbe: { v: "tener", sens: "avoir", fr: ["j'ai", "tu as", "il, elle a", "nous avons", "vous avez", "ils, elles ont"] },
        exemples: [
          ["¿Cuántos años tiene Dorian? Tiene siete.", "Quel âge a Dorian ? Il a sept ans."],
          ["¿Tienes mi número de teléfono?", "Tu as mon numéro de téléphone ?"],
          ["Blanca y yo no tenemos el mismo apellido.", "Blanca et moi, nous n'avons pas le même nom de famille."],
        ] },
    ],
    piege: "Avec **nosotros** et **vosotros**, le e ne change pas : **tenemos**, **tenéis**, pas ~~tienemos~~.",
  },
  "U2-L2": {
    sert: "Pour dire un prix et un numéro de téléphone.",
    points: [
      { titre: "1. Les dizaines",
        grille: [["20", "veinte"], ["30", "treinta"], ["40", "cuarenta"], ["50", "cincuenta"], ["60", "sesenta"], ["70", "setenta"], ["80", "ochenta"], ["90", "noventa"], ["100", "cien"]] },
      { titre: "2. Entre les dizaines", texte: "De 21 à 29, un seul mot. Ensuite, **y** entre les dizaines et les unités.",
        reperes: [["21", "veintiuno"], ["29", "veintinueve"], ["31", "treinta **y** uno"], ["45", "cuarenta **y** cinco"], ["99", "noventa **y** nueve"]] },
      { titre: "3. Les prix et les numéros", texte: "Un numéro de téléphone se dit par 2 ou 3 chiffres.",
        reperes: [["12,50 €", "Son doce euros **con** cincuenta."], ["61 23 45", "sesenta y uno, veintitrés, cuarenta y cinco"]],
        exemples: [["Son más o menos cuarenta euros.", "C'est à peu près quarante euros."], ["La mitad de cien es cincuenta.", "La moitié de cent, c'est cinquante."], ["¿Pagas tú? Son veinte euros.", "C'est toi qui paies ? Ça fait vingt euros."]] },
    ],
    piege: "21 s'écrit en un seul mot, **veintiuno**. 31 s'écrit en trois : **treinta y uno**.",
  },
  "U2-L3": {
    sert: "Pour demander et dire l'heure, et pour dire à quelle heure tu fais quelque chose.",
    points: [
      { titre: "1. Quelle heure est-il ?",
        lignes: [["¿Qué hora es?", "Quelle heure est-il ?"]],
        reperes: [["1 h", "**Es la** una."], ["2 h", "**Son las** dos."], ["8 h", "Son las ocho."], ["8 h 15", "Son las ocho **y cuarto**."], ["8 h 30", "Son las ocho **y media**."], ["8 h 45", "Son las nueve **menos cuarto**."]],
        apres: "**Es la** seulement pour une heure. Après, toujours **son las**." },
      { titre: "2. À quelle heure ?", texte: "Pour un rendez-vous : **a la una**, puis **a las** + l'heure.",
        lignes: [["**a la** una", "à une heure"], ["**a las** dos", "à deux heures"], ["a las ocho **de la mañana**", "à 8 h"], ["a las cinco **de la tarde**", "à 17 h"]],
        exemples: [["¿A qué hora comes? A las dos.", "À quelle heure tu manges ? À deux heures."], ["Tengo una reunión a las diez de la mañana.", "J'ai une réunion à 10 h du matin."], ["Como a las dos menos cuarto.", "Je mange à 1 h 45."]] },
    ],
    piege: "8 h 45 : on dit l'heure qui arrive, moins un quart : **las nueve menos cuarto**.",
  },
  "U2-L4": {
    sert: "Pour dire quel jour tu fais quelque chose, une fois ou toutes les semaines.",
    points: [
      { titre: "1. Les jours", texte: "Toujours sans majuscule.",
        lignes: [["lunes", "lundi"], ["martes", "mardi"], ["miércoles", "mercredi"], ["jueves", "jeudi"], ["viernes", "vendredi"], ["sábado", "samedi"], ["domingo", "dimanche"]] },
      { titre: "2. el lunes, los lunes", texte: "**el** : le jour qui vient. **los** : toutes les semaines.",
        lignes: [["**El** lunes trabajo.", "Lundi, je travaille."], ["**Los** lunes trabajo.", "Le lundi, je travaille."]],
        exemples: [["El martes tengo una reunión.", "Mardi, j'ai une réunion."], ["Los domingos comemos en casa.", "Le dimanche, nous mangeons à la maison."], ["Hoy es lunes.", "Aujourd'hui, c'est lundi."]] },
      { titre: "3. mañana, la mañana",
        lignes: [["**Mañana** trabajo.", "Demain, je travaille."], ["Trabajo por **la mañana**.", "Je travaille le matin."]] },
    ],
    piege: "« Le lundi » (tous les lundis) est au singulier en français, au pluriel en espagnol : **los lunes**.",
  },
  "U2-L5": {
    sert: "Pour demander et dire la date.",
    points: [
      { titre: "1. Les mois", texte: "Toujours sans majuscule.",
        grille: [["janv.", "enero"], ["févr.", "febrero"], ["mars", "marzo"], ["avril", "abril"], ["mai", "mayo"], ["juin", "junio"], ["juil.", "julio"], ["août", "agosto"], ["sept.", "septiembre"], ["oct.", "octubre"], ["nov.", "noviembre"], ["déc.", "diciembre"]] },
      { titre: "2. La date", texte: "**el** + le jour + **de** + le mois. L'année vient après un deuxième **de**.",
        reperes: [["19/6", "el diecinueve **de** junio"], ["2026", "dos mil veintiséis"], ["2027", "dos mil veintisiete"]],
        lignes: [["¿Qué día es hoy?", "On est quel jour ?"]],
        exemples: [["Hoy es el dos de diciembre.", "Aujourd'hui, on est le deux décembre."], ["La boda es el diecinueve de junio.", "Le mariage est le dix-neuf juin."], ["¿Cuándo es tu cumpleaños?", "C'est quand, ton anniversaire ?", "cuándo = quand"]] },
    ],
    piege: "Deux fois **de** : el diecinueve **de** junio **de** dos mil veintisiete.",
  },
};
