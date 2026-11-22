// Mots à épeler (« J'épelle ») — 30 semaines × 6 mots.
// Progression des sons identique à la lecture (SPEC_DONNEES.md §4) :
// un mot de la semaine N n'utilise que les lettres et les sons vus jusqu'à la semaine N.
// Sons jamais introduits (donc évités) : au/eau, ei, en nasal, ill, ph, h, y, w, -er/-ez finaux, ê, â, à, ç, î, ô, û, ï, œ.
window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };

MT_DATA.epellation = {
  semaines: [
    { semaine: 1, titre: "Sons a, i, o, l, m, p", mots: [
      { mot: "papa", phrase: "Papa porte Ti Paul sur son dos.", emoji: "👨" },
      { mot: "papi", phrase: "Papi est dans le lakou.", emoji: "👴" },
      { mot: "ami", phrase: "Jean est mon ami.", emoji: "" },
      { mot: "lama", phrase: "Le lama a un long cou.", emoji: "🦙" },
      { mot: "la", phrase: "La poule est dans la cour.", emoji: "" },
      { mot: "il", phrase: "Il mange une mangue.", emoji: "" }
    ] },
    { semaine: 2, titre: "Sons u, e, t", mots: [
      { mot: "pile", phrase: "La radio marche avec une pile.", emoji: "🔋" },
      { mot: "lit", phrase: "Le bébé dort dans son lit.", emoji: "🛏️" },
      { mot: "moto", phrase: "Papa monte sur sa moto.", emoji: "🏍️" },
      { mot: "tomate", phrase: "La tomate est rouge.", emoji: "🍅" },
      { mot: "pomme", phrase: "Rose croque une pomme.", emoji: "🍎" },
      { mot: "tulipe", phrase: "La tulipe est une fleur.", emoji: "🌷" }
    ] },
    { semaine: 3, titre: "Sons é, r", mots: [
      { mot: "rat", phrase: "Le rat court vite.", emoji: "🐀" },
      { mot: "mur", phrase: "Le mur de l'école est blanc.", emoji: "🧱" },
      { mot: "tortue", phrase: "La tortue marche lentement.", emoji: "🐢" },
      { mot: "rire", phrase: "Ti Paul aime rire.", emoji: "😂" },
      { mot: "été", phrase: "En été, il fait chaud.", emoji: "☀️" },
      { mot: "épi", phrase: "Maman grille un épi de maïs.", emoji: "🌽" }
    ] },
    { semaine: 4, titre: "Sons s, n", mots: [
      { mot: "salut", phrase: "Salut, Nadège !", emoji: "👋" },
      { mot: "tasse", phrase: "Grand-mère boit une tasse de café.", emoji: "☕" },
      { mot: "piano", phrase: "Rose joue du piano.", emoji: "🎹" },
      { mot: "pilote", phrase: "Le pilote conduit l'avion.", emoji: "👨‍✈️" },
      { mot: "minute", phrase: "Attends une minute, s'il te plaît.", emoji: "⏱️" },
      { mot: "lune", phrase: "La lune brille la nuit.", emoji: "🌙" }
    ] },
    { semaine: 5, titre: "Son d", mots: [
      { mot: "dé", phrase: "Jean lance le dé.", emoji: "🎲" },
      { mot: "radio", phrase: "Papa écoute la radio.", emoji: "📻" },
      { mot: "midi", phrase: "À midi, on mange.", emoji: "🕛" },
      { mot: "salade", phrase: "Maman lave la salade.", emoji: "🥗" },
      { mot: "malade", phrase: "Ti Paul est malade.", emoji: "🤒" },
      { mot: "dodo", phrase: "Le bébé fait dodo.", emoji: "😴" }
    ] },
    { semaine: 6, titre: "Révision : a, i, o, u, é, e, l, m, r, s, p, t, n, d", mots: [
      { mot: "patate", phrase: "La patate est dans le panier.", emoji: "🍠" },
      { mot: "pirate", phrase: "Le pirate a un bateau.", emoji: "🏴‍☠️" },
      { mot: "numéro", phrase: "Quel est ton numéro ?", emoji: "🔢" },
      { mot: "statue", phrase: "La statue est sur la place.", emoji: "🗽" },
      { mot: "mardi", phrase: "Mardi, je vais à l'école.", emoji: "" },
      { mot: "limonade", phrase: "La limonade est bien fraîche.", emoji: "" }
    ] },
    { semaine: 7, titre: "Son ou", mots: [
      { mot: "loup", phrase: "Le loup vit dans le bois.", emoji: "🐺" },
      { mot: "poule", phrase: "La poule pond un œuf.", emoji: "🐔" },
      { mot: "soupe", phrase: "Le samedi, on mange la soupe.", emoji: "🍲" },
      { mot: "roue", phrase: "La roue du vélo tourne.", emoji: "" },
      { mot: "route", phrase: "Le tap-tap roule sur la route.", emoji: "🛣️" },
      { mot: "poupée", phrase: "Nadège coiffe sa poupée.", emoji: "" }
    ] },
    { semaine: 8, titre: "Son on", mots: [
      { mot: "mouton", phrase: "Le mouton mange de l'herbe.", emoji: "🐑" },
      { mot: "pont", phrase: "Le pont passe sur la rivière.", emoji: "🌉" },
      { mot: "melon", phrase: "Le melon est bien sucré.", emoji: "🍈" },
      { mot: "tonton", phrase: "Mon tonton habite à Jacmel.", emoji: "" },
      { mot: "rond", phrase: "Le ballon est rond.", emoji: "⭕" },
      { mot: "monde", phrase: "Il y a du monde au marché.", emoji: "" }
    ] },
    { semaine: 9, titre: "Son an", mots: [
      { mot: "maman", phrase: "Maman va au marché.", emoji: "👩" },
      { mot: "pantalon", phrase: "Jean met son pantalon bleu.", emoji: "👖" },
      { mot: "plante", phrase: "La plante a besoin d'eau.", emoji: "🌱" },
      { mot: "lampe", phrase: "Allume la lampe, s'il te plaît.", emoji: "" },
      { mot: "danse", phrase: "Rose danse au carnaval.", emoji: "💃" },
      { mot: "tante", phrase: "Ma tante vend des mangues.", emoji: "" }
    ] },
    { semaine: 10, titre: "Son oi", mots: [
      { mot: "roi", phrase: "Le roi porte une couronne.", emoji: "👑" },
      { mot: "poire", phrase: "La poire est verte.", emoji: "🍐" },
      { mot: "étoile", phrase: "Une étoile brille dans le ciel.", emoji: "⭐" },
      { mot: "soir", phrase: "Le soir, je fais dodo.", emoji: "🌆" },
      { mot: "trois", phrase: "J'ai trois mangues.", emoji: "3️⃣" },
      { mot: "pois", phrase: "Nous mangeons du riz et pois.", emoji: "" }
    ] },
    { semaine: 11, titre: "Son ch", mots: [
      { mot: "chat", phrase: "Le chat dort sur la chaise.", emoji: "🐱" },
      { mot: "marché", phrase: "Maman achète des fruits au marché.", emoji: "🛒" },
      { mot: "chanson", phrase: "Nous chantons une chanson.", emoji: "🎵" },
      { mot: "dimanche", phrase: "Le dimanche, nous allons à l'église.", emoji: "" },
      { mot: "mouche", phrase: "La mouche vole sur le pain.", emoji: "" },
      { mot: "poche", phrase: "Jean a une bille dans sa poche.", emoji: "" }
    ] },
    { semaine: 12, titre: "Sons è, f", mots: [
      { mot: "frère", phrase: "Mon frère s'appelle Jean.", emoji: "👦" },
      { mot: "mère", phrase: "Ma mère prépare le repas.", emoji: "👩" },
      { mot: "père", phrase: "Mon père travaille au jardin.", emoji: "👨" },
      { mot: "fourmi", phrase: "La fourmi porte une miette.", emoji: "🐜" },
      { mot: "fée", phrase: "La fée a une baguette.", emoji: "🧚" },
      { mot: "fourchette", phrase: "Je mange avec une fourchette.", emoji: "🍴" }
    ] },
    { semaine: 13, titre: "Sons v, b", mots: [
      { mot: "vache", phrase: "La vache donne du lait.", emoji: "🐄" },
      { mot: "bébé", phrase: "Le bébé boit son lait.", emoji: "👶" },
      { mot: "banane", phrase: "Ti Paul mange une banane.", emoji: "🍌" },
      { mot: "vélo", phrase: "Jean roule à vélo.", emoji: "🚲" },
      { mot: "bonbon", phrase: "Rose a un bonbon rouge.", emoji: "🍬" },
      { mot: "avion", phrase: "L'avion vole dans le ciel.", emoji: "✈️" }
    ] },
    { semaine: 14, titre: "Sons c, k (ca, co, cu)", mots: [
      { mot: "coco", phrase: "Papa ouvre un coco.", emoji: "🥥" },
      { mot: "cochon", phrase: "Le cochon est dans la boue.", emoji: "🐷" },
      { mot: "école", phrase: "Je vais à l'école.", emoji: "🏫" },
      { mot: "cabri", phrase: "Le cabri mange des feuilles.", emoji: "🐐" },
      { mot: "café", phrase: "Grand-père boit son café.", emoji: "☕" },
      { mot: "canard", phrase: "Le canard nage dans la mare.", emoji: "🦆" }
    ] },
    { semaine: 15, titre: "Son j", mots: [
      { mot: "jus", phrase: "Je bois un jus de mangue.", emoji: "🧃" },
      { mot: "journal", phrase: "Papa lit le journal.", emoji: "📰" },
      { mot: "jambe", phrase: "Jean saute sur une jambe.", emoji: "🦵" },
      { mot: "bijou", phrase: "Maman porte un joli bijou.", emoji: "💍" },
      { mot: "judo", phrase: "Nadège fait du judo.", emoji: "🥋" },
      { mot: "jupe", phrase: "Rose a une jupe bleue.", emoji: "" }
    ] },
    { semaine: 16, titre: "Son in", mots: [
      { mot: "lapin", phrase: "Le lapin mange une carotte.", emoji: "🐰" },
      { mot: "sapin", phrase: "Le sapin de Noël brille.", emoji: "🎄" },
      { mot: "matin", phrase: "Le matin, je dis bonjour.", emoji: "🌅" },
      { mot: "jardin", phrase: "Papi plante du maïs au jardin.", emoji: "" },
      { mot: "dindon", phrase: "Le dindon fait la roue.", emoji: "🦃" },
      { mot: "chemin", phrase: "Ce chemin mène à l'école.", emoji: "" }
    ] },
    { semaine: 17, titre: "Son eu", mots: [
      { mot: "feu", phrase: "Le feu est très chaud.", emoji: "🔥" },
      { mot: "fleur", phrase: "Rose cueille une fleur.", emoji: "🌸" },
      { mot: "beurre", phrase: "Je mets du beurre sur le pain.", emoji: "🧈" },
      { mot: "bleu", phrase: "La mer est bleue.", emoji: "🔵" },
      { mot: "neuf", phrase: "Jean a neuf billes.", emoji: "9️⃣" },
      { mot: "docteur", phrase: "Le docteur soigne les enfants.", emoji: "🩺" }
    ] },
    { semaine: 18, titre: "Son ai", mots: [
      { mot: "lait", phrase: "Le lait est blanc.", emoji: "🥛" },
      { mot: "pain", phrase: "Maman achète du pain.", emoji: "🍞" },
      { mot: "balai", phrase: "Nadège prend le balai.", emoji: "🧹" },
      { mot: "main", phrase: "Je lève la main.", emoji: "✋" },
      { mot: "semaine", phrase: "Une semaine a sept jours.", emoji: "📅" },
      { mot: "vrai", phrase: "C'est vrai, je le promets.", emoji: "✅" }
    ] },
    { semaine: 19, titre: "Son gn", mots: [
      { mot: "montagne", phrase: "La montagne est très haute.", emoji: "⛰️" },
      { mot: "araignée", phrase: "L'araignée tisse sa toile.", emoji: "🕷️" },
      { mot: "champignon", phrase: "Le champignon pousse sous l'arbre.", emoji: "🍄" },
      { mot: "baignoire", phrase: "Le bébé est dans la baignoire.", emoji: "🛁" },
      { mot: "campagne", phrase: "Grand-mère habite à la campagne.", emoji: "" },
      { mot: "ligne", phrase: "Trace une ligne avec ta règle.", emoji: "" }
    ] },
    { semaine: 20, titre: "Son g (ga, go, gu, ge, gi)", mots: [
      { mot: "tigre", phrase: "Le tigre a des rayures.", emoji: "🐯" },
      { mot: "orange", phrase: "Je presse une orange.", emoji: "🍊" },
      { mot: "mangue", phrase: "La mangue est bien mûre.", emoji: "🥭" },
      { mot: "girafe", phrase: "La girafe a un long cou.", emoji: "🦒" },
      { mot: "légume", phrase: "La carotte est un légume.", emoji: "🥕" },
      { mot: "gomme", phrase: "J'efface avec ma gomme.", emoji: "" }
    ] },
    { semaine: 21, titre: "Son qu ; c doux (ce, ci)", mots: [
      { mot: "quatre", phrase: "Le chat a quatre pattes.", emoji: "4️⃣" },
      { mot: "cinq", phrase: "J'ai cinq doigts à chaque main.", emoji: "5️⃣" },
      { mot: "requin", phrase: "Le requin nage dans la mer.", emoji: "🦈" },
      { mot: "moustique", phrase: "Le moustique pique la nuit.", emoji: "🦟" },
      { mot: "perroquet", phrase: "Le perroquet est vert.", emoji: "🦜" },
      { mot: "brique", phrase: "Le maçon pose une brique.", emoji: "🧱" }
    ] },
    { semaine: 22, titre: "Son z (z, s entre deux voyelles)", mots: [
      { mot: "zèbre", phrase: "Le zèbre a des rayures.", emoji: "🦓" },
      { mot: "zéro", phrase: "Zéro, c'est rien du tout.", emoji: "0️⃣" },
      { mot: "maison", phrase: "Ma maison est jaune.", emoji: "🏠" },
      { mot: "rose", phrase: "La rose sent bon.", emoji: "🌹" },
      { mot: "fraise", phrase: "La fraise est rouge.", emoji: "🍓" },
      { mot: "chaise", phrase: "Assieds-toi sur la chaise.", emoji: "🪑" }
    ] },
    { semaine: 23, titre: "Son x", mots: [
      { mot: "six", phrase: "Nadège a six ans.", emoji: "6️⃣" },
      { mot: "dix", phrase: "Je compte jusqu'à dix.", emoji: "🔟" },
      { mot: "deux", phrase: "J'ai deux yeux.", emoji: "2️⃣" },
      { mot: "taxi", phrase: "Le taxi est jaune.", emoji: "🚕" },
      { mot: "boxe", phrase: "Mon cousin fait de la boxe.", emoji: "🥊" },
      { mot: "noix", phrase: "L'écureuil mange une noix.", emoji: "" }
    ] },
    { semaine: 24, titre: "Petits mots : et, un, une, le, les, dans", mots: [
      { mot: "et", phrase: "Rose et Jean jouent.", emoji: "" },
      { mot: "un", phrase: "J'ai un cabri.", emoji: "" },
      { mot: "une", phrase: "J'ai une poule.", emoji: "" },
      { mot: "le", phrase: "Le chien dort.", emoji: "" },
      { mot: "les", phrase: "Les enfants chantent.", emoji: "" },
      { mot: "dans", phrase: "Le chat est dans la boîte.", emoji: "" }
    ] },
    { semaine: 25, titre: "L'école (et le petit mot avec)", mots: [
      { mot: "avec", phrase: "Je joue avec mon ami.", emoji: "" },
      { mot: "livre", phrase: "J'ouvre mon livre.", emoji: "📖" },
      { mot: "règle", phrase: "Ma règle est longue.", emoji: "📏" },
      { mot: "cartable", phrase: "Mon cartable est lourd.", emoji: "🎒" },
      { mot: "craie", phrase: "La maîtresse écrit avec la craie.", emoji: "" },
      { mot: "ardoise", phrase: "J'écris sur mon ardoise.", emoji: "" }
    ] },
    { semaine: 26, titre: "La maison", mots: [
      { mot: "porte", phrase: "Ferme la porte, s'il te plaît.", emoji: "🚪" },
      { mot: "table", phrase: "Le repas est sur la table.", emoji: "" },
      { mot: "cuisine", phrase: "Maman est dans la cuisine.", emoji: "" },
      { mot: "savon", phrase: "Je me lave avec du savon.", emoji: "🧼" },
      { mot: "marmite", phrase: "Le riz cuit dans la marmite.", emoji: "" },
      { mot: "verre", phrase: "Je bois un verre d'eau.", emoji: "" }
    ] },
    { semaine: 27, titre: "La famille", mots: [
      { mot: "cousin", phrase: "Mon cousin habite aux Cayes.", emoji: "" },
      { mot: "cousine", phrase: "Ma cousine s'appelle Nadège.", emoji: "" },
      { mot: "oncle", phrase: "Mon oncle a un tap-tap.", emoji: "" },
      { mot: "mamie", phrase: "Mamie raconte une histoire.", emoji: "👵" },
      { mot: "parrain", phrase: "Mon parrain m'offre un cadeau.", emoji: "" },
      { mot: "marraine", phrase: "Ma marraine est gentille.", emoji: "" }
    ] },
    { semaine: 28, titre: "Le corps", mots: [
      { mot: "bras", phrase: "Papa a des bras forts.", emoji: "💪" },
      { mot: "dos", phrase: "Le sac est sur mon dos.", emoji: "" },
      { mot: "bouche", phrase: "Je mange avec ma bouche.", emoji: "👄" },
      { mot: "doigt", phrase: "Je montre la lune du doigt.", emoji: "☝️" },
      { mot: "langue", phrase: "Le chien tire la langue.", emoji: "👅" },
      { mot: "genou", phrase: "Jean a mal au genou.", emoji: "" }
    ] },
    { semaine: 29, titre: "Animaux et fruits d'Haïti", mots: [
      { mot: "corossol", phrase: "Le jus de corossol est délicieux.", emoji: "" },
      { mot: "avocat", phrase: "L'avocat est vert.", emoji: "🥑" },
      { mot: "poisson", phrase: "Le poisson nage dans la mer.", emoji: "🐟" },
      { mot: "citron", phrase: "Le citron est acide.", emoji: "🍋" },
      { mot: "souris", phrase: "La souris a peur du chat.", emoji: "🐭" },
      { mot: "cheval", phrase: "Le cheval galope dans le champ.", emoji: "🐎" }
    ] },
    { semaine: 30, titre: "Mon pays : révision", mots: [
      { mot: "riz", phrase: "Nous mangeons du riz et pois.", emoji: "🍚" },
      { mot: "plage", phrase: "La plage de Jacmel est belle.", emoji: "🏖️" },
      { mot: "morne", phrase: "Le cabri monte sur le morne.", emoji: "" },
      { mot: "carnaval", phrase: "Le carnaval est une grande fête.", emoji: "🎭" },
      { mot: "citadelle", phrase: "La Citadelle est près du Cap-Haïtien.", emoji: "🏰" },
      { mot: "rouge", phrase: "Le drapeau d'Haïti est bleu et rouge.", emoji: "🔴" }
    ] }
  ],
  noms_lettres: {
    a: "a", b: "bé", c: "cé", d: "dé", e: "eu", f: "èfe", g: "gé", h: "ache", i: "i", j: "ji",
    k: "ka", l: "èle", m: "ème", n: "ène", o: "o", p: "pé", q: "ku", r: "ère", s: "èsse", t: "té",
    u: "u", v: "vé", w: "double vé", x: "ixe", y: "i grec", z: "zède",
    "é": "é accent aigu", "è": "è accent grave", "ê": "ê accent circonflexe", "ë": "e tréma",
    "à": "a accent grave", "â": "a accent circonflexe", "ç": "cé cédille",
    "î": "i accent circonflexe", "ï": "i tréma", "ô": "o accent circonflexe",
    "û": "u accent circonflexe", "ù": "u accent grave", "ü": "u tréma", "œ": "o e collés"
  }
};
