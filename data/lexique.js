// Lexique commun de « Mon tuteur » (1AF).
// Format : { id, fr, art, pluriel, kr, en, theme, emoji }  — voir SPEC_DONNEES.md §3.
// kr = créole haïtien (graphie officielle IPN). en = "" si le mot n'est pas enseigné en anglais.
// Remarque : quelques noms sont non comptables (riz, lait, jus…) ; `art` donne seulement le genre.
window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };

MT_DATA.lexique.push(
  // ---------- La classe ----------
  { id: "ecole", fr: "école", art: "une", pluriel: "écoles", kr: "lekòl", en: "school", theme: "classe", emoji: "🏫" },
  { id: "livre", fr: "livre", art: "un", pluriel: "livres", kr: "liv", en: "book", theme: "classe", emoji: "📖" },
  { id: "crayon", fr: "crayon", art: "un", pluriel: "crayons", kr: "kreyon", en: "pencil", theme: "classe", emoji: "✏️" },
  { id: "cahier", fr: "cahier", art: "un", pluriel: "cahiers", kr: "kaye", en: "notebook", theme: "classe", emoji: "📓" },
  { id: "regle", fr: "règle", art: "une", pluriel: "règles", kr: "règ", en: "ruler", theme: "classe", emoji: "📏" },
  { id: "sac", fr: "sac", art: "un", pluriel: "sacs", kr: "sak", en: "bag", theme: "classe", emoji: "🎒" },
  { id: "maitresse", fr: "maîtresse", art: "une", pluriel: "maîtresses", kr: "mètrès", en: "teacher", theme: "classe", emoji: "👩‍🏫" },
  { id: "ordinateur", fr: "ordinateur", art: "un", pluriel: "ordinateurs", kr: "òdinatè", en: "computer", theme: "classe", emoji: "💻" },
  { id: "cloche", fr: "cloche", art: "une", pluriel: "cloches", kr: "klòch", en: "bell", theme: "classe", emoji: "🔔" },
  { id: "pinceau", fr: "pinceau", art: "un", pluriel: "pinceaux", kr: "penso", en: "paintbrush", theme: "classe", emoji: "🖌️" },
  { id: "stylo", fr: "stylo", art: "un", pluriel: "stylos", kr: "plim", en: "pen", theme: "classe", emoji: "🖊️" },

  // ---------- La maison ----------
  { id: "maison", fr: "maison", art: "une", pluriel: "maisons", kr: "kay", en: "house", theme: "maison", emoji: "🏠" },
  { id: "porte", fr: "porte", art: "une", pluriel: "portes", kr: "pòt", en: "door", theme: "maison", emoji: "🚪" },
  { id: "lit", fr: "lit", art: "un", pluriel: "lits", kr: "kabann", en: "bed", theme: "maison", emoji: "🛏️" },
  { id: "chaise", fr: "chaise", art: "une", pluriel: "chaises", kr: "chèz", en: "chair", theme: "maison", emoji: "🪑" },
  { id: "cle", fr: "clé", art: "une", pluriel: "clés", kr: "kle", en: "key", theme: "maison", emoji: "🔑" },
  { id: "savon", fr: "savon", art: "un", pluriel: "savons", kr: "savon", en: "soap", theme: "maison", emoji: "🧼" },
  { id: "balai", fr: "balai", art: "un", pluriel: "balais", kr: "bale", en: "broom", theme: "maison", emoji: "🧹" },
  { id: "cuillere", fr: "cuillère", art: "une", pluriel: "cuillères", kr: "kiyè", en: "spoon", theme: "maison", emoji: "🥄" },
  { id: "fourchette", fr: "fourchette", art: "une", pluriel: "fourchettes", kr: "fouchèt", en: "fork", theme: "maison", emoji: "🍴" },
  { id: "bol", fr: "bol", art: "un", pluriel: "bols", kr: "bòl", en: "bowl", theme: "maison", emoji: "🥣" },
  { id: "television", fr: "télévision", art: "une", pluriel: "télévisions", kr: "televizyon", en: "television", theme: "maison", emoji: "📺" },
  { id: "telephone", fr: "téléphone", art: "un", pluriel: "téléphones", kr: "telefòn", en: "phone", theme: "maison", emoji: "📱" },
  { id: "radio", fr: "radio", art: "une", pluriel: "radios", kr: "radyo", en: "radio", theme: "maison", emoji: "📻" },
  { id: "bougie", fr: "bougie", art: "une", pluriel: "bougies", kr: "bouji", en: "candle", theme: "maison", emoji: "🕯️" },
  { id: "panier", fr: "panier", art: "un", pluriel: "paniers", kr: "panye", en: "basket", theme: "maison", emoji: "🧺" },
  { id: "parapluie", fr: "parapluie", art: "un", pluriel: "parapluies", kr: "parapli", en: "umbrella", theme: "maison", emoji: "☂️" },

  // ---------- La famille ----------
  { id: "papa", fr: "papa", art: "un", pluriel: "papas", kr: "papa", en: "father", theme: "famille", emoji: "👨" },
  { id: "maman", fr: "maman", art: "une", pluriel: "mamans", kr: "manman", en: "mother", theme: "famille", emoji: "👩" },
  { id: "bebe", fr: "bébé", art: "un", pluriel: "bébés", kr: "bebe", en: "baby", theme: "famille", emoji: "👶" },
  { id: "frere", fr: "frère", art: "un", pluriel: "frères", kr: "frè", en: "brother", theme: "famille", emoji: "👦" },
  { id: "soeur", fr: "sœur", art: "une", pluriel: "sœurs", kr: "sè", en: "sister", theme: "famille", emoji: "👧" },
  { id: "grand-pere", fr: "grand-père", art: "un", pluriel: "grands-pères", kr: "granpapa", en: "grandpa", theme: "famille", emoji: "👴" },
  { id: "grand-mere", fr: "grand-mère", art: "une", pluriel: "grands-mères", kr: "granmanman", en: "grandma", theme: "famille", emoji: "👵" },
  { id: "famille", fr: "famille", art: "une", pluriel: "familles", kr: "fanmi", en: "family", theme: "famille", emoji: "👪" },
  { id: "enfant", fr: "enfant", art: "un", pluriel: "enfants", kr: "timoun", en: "child", theme: "famille", emoji: "🧒" },

  // ---------- Le corps ----------
  { id: "oeil", fr: "œil", art: "un", pluriel: "yeux", kr: "je", en: "eye", theme: "corps", emoji: "👁️" },
  { id: "nez", fr: "nez", art: "un", pluriel: "nez", kr: "nen", en: "nose", theme: "corps", emoji: "👃" },
  { id: "bouche", fr: "bouche", art: "une", pluriel: "bouches", kr: "bouch", en: "mouth", theme: "corps", emoji: "👄" },
  { id: "oreille", fr: "oreille", art: "une", pluriel: "oreilles", kr: "zòrèy", en: "ear", theme: "corps", emoji: "👂" },
  { id: "main", fr: "main", art: "une", pluriel: "mains", kr: "men", en: "hand", theme: "corps", emoji: "✋" },
  { id: "pied", fr: "pied", art: "un", pluriel: "pieds", kr: "pye", en: "foot", theme: "corps", emoji: "🦶" },
  { id: "jambe", fr: "jambe", art: "une", pluriel: "jambes", kr: "janm", en: "leg", theme: "corps", emoji: "🦵" },
  { id: "dent", fr: "dent", art: "une", pluriel: "dents", kr: "dan", en: "tooth", theme: "corps", emoji: "🦷" },
  { id: "bras", fr: "bras", art: "un", pluriel: "bras", kr: "bra", en: "arm", theme: "corps", emoji: "💪" },
  { id: "langue", fr: "langue", art: "une", pluriel: "langues", kr: "lang", en: "tongue", theme: "corps", emoji: "👅" },
  { id: "doigt", fr: "doigt", art: "un", pluriel: "doigts", kr: "dwèt", en: "finger", theme: "corps", emoji: "☝️" },
  { id: "coeur", fr: "cœur", art: "un", pluriel: "cœurs", kr: "kè", en: "heart", theme: "corps", emoji: "❤️" },
  { id: "os", fr: "os", art: "un", pluriel: "os", kr: "zo", en: "bone", theme: "corps", emoji: "🦴" },

  // ---------- Les animaux ----------
  { id: "poule", fr: "poule", art: "une", pluriel: "poules", kr: "poul", en: "hen", theme: "animaux", emoji: "🐔" },
  { id: "coq", fr: "coq", art: "un", pluriel: "coqs", kr: "kòk", en: "rooster", theme: "animaux", emoji: "🐓" },
  { id: "cabri", fr: "cabri", art: "un", pluriel: "cabris", kr: "kabrit", en: "goat", theme: "animaux", emoji: "🐐" },
  { id: "cochon", fr: "cochon", art: "un", pluriel: "cochons", kr: "kochon", en: "pig", theme: "animaux", emoji: "🐷" },
  { id: "ane", fr: "âne", art: "un", pluriel: "ânes", kr: "bourik", en: "donkey", theme: "animaux", emoji: "🐴" }, // À VÉRIFIER : pas d'émoji « âne » avant Unicode 15 ; 🐴 (tête de cheval) utilisé, pas de « cheval » dans le lexique pour éviter la confusion
  { id: "boeuf", fr: "bœuf", art: "un", pluriel: "bœufs", kr: "bèf", en: "ox", theme: "animaux", emoji: "🐂" },
  { id: "vache", fr: "vache", art: "une", pluriel: "vaches", kr: "vach", en: "cow", theme: "animaux", emoji: "🐄" },
  { id: "chat", fr: "chat", art: "un", pluriel: "chats", kr: "chat", en: "cat", theme: "animaux", emoji: "🐱" },
  { id: "chien", fr: "chien", art: "un", pluriel: "chiens", kr: "chen", en: "dog", theme: "animaux", emoji: "🐶" },
  { id: "mouton", fr: "mouton", art: "un", pluriel: "moutons", kr: "mouton", en: "sheep", theme: "animaux", emoji: "🐑" },
  { id: "lapin", fr: "lapin", art: "un", pluriel: "lapins", kr: "lapen", en: "rabbit", theme: "animaux", emoji: "🐰" },
  { id: "poisson", fr: "poisson", art: "un", pluriel: "poissons", kr: "pwason", en: "fish", theme: "animaux", emoji: "🐟" },
  { id: "oiseau", fr: "oiseau", art: "un", pluriel: "oiseaux", kr: "zwazo", en: "bird", theme: "animaux", emoji: "🐦" },
  { id: "canard", fr: "canard", art: "un", pluriel: "canards", kr: "kanna", en: "duck", theme: "animaux", emoji: "🦆" },
  { id: "souris", fr: "souris", art: "une", pluriel: "souris", kr: "sourit", en: "mouse", theme: "animaux", emoji: "🐭" },
  { id: "serpent", fr: "serpent", art: "un", pluriel: "serpents", kr: "koulèv", en: "snake", theme: "animaux", emoji: "🐍" },
  { id: "tortue", fr: "tortue", art: "une", pluriel: "tortues", kr: "tòti", en: "turtle", theme: "animaux", emoji: "🐢" },
  { id: "papillon", fr: "papillon", art: "un", pluriel: "papillons", kr: "papiyon", en: "butterfly", theme: "animaux", emoji: "🦋" },
  { id: "fourmi", fr: "fourmi", art: "une", pluriel: "fourmis", kr: "foumi", en: "ant", theme: "animaux", emoji: "🐜" },
  { id: "abeille", fr: "abeille", art: "une", pluriel: "abeilles", kr: "myèl", en: "bee", theme: "animaux", emoji: "🐝" },
  { id: "crabe", fr: "crabe", art: "un", pluriel: "crabes", kr: "krab", en: "crab", theme: "animaux", emoji: "🦀" },
  { id: "grenouille", fr: "grenouille", art: "une", pluriel: "grenouilles", kr: "krapo", en: "frog", theme: "animaux", emoji: "🐸" },
  { id: "singe", fr: "singe", art: "un", pluriel: "singes", kr: "makak", en: "monkey", theme: "animaux", emoji: "🐒" },
  { id: "anolis", fr: "anolis", art: "un", pluriel: "anolis", kr: "zandolit", en: "lizard", theme: "animaux", emoji: "🦎" },
  { id: "dinde", fr: "dinde", art: "une", pluriel: "dindes", kr: "kodenn", en: "turkey", theme: "animaux", emoji: "🦃" },
  { id: "araignee", fr: "araignée", art: "une", pluriel: "araignées", kr: "zarenyen", en: "spider", theme: "animaux", emoji: "🕷️" }, // À VÉRIFIER : « zarenyen » (variante « arenyen »)
  { id: "elephant", fr: "éléphant", art: "un", pluriel: "éléphants", kr: "elefan", en: "elephant", theme: "animaux", emoji: "🐘" },
  { id: "lion", fr: "lion", art: "un", pluriel: "lions", kr: "lyon", en: "lion", theme: "animaux", emoji: "🦁" },
  { id: "requin", fr: "requin", art: "un", pluriel: "requins", kr: "reken", en: "shark", theme: "animaux", emoji: "🦈" },
  { id: "moustique", fr: "moustique", art: "un", pluriel: "moustiques", kr: "marengwen", en: "", theme: "animaux", emoji: "🦟" },

  // ---------- Les fruits ----------
  { id: "mangue", fr: "mangue", art: "une", pluriel: "mangues", kr: "mango", en: "mango", theme: "fruits", emoji: "🥭" },
  { id: "corossol", fr: "corossol", art: "un", pluriel: "corossols", kr: "kowosòl", en: "", theme: "fruits", emoji: "" }, // À VÉRIFIER : aucun émoji « corossol » → prévoir une image
  { id: "goyave", fr: "goyave", art: "une", pluriel: "goyaves", kr: "gwayav", en: "", theme: "fruits", emoji: "" }, // À VÉRIFIER : aucun émoji « goyave » → prévoir une image
  { id: "avocat", fr: "avocat", art: "un", pluriel: "avocats", kr: "zaboka", en: "avocado", theme: "fruits", emoji: "🥑" },
  { id: "orange", fr: "orange", art: "une", pluriel: "oranges", kr: "zoranj", en: "orange", theme: "fruits", emoji: "🍊" },
  { id: "banane", fr: "banane", art: "une", pluriel: "bananes", kr: "fig", en: "banana", theme: "fruits", emoji: "🍌" }, // À VÉRIFIER : « fig » = banane douce ; « bannann » = banane plantain
  { id: "coco", fr: "coco", art: "un", pluriel: "cocos", kr: "kokoye", en: "coconut", theme: "fruits", emoji: "🥥" },
  { id: "citron", fr: "citron", art: "un", pluriel: "citrons", kr: "sitwon", en: "lemon", theme: "fruits", emoji: "🍋" },
  { id: "ananas", fr: "ananas", art: "un", pluriel: "ananas", kr: "anana", en: "pineapple", theme: "fruits", emoji: "🍍" },
  { id: "pasteque", fr: "pastèque", art: "une", pluriel: "pastèques", kr: "melon dlo", en: "watermelon", theme: "fruits", emoji: "🍉" },
  { id: "raisin", fr: "raisin", art: "un", pluriel: "raisins", kr: "rezen", en: "grapes", theme: "fruits", emoji: "🍇" },
  { id: "fraise", fr: "fraise", art: "une", pluriel: "fraises", kr: "frèz", en: "strawberry", theme: "fruits", emoji: "🍓" },
  { id: "pomme", fr: "pomme", art: "une", pluriel: "pommes", kr: "pòm", en: "apple", theme: "fruits", emoji: "🍎" },
  { id: "cerise", fr: "cerise", art: "une", pluriel: "cerises", kr: "seriz", en: "cherry", theme: "fruits", emoji: "🍒" },

  // ---------- Les aliments ----------
  { id: "riz", fr: "riz", art: "un", pluriel: "riz", kr: "diri", en: "rice", theme: "aliments", emoji: "🍚" }, // non comptable
  { id: "pois", fr: "pois", art: "un", pluriel: "pois", kr: "pwa", en: "", theme: "aliments", emoji: "" }, // À VÉRIFIER : aucun émoji « haricots » avant Unicode 14 → prévoir une image
  { id: "pain", fr: "pain", art: "un", pluriel: "pains", kr: "pen", en: "bread", theme: "aliments", emoji: "🍞" },
  { id: "lait", fr: "lait", art: "un", pluriel: "laits", kr: "lèt", en: "milk", theme: "aliments", emoji: "🥛" }, // non comptable
  { id: "oeuf", fr: "œuf", art: "un", pluriel: "œufs", kr: "ze", en: "egg", theme: "aliments", emoji: "🥚" },
  { id: "fromage", fr: "fromage", art: "un", pluriel: "fromages", kr: "fwomaj", en: "cheese", theme: "aliments", emoji: "🧀" },
  { id: "soupe", fr: "soupe", art: "une", pluriel: "soupes", kr: "soup", en: "soup", theme: "aliments", emoji: "🍲" },
  { id: "mais", fr: "maïs", art: "un", pluriel: "maïs", kr: "mayi", en: "corn", theme: "aliments", emoji: "🌽" },
  { id: "patate", fr: "patate", art: "une", pluriel: "patates", kr: "patat", en: "", theme: "aliments", emoji: "🍠" },
  { id: "gateau", fr: "gâteau", art: "un", pluriel: "gâteaux", kr: "gato", en: "cake", theme: "aliments", emoji: "🎂" },
  { id: "bonbon", fr: "bonbon", art: "un", pluriel: "bonbons", kr: "sirèt", en: "candy", theme: "aliments", emoji: "🍬" },
  { id: "glace", fr: "glace", art: "une", pluriel: "glaces", kr: "krèm", en: "ice cream", theme: "aliments", emoji: "🍦" },
  { id: "jus", fr: "jus", art: "un", pluriel: "jus", kr: "ji", en: "juice", theme: "aliments", emoji: "🧃" },
  { id: "carotte", fr: "carotte", art: "une", pluriel: "carottes", kr: "kawòt", en: "carrot", theme: "aliments", emoji: "🥕" },
  { id: "tomate", fr: "tomate", art: "une", pluriel: "tomates", kr: "tomat", en: "tomato", theme: "aliments", emoji: "🍅" },
  { id: "piment", fr: "piment", art: "un", pluriel: "piments", kr: "piman", en: "", theme: "aliments", emoji: "🌶️" },

  // ---------- La nature ----------
  { id: "soleil", fr: "soleil", art: "un", pluriel: "soleils", kr: "solèy", en: "sun", theme: "nature", emoji: "☀️" },
  { id: "lune", fr: "lune", art: "une", pluriel: "lunes", kr: "lalin", en: "moon", theme: "nature", emoji: "🌙" },
  { id: "etoile", fr: "étoile", art: "une", pluriel: "étoiles", kr: "zetwal", en: "star", theme: "nature", emoji: "⭐" },
  { id: "arbre", fr: "arbre", art: "un", pluriel: "arbres", kr: "pyebwa", en: "tree", theme: "nature", emoji: "🌳" },
  { id: "fleur", fr: "fleur", art: "une", pluriel: "fleurs", kr: "flè", en: "flower", theme: "nature", emoji: "🌸" },
  { id: "mer", fr: "mer", art: "une", pluriel: "mers", kr: "lanmè", en: "sea", theme: "nature", emoji: "🌊" },
  { id: "pluie", fr: "pluie", art: "une", pluriel: "pluies", kr: "lapli", en: "rain", theme: "nature", emoji: "🌧️" },
  { id: "nuage", fr: "nuage", art: "un", pluriel: "nuages", kr: "nwaj", en: "cloud", theme: "nature", emoji: "☁️" },
  { id: "montagne", fr: "montagne", art: "une", pluriel: "montagnes", kr: "mòn", en: "mountain", theme: "nature", emoji: "⛰️" },
  { id: "plage", fr: "plage", art: "une", pluriel: "plages", kr: "plaj", en: "beach", theme: "nature", emoji: "🏖️" },
  { id: "feu", fr: "feu", art: "un", pluriel: "feux", kr: "dife", en: "fire", theme: "nature", emoji: "🔥" },
  { id: "palmier", fr: "palmier", art: "un", pluriel: "palmiers", kr: "palmis", en: "", theme: "nature", emoji: "🌴" },
  { id: "feuille", fr: "feuille", art: "une", pluriel: "feuilles", kr: "fèy", en: "leaf", theme: "nature", emoji: "🍃" },
  { id: "arc-en-ciel", fr: "arc-en-ciel", art: "un", pluriel: "arcs-en-ciel", kr: "lakansyèl", en: "rainbow", theme: "nature", emoji: "🌈" },
  { id: "eclair", fr: "éclair", art: "un", pluriel: "éclairs", kr: "zèklè", en: "", theme: "nature", emoji: "⚡" },

  // ---------- Les vêtements ----------
  { id: "robe", fr: "robe", art: "une", pluriel: "robes", kr: "wòb", en: "dress", theme: "vetements", emoji: "👗" },
  { id: "chemise", fr: "chemise", art: "une", pluriel: "chemises", kr: "chemiz", en: "shirt", theme: "vetements", emoji: "👔" },
  { id: "pantalon", fr: "pantalon", art: "un", pluriel: "pantalons", kr: "pantalon", en: "pants", theme: "vetements", emoji: "👖" },
  { id: "chaussure", fr: "chaussure", art: "une", pluriel: "chaussures", kr: "soulye", en: "shoe", theme: "vetements", emoji: "👟" },
  { id: "chaussette", fr: "chaussette", art: "une", pluriel: "chaussettes", kr: "chosèt", en: "sock", theme: "vetements", emoji: "🧦" },
  { id: "chapeau", fr: "chapeau", art: "un", pluriel: "chapeaux", kr: "chapo", en: "hat", theme: "vetements", emoji: "👒" },
  { id: "casquette", fr: "casquette", art: "une", pluriel: "casquettes", kr: "kaskèt", en: "cap", theme: "vetements", emoji: "🧢" },
  { id: "short", fr: "short", art: "un", pluriel: "shorts", kr: "chòt", en: "shorts", theme: "vetements", emoji: "🩳" }, // À VÉRIFIER : graphie « chòt »
  { id: "manteau", fr: "manteau", art: "un", pluriel: "manteaux", kr: "manto", en: "coat", theme: "vetements", emoji: "🧥" },
  { id: "sandale", fr: "sandale", art: "une", pluriel: "sandales", kr: "sandal", en: "", theme: "vetements", emoji: "👡" },

  // ---------- Les transports ----------
  { id: "tap-tap", fr: "tap-tap", art: "un", pluriel: "tap-taps", kr: "taptap", en: "", theme: "transport", emoji: "🚌" },
  { id: "voiture", fr: "voiture", art: "une", pluriel: "voitures", kr: "machin", en: "car", theme: "transport", emoji: "🚗" },
  { id: "moto", fr: "moto", art: "une", pluriel: "motos", kr: "moto", en: "", theme: "transport", emoji: "🏍️" },
  { id: "velo", fr: "vélo", art: "un", pluriel: "vélos", kr: "bisiklèt", en: "bike", theme: "transport", emoji: "🚲" },
  { id: "avion", fr: "avion", art: "un", pluriel: "avions", kr: "avyon", en: "plane", theme: "transport", emoji: "✈️" },
  { id: "bateau", fr: "bateau", art: "un", pluriel: "bateaux", kr: "bato", en: "boat", theme: "transport", emoji: "⛵" },
  { id: "camion", fr: "camion", art: "un", pluriel: "camions", kr: "kamyon", en: "truck", theme: "transport", emoji: "🚚" },
  { id: "taxi", fr: "taxi", art: "un", pluriel: "taxis", kr: "taksi", en: "taxi", theme: "transport", emoji: "🚕" },
  { id: "ambulance", fr: "ambulance", art: "une", pluriel: "ambulances", kr: "anbilans", en: "", theme: "transport", emoji: "🚑" },
  { id: "helicoptere", fr: "hélicoptère", art: "un", pluriel: "hélicoptères", kr: "elikoptè", en: "", theme: "transport", emoji: "🚁" },

  // ---------- Les couleurs ----------
  { id: "rouge", fr: "rouge", art: "un", pluriel: "rouges", kr: "wouj", en: "red", theme: "couleurs", emoji: "🔴" },
  { id: "bleu", fr: "bleu", art: "un", pluriel: "bleus", kr: "ble", en: "blue", theme: "couleurs", emoji: "🔵" },
  { id: "jaune", fr: "jaune", art: "un", pluriel: "jaunes", kr: "jòn", en: "yellow", theme: "couleurs", emoji: "🟡" },
  { id: "vert", fr: "vert", art: "un", pluriel: "verts", kr: "vèt", en: "green", theme: "couleurs", emoji: "🟢" },
  { id: "couleur-orange", fr: "orange", art: "un", pluriel: "orange", kr: "zoranj", en: "orange", theme: "couleurs", emoji: "🟠" },
  { id: "violet", fr: "violet", art: "un", pluriel: "violets", kr: "vyolèt", en: "purple", theme: "couleurs", emoji: "🟣" },
  { id: "noir", fr: "noir", art: "un", pluriel: "noirs", kr: "nwa", en: "black", theme: "couleurs", emoji: "⚫" },
  { id: "blanc", fr: "blanc", art: "un", pluriel: "blancs", kr: "blan", en: "white", theme: "couleurs", emoji: "⚪" },
  { id: "rose", fr: "rose", art: "un", pluriel: "roses", kr: "woz", en: "pink", theme: "couleurs", emoji: "💗" }, // pas de rond rose avant Unicode 15 : cœur rose
  { id: "marron", fr: "marron", art: "un", pluriel: "marron", kr: "mawon", en: "brown", theme: "couleurs", emoji: "🟤" },

  // ---------- Les nombres ----------
  { id: "nombre-1", fr: "un", art: "un", pluriel: "un", kr: "en", en: "one", theme: "nombres", emoji: "1️⃣" },
  { id: "nombre-2", fr: "deux", art: "un", pluriel: "deux", kr: "de", en: "two", theme: "nombres", emoji: "2️⃣" },
  { id: "nombre-3", fr: "trois", art: "un", pluriel: "trois", kr: "twa", en: "three", theme: "nombres", emoji: "3️⃣" },
  { id: "nombre-4", fr: "quatre", art: "un", pluriel: "quatre", kr: "kat", en: "four", theme: "nombres", emoji: "4️⃣" },
  { id: "nombre-5", fr: "cinq", art: "un", pluriel: "cinq", kr: "senk", en: "five", theme: "nombres", emoji: "5️⃣" },
  { id: "nombre-6", fr: "six", art: "un", pluriel: "six", kr: "sis", en: "six", theme: "nombres", emoji: "6️⃣" },
  { id: "nombre-7", fr: "sept", art: "un", pluriel: "sept", kr: "sèt", en: "seven", theme: "nombres", emoji: "7️⃣" },
  { id: "nombre-8", fr: "huit", art: "un", pluriel: "huit", kr: "uit", en: "eight", theme: "nombres", emoji: "8️⃣" },
  { id: "nombre-9", fr: "neuf", art: "un", pluriel: "neuf", kr: "nèf", en: "nine", theme: "nombres", emoji: "9️⃣" },
  { id: "nombre-10", fr: "dix", art: "un", pluriel: "dix", kr: "dis", en: "ten", theme: "nombres", emoji: "🔟" }
);
