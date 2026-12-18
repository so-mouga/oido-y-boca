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
  "U7-L1": {
    sert: "Pour faire visiter la maison.",
    points: [
      { titre: "hay ou está",
        deux: [
          { nom: "hay", texte: "il y a : une chose nouvelle, avec un, una, dos… ou rien", ex: [["Hay una mesa.", "Il y a une table."]] },
          { nom: "está", texte: "se trouve : une chose connue, avec el, la, mi…", ex: [["La mesa está en el salón.", "La table est dans le salon."]] },
        ],
        apres: "Sans article : **hay pan** (il y a du pain), **no hay sillas** (il n'y a pas de chaises). **hay** ne change jamais, même au pluriel. *estar* change : **está**, **están**.",
        exemples: [
          ["En el dormitorio hay dos sillas.", "Dans la chambre, il y a deux chaises."],
          ["¿Dónde está el baño?", "Où est la salle de bain ?"],
          ["Blanca está en la cocina.", "Blanca est dans la cuisine."],
        ] },
    ],
    piege: "Avec *el* ou *la*, jamais *hay* : **la mesa está en el salón**, pas ~~hay la mesa en el salón~~.",
  },
  "U7-L4": {
    sert: "Pour mettre la table, et dire qui fait quoi.",
    points: [
      { titre: "hacer, poner, traer", texte: "Seul *yo* est irrégulier : **hago**, **pongo**, **traigo**. Le reste suit la règle des ‑er.",
        groupes: ["hacer", "poner", "traer"],
        exemples: [
          ["Yo pongo la mesa.", "Moi, je mets la table."],
          ["¿Traes los vasos, Dorian?", "Tu apportes les verres, Dorian ?"],
          ["Hago la cena y Blanca pone los platos.", "Je fais le dîner et Blanca met les assiettes."],
        ] },
    ],
    piege: "Avec *yo*, il y a un g : **pongo**, **traigo**. Pas ~~pono~~, pas ~~trao~~.",
  },
  "U7-L5": {
    sert: "Pour parler avec un voisin : sortir, dire, venir.",
    points: [
      { titre: "salir, decir, venir", texte: "Avec *yo*, il y a un g : **salgo**, **digo**, **vengo**.",
        groupes: ["salir", "decir", "venir"],
        apres: "Dans *decir*, le e devient **i** ; dans *venir*, il devient **ie**. Jamais avec *nosotros* et *vosotros*.",
        exemples: [
          ["Salgo de casa a las ocho.", "Je sors de la maison à huit heures."],
          ["¿Qué dice el vecino?", "Qu'est-ce que dit le voisin ?"],
          ["¿Vienes a la terraza?", "Tu viens en terrasse ?"],
        ] },
    ],
    piege: "**vengo**, c'est vers l'endroit où on est ; **voy**, c'est vers ailleurs. Au téléphone, « j'arrive » : **ya voy**, pas ~~ya vengo~~.",
  },
  "U7-L6": {
    sert: "Pour demander quelque chose dans un magasin.",
    points: [
      { titre: "1. Avec un vendeur : usted", texte: "Le verbe se met à la forme de *él, ella*.",
        lignes: [["¿**Tiene** pan?", "Vous avez du pain ?"], ["¿Me **da** una bolsa?", "Vous me donnez un sac ?"]] },
      { titre: "2. ¿Cuánto cuesta?", texte: "Le verbe suit ce que tu achètes : une chose, *cuesta* ; plusieurs, il prend un n.",
        lignes: [["¿Cuánto **cuesta** el vino?", "Combien coûte le vin ?"]],
        exemples: [
          ["¿Cuánto cuestan los vasos?", "Combien coûtent les verres ?", "cuestan = coûtent"],
          ["¿Me da dos bolsas, por favor?", "Vous me donnez deux sacs, s'il vous plaît ?"],
          ["Son tres euros con cincuenta.", "Ça fait trois euros cinquante."],
        ] },
    ],
    piege: "« J'ai besoin d'un sac » : **necesito una bolsa**, sans *de*. Pas ~~necesito de una bolsa~~.",
  },
  "U8-L1": {
    sert: "Pour donner une consigne aux enfants.",
    points: [
      { titre: "L'impératif avec tú", texte: "C'est la forme de *él, ella* au présent, tout simplement. Pour une seule personne.",
        lignes: [["¡Termin**a**!", "Termine !"], ["¡Com**e**!", "Mange !"], ["¡Escrib**e**!", "Écris !"]],
        apres: "Si le verbe change au présent, il change aussi ici : *cerrar*, **¡Cierra!**",
        exemples: [
          ["¡Termina el desayuno, Léo!", "Termine ton petit-déjeuner, Léo !"],
          ["¡Lleva tu mochila, Dorian!", "Porte ton cartable, Dorian !"],
          ["¡Come la fruta!", "Mange tes fruits !"],
        ] },
    ],
    piege: "Pas de s à la fin : **¡Come!**, pas ~~¡Comes!~~",
  },
  "U8-L2": {
    sert: "Pour les consignes les plus courantes : viens, mets, fais…",
    points: [
      { titre: "Les 8 irréguliers", texte: "Ils sont très courts, et ils s'apprennent par cœur.",
        lignes: [["**ven**", "viens (venir)"], ["**pon**", "mets (poner)"], ["**sal**", "sors (salir)"], ["**haz**", "fais (hacer)"], ["**di**", "dis (decir)"], ["**ve**", "va (ir)"], ["**ten**", "tiens, aie (tener)"], ["**sé**", "sois (ser)"]],
        exemples: [
          ["¡Ven aquí, Léo!", "Viens ici, Léo !"],
          ["¡Pon los vasos en la mesa!", "Mets les verres sur la table !"],
          ["¡Haz los deberes, Dorian!", "Fais tes devoirs, Dorian !"],
        ] },
    ],
    piege: "« Viens » : **ven**, pas ~~viene~~. « Mets » : **pon**, pas ~~pone~~.",
  },
  "U8-L3": {
    sert: "Pour dire aux enfants de se laver et de s'habiller.",
    points: [
      { titre: "Le petit mot se colle à la fin", texte: "À l'impératif, **te** se met derrière le verbe, en un seul mot, avec un accent.",
        lignes: [["lavarse → **¡Lávate!**", "Lave-toi !"], ["sentarse → **¡Siéntate!**", "Assieds-toi !"], ["quitarse → **¡Quítate!**", "Enlève !"], ["ponerse → **¡Ponte!**", "Mets !"]],
        apres: "**¡Ponte!** n'a pas d'accent : il n'a que deux syllabes.",
        exemples: [
          ["¡Lávate las manos!", "Lave-toi les mains !"],
          ["¡Ponte el abrigo, Dorian!", "Mets ton manteau, Dorian !"],
          ["¡Siéntate a la mesa, Léo!", "Assieds-toi à table, Léo !"],
        ] },
    ],
    piege: "« Mets ton manteau » : on dit **¡Ponte el abrigo!**, plutôt que *tu abrigo*. Le *te* dit déjà à qui il est.",
  },
  "U8-L4": {
    sert: "Pour dire non à un enfant, et pour le coucher.",
    points: [
      { titre: "1. Dire non : 4 phrases par cœur", texte: "Après *no*, la forme du verbe change. La règle vient plus tard : pour l'instant, apprends ces quatre-là.",
        lignes: [["¡No **toques** eso!", "Ne touche pas à ça !"], ["¡No **corras**!", "Ne cours pas !"], ["¡No **grites**!", "Ne crie pas !"], ["¡No **hagas** eso!", "Ne fais pas ça !"]] },
      { titre: "2. Les phrases du coucher",
        exemples: [
          ["¡Ponte el pijama, Léo!", "Mets ton pyjama, Léo !"],
          ["¿Te leo un cuento?", "Je te lis une histoire ?"],
          ["¡A la cama! Apago la luz.", "Au lit ! J'éteins la lumière."],
        ] },
    ],
    piege: "« Ne crie pas » : **¡No grites!**, pas ~~¡No grita!~~",
  },
  "U8-L5": {
    sert: "Pour jouer avec les enfants, et les encourager.",
    points: [
      { titre: "1. jugar : le u devient ue", texte: "Sauf avec *nosotros* et *vosotros*.",
        verbe: { v: "jugar", d: "ue", sens: "jouer", fr: ["je joue", "tu joues", "il, elle joue", "nous jouons", "vous jouez", "ils, elles jouent"] } },
      { titre: "2. jugar a + le jeu", texte: "Avec *el*, les deux se collent : **a + el = al**.",
        lignes: [["jugar **al** fútbol", "jouer au foot"], ["jugar **a un** juego", "jouer à un jeu"]],
        exemples: [
          ["¿Jugamos al fútbol, Dorian?", "On joue au foot, Dorian ?"],
          ["Léo juega en el salón.", "Léo joue dans le salon."],
          ["¡Muy bien! ¡Qué bien lo haces!", "Très bien ! Qu'est-ce que tu le fais bien !"],
        ] },
    ],
    piege: "Avec *nosotros*, le u reste : **jugamos**, pas ~~juegamos~~.",
  },
  "U10-L1": {
    sert: "Pour parler de la sortie de l'école : qui va chercher qui.",
    points: [
      { titre: "1. a devant une personne", texte: "Quand l'action porte sur une personne, on ajoute **a**. Pas pour une chose.",
        deux: [
          { nom: "une personne", ex: [["Recojo a Léo.", "Je vais chercher Léo."]] },
          { nom: "une chose", ex: [["Recojo la mochila.", "Je prends le sac."]] },
        ],
        apres: "Avec *el*, les deux se collent : **veo al tutor**." },
      { titre: "2. recoger", texte: "Seul *yo* change : le g devient j, pour garder le même son.",
        verbe: { v: "recoger", sens: "aller chercher", fr: ["je vais chercher", "tu vas chercher", "il, elle va chercher", "nous allons chercher", "vous allez chercher", "ils, elles vont chercher"] },
        apres: "**coger** change comme *recoger*. En Espagne, c'est « prendre » : *coger el autobús*.",
        exemples: [
          ["¿Quién recoge a los niños hoy?", "Qui va chercher les enfants aujourd'hui ?"],
          ["Veo a la tutora en la entrada.", "Je vois la maîtresse à l'entrée."],
          ["Recojo a Dorian a las cinco.", "Je vais chercher Dorian à cinq heures."],
          ["Cojo el autobús a las ocho.", "Je prends le bus à huit heures.", "cojo = je prends"],
        ] },
    ],
    piege: "N'oublie pas le **a** : **veo a Léo**, pas ~~veo Léo~~.",
  },
  "U10-L2": {
    sert: "Pour ne pas répéter le nom : je l'ai, je les vois.",
    points: [
      { titre: "lo, la, los, las", texte: "Ils remplacent une chose ou une personne, et se mettent **avant** le verbe conjugué.",
        lignes: [["el libro → **lo** tengo", "je l'ai"], ["la mochila → **la** tengo", "je l'ai"], ["los zapatos → **los** tengo", "je les ai"], ["las llaves → **las** tengo", "je les ai"]],
        exemples: [
          ["¿La mochila? La tiene Dorian.", "Le cartable ? C'est Dorian qui l'a."],
          ["¿Los deberes? No los veo.", "Les devoirs ? Je ne les vois pas."],
          ["¿Y Léo? Lo recojo yo.", "Et Léo ? C'est moi qui vais le chercher."],
        ] },
    ],
    piege: "« Je l'ai » : en espagnol, il faut choisir **lo** ou **la**. Pour *la mochila*, c'est **la tengo**, pas ~~lo tengo~~.",
  },
  "U10-L3": {
    sert: "Pour dire « je l'ai oublié », « je dois l'acheter ».",
    points: [
      { titre: "1. Au passé composé : avant haber", texte: "Comme *me* et *te* : jamais entre *he* et le participe.",
        lignes: [["**lo** he olvidado", "je l'ai oublié"], ["**la** he puesto aquí", "je l'ai mise ici"]],
        apres: "Le participe ne change pas : **la he puesto**, même pour *la merienda*." },
      { titre: "2. Avec un infinitif : collé à la fin",
        lignes: [["tengo que comprar**lo**", "je dois l'acheter"], ["voy a hacer**las**", "je vais les faire"]],
        exemples: [
          ["¿El zumo? Lo he comprado esta mañana.", "Le jus ? Je l'ai acheté ce matin."],
          ["¿Las galletas? Las he olvidado en casa.", "Les biscuits ? Je les ai oubliés à la maison."],
          ["¿El bocadillo? Tengo que prepararlo.", "Le sandwich ? Je dois le préparer."],
        ] },
    ],
    piege: "**La he olvidado**, pas ~~he la olvidado~~, et pas ~~la he olvidada~~.",
  },
  "U10-L4": {
    sert: "Pour dire « signe-la », « apporte-le ».",
    points: [
      { titre: "1. À l'impératif : collé à la fin", texte: "Comme *¡Lávate!* : le petit mot se met derrière le verbe, en un seul mot.",
        lignes: [["¡Firma! → **¡Fírmala!**", "Signe-la !"], ["¡Trae! → **¡Tráelo!**", "Apporte-le !"], ["¡Pon! → **¡Ponlos!**", "Mets-les !"]],
        apres: "L'accent garde la voix au même endroit : *firma*, **fírmala**. **Ponlos** n'en a pas besoin." },
      { titre: "2. Les trois places",
        lignes: [["**La** firmo.", "Je la signe."], ["Voy a firmar**la**.", "Je vais la signer."], ["¡Fírma**la**!", "Signe-la !"]],
        exemples: [
          ["¿La autorización? ¡Fírmala, por favor!", "L'autorisation ? Signe-la, s'il te plaît !"],
          ["¿La agenda? ¡Tráela, Dorian!", "Le cahier de liaison ? Apporte-le, Dorian !"],
          ["Ya la he firmado.", "Je l'ai déjà signée."],
        ] },
    ],
    piege: "Quand tu demandes de faire, le petit mot va derrière : **¡Tráelo!**, pas ~~¡Lo trae!~~",
  },
  "U10-L5": {
    sert: "Pour comprendre une date de l'école : quand, où, quoi apporter.",
    points: [
      { titre: "1. que viene = prochain", texte: "Il se met après le jour, la semaine ou le mois.",
        lignes: [["el jueves **que viene**", "jeudi prochain"], ["la semana **que viene**", "la semaine prochaine"], ["el mes **que viene**", "le mois prochain"]] },
      { titre: "2. Les trois questions à poser",
        lignes: [["¿**Cuándo** es?", "C'est quand ?"], ["¿**Dónde** es?", "C'est où ?"], ["¿**Qué** tiene que llevar?", "Qu'est-ce qu'il doit apporter ?"]],
        exemples: [
          ["La excursión es el jueves que viene.", "La sortie est jeudi prochain."],
          ["¿A qué hora es la tutoría?", "À quelle heure est le rendez-vous avec la maîtresse ?"],
          ["¿Léo tiene que llevar un disfraz?", "Léo doit apporter un déguisement ?"],
        ] },
    ],
    piege: "« Jeudi prochain », sans *en* : **el jueves que viene**, pas ~~en el jueves que viene~~.",
  },
  "U10-L6": {
    sert: "Pour parler de Léo avec la maîtresse.",
    points: [
      { titre: "1. le cuesta = il a du mal à", texte: "Il marche comme *gustar* : **a Léo le cuesta** + infinitif.",
        lignes: [["**me cuesta** hablar", "j'ai du mal à parler"], ["**le cuesta** hablar", "il, elle a du mal à parler"]] },
      { titre: "2. Les questions à poser", texte: "Au passé composé pour aujourd'hui, au présent pour en général.",
        exemples: [
          ["¿Cómo ha estado hoy?", "Comment ça s'est passé aujourd'hui ?"],
          ["¿Lo ves contento en clase?", "Tu le trouves content en classe ?"],
          ["¿A Léo le cuesta hablar en clase?", "Léo a du mal à parler en classe ?"],
        ] },
    ],
    piege: "« Léo a du mal à parler » : **a Léo le cuesta hablar**, pas ~~Léo cuesta hablar~~.",
  },
  "U11-L1": {
    sert: "Pour prendre rendez-vous chez le médecin.",
    points: [
      { titre: "1. pedir cita", texte: "« Prendre rendez-vous », sans article. *quería* est plus poli que *quiero*.",
        lignes: [["Quería **pedir cita**.", "Je voudrais prendre rendez-vous."], ["**Tengo cita** a las diez.", "J'ai rendez-vous à dix heures."]] },
      { titre: "2. para : pour qui, pour quand",
        lignes: [["**para** mi hijo", "pour mon fils"], ["**para** mañana", "pour demain"]],
        exemples: [
          ["Quería pedir cita con la pediatra.", "Je voudrais prendre rendez-vous avec la pédiatre."],
          ["Es para mi hijo Léo.", "C'est pour mon fils Léo."],
          ["¿Tiene algo para mañana?", "Vous avez quelque chose pour demain ?"],
        ] },
    ],
    piege: "« Prendre » rendez-vous, c'est **pedir cita**, pas ~~tomar cita~~.",
  },
  "U11-L2": {
    sert: "Pour dire où ça fait mal.",
    points: [
      { titre: "doler", texte: "Il marche comme *gustar* : le verbe suit la partie du corps, le petit mot dit à qui. Et le o devient **ue**.",
        lignes: [["Me **duele** la cabeza.", "J'ai mal à la tête."], ["Le **duelen** los oídos.", "Il, elle a mal aux oreilles."]],
        apres: "Pour demander : **¿Dónde te duele?** à l'enfant, **¿Dónde le duele?** quand le médecin parle de lui.",
        exemples: [
          ["¿Te duele la tripa, Dorian?", "Tu as mal au ventre, Dorian ?"],
          ["A Léo le duele la garganta.", "Léo a mal à la gorge."],
          ["Me duelen los pies.", "J'ai mal aux pieds."],
        ] },
    ],
    piege: "On dit « la tête », pas « ma tête » : **me duele la cabeza**, pas ~~me duele mi cabeza~~.",
  },
  "U11-L3": {
    sert: "Pour décrire les symptômes.",
    points: [
      { titre: "1. tener, sans article",
        lignes: [["tiene **fiebre**", "il, elle a de la fièvre"], ["tiene **tos**", "il, elle tousse"], ["tiene **mocos**", "il, elle a le nez qui coule"]],
        apres: "« Beaucoup de » : **mucha fiebre**, **mucha tos**, **muchos mocos**." },
      { titre: "2. Cette nuit, aujourd'hui : le passé composé",
        lignes: [["**ha vomitado**", "il, elle a vomi"], ["**ha tenido** fiebre", "il, elle a eu de la fièvre"]],
        exemples: [
          ["Léo tiene tos y mocos.", "Léo tousse et a le nez qui coule."],
          ["Ha vomitado esta noche.", "Il a vomi cette nuit."],
          ["¿Ha tenido fiebre hoy?", "Il a eu de la fièvre aujourd'hui ?"],
        ] },
    ],
    piege: "Pas de « de la » : **tiene fiebre**, pas ~~tiene la fiebre~~.",
  },
  "U11-L4": {
    sert: "Pour dire depuis quand, et combien de fois.",
    points: [
      { titre: "1. desde ou desde hace",
        deux: [
          { nom: "desde", texte: "+ un moment : hier, lundi", ex: [["desde ayer", "depuis hier"], ["desde el lunes", "depuis lundi"]] },
          { nom: "desde hace", texte: "+ une durée : deux jours", ex: [["desde hace dos días", "depuis deux jours"]] },
        ],
        apres: "Le verbe reste au présent, comme en français : **tiene fiebre desde ayer**." },
      { titre: "2. Combien de fois, combien de fièvre",
        lignes: [["una **vez**, dos **veces**", "une fois, deux fois"], ["treinta y ocho **y medio**", "38,5 (la fièvre)"]],
        exemples: [
          ["¿Desde cuándo tiene fiebre?", "Depuis quand il a de la fièvre ?"],
          ["Tiene tos desde hace tres días.", "Il tousse depuis trois jours."],
          ["¿Cuántas veces ha vomitado?", "Combien de fois il a vomi ?"],
        ] },
    ],
    piege: "Devant une durée, il faut **hace** : **desde hace dos días**, pas ~~desde dos días~~.",
  },
  "U11-L5": {
    sert: "Pour répondre au médecin : d'habitude, et aujourd'hui.",
    points: [
      { titre: "Le présent ou le passé composé",
        deux: [
          { nom: "normalmente", texte: "l'habitude : le présent", ex: [["Come bien.", "Il mange bien."], ["Duerme bien.", "Il dort bien."]] },
          { nom: "hoy, esta noche", texte: "aujourd'hui : le passé composé", ex: [["Ha comido poco.", "Il a peu mangé."], ["Ha dormido mal.", "Il a mal dormi."]] },
        ],
        exemples: [
          ["Normalmente se acuesta a las nueve.", "D'habitude, il se couche à neuf heures."],
          ["Hoy no ha comido nada.", "Aujourd'hui, il n'a rien mangé."],
          ["Solo ha bebido un poco de leche.", "Il a seulement bu un peu de lait."],
        ] },
    ],
    piege: "Avec *nada* après le verbe, il faut **no** : **no ha comido nada**, pas ~~ha comido nada~~.",
  },
  "U11-L6": {
    sert: "Pour comprendre le traitement, et le répéter.",
    points: [
      { titre: "1. Les mots du traitement",
        lignes: [["**tiene que tomar**", "il, elle doit prendre"], ["**cada** ocho horas", "toutes les huit heures"], ["**durante** cinco días", "pendant cinq jours"], ["tres veces **al día**", "trois fois par jour"]] },
      { titre: "2. ser alérgico a", texte: "Avec *ser*, et le mot s'accorde avec la personne.",
        exemples: [
          ["Tiene que tomar el jarabe cada ocho horas.", "Il doit prendre le sirop toutes les huit heures."],
          ["¿Cuántas veces al día?", "Combien de fois par jour ?"],
          ["¿Antes o después de comer?", "Avant ou après le repas ?"],
          ["¿Es alérgico a algo?", "Il est allergique à quelque chose ?"],
        ] },
    ],
    piege: "« Toutes les huit heures » : **cada ocho horas**, pas ~~todas las ocho horas~~.",
  },
  "U12-L1": {
    sert: "Pour raconter ce que tu as fait hier.",
    points: [
      { titre: "Le passé d'hier : les verbes en ‑ar", texte: "Pour un moment fini : *ayer*, *anoche*, *el sábado pasado*. Le verbe tient en un seul mot, sans *haber*.",
        verbe: { v: "hablar", t: "ps", sens: "parler", fr: ["j'ai parlé", "tu as parlé", "il, elle a parlé", "nous avons parlé", "vous avez parlé", "ils, elles ont parlé"] },
        apres: "*hablamos* est pareil au présent et au passé : c'est *ayer* ou *hoy* qui fait la différence.",
        exemples: [
          ["Ayer trabajé en casa.", "Hier, j'ai travaillé à la maison."],
          ["¿A qué hora cenaste anoche?", "À quelle heure tu as dîné hier soir ?"],
          ["Blanca cocinó para todos.", "Blanca a cuisiné pour tout le monde."],
        ] },
    ],
    piege: "L'accent change tout : **hablo** = je parle, **habló** = il a parlé. Et « j'ai parlé », c'est **hablé**.",
  },
  "U12-L2": {
    sert: "Pour raconter un samedi au parc.",
    points: [
      { titre: "Les verbes en ‑er et en ‑ir", texte: "Au passé, ils ont les mêmes terminaisons.",
        verbe: { v: "comer", t: "ps", sens: "manger", fr: ["j'ai mangé", "tu as mangé", "il, elle a mangé", "nous avons mangé", "vous avez mangé", "ils, elles ont mangé"] },
        lignes: [["sub**í**", "je suis monté"], ["sub**ió**", "il, elle est monté(e)"], ["sub**ieron**", "ils, elles sont monté(e)s"]],
        exemples: [
          ["Los niños corrieron en el parque.", "Les enfants ont couru dans le parc."],
          ["Léo subió al tobogán.", "Léo est monté sur le toboggan."],
          ["¿Qué comisteis ayer?", "Qu'est-ce que vous avez mangé hier ?"],
        ] },
    ],
    piege: "Pas de *ser* pour les verbes de mouvement : « il est monté », c'est **subió**, pas ~~es subido~~.",
  },
  "U12-L3": {
    sert: "Pour choisir entre « he comido » et « comí ».",
    points: [
      { titre: "Le temps est fini, ou pas ?", texte: "Le français dit « j'ai mangé » dans les deux cas. L'espagnol d'Espagne choisit.",
        deux: [
          { nom: "he comido", texte: "pas encore fini : hoy, esta semana, hace un rato", ex: [["Hoy he trabajado.", "Aujourd'hui, j'ai travaillé."]] },
          { nom: "comí", texte: "fini : ayer, el sábado pasado, hace dos días", ex: [["Ayer trabajé.", "Hier, j'ai travaillé."]] },
        ],
        apres: "**hace** + une durée = il y a : *hace dos días*, il y a deux jours.",
        exemples: [
          ["Esta semana he entrenado dos veces.", "Cette semaine, je me suis entraîné deux fois."],
          ["La semana pasada no entrené.", "La semaine dernière, je ne me suis pas entraîné."],
          ["He comido hace un rato.", "J'ai mangé il y a un moment."],
        ] },
    ],
    piege: "Avec *ayer* : **ayer compré pan**, pas ~~ayer he comprado pan~~.",
  },
  "U12-L4": {
    sert: "Pour raconter une sortie du vendredi soir.",
    points: [
      { titre: "L'orthographe change avec yo", texte: "Devant le é, on change une lettre pour garder le même son. Seulement avec *yo*.",
        lignes: [["llegar → lle**gué**", "je suis arrivé"], ["pagar → pa**gué**", "j'ai payé"], ["jugar → ju**gué**", "j'ai joué"], ["buscar → bus**qué**", "j'ai cherché"], ["empezar → empe**cé**", "j'ai commencé"]],
        apres: "Les autres personnes ne changent pas : **llegaste**, **llegó**.",
        exemples: [
          ["El viernes llegué tarde.", "Vendredi, je suis arrivé en retard."],
          ["Tomamos algo con unos amigos.", "Nous avons bu un verre avec des amis."],
          ["¿Quién pagó la cuenta? Pagué yo.", "Qui a payé l'addition ? C'est moi."],
        ] },
    ],
    piege: "**empecé**, **jugué** : au passé, plus de *ie* ni de *ue*. Pas ~~empiecé~~, pas ~~juegué~~.",
  },
  "U12-L5": {
    sert: "Pour raconter un dimanche : qui a dormi, qui a joué.",
    points: [
      { titre: "Les verbes en ‑ir qui changent", texte: "Seulement avec *él, ella* et *ellos, ellas*. Les autres personnes sont régulières.",
        verbe: { v: "dormir", d: "ue", t: "ps", sens: "dormir", fr: ["j'ai dormi", "tu as dormi", "il, elle a dormi", "nous avons dormi", "vous avez dormi", "ils, elles ont dormi"] },
        lignes: [["pedir → p**i**dió", "il, elle a commandé"], ["pedir → p**i**dieron", "ils, elles ont commandé"]],
        exemples: [
          ["Léo durmió mucho el domingo.", "Léo a beaucoup dormi dimanche."],
          ["Los niños pidieron agua.", "Les enfants ont demandé de l'eau."],
          ["¿Dormiste bien anoche?", "Tu as bien dormi la nuit dernière ?"],
        ] },
    ],
    piege: "« Il a dormi » : **durmió**, pas ~~dormió~~. Mais « j'ai dormi » : **dormí**.",
  },
  "U12-L6": {
    sert: "Pour raconter ton week-end en 1 minute.",
    points: [
      { titre: "1. Répondre à ¿Qué tal el finde?",
        lignes: [["Muy bien, **lo pasamos** genial.", "Très bien, c'était génial."], ["**Regular**.", "Bof."], ["Un poco **aburrido**.", "Un peu ennuyeux."]] },
      { titre: "2. Les verbes en ‑se au passé", texte: "Le petit mot reste devant, comme au présent.",
        lignes: [["**me** levanté", "je me suis levé"], ["**nos** acostamos", "on s'est couchés"]],
        exemples: [
          ["Ayer me levanté tarde.", "Hier, je me suis levé tard."],
          ["El sábado lo pasamos muy bien.", "Samedi, on s'est très bien amusés."],
          ["El domingo paseamos y comimos en casa.", "Dimanche, nous nous sommes promenés et nous avons mangé à la maison."],
        ] },
    ],
    piege: "« On s'est bien amusés » : **lo pasamos bien**, avec *lo*. Pas ~~pasamos bien~~.",
  },
  "U13-L1": {
    sert: "Pour raconter où tu es allé, et comment c'était.",
    points: [
      { titre: "1. ir et ser : les mêmes formes", texte: "*ir* et *ser* sont identiques à ce passé. Aucune forme n'a d'accent.",
        verbe: { v: "ir", t: "ps", sens: "aller (et ser, être)", fr: ["je suis allé, j'ai été", "tu es allé, tu as été", "il, elle est allé(e), a été", "nous sommes allés, avons été", "vous êtes allés, avez été", "ils, elles sont allés, ont été"] } },
      { titre: "2. Le sens se devine",
        deux: [
          { nom: "ir", texte: "il y a a derrière", ex: [["Fuimos al cine.", "Nous sommes allés au cinéma."]] },
          { nom: "ser", texte: "il y a un mot qui décrit", ex: [["Fue genial.", "C'était génial."]] },
        ],
        exemples: [
          ["¿Fuiste a la playa?", "Tu es allé à la plage ?"],
          ["¿Cómo fue el viaje?", "Comment s'est passé le voyage ?"],
          ["Primero fuimos al parque.", "D'abord, nous sommes allés au parc."],
        ] },
    ],
    piege: "« Je suis allé » : **fui**. « Il est allé » : **fue**. Ne les échange pas, et pas d'accent.",
  },
  "U13-L2": {
    sert: "Pour raconter un trajet, un retard, un embouteillage.",
    points: [
      { titre: "tener → tuve, estar → estuve", texte: "Le début du verbe change, et les terminaisons n'ont pas d'accent.",
        verbe: { v: "tener", t: "ps", sens: "avoir", fr: ["j'ai eu", "tu as eu", "il, elle a eu", "nous avons eu", "vous avez eu", "ils, elles ont eu"] },
        lignes: [["estar → **estuve**", "j'ai été, je suis resté"], ["estar → **estuvo**", "il, elle a été, est resté(e)"]],
        exemples: [
          ["Tuvimos un atasco.", "Nous avons eu un embouteillage."],
          ["Estuve dos horas en el coche.", "Je suis resté deux heures dans la voiture."],
          ["Ayer tuve que trabajar.", "Hier, j'ai dû travailler."],
        ] },
    ],
    piege: "« Il a eu » : **tuvo**, sans accent. Pas ~~tuvó~~, pas ~~tenió~~.",
  },
  "U13-L3": {
    sert: "Pour raconter un imprévu.",
    points: [
      { titre: "hacer, poder, poner", texte: "Comme *tuve* : le début change, et pas d'accent.",
        verbe: { v: "hacer", t: "ps", sens: "faire", fr: ["j'ai fait", "tu as fait", "il, elle a fait", "nous avons fait", "vous avez fait", "ils, elles ont fait"] },
        lignes: [["poder → **pude**", "j'ai pu"], ["poner → **puse**", "j'ai mis"]],
        apres: "**hizo** prend un z, pour garder le son.",
        exemples: [
          ["¿Qué pasó?", "Qu'est-ce qui s'est passé ?"],
          ["Léo se cayó, pero no fue nada.", "Léo est tombé, mais ce n'était rien."],
          ["Anoche no pude dormir.", "La nuit dernière, je n'ai pas pu dormir."],
          ["¿Qué hiciste el sábado?", "Qu'est-ce que tu as fait samedi ?"],
        ] },
    ],
    piege: "« Il a fait » : **hizo**, pas ~~hació~~, pas ~~hico~~.",
  },
  "U13-L4": {
    sert: "Pour raconter ce que quelqu'un t'a dit.",
    points: [
      { titre: "venir, decir, querer", texte: "Toujours pareil : le début change, et pas d'accent.",
        verbe: { v: "decir", t: "ps", sens: "dire", fr: ["j'ai dit", "tu as dit", "il, elle a dit", "nous avons dit", "vous avez dit", "ils, elles ont dit"] },
        lignes: [["venir → **vine**, **vino**", "je suis venu, il est venu"], ["querer → **quise**, **quiso**", "j'ai voulu, il a voulu"]],
        apres: "**no quiso** veut dire « il a refusé ».",
        exemples: [
          ["El padre de Blanca vino a comer.", "Le père de Blanca est venu déjeuner."],
          ["¿Qué te dijo la tutora?", "Qu'est-ce que la maîtresse t'a dit ?"],
          ["Léo no quiso comer.", "Léo a refusé de manger."],
        ] },
    ],
    piege: "Avec *ellos* : **dijeron**, sans i. Pas ~~dijieron~~.",
  },
  "U14-L1": {
    sert: "Pour raconter tes habitudes d'enfant.",
    points: [
      { titre: "L'imparfait des verbes en ‑ar", texte: "Il sert pour ce qui se répétait avant, comme l'imparfait français.",
        verbe: { v: "jugar", t: "imp", sens: "jouer", fr: ["je jouais", "tu jouais", "il, elle jouait", "nous jouions", "vous jouiez", "ils, elles jouaient"] },
        apres: "*yo* et *él, ella* ont la même forme. Un seul accent, avec *nosotros* : **jugábamos**.",
        exemples: [
          ["De pequeño jugaba al fútbol.", "Petit, je jouais au foot."],
          ["¿Siempre jugabas en la calle?", "Tu jouais toujours dans la rue ?"],
          ["¿Los sábados cenabais tarde?", "Le samedi, vous dîniez tard ?"],
        ] },
    ],
    piege: "Ça s'écrit avec un b : **jugaba**, pas ~~jugava~~.",
  },
  "U14-L2": {
    sert: "Pour raconter l'école d'avant.",
    points: [
      { titre: "Les verbes en ‑er et en ‑ir", texte: "Les mêmes terminaisons pour les deux, avec un accent sur le í à toutes les personnes.",
        verbe: { v: "comer", t: "imp", sens: "manger", fr: ["je mangeais", "tu mangeais", "il, elle mangeait", "nous mangions", "vous mangiez", "ils, elles mangeaient"] },
        lignes: [["viv**ía**", "je vivais"], ["ten**ía**", "j'avais"], ["hac**ía**", "je faisais"]],
        exemples: [
          ["Vivía en Francia.", "Je vivais en France."],
          ["¿Comías en la escuela?", "Tu mangeais à l'école ?"],
          ["¿Tenías muchos juguetes?", "Tu avais beaucoup de jouets ?"],
        ] },
    ],
    piege: "Le *‑aba* est seulement pour les verbes en *‑ar* : **comía**, pas ~~comiba~~.",
  },
  "U14-L3": {
    sert: "Pour dire comment tu étais, petit.",
    points: [
      { titre: "1. ser : j'étais", texte: "Seulement trois verbes sont irréguliers à l'imparfait. Voici le premier.",
        verbe: { v: "ser", t: "imp", sens: "être", fr: ["j'étais", "tu étais", "il, elle était", "nous étions", "vous étiez", "ils, elles étaient"] } },
      { titre: "2. ir et ver",
        lignes: [["ir → **iba**, **ibas**, **iba**…", "j'allais"], ["ver → **veía**, **veías**…", "je voyais"]],
        exemples: [
          ["¿Cómo eras de pequeño?", "Tu étais comment, petit ?"],
          ["¿Eras un niño travieso?", "Tu étais un enfant turbulent ?"],
          ["¿Ibas a la escuela con tus amigos?", "Tu allais à l'école avec tes amis ?"],
          ["Veíamos los dibujos animados.", "Nous regardions les dessins animés."],
        ] },
    ],
    piege: "« Quand j'étais petit » : **cuando era pequeño**, avec *ser*. Pas ~~cuando estaba pequeño~~.",
  },
  "U14-L5": {
    sert: "Pour raconter un accident : le décor, puis ce qui arrive.",
    points: [
      { titre: "Le décor, ou l'action", texte: "Comme en français : « je jouais » et « je suis tombé ».",
        deux: [
          { nom: "jugaba", texte: "le décor, ce qui durait : l'imparfait", ex: [["Hacía sol.", "Il faisait soleil."]] },
          { nom: "me caí", texte: "l'action qui arrive : le passé d'hier", ex: [["Me hice daño.", "Je me suis fait mal."]] },
        ],
        apres: "**mientras** = pendant que. Il annonce le décor : *mientras jugaba*.",
        exemples: [
          ["Mientras jugaba, me caí.", "Pendant que je jouais, je suis tombé."],
          ["¿Qué hacías cuando te caíste?", "Qu'est-ce que tu faisais quand tu es tombé ?"],
          ["Un niño se cayó mientras corría.", "Un enfant est tombé pendant qu'il courait."],
        ] },
    ],
    piege: "Pour le décor, l'imparfait : **mientras jugaba, me caí**, pas ~~mientras jugué, me caí~~.",
  },
  "U15-L1": {
    sert: "Pour raconter une rencontre.",
    points: [
      { titre: "1. conocer = rencontrer la première fois", texte: "Avec le passé d'hier. Et **a** devant la personne.",
        lignes: [["**conocí a** Blanca", "j'ai rencontré Blanca"], ["¿**conociste a** su padre?", "tu as rencontré son père ?"]] },
      { titre: "2. conocerse = se rencontrer", texte: "Le petit mot veut dire « l'un l'autre ».",
        lignes: [["**nos conocimos**", "on s'est rencontrés"], ["**os conocisteis**", "vous vous êtes rencontrés"], ["**se conocieron**", "ils se sont rencontrés"]],
        exemples: [
          ["¿Dónde os conocisteis?", "Où est-ce que vous vous êtes rencontrés ?"],
          ["Se conocieron por casualidad.", "Ils se sont rencontrés par hasard."],
          ["¿Quién os presentó?", "Qui vous a présentés ?"],
        ] },
    ],
    piege: "« J'ai rencontré Blanca » : **conocí a Blanca**, pas ~~encontré a Blanca~~. Le verbe « encontrar », c'est trouver.",
  },
  "U15-L2": {
    sert: "Pour raconter ce que tu ressentais, et ce qui est arrivé.",
    points: [
      { titre: "Les deux passés ensemble",
        deux: [
          { nom: "estaba", texte: "ce que je ressentais : l'imparfait", ex: [["Estaba nervioso.", "J'étais nerveux."]] },
          { nom: "la vi", texte: "ce qui est arrivé : le passé d'hier", ex: [["Me enamoré.", "Je suis tombé amoureux."]] },
        ],
        apres: "**enamorarse de** : *me enamoré de Blanca*, je suis tombé amoureux de Blanca.",
        exemples: [
          ["Cuando la vi, estaba muy nervioso.", "Quand je l'ai vue, j'étais très nerveux."],
          ["No hablaba español.", "Je ne parlais pas espagnol."],
          ["¿Fue un flechazo?", "Ça a été un coup de foudre ?"],
        ] },
    ],
    piege: "« Je l'ai vue » : **la vi**, sans accent. Pas ~~la ví~~.",
  },
  "U15-L3": {
    sert: "Pour dire « il y a deux ans » et « ça fait deux ans ».",
    points: [
      { titre: "hace, ou hace… que",
        deux: [
          { nom: "hace dos años", texte: "il y a : c'est fini, le passé d'hier", ex: [["Hace dos años se mudaron.", "Il y a deux ans, ils ont déménagé."]] },
          { nom: "hace dos años que", texte: "ça fait : ça continue, le présent", ex: [["Hace dos años que viven aquí.", "Ça fait deux ans qu'ils vivent ici."]] },
        ],
        apres: "Pour demander : **¿Cuánto tiempo hace que…?**",
        exemples: [
          ["¿Cuánto tiempo hace que vivís aquí?", "Ça fait combien de temps que vous vivez ici ?"],
          ["¿Cuándo os mudasteis?", "Quand est-ce que vous avez déménagé ?"],
          ["Alquilaron un piso hace un mes.", "Ils ont loué un appartement il y a un mois."],
        ] },
    ],
    piege: "**hace** se met avant la durée : **hace dos años**, pas ~~dos años hace~~.",
  },
  "U15-L4": {
    sert: "Pour raconter ce que l'autre a dit.",
    points: [
      { titre: "1. me dijo que…", texte: "Il faut **que**, même devant *sí* et *no*.",
        lignes: [["me dijo **que sí**", "elle m'a dit oui"], ["me dijo **que no**", "elle m'a dit non"]],
        apres: "La suite est à l'imparfait, comme en français : *me dijo que estaba contenta*, elle m'a dit qu'elle était contente." },
      { titre: "2. me preguntó si…", texte: "Pour une question : **si**, sans accent.",
        lignes: [["me preguntó **si quería**", "il m'a demandé si je voulais"]],
        exemples: [
          ["Le pedí matrimonio y me dijo que sí.", "Je l'ai demandée en mariage et elle m'a dit oui."],
          ["¿Qué te dijo?", "Qu'est-ce qu'elle t'a dit ?"],
          ["Me preguntó si hablaba español.", "Il m'a demandé si je parlais espagnol."],
        ] },
    ],
    piege: "« Elle m'a dit oui » : **me dijo que sí**, pas ~~me dijo sí~~. Et *sí* = oui, *si* = si.",
  },
  "U15-L5": {
    sert: "Pour raconter votre histoire en 2 minutes.",
    points: [
      { titre: "Les trois passés", texte: "Demande-toi : c'était le décor, c'est arrivé un jour, ou c'est lié à maintenant ?",
        lignes: [["al principio no **hablaba**", "le décor : je ne parlais pas"], ["un día nos **conocimos**", "un jour : on s'est rencontrés"], ["este año **hemos preparado**", "cette année : on a préparé"]],
        exemples: [
          ["Al principio no hablaba español.", "Au début, je ne parlais pas espagnol."],
          ["Con el tiempo he aprendido mucho.", "Avec le temps, j'ai beaucoup appris."],
          ["Este año hemos preparado la boda.", "Cette année, nous avons préparé le mariage."],
          ["¿Estás ilusionado con la boda?", "Tu te réjouis pour le mariage ?"],
        ] },
    ],
    piege: "« On s'est rencontrés », c'est arrivé une fois : **nos conocimos**, pas ~~nos conocíamos~~.",
  },
  "U23-L1": {
    sert: "Pour dire qui est qui au mariage.",
    points: [
      { titre: "1. Les rôles en Espagne", texte: "Le *padrino* et la *madrina* accompagnent les mariés. Souvent, c'est le père de la mariée et la mère du marié.",
        lignes: [["**los novios**", "les mariés, le couple"], ["**el padrino**", "le parrain"], ["**la madrina**", "la marraine"], ["**los testigos**", "les témoins"]] },
      { titre: "2. ser ou estar",
        deux: [
          { nom: "ser", texte: "le rôle", ex: [["Es el padrino.", "C'est le parrain."]] },
          { nom: "estar", texte: "l'état, ce jour-là", ex: [["Está nervioso.", "Il est nerveux."]] },
        ],
        exemples: [
          ["¿Quién va a ser el padrino?", "Qui va être le parrain ?"],
          ["¿Quiénes son los testigos?", "Qui sont les témoins ?"],
          ["Los novios están muy contentos.", "Les mariés sont très contents."],
        ] },
    ],
    piege: "**los novios**, au mariage, ce sont les mariés. Avant, *mi novia*, c'est « ma copine » ou « ma fiancée ».",
  },
  "U23-L2": {
    sert: "Pour expliquer une coutume : en Espagne, on fait comme ça.",
    points: [
      { titre: "se + verbe = on", texte: "Pour dire ce que les gens font en général. Le verbe s'accorde avec la chose.",
        lignes: [["**se tira** arroz", "on lance du riz"], ["**se intercambian** las alianzas", "on échange les alliances"], ["**se hace** así", "on fait comme ça"]],
        exemples: [
          ["En España se tira arroz a los novios.", "En Espagne, on lance du riz aux mariés."],
          ["¿Qué se hace en Francia?", "Qu'est-ce qu'on fait en France ?"],
          ["Después de la ceremonia se come mucho.", "Après la cérémonie, on mange beaucoup."],
        ] },
    ],
    piege: "Chose au pluriel, verbe au pluriel : **se intercambian las alianzas**, pas ~~se intercambia las alianzas~~.",
  },
  "U23-L3": {
    sert: "Pour parler des habits, et faire un compliment.",
    points: [
      { titre: "1. llevar ou ponerse",
        deux: [
          { nom: "llevar", texte: "porter, l'avoir sur soi", ex: [["Llevo un traje.", "Je porte un costume."]] },
          { nom: "ponerse", texte: "mettre, l'enfiler", ex: [["Me pongo la corbata.", "Je mets ma cravate."]] },
        ] },
      { titre: "2. Le compliment du jour : estar", texte: "*ser guapo*, c'est en général. *estar guapo*, c'est aujourd'hui, dans cette tenue.",
        exemples: [
          ["¡Qué guapa estás!", "Que tu es belle !"],
          ["Dorian, ¡estás muy guapo con corbata!", "Dorian, tu es très beau avec une cravate !"],
          ["¿Qué vas a llevar en la boda?", "Qu'est-ce que tu vas porter au mariage ?"],
        ] },
    ],
    piege: "L'adjectif vient juste après *qué* : **¡Qué guapa estás!**, pas ~~¡Qué estás guapa!~~",
  },
  "U23-L4": {
    sert: "Pour crier avec tout le monde et porter un toast.",
    points: [
      { titre: "1. Les cris de la fête", texte: "Apprends-les tels quels. Le verbe a une forme spéciale, celle des souhaits.",
        lignes: [["**¡Vivan los novios!**", "Vive les mariés !"], ["**¡Que se besen!**", "Un bisou !"]],
        apres: "Au premier cri, tout le monde répond **¡Vivan!**" },
      { titre: "2. Porter un toast : por",
        lignes: [["**¡Por** los novios!", "Aux mariés !"], ["**¡Por** nosotros!", "À nous !"]],
        exemples: [
          ["¡Un brindis por los novios!", "Un toast pour les mariés !"],
          ["El detalle es para los invitados.", "Le petit cadeau est pour les invités."],
          ["¡Vivan los novios!", "Vive les mariés !"],
        ] },
    ],
    piege: "Pour un toast, c'est **por** : **¡Por los novios!**, pas ~~¡Para los novios!~~ *para*, c'est pour un cadeau.",
  },
  "U23-L5": {
    sert: "Pour discuter avec un invité que tu ne connais pas.",
    points: [
      { titre: "Une question, un temps", texte: "Tu connais déjà tous ces temps. Écoute le verbe de la question, et réponds au même temps.",
        lignes: [["¿De qué **conoces** a Blanca?", "en général : présent"], ["¿**Habéis venido** de lejos?", "aujourd'hui : passé composé"], ["¿Qué tal **fue** el viaje?", "fini : passé d'hier"], ["¿A dónde **vais a ir**?", "bientôt : ir a"]],
        exemples: [
          ["¿De qué conoces a Blanca?", "D'où tu connais Blanca ?"],
          ["¿Habéis venido en coche?", "Vous êtes venus en voiture ?"],
          ["¿A dónde vais de luna de miel?", "Où est-ce que vous partez en lune de miel ?"],
        ] },
    ],
    piege: "N'oublie pas le **a** devant la personne : **¿De qué conoces a Blanca?**, pas ~~¿De qué conoces Blanca?~~",
  },
  "U24-L1": {
    sert: "Pour remercier les invités.",
    points: [
      { titre: "1. gracias por", texte: "Suivi d'un nom, ou d'un verbe à l'infinitif.",
        lignes: [["gracias **por venir**", "merci d'être venus"], ["gracias **por vuestro apoyo**", "merci pour votre soutien"]] },
      { titre: "2. agradecer", texte: "Plus fort que *gracias*. Comme *conocer* : **agradezco** avec *yo*. Et sans *por* derrière.",
        exemples: [
          ["Muchas gracias a todos por venir.", "Merci beaucoup à tous d'être venus."],
          ["Os agradezco el esfuerzo.", "Je vous remercie de cet effort."],
          ["Gracias por vuestra paciencia.", "Merci pour votre patience."],
        ] },
    ],
    piege: "« Merci de venir » : **gracias por venir**, pas ~~gracias de venir~~, pas ~~gracias para venir~~.",
  },
  "U24-L2": {
    sert: "Pour parler à toute la salle.",
    points: [
      { titre: "vosotros, du début à la fin", texte: "Trois choses changent ensemble : le verbe, le petit mot et le possessif.",
        lignes: [["**habéis** venido", "vous êtes venus"], ["**os** quiero", "je vous aime"], ["**vuestra** ayuda", "votre aide"]],
        apres: "Ce qu'ils ont fait pour toi : **me habéis acogido**, vous m'avez accueilli.",
        exemples: [
          ["Querida familia, gracias por venir.", "Chère famille, merci d'être venus."],
          ["Me habéis ayudado mucho.", "Vous m'avez beaucoup aidé."],
          ["Con vosotros me siento en casa.", "Avec vous, je me sens chez moi."],
        ] },
    ],
    piege: "« Je vous aime » : **os quiero**, pas ~~vos quiero~~, pas ~~vosotros quiero~~.",
  },
  "U24-L3": {
    sert: "Pour dire une chose importante à tous.",
    points: [
      { titre: "1. quiero que sepáis que…", texte: "« Je veux que vous sachiez que… ». Comme en français, *saber* prend une forme spéciale après *quiero que*.",
        lignes: [["quiero que **sepas**", "je veux que tu saches"], ["quiero que **sepáis**", "je veux que vous sachiez"], ["quiero que **haya** música", "je veux qu'il y ait de la musique"]] },
      { titre: "2. Après, le présent normal", texte: "Ce que tu annonces est vrai : pas de forme spéciale.",
        exemples: [
          ["Quiero que sepáis que soy muy feliz.", "Je veux que vous sachiez que je suis très heureux."],
          ["Me siento muy afortunado.", "Je me sens très chanceux."],
          ["La familia es lo más importante.", "La famille, c'est le plus important."],
        ] },
    ],
    piege: "**quiero que sepáis**, pas ~~quiero que sabéis~~.",
  },
  "U24-L4": {
    sert: "Pour faire une promesse à Blanca.",
    points: [
      { titre: "1. prometer + infinitif", texte: "Sans *de*, contrairement au français.",
        lignes: [["te prometo **cuidarte**", "je te promets de prendre soin de toi"]] },
      { titre: "2. prometer que + futur", texte: "Le futur : l'infinitif entier, plus **‑é** avec *yo*.",
        lignes: [["estar → **estaré**", "je serai"]],
        apres: "**te** pour Blanca seule, **os** pour elle et les enfants : *os prometo*.",
        exemples: [
          ["Te prometo acompañarte siempre.", "Je te promets de t'accompagner toujours."],
          ["Te prometo que siempre estaré a tu lado.", "Je te promets que je serai toujours à tes côtés."],
          ["En lo bueno y en lo malo.", "Dans les bons et les mauvais moments."],
        ] },
    ],
    piege: "« Je te promets de t'accompagner » : **te prometo acompañarte**, pas ~~te prometo de acompañarte~~.",
  },
  "U24-L5": {
    sert: "Pour dire ton discours devant tout le monde.",
    points: [
      { titre: "1. La voix",
        lignes: [["fa**mi**lia, cora**zón**", "appuie sur la bonne partie"], ["gracias a todos", "d'un seul souffle"], ["¿Estáis bien?", "la voix monte"], ["Estoy muy feliz.", "la voix descend"]],
        apres: "Fais une pause après chaque idée, et respire." },
      { titre: "2. Finir : levantad", texte: "Pour demander à tous : l'infinitif, avec un d à la place du r.",
        lignes: [["levantar → **levantad**", "levez"]],
        exemples: [
          ["Y ahora, ¡levantad las copas!", "Et maintenant, levez vos verres !"],
          ["¡Por Blanca y por todos vosotros!", "À Blanca et à vous tous !"],
          ["Hay que ensayar en voz alta.", "Il faut répéter à voix haute."],
        ] },
    ],
    piege: "À la fin, on entend un d : **¡Levantad las copas!**, pas ~~¡Levantar las copas!~~",
  },
};
