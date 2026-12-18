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
  "U3-L1": {
    sert: "Pour raconter ton matin avec les verbes en ‑se : se lever, se doucher…",
    points: [
      { titre: "Les verbes en ‑se", texte: "Devant le verbe, un petit mot qui change avec la personne : **me**, **te**, **se**, **nos**, **os**, **se**.",
        verbe: { v: "levantarse", sens: "se lever", fr: ["je me lève", "tu te lèves", "il, elle se lève", "nous nous levons", "vous vous levez", "ils, elles se lèvent"] },
        exemples: [
          ["¿A qué hora te levantas?", "Tu te lèves à quelle heure ?"],
          ["Nos levantamos a las siete y media.", "Nous nous levons à sept heures et demie."],
          ["Me ducho y desayuno en casa.", "Je me douche et je prends le petit-déjeuner à la maison."],
        ] },
    ],
    piege: "Le petit mot suit la personne : avec *nosotros*, c'est **nos levantamos**, pas ~~me levantamos~~.",
  },
  "U3-L2": {
    sert: "Pour parler des repas, et de leurs heures en Espagne.",
    points: [
      { titre: "1. Les heures des repas", texte: "En Espagne, on déjeune vers 14 h et on dîne vers 21 h.",
        reperes: [["matin", "desayunar"], ["14 h", "comer"], ["18 h", "merendar"], ["21 h", "cenar"]] },
      { titre: "2. comer", texte: "*comer* veut dire manger, et aussi déjeuner.",
        exemples: [["Como con Blanca a las dos.", "Je déjeune avec Blanca à deux heures."]] },
      { titre: "3. Sans « prendre »", texte: "Un seul verbe pour chaque repas : *desayunar*, *comer*, *merendar*, *cenar*.",
        exemples: [["¿A qué hora cenáis?", "Vous dînez à quelle heure ?"], ["Desayuno en casa.", "Je prends le petit-déjeuner à la maison."], ["La comida es a las dos.", "Le déjeuner est à deux heures."]] },
    ],
    piege: "« Je dîne » : **ceno**, pas ~~tomo la cena~~.",
  },
  "U3-L3": {
    sert: "Pour dire dans quel ordre tu fais les choses.",
    points: [
      { titre: "1. antes de, después de", texte: "Après **antes de** et **después de**, le verbe reste à l'infinitif.",
        lignes: [["**antes de** comer", "avant de manger"], ["**después de** cenar", "après le dîner"]],
        exemples: [["Antes de comer, trabajo en casa.", "Avant de manger, je travaille à la maison."], ["Después de cenar, hablo español con Blanca.", "Après le dîner, je parle espagnol avec Blanca."]] },
      { titre: "2. Avec un verbe en ‑se", texte: "À l'infinitif, le verbe garde son r, et le petit mot se colle à la fin. Il change avec la personne.",
        lignes: [["antes de duchar**me**", "avant de me doucher"], ["antes de duchar**nos**", "avant de nous doucher"], ["después de levantar**te**", "après t'être levé"]],
        apres: "Conjugué, le petit mot repasse devant : **nos duchamos**, **nos levantamos**.",
        exemples: [["Me ducho antes de desayunar.", "Je me douche avant le petit-déjeuner."]] },
      { titre: "3. tarde, la tarde",
        lignes: [["Ceno **tarde**.", "Je dîne tard."], ["Trabajo por **la tarde**.", "Je travaille l'après-midi."]] },
    ],
    piege: "« Avant de nous doucher, de nous habiller » : **antes de ducharnos**, **antes de vestirnos**. Pas ~~antes de duchamos~~, pas ~~vestiramos~~.",
  },
  "U3-L4": {
    sert: "Pour dire ce que tu peux faire, quand tu rentres, comment tu dors.",
    points: [
      { titre: "Le o devient ue", texte: "Dans certains verbes, le **o** devient **ue**, sauf avec *nosotros* et *vosotros*.",
        verbe: { v: "poder", d: "ue", sens: "pouvoir", fr: ["je peux", "tu peux", "il, elle peut", "nous pouvons", "vous pouvez", "ils, elles peuvent"] },
        lignes: [["v**ue**lvo", "je rentre"], ["d**ue**rmo", "je dors"]],
        exemples: [["Hoy no puedo ir al gimnasio.", "Aujourd'hui, je ne peux pas aller à la salle."], ["¿Puedes cocinar hoy?", "Tu peux cuisiner aujourd'hui ?"], ["Dorian duerme mucho los domingos.", "Dorian dort beaucoup le dimanche."]] },
    ],
    piege: "Avec *nosotros*, pas de ue : **podemos**, pas ~~puedemos~~.",
  },
  "U3-L5": {
    sert: "Pour dire ce que tu veux, ce que tu commences, et à quelle fréquence tu fais les choses.",
    points: [
      { titre: "1. Le e devient ie", texte: "Dans certains verbes, le **e** devient **ie**, sauf avec *nosotros* et *vosotros*.",
        verbe: { v: "querer", d: "ie", sens: "vouloir", fr: ["je veux", "tu veux", "il, elle veut", "nous voulons", "vous voulez", "ils, elles veulent"] },
        lignes: [["emp**ie**zo", "je commence"], ["p**ie**nso", "je pense"]],
        exemples: [["¿Quieres cenar en casa?", "Tu veux dîner à la maison ?"], ["Empiezo a trabajar a las nueve.", "Je commence à travailler à neuf heures."]] },
      { titre: "2. nunca", texte: "*nunca* se met avant le verbe. Devant le verbe, il suffit : pas besoin de *no*.",
        lignes: [["**Nunca** ceno tarde.", "Je ne dîne jamais tard."]],
        exemples: [["Mañana empiezo temprano.", "Demain, je commence tôt."]] },
    ],
    piege: "Avec *nosotros*, le e reste : **queremos**, pas ~~quieremos~~.",
  },
  "U3-L6": {
    sert: "Pour dire où tu vas, et qui tu vas chercher.",
    points: [
      { titre: "ir", texte: "Il est irrégulier : ses 6 formes s'apprennent par cœur.",
        verbe: { v: "ir", sens: "aller", fr: ["je vais", "tu vas", "il, elle va", "nous allons", "vous allez", "ils, elles vont"] } },
      { titre: "Après ir, toujours a", texte: "Devant *el*, les deux se collent : **a + el = al**.",
        lignes: [["Voy **a** Huesca.", "Je vais à Huesca."], ["Voy **a la** oficina.", "Je vais au bureau."], ["Voy **al** gimnasio.", "Je vais à la salle."]],
        exemples: [["Hoy no vamos al gimnasio.", "Aujourd'hui, nous n'allons pas à la salle."], ["Léo y Dorian van al cole por la mañana.", "Léo et Dorian vont à l'école le matin."], ["¿Vas al pueblo el fin de semana?", "Tu vas au village le week-end ?"]] },
    ],
    piege: "**a** pour où tu vas, **en** pour où tu es : *voy a Huesca*, *estoy en Huesca*. Pas ~~voy en Huesca~~.",
  },
  "Noël-L1": {
    sert: "Pour souhaiter les fêtes et parler de ce que vous faites à Noël.",
    points: [
      { titre: "1. Les fêtes en Espagne", texte: "Les enfants reçoivent surtout leurs cadeaux le 6 janvier, avec les Rois mages.",
        lignes: [["la Nochebuena", "le soir du 24 décembre"], ["la Navidad", "Noël, le 25 décembre"], ["los Reyes", "les Rois, le 6 janvier"]] },
      { titre: "2. Le présent, rappel avec hacer", texte: "Seul *yo* est irrégulier : **hago**.",
        verbe: { v: "hacer", sens: "faire", fr: ["je fais", "tu fais", "il, elle fait", "nous faisons", "vous faites", "ils, elles font"] },
        exemples: [
          ["¿Qué hacéis en Navidad?", "Qu'est-ce que vous faites à Noël ?"],
          ["¿Cenáis en casa en Nochebuena?", "Vous dînez à la maison le soir du réveillon ?"],
          ["Tengo un regalo para Dorian.", "J'ai un cadeau pour Dorian."],
        ] },
    ],
    piege: "« À Noël », c'est **en Navidad**, pas ~~a Navidad~~.",
  },
  "Noël-L2": {
    sert: "Pour dire que c'est bon, que tu adores, et trinquer.",
    points: [
      { titre: "1. C'est bon : está rico", texte: "Pour un plat que tu goûtes, on prend *estar*. **rico** s'accorde avec le plat.",
        lignes: [["El turrón **está** muy **rico**.", "Le touron est très bon."]],
        exemples: [["La cena está muy rica.", "Le dîner est très bon.", "rica = bonne, au féminin"]] },
      { titre: "2. J'adore : me encanta", texte: "Apprends-le comme un bloc pour l'instant : la règle vient en U6.",
        lignes: [["**Me encanta** el turrón.", "J'adore le touron."]],
        exemples: [
          ["¡Está todo muy rico!", "Tout est très bon !"],
          ["Me encanta la cena de Nochebuena.", "J'adore le repas du réveillon."],
          ["¿Brindamos con cava?", "On trinque au cava ?"],
        ] },
    ],
    piege: "« C'est bon », à table : **está rico**, pas ~~es rico~~. Avec *ser*, en parlant d'une personne, *rico* veut dire riche.",
  },
  "Noël-L3": {
    sert: "Pour être un bon invité : te présenter, trinquer, proposer ton aide.",
    points: [
      { titre: "1. Quatre phrases toutes faites",
        lignes: [["Encantado de conocerte.", "Ravi de te connaître."], ["¡Que aproveche!", "Bon appétit !"], ["¡Salud!", "Santé !"], ["¿Te ayudo?", "Je t'aide ?"]] },
      { titre: "2. encantado ou encantada", texte: "Le mot s'accorde avec la personne qui parle.",
        deux: [
          { nom: "encantado", texte: "un homme parle", ex: [["Soy Kevin, encantado.", "Je suis Kevin, enchanté."]] },
          { nom: "encantada", texte: "une femme parle", ex: [["Soy Blanca, encantada.", "Je suis Blanca, enchantée."]] },
        ] },
      { titre: "3. ¿Te ayudo a…?", texte: "**¿Te ayudo a** + infinitif : je t'aide à…",
        exemples: [
          ["¿Te ayudo a poner la mesa?", "Je t'aide à mettre la table ?"],
          ["¿Te ayudo a cocinar?", "Je t'aide à cuisiner ?"],
          ["En España la sobremesa es muy larga.", "En Espagne, on reste très longtemps à table après le repas.", "larga = longue"],
        ] },
    ],
    piege: "Toi, tu dis toujours **encantado**, même à une femme.",
  },
  "U16-L1": {
    sert: "Pour dire ce que tu vas faire bientôt.",
    points: [
      { titre: "1. ir a + infinitif", texte: "C'est *ir*, que tu connais, puis **a**, puis le verbe à l'infinitif.",
        verbe: { v: "ir", sens: "aller", fr: ["je vais", "tu vas", "il, elle va", "nous allons", "vous allez", "ils, elles vont"] },
        lignes: [["voy **a** entrenar", "je vais m'entraîner"], ["vamos **a** cenar", "nous allons dîner"]],
        exemples: [
          ["¿Qué vas a hacer esta noche?", "Qu'est-ce que tu vas faire ce soir ?"],
          ["Mañana no voy a trabajar.", "Demain, je ne vais pas travailler."],
          ["Blanca va a preparar la cena.", "Blanca va préparer le dîner."],
        ] },
      { titre: "2. Avec un verbe en ‑se", texte: "Comme après *antes de* : l'infinitif garde son r, et le petit mot se colle à la fin.",
        lignes: [["voy a duchar**me**", "je vais me doucher"], ["vamos a vestir**nos**", "nous allons nous habiller"]] },
    ],
    piege: "N'oublie pas le **a**, que le français n'a pas : **voy a preparar**, pas ~~voy preparar~~.",
  },
  "U9-L1": {
    sert: "Pour raconter ce que tu as fait aujourd'hui.",
    points: [
      { titre: "Le passé composé", texte: "**haber** au présent + le participe. Les verbes en ‑ar font **‑ado**, ceux en ‑er et ‑ir font **‑ido**.",
        verbe: { v: "trabajar", t: "pc", sens: "travailler", fr: ["j'ai travaillé", "tu as travaillé", "il, elle a travaillé", "nous avons travaillé", "vous avez travaillé", "ils, elles ont travaillé"] },
        lignes: [["he com**ido**", "j'ai mangé"], ["he sal**ido**", "je suis sorti"]],
        exemples: [
          ["Esta mañana he desayunado en casa.", "Ce matin, j'ai pris le petit-déjeuner à la maison."],
          ["¿Has comido con Blanca?", "Tu as déjeuné avec Blanca ?"],
          ["Esta semana hemos ido al gimnasio.", "Cette semaine, nous sommes allés à la salle."],
        ] },
    ],
    piege: "Toujours *haber*, même là où le français dit « je suis » : **he ido**, **he salido**. Pas ~~soy ido~~.",
  },
  "U9-L2": {
    sert: "Pour dire ce que tu n'as pas fait, et poser la question.",
    points: [
      { titre: "No et le petit mot avant haber", texte: "*he* et le participe ne se séparent jamais : **no** et **me, te, se…** se mettent devant.",
        lignes: [["**No** he terminado.", "Je n'ai pas fini."], ["**Me** he levantado a las siete.", "Je me suis levé à sept heures."], ["¿**Te** has duchado?", "Tu t'es douché ?"], ["**No me** he duchado.", "Je ne me suis pas douché."]],
        apres: "Dans l'ordre : **no**, puis **me, te, se…**, puis *haber*, puis le participe.",
        exemples: [
          ["No he enviado el correo.", "Je n'ai pas envoyé le mail."],
          ["¿Has terminado?", "Tu as fini ?"],
          ["Esta mañana me he levantado temprano.", "Ce matin, je me suis levé tôt."],
        ] },
    ],
    piege: "Rien entre *he* et le participe : **no he terminado**, **me he levantado**. Pas ~~he no terminado~~, pas ~~he me levantado~~.",
  },
  "U9-L3": {
    sert: "Pour répondre à la question du soir : ¿Qué has hecho hoy?",
    points: [
      { titre: "5 participes irréguliers", texte: "Ils ne finissent pas en ‑ado ou ‑ido : ils s'apprennent par cœur.",
        lignes: [["hacer → **hecho**", "faire → fait"], ["decir → **dicho**", "dire → dit"], ["ver → **visto**", "voir → vu"], ["poner → **puesto**", "mettre → mis"], ["escribir → **escrito**", "écrire → écrit"]],
        exemples: [
          ["¿Qué has hecho hoy?", "Qu'est-ce que tu as fait aujourd'hui ?"],
          ["Hoy no he visto la tele.", "Aujourd'hui, je n'ai pas regardé la télé."],
          ["He escrito un correo en español.", "J'ai écrit un mail en espagnol."],
        ] },
    ],
    piege: "**he hecho**, **he puesto**, pas ~~he hacido~~, pas ~~he ponido~~.",
  },
  "U9-L4": {
    sert: "Pour raconter les petits accidents de la maison.",
    points: [
      { titre: "3 autres participes irréguliers",
        lignes: [["volver → **vuelto**", "rentrer → rentré"], ["romper → **roto**", "casser → cassé"], ["abrir → **abierto**", "ouvrir → ouvert"]] },
      { titre: "Le participe ne change pas", texte: "Après *haber*, il reste toujours en ‑o, même pour une femme ou pour plusieurs.",
        exemples: [
          ["Blanca ha vuelto del gimnasio.", "Blanca est rentrée de la salle."],
          ["Léo y Dorian han roto un vaso.", "Léo et Dorian ont cassé un verre."],
          ["¿Has abierto la ventana?", "Tu as ouvert la fenêtre ?"],
        ] },
    ],
    piege: "**Blanca ha vuelto**, pas ~~Blanca ha vuelta~~.",
  },
  "U9-L5": {
    sert: "Pour dire ce qui est déjà fait, ce qui ne l'est pas encore, et ce que tu viens de faire.",
    points: [
      { titre: "1. ya, todavía no, aún no",
        lignes: [["**Ya** he comido.", "J'ai déjà mangé."], ["**Todavía no** he terminado.", "Je n'ai pas encore fini."], ["**Aún no** he terminado.", "Je n'ai pas encore fini."]] },
      { titre: "2. acabar de", texte: "**acabar de** + infinitif = venir de.",
        lignes: [["**Acabo de** llegar.", "Je viens d'arriver."]],
        exemples: [
          ["Ya he hecho la compra.", "J'ai déjà fait les courses."],
          ["Acabo de volver del gimnasio.", "Je viens de rentrer de la salle."],
          ["¿Ya has cenado?", "Tu as déjà dîné ?"],
        ] },
    ],
    piege: "« Je viens d'arriver » : **acabo de llegar**. Pas ~~vengo de llegar~~.",
  },
  "U5-L1": {
    sert: "Pour saluer quelqu'un dans la rue, en tu ou en vous.",
    points: [
      { titre: "tú ou usted", texte: "En Espagne, on dit *tú* presque à tout le monde.",
        deux: [
          { nom: "tú", texte: "presque partout", ex: [["¿Cómo estás?", "Comment vas-tu ?"]] },
          { nom: "usted", texte: "une personne âgée, un cadre très formel ; le verbe se conjugue comme avec él, ella", ex: [["¿Cómo está usted?", "Comment allez-vous ?"]] },
        ],
        exemples: [
          ["¡Hola! ¿Qué tal? ¡Cuánto tiempo!", "Salut ! Ça va ? Ça fait longtemps !"],
          ["Bien, gracias, ¿y tú?", "Bien, merci, et toi ?"],
          ["Hola, señora. ¿Cómo está usted?", "Bonjour, madame. Comment allez-vous ?"],
        ] },
    ],
    piege: "Avec *usted*, le verbe est à la 3e personne : **¿Cómo está usted?**, pas ~~¿Cómo estás usted?~~",
  },
  "U5-L2": {
    sert: "Pour parler du temps qu'il fait.",
    points: [
      { titre: "1. hacer pour la météo", texte: "Là où le français dit « il fait », l'espagnol dit **hace**.",
        lignes: [["**Hace** frío.", "Il fait froid."], ["**Hace** calor.", "Il fait chaud."], ["**Hace** sol.", "Il fait soleil."]] },
      { titre: "2. muy ou mucho",
        deux: [
          { nom: "muy", texte: "devant un adjectif ou un adverbe (muy bien, muy temprano)", ex: [["La comida está muy caliente.", "Le plat est très chaud."]] },
          { nom: "mucho", texte: "devant un nom", ex: [["Hace mucho frío.", "Il fait très froid."]] },
        ],
        exemples: [
          ["Hoy llueve: me quedo en casa.", "Aujourd'hui il pleut : je reste à la maison."],
          ["En agosto hace mucho calor.", "En août, il fait très chaud."],
          ["En Huesca hace mucho viento.", "À Huesca, il y a beaucoup de vent."],
        ] },
    ],
    piege: "*frío* est un nom ici : **hace mucho frío**, pas ~~hace muy frío~~.",
  },
  "U5-L3": {
    sert: "Pour réagir à une nouvelle, sans faire de phrase.",
    points: [
      { titre: "¡Qué + adjectif ou nom!", texte: "Un seul mot après **qué**, sans article.",
        lignes: [["¡**Qué** bien!", "Super !"], ["¡**Qué** pena!", "Dommage !"], ["¡**Qué** frío!", "Qu'il fait froid !"]],
        exemples: [
          ["¿En serio? ¡Qué bien!", "Sérieux ? Super !"],
          ["Vaya, hoy llueve.", "Zut, aujourd'hui il pleut."],
          ["¿No puedes ir? ¡Qué pena!", "Tu ne peux pas y aller ? Dommage !"],
        ] },
    ],
    piege: "Pas d'article après *qué* : **¡Qué pena!**, pas ~~¡Qué una pena!~~",
  },
  "U5-L4": {
    sert: "Pour poser des questions, à une personne ou à un groupe.",
    points: [
      { titre: "1. Les mots des questions", texte: "Dans une question, ils prennent un accent.",
        lignes: [["¿**Dónde**?", "Où ?"], ["¿**Cuándo**?", "Quand ?"], ["¿**Cuánto**?", "Combien ?"], ["¿**Quién**?", "Qui ?"], ["¿**Cuál**?", "Quel, lequel ? (parmi plusieurs)"]],
        apres: "Devant *es*, c'est **¿Cuál es…?** : *¿Cuál es tu número de teléfono?* Pas ~~¿Qué es tu número?~~" },
      { titre: "2. ¿por qué? ou porque",
        deux: [
          { nom: "¿por qué?", texte: "la question, en deux mots", ex: [["¿Por qué no comes?", "Pourquoi tu ne manges pas ?"]] },
          { nom: "porque", texte: "la réponse, en un mot", ex: [["Porque no tengo hambre.", "Parce que je n'ai pas faim."]] },
        ] },
      { titre: "3. vosotros", texte: "Pour parler à un couple ou à un groupe, en Espagne : **vosotros**.",
        exemples: [
          ["¿Dónde vivís?", "Où est-ce que vous habitez ?"],
          ["¿Cuándo volvéis?", "Quand est-ce que vous rentrez ?"],
          ["¿Quién cocina hoy?", "Qui cuisine aujourd'hui ?"],
        ] },
    ],
    piege: "La question en deux mots, la réponse en un : **¿Por qué?** — **Porque…** Pas ~~¿Porque no comes?~~",
  },
  "U5-L5": {
    sert: "Pour dire ce que tu es en train de faire en ce moment.",
    points: [
      { titre: "estar + gérondif", texte: "Les verbes en ‑ar font **‑ando**, ceux en ‑er et ‑ir font **‑iendo**.",
        lignes: [["estoy trabaj**ando**", "je suis en train de travailler"], ["estoy com**iendo**", "je suis en train de manger"], ["estoy escrib**iendo**", "je suis en train d'écrire"]],
        exemples: [
          ["¿Qué estás haciendo?", "Qu'est-ce que tu es en train de faire ?"],
          ["Blanca está cocinando.", "Blanca est en train de cuisiner."],
          ["Estoy buscando a Dorian.", "Je suis en train de chercher Dorian."],
        ] },
      { titre: "‑ando ou ‑ado",
        deux: [
          { nom: "trabajando", texte: "en train de travailler", ex: [["Estoy trabajando.", "Je suis en train de travailler."]] },
          { nom: "trabajado", texte: "travaillé (le passé composé)", ex: [["He trabajado.", "J'ai travaillé."]] },
        ] },
    ],
    piege: "Avec *estar*, le gérondif : **estoy trabajando**, pas ~~estoy trabajado~~. Avec *haber*, le participe : **he trabajado**.",
  },
  "U5-L6": {
    sert: "Pour faire toute une conversation de rue, du bonjour à l'au revoir.",
    points: [
      { titre: "Une conversation", texte: "Tout ce que tu as vu dans l'unité, dans l'ordre.",
        lignes: [["¡Hola! ¿Qué tal? ¡Cuánto tiempo!", "Salut ! Ça va ? Ça fait longtemps !"], ["Bien, gracias, ¿y tú?", "Bien, merci, et toi ?"], ["Muy ocupado, estoy trabajando mucho.", "Très occupé, je travaille beaucoup."], ["¿En serio? ¡Qué pena!", "Sérieux ? Dommage !"], ["Me tengo que ir, que tengo prisa.", "Je dois y aller, je suis pressé."], ["¡Nos vemos! ¡Que vaya bien!", "À plus ! Bonne continuation !"]] },
      { titre: "Partir", texte: "**irse** = s'en aller : *me voy*, *te vas*…",
        exemples: [
          ["Me voy, que tengo prisa.", "J'y vais, je suis pressé."],
          ["Hasta luego, ¡nos vemos el sábado!", "À plus tard, on se voit samedi !"],
          ["Un beso a Blanca.", "Bisous à Blanca."],
        ] },
    ],
  },
  "U4-L1": {
    sert: "Pour parler de tes enfants, et dire à qui sont les choses.",
    points: [
      { titre: "1. mi, tu, su", texte: "Ils ne changent qu'au pluriel : un **‑s**. Pas de féminin.",
        lignes: [["**mi** hijo, **mi** hija", "mon fils, ma fille"], ["**tu** hijo, **tus** hijos", "ton fils, tes enfants"], ["**su** hijo, **sus** hijos", "son fils, ses enfants"]],
        apres: "*su* veut dire son, sa, leur, et aussi votre, quand tu parles à quelqu'un avec *usted*." },
      { titre: "2. nuestro", texte: "Lui, il s'accorde en tout : masculin, féminin, pluriel.",
        lignes: [["nuestr**o** piso", "notre appartement"], ["nuestr**a** casa", "notre maison"], ["nuestr**os** hijos", "nos enfants"], ["nuestr**as** vacaciones", "nos vacances"]],
        exemples: [
          ["Dorian hace sus deberes.", "Dorian fait ses devoirs.", "deberes = devoirs"],
          ["Nuestra boda es en junio.", "Notre mariage est en juin."],
          ["Señora, ¿es su teléfono?", "Madame, c'est votre téléphone ?"],
        ] },
    ],
    piege: "« Leurs enfants » et « ses enfants », c'est pareil : **sus hijos**. Le s vient des enfants, pas des parents.",
  },
  "U4-L2": {
    sert: "Pour décrire quelqu'un.",
    points: [
      { titre: "1. ser, pour dire comment il est", texte: "La taille, le caractère, la beauté : toujours avec *ser*.",
        lignes: [["**Soy** un poco tímido.", "Je suis un peu timide."], ["Blanca **es** guapa.", "Blanca est belle."]] },
      { titre: "2. L'adjectif s'accorde",
        lignes: [["alt**o**, alt**a**", "grand, grande"], ["alt**os**, alt**as**", "grands, grandes"], ["fuert**e**, fuert**es**", "fort(e), fort(e)s"]],
        apres: "En **‑e**, l'adjectif est le même au masculin et au féminin. Un homme et une femme ensemble : masculin pluriel, **altos**.",
        exemples: [
          ["Dorian es simpático.", "Dorian est gentil."],
          ["Los niños son muy guapos.", "Les enfants sont très beaux."],
          ["¿Cómo es tu jefa? Es alta y simpática.", "Elle est comment, ta cheffe ? Elle est grande et sympathique."],
        ] },
    ],
    piege: "Au pluriel, l'adjectif prend un s, et il s'entend : **los niños son altos**, pas ~~los niños son alto~~.",
  },
  "U4-L3": {
    sert: "Pour dire comment quelqu'un va.",
    points: [
      { titre: "1. estar, pour l'état du moment", texte: "L'adjectif s'accorde, comme avec *ser*.",
        lignes: [["Blanca está cansad**a**.", "Blanca est fatiguée."], ["Están content**os**.", "Ils sont contents."], ["Está trist**e**.", "Il, elle est triste."]] },
      { titre: "2. ser ou estar",
        deux: [
          { nom: "ser", texte: "comment il est", ex: [["Es tímido.", "Il est timide."]] },
          { nom: "estar", texte: "comment il va, maintenant", ex: [["Está nervioso.", "Il est nerveux."]] },
        ],
        exemples: [
          ["¿Estás enfadado?", "Tu es fâché ?"],
          ["Hoy estoy un poco cansado.", "Aujourd'hui, je suis un peu fatigué."],
          ["Léo está enfermo y no va al cole.", "Léo est malade et il ne va pas à l'école."],
        ] },
    ],
    piege: "Fatigué, content, malade : **estoy cansado**, pas ~~soy cansado~~.",
  },
  "U4-L4": {
    sert: "Pour dire ce qu'il faut faire : les devoirs, le travail…",
    points: [
      { titre: "tener que + infinitif", texte: "C'est « devoir ». *tener* se conjugue, puis **que**, puis l'infinitif.",
        verbe: { v: "tener", sens: "avoir", fr: ["j'ai", "tu as", "il, elle a", "nous avons", "vous avez", "ils, elles ont"] },
        lignes: [["**tengo que** trabajar", "je dois travailler"], ["**tiene que** estudiar", "il, elle doit étudier"]],
        exemples: [
          ["Dorian tiene que hacer los deberes.", "Dorian doit faire ses devoirs."],
          ["Mañana tenemos que levantarnos temprano.", "Demain, nous devons nous lever tôt."],
          ["¿Tienes que trabajar el sábado?", "Tu dois travailler samedi ?"],
        ] },
    ],
    piege: "N'oublie pas **que** : **tengo que trabajar**, pas ~~tengo trabajar~~.",
  },
  "U4-L5": {
    sert: "Pour dire qui est qui dans la famille.",
    points: [
      { titre: "1. de, pour dire « de qui »",
        lignes: [["el padre **de** Blanca", "le père de Blanca"], ["la tía **de** Léo", "la tante de Léo"]] },
      { titre: "2. de + el = del", texte: "Les deux se collent. Avec *la*, *los*, *las*, rien ne change.",
        lignes: [["el libro **del** niño", "le livre de l'enfant"], ["el libro **de la** niña", "le livre de la petite fille"], ["la clase **de los** niños", "la classe des enfants"]],
        exemples: [
          ["El padre de Blanca es el abuelo de Léo.", "Le père de Blanca est le grand-père de Léo."],
          ["La hermana de Blanca es la tía de Dorian.", "La sœur de Blanca est la tante de Dorian."],
          ["Es el despacho del profesor.", "C'est le bureau du professeur."],
        ] },
    ],
    piege: "« Le livre de l'enfant » : **el libro del niño**, pas ~~el libro de el niño~~.",
  },
  "U4-L6": {
    sert: "Pour présenter ta famille en 1 minute.",
    points: [
      { titre: "Quel verbe pour quoi ?", texte: "Trois verbes suffisent pour parler des gens.",
        lignes: [["Blanca **es** mi novia.", "ser : qui il est, comment il est"], ["Hoy **está** cansada.", "estar : comment il va"], ["Dorian **tiene** siete años.", "tener : l'âge, la famille"]],
        exemples: [
          ["Vivimos juntos en Huesca.", "Nous vivons ensemble à Huesca."],
          ["Tengo tres hermanas.", "J'ai trois sœurs."],
          ["¿Quién cuida de los niños hoy?", "Qui s'occupe des enfants aujourd'hui ?"],
        ] },
    ],
    piege: "L'âge, c'est avec *tener* : **Dorian tiene siete años**, pas ~~Dorian es siete años~~.",
  },
  "U6-L1": {
    sert: "Pour dire ce que tu aimes, ce que tu adores, ou pas.",
    points: [
      { titre: "1. gusta ou gustan", texte: "Le verbe suit la chose aimée, pas la personne. C'est comme « ça me plaît ». *encantar* (adorer) marche pareil.",
        lignes: [["Me gust**a** el café.", "J'aime le café."], ["Me gust**an** los perros.", "J'aime les chiens."], ["Me encant**an** las vacaciones.", "J'adore les vacances."]] },
      { titre: "2. Le petit mot dit à qui",
        lignes: [["**me** gusta", "j'aime"], ["**te** gusta", "tu aimes"], ["**le** gusta", "il, elle aime"], ["**nos** gusta", "nous aimons"], ["**os** gusta", "vous aimez"], ["**les** gusta", "ils, elles aiment"]],
        apres: "Avec un nom, on garde les deux : **A Blanca le gusta**…",
        exemples: [
          ["No me gustan los lunes.", "Je n'aime pas les lundis."],
          ["¿Os gusta el turrón?", "Vous aimez le touron ?"],
          ["A Blanca le gusta el café.", "Blanca aime le café."],
        ] },
    ],
    piege: "« J'aime le café » : **me gusta el café**, pas ~~gusto el café~~.",
  },
  "U6-L2": {
    sert: "Pour commander au bar.",
    points: [
      { titre: "1. Commander poliment",
        lignes: [["**¿Me pones** una caña?", "Tu me mets une bière ?"], ["**Quería** un agua.", "Je voudrais une eau."], ["**La cuenta**, por favor.", "L'addition, s'il te plaît."]],
        apres: "Avec *usted*, c'est **¿Me pone…?**" },
      { titre: "2. pedir : le e devient i", texte: "Sauf avec *nosotros* et *vosotros*.",
        verbe: { v: "pedir", d: "i", sens: "commander", fr: ["je commande", "tu commandes", "il, elle commande", "nous commandons", "vous commandez", "ils, elles commandent"] },
        exemples: [
          ["¿Me pones un café, por favor?", "Tu me mets un café, s'il te plaît ?"],
          ["¿Qué pides?", "Qu'est-ce que tu commandes ?"],
          ["Blanca pide un vino.", "Blanca commande un vin."],
        ] },
    ],
    piege: "Avec *nosotros*, le e reste : **pedimos**, pas ~~pidimos~~.",
  },
  "U6-L3": {
    sert: "Pour dire ce que tu manges.",
    points: [
      { titre: "1. Pas de « du », « de la »", texte: "Le français dit « du pain » ; l'espagnol dit juste le nom.",
        lignes: [["Como **pan**.", "Je mange du pain."], ["Quiero **agua**.", "Je veux de l'eau."]] },
      { titre: "2. mucho, poco + nom", texte: "Pas de *de* non plus, et ils s'accordent avec le nom.",
        lignes: [["much**o** pescado", "beaucoup de poisson"], ["much**a** fruta", "beaucoup de fruits"], ["poc**a** carne", "peu de viande"], ["poc**os** clientes", "peu de clients"]],
        exemples: [
          ["¿Comes pescado?", "Tu manges du poisson ?"],
          ["Los niños comen mucha fruta.", "Les enfants mangent beaucoup de fruits."],
          ["No quiero vino, gracias.", "Je ne veux pas de vin, merci."],
        ] },
    ],
    piege: "**Como pan**, **mucha fruta** : pas ~~como del pan~~, pas ~~mucho de fruta~~.",
  },
  "U6-L4": {
    sert: "Pour donner ton avis sur un plat.",
    points: [
      { titre: "1. está rico ou es rico",
        deux: [
          { nom: "está rico", texte: "ce plat-là, que tu goûtes maintenant", ex: [["La carne está muy rica.", "La viande est très bonne."]] },
          { nom: "es rico", texte: "ce plat en général", ex: [["El pan de Huesca es rico.", "Le pain de Huesca est bon."]] },
        ],
        apres: "Le prix, c'est en général : **es caro**, **es barato**." },
      { titre: "2. demasiado = trop", texte: "Devant un adjectif, **demasiado** ne change jamais. C'est l'adjectif qui s'accorde.",
        lignes: [["**demasiado** car**o**", "trop cher"], ["**demasiado** car**a**", "trop chère"]],
        exemples: [
          ["¡Está muy rico! Pero estoy lleno.", "C'est très bon ! Mais je n'ai plus faim."],
          ["La casa es demasiado cara.", "La maison est trop chère."],
          ["¿Es picante?", "C'est épicé ?"],
        ] },
    ],
    piege: "« Trop chère » : **demasiado cara**, pas ~~demasiada cara~~.",
  },
  "U6-L5": {
    sert: "Pour proposer une sortie, et répondre « moi aussi ».",
    points: [
      { titre: "1. ¿Te apetece…?", texte: "« Ça te dit ? » Il marche comme *gustar* : le petit mot dit à qui.",
        lignes: [["¿**Te apetece** una caña?", "Ça te dit, une bière ?"], ["**Me apetece** salir.", "J'ai envie de sortir."], ["**Me apetecen** unas cañas.", "J'ai envie de bières."]] },
      { titre: "2. también ou tampoco",
        deux: [
          { nom: "también", texte: "la phrase est positive", ex: [["Me gusta el vino. —A mí también.", "J'aime le vin. — Moi aussi."]] },
          { nom: "tampoco", texte: "la phrase est négative", ex: [["No me gusta el vino. —A mí tampoco.", "Je n'aime pas le vin. — Moi non plus."]] },
        ],
        apres: "Avec un prénom : **A Dorian también** = Dorian aussi, **A Dorian tampoco** = Dorian non plus.",
        exemples: [
          ["¿Te apetece cenar en la terraza?", "Ça te dit de dîner en terrasse ?"],
          ["Hoy no me apetece cocinar.", "Aujourd'hui, je n'ai pas envie de cuisiner."],
          ["A Blanca le apetece quedar con amigos.", "Blanca a envie de voir des amis."],
        ] },
    ],
    piege: "Après *me gusta* ou *me apetece*, « moi aussi » se dit **a mí también**, pas ~~yo también~~.",
  },
  "U6-L6": {
    sert: "Pour parler de tes loisirs.",
    points: [
      { titre: "1. gustar + infinitif", texte: "Devant un verbe, toujours **gusta**, même s'il y a deux verbes.",
        lignes: [["Me **gusta** viajar.", "J'aime voyager."], ["Nos **gusta** leer y cocinar.", "Nous aimons lire et cuisiner."]] },
      { titre: "2. Devant un nom, regarde le nombre",
        lignes: [["Me **gusta** la música.", "J'aime la musique."], ["Me **gustan** las series.", "J'aime les séries."]],
        exemples: [
          ["¿Te gusta viajar?", "Tu aimes voyager ?"],
          ["A los niños les encanta ver películas.", "Les enfants adorent regarder des films."],
          ["A Blanca le gustan las series, y a mí me gusta el deporte.", "Blanca aime les séries, et moi, j'aime le sport."],
        ] },
    ],
    piege: "Deux verbes, mais toujours **gusta** : **me gusta leer y viajar**, pas ~~me gustan leer y viajar~~.",
  },
};
