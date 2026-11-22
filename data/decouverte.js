// Mon tuteur — Découverte du monde : géographie et sciences (matière "decouverte")
window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };

(function () {
  // ---------- petites scènes SVG ----------
  var E = function (x, y, size, emoji) {
    return "<text x='" + x + "' y='" + y + "' font-size='" + size + "' text-anchor='middle'>" + emoji + "</text>";
  };
  var S = function (w, h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "'>" + body + "</svg>";
  };
  var SOL = "<rect x='0' y='75' width='100' height='5' fill='#A5D6A7'/>";
  var TABLE = "<rect x='20' y='45' width='60' height='5' fill='#8D6E63'/><rect x='24' y='50' width='4' height='25' fill='#6D4C41'/><rect x='72' y='50' width='4' height='25' fill='#6D4C41'/>";
  var ARBRE = "<rect x='45' y='40' width='10' height='35' fill='#795548'/><circle cx='50' cy='32' r='20' fill='#43A047'/>";
  var CHAISE = "<rect x='30' y='8' width='5' height='37' fill='#8D6E63'/><rect x='30' y='40' width='40' height='5' fill='#8D6E63'/><rect x='31' y='45' width='4' height='30' fill='#6D4C41'/><rect x='65' y='45' width='4' height='30' fill='#6D4C41'/>";
  var MUR = "<rect x='12' y='42' width='76' height='33' fill='#C0703A'/><path d='M12 53 H88 M12 64 H88 M30 42 V53 M55 42 V53 M80 42 V53 M20 53 V64 M45 53 V64 M70 53 V64 M30 64 V75 M55 64 V75 M80 64 V75' stroke='#8D4A20' stroke-width='1'/>";

  var CHAT_SUR_TABLE = S(100, 80, SOL + TABLE + E(50, 43, 24, "🐱"));
  var CHIEN_SOUS_TABLE = S(100, 80, SOL + TABLE + E(50, 74, 20, "🐶"));
  var OISEAU_HAUT = S(100, 80, SOL + ARBRE + E(50, 17, 16, "🐦"));
  var BALLON_BAS = S(100, 80, SOL + ARBRE + E(78, 76, 14, "⚽"));
  var FRUITS_LIGNE = S(100, 80, SOL + E(20, 50, 22, "🥭") + E(50, 50, 22, "🍌") + E(80, 50, 22, "🍊"));
  var FRUITS_COLONNE = S(100, 80, E(50, 22, 18, "🍊") + E(50, 47, 18, "🥭") + E(50, 73, 18, "🍌"));
  var CHAT_DEVANT_ARBRE = S(100, 80, SOL + ARBRE + E(50, 76, 26, "🐱"));
  var CHIEN_DERRIERE_MUR = S(100, 80, SOL + E(50, 52, 30, "🐶") + MUR);
  var LIVRE_SOUS_CHAISE = S(100, 80, SOL + CHAISE + E(50, 73, 16, "📕"));

  // ---------- paysages (120 x 80) ----------
  var CIEL = "<rect width='120' height='80' fill='#BDE3F7'/>";
  var SOLEIL = "<circle cx='100' cy='14' r='7' fill='#FFD54F'/>";
  var MONTAGNE = S(120, 80, CIEL + "<polygon points='2,76 42,8 82,76' fill='#6D4C41'/><polygon points='42,8 52,25 32,25' fill='#8D6E63'/><polygon points='48,76 86,20 120,76' fill='#795548'/><rect y='72' width='120' height='8' fill='#7CB342'/>");
  var COLLINE = S(120, 80, CIEL + SOLEIL + "<path d='M0 66 Q32 34 64 66 Q92 42 120 64 V80 H0 Z' fill='#7CB342'/><path d='M0 74 Q40 58 80 74 Q100 66 120 72 V80 H0 Z' fill='#558B2F'/>");
  var PLAINE = S(120, 80, CIEL + SOLEIL + "<rect y='46' width='120' height='34' fill='#9CCC65'/><path d='M0 54 H120 M0 62 H120 M0 70 H120' stroke='#7CB342' stroke-width='2'/><circle cx='20' cy='42' r='5' fill='#388E3C'/><rect x='19' y='42' width='2' height='5' fill='#6D4C41'/>");
  var RIVIERE = S(120, 80, "<rect width='120' height='80' fill='#8BC34A'/><path d='M50 0 Q30 25 58 40 Q86 55 56 80 L80 80 Q108 55 76 38 Q52 25 68 0 Z' fill='#4FC3F7'/><circle cx='20' cy='20' r='7' fill='#388E3C'/><circle cx='100' cy='62' r='7' fill='#388E3C'/>");
  var MER = S(120, 80, CIEL + SOLEIL + "<rect y='32' width='120' height='48' fill='#0277BD'/><path d='M8 44 q5 -4 10 0 q5 4 10 0 M50 54 q5 -4 10 0 q5 4 10 0 M86 66 q5 -4 10 0 q5 4 10 0 M20 70 q5 -4 10 0 q5 4 10 0' fill='none' stroke='#FFFFFF' stroke-width='1.5'/>");

  // ---------- arbres (100 x 80) ----------
  var TRONC = "<rect x='46' y='45' width='8' height='32' fill='#6D4C41'/>" + SOL;
  var FLAMBOYANT = S(100, 80, TRONC + "<path d='M50 48 L34 38 M50 48 L66 38' stroke='#6D4C41' stroke-width='3'/><ellipse cx='50' cy='35' rx='46' ry='14' fill='#558B2F'/><circle cx='14' cy='36' r='4.5' fill='#E53935'/><circle cx='24' cy='30' r='4.5' fill='#E53935'/><circle cx='34' cy='26' r='4.5' fill='#E53935'/><circle cx='46' cy='24' r='4.5' fill='#E53935'/><circle cx='58' cy='24' r='4.5' fill='#E53935'/><circle cx='70' cy='27' r='4.5' fill='#E53935'/><circle cx='80' cy='31' r='4.5' fill='#E53935'/><circle cx='88' cy='37' r='4.5' fill='#E53935'/><circle cx='20' cy='40' r='4.5' fill='#E53935'/><circle cx='32' cy='36' r='4.5' fill='#E53935'/><circle cx='44' cy='33' r='4.5' fill='#E53935'/><circle cx='56' cy='33' r='4.5' fill='#E53935'/><circle cx='68' cy='35' r='4.5' fill='#E53935'/><circle cx='80' cy='40' r='4.5' fill='#E53935'/><circle cx='40' cy='41' r='4.5' fill='#E53935'/><circle cx='60' cy='42' r='4.5' fill='#E53935'/><circle cx='28' cy='44' r='4.5' fill='#E53935'/><circle cx='72' cy='45' r='4.5' fill='#E53935'/><circle cx='50' cy='38' r='4.5' fill='#E53935'/>");
  var MANGUIER = S(100, 80, TRONC + "<circle cx='50' cy='32' r='26' fill='#2E7D32'/><ellipse cx='38' cy='40' rx='3' ry='4' fill='#FFB300'/><ellipse cx='60' cy='30' rx='3' ry='4' fill='#FFB300'/><ellipse cx='52' cy='46' rx='3' ry='4' fill='#FFB300'/><ellipse cx='42' cy='24' rx='3' ry='4' fill='#FFB300'/>");
  var ORANGER = S(100, 80, TRONC + "<circle cx='50' cy='34' r='24' fill='#43A047'/><circle cx='40' cy='38' r='3.5' fill='#FB8C00'/><circle cx='58' cy='28' r='3.5' fill='#FB8C00'/><circle cx='56' cy='44' r='3.5' fill='#FB8C00'/><circle cx='44' cy='22' r='3.5' fill='#FB8C00'/><circle cx='64' cy='38' r='3.5' fill='#FB8C00'/>");

  // ---------- carte simplifiée d'Hispaniola (210 x 100) ----------
  // À VÉRIFIER : contour très simplifié (Haïti orange à gauche, République dominicaine verte à droite)
  var HT_PTS = "94.5,21 81,18.3 63,12.5 45,15.9 43.5,21.7 54,24.4 64.5,29.5 66,41.4 72,52.6 77.1,60.4 69,61.8 54,63.5 42,60.1 24,56.7 13.5,65.2 33,73.7 51,72 70.5,71.3 87,73.7 94.5,77.1 90,58.4 96,38";
  var DR_PTS = "94.5,21 97.5,14.9 126,17.6 150,22 159,32.9 171,32.9 159,41.4 174,44.1 196.5,58.4 193.5,65.2 178.5,65.2 150,63.5 138,71.3 114,72 105,92.4 97.5,87.3 94.5,77.1 90,58.4 96,38";
  var carte = function (couleurHT, couleurDR, etoile, noms) {
    var b = "<rect width='210' height='100' fill='#8ECAE6'/>";
    b += "<polygon points='" + DR_PTS + "' fill='" + couleurDR + "' stroke='#4E6E3A' stroke-width='0.8'/>";
    b += "<polygon points='" + HT_PTS + "' fill='" + couleurHT + "' stroke='#7A4A1A' stroke-width='0.8'/>";
    b += "<ellipse cx='55.5' cy='49.9' rx='9' ry='2.6' fill='" + couleurHT + "' stroke='#7A4A1A' stroke-width='0.6' transform='rotate(-12 55.5 49.9)'/>";
    if (etoile) {
      b += "<polygon points='" + etoile + "' fill='#D50000' stroke='#FFFFFF' stroke-width='0.6'/>";
    }
    if (noms) {
      b += "<text x='80' y='34' font-size='8' text-anchor='middle' font-family='sans-serif' fill='#3E2723'>Haïti</text>";
      b += "<text x='145' y='52' font-size='7' text-anchor='middle' font-family='sans-serif' fill='#1B3A0F'>Rép. dominicaine</text>";
      b += "<text x='105' y='8' font-size='6' text-anchor='middle' font-family='sans-serif' fill='#01497C'>la mer</text>";
    }
    return S(210, 100, b);
  };
  // étoiles à 5 branches (rayon 4.5) : Port-au-Prince, Saint-Domingue, Cap-Haïtien
  var ETOILE_PAP = "77.1,55.9 78.11,59.01 81.38,59.01 78.73,60.93 79.75,64.04 77.1,62.12 74.45,64.04 75.47,60.93 72.82,59.01 76.09,59.01";
  var ETOILE_SDQ = "150,59 151.01,62.11 154.28,62.11 151.63,64.03 152.65,67.14 150,65.22 147.35,67.14 148.37,64.03 145.72,62.11 148.99,62.11";
  var ETOILE_CAP = "81,15 82.01,18.11 85.28,18.11 82.63,20.03 83.65,23.14 81,21.22 78.35,23.14 79.37,20.03 76.72,18.11 79.99,18.11";
  var ORANGE = "#F4A259", VERT = "#90BE6D";
  var CARTE = carte(ORANGE, VERT, ETOILE_PAP, true);
  var CARTE_SANS_NOM = carte(ORANGE, VERT, ETOILE_PAP, false);

  MT_DATA.activites.push(
    // =====================================================================
    {
      id: "decouverte-orientation",
      matiere: "decouverte",
      titre: "Gauche ou droite ?",
      titre_kr: "Goch oswa dwat ?",
      icone: "🧭",
      officiel: true,
      items: [
        {
          id: "decouverte-orientation-01", type: "choix", niveau: 1,
          consigne: "Le chat est-il sur ou sous la table ?",
          consigne_kr: "Chat la sou tab la oswa anba tab la ?",
          visuel: { svg: CHAT_SUR_TABLE },
          choix: [{ texte: "Sur la table", emoji: "⬆️" }, { texte: "Sous la table", emoji: "⬇️" }],
          reponse: 0,
          indice: "Le chat est posé sur le dessus.",
          explication: "Le chat est sur la table."
        },
        {
          id: "decouverte-orientation-02", type: "choix", niveau: 1,
          consigne: "Le chien est-il sur ou sous la table ?",
          consigne_kr: "Chen an sou tab la oswa anba tab la ?",
          visuel: { svg: CHIEN_SOUS_TABLE },
          choix: [{ texte: "Sur la table", emoji: "⬆️" }, { texte: "Sous la table", emoji: "⬇️" }],
          reponse: 1,
          indice: "Le chien est entre les pieds de la table.",
          explication: "Le chien est sous la table."
        },
        {
          id: "decouverte-orientation-03", type: "choix", niveau: 1,
          consigne: "Où est l'oiseau ?",
          consigne_kr: "Ki kote zwazo a ye ?",
          visuel: { svg: OISEAU_HAUT },
          choix: [{ texte: "En haut", emoji: "⬆️" }, { texte: "En bas", emoji: "⬇️" }],
          reponse: 0,
          indice: "Regarde vers le ciel.",
          explication: "L'oiseau est en haut de l'arbre."
        },
        {
          id: "decouverte-orientation-04", type: "choix", niveau: 1,
          consigne: "Où est le ballon ?",
          consigne_kr: "Ki kote boul la ye ?",
          visuel: { svg: BALLON_BAS },
          choix: [{ texte: "En haut", emoji: "⬆️" }, { texte: "En bas", emoji: "⬇️" }],
          reponse: 1,
          indice: "Regarde par terre.",
          explication: "Le ballon est en bas, par terre."
        },
        {
          id: "decouverte-orientation-05", type: "choix", niveau: 2,
          consigne: "Quel fruit est à gauche ?",
          consigne_kr: "Ki fwi ki sou bò goch ?",
          visuel: { svg: FRUITS_LIGNE },
          choix: [{ texte: "La mangue", emoji: "🥭" }, { texte: "La banane", emoji: "🍌" }, { texte: "L'orange", emoji: "🍊" }],
          reponse: 0,
          indice: "La gauche, c'est le côté où on commence à lire.",
          explication: "La mangue est à gauche."
        },
        {
          id: "decouverte-orientation-06", type: "choix", niveau: 2,
          consigne: "Quel fruit est à droite ?",
          consigne_kr: "Ki fwi ki sou bò dwat ?",
          visuel: { svg: FRUITS_LIGNE },
          choix: [{ texte: "La mangue", emoji: "🥭" }, { texte: "La banane", emoji: "🍌" }, { texte: "L'orange", emoji: "🍊" }],
          reponse: 2,
          indice: "La droite, c'est le côté où on finit de lire.",
          explication: "L'orange est à droite."
        },
        {
          id: "decouverte-orientation-07", type: "choix", niveau: 2,
          consigne: "Le chat est-il devant ou derrière l'arbre ?",
          consigne_kr: "Chat la devan oswa dèyè pye bwa a ?",
          visuel: { svg: CHAT_DEVANT_ARBRE },
          choix: [{ texte: "Devant l'arbre" }, { texte: "Derrière l'arbre" }, { texte: "Sur l'arbre" }],
          reponse: 0,
          indice: "On voit tout le chat, il cache un peu l'arbre.",
          explication: "Le chat est devant l'arbre."
        },
        {
          id: "decouverte-orientation-08", type: "choix", niveau: 3,
          consigne: "Où est le chien ?",
          consigne_kr: "Ki kote chen an ye ?",
          visuel: { svg: CHIEN_DERRIERE_MUR },
          choix: [{ texte: "Devant le mur" }, { texte: "Derrière le mur" }, { texte: "Sous le mur" }],
          reponse: 1,
          indice: "Le mur cache une partie du chien.",
          explication: "Le chien est derrière le mur : on ne voit que sa tête."
        },
        {
          id: "decouverte-orientation-09", type: "choix", niveau: 3,
          consigne: "Où est le livre ?",
          consigne_kr: "Ki kote liv la ye ?",
          visuel: { svg: LIVRE_SOUS_CHAISE },
          choix: [{ texte: "Sur la chaise" }, { texte: "Sous la chaise" }, { texte: "Derrière la chaise" }],
          reponse: 1,
          indice: "Le livre est par terre, entre les pieds.",
          explication: "Le livre est sous la chaise."
        },
        {
          id: "decouverte-orientation-10", type: "choix", niveau: 3,
          consigne: "Quel fruit est tout en bas ?",
          consigne_kr: "Ki fwi ki tou anba ?",
          visuel: { svg: FRUITS_COLONNE },
          choix: [{ texte: "L'orange", emoji: "🍊" }, { texte: "La mangue", emoji: "🥭" }, { texte: "La banane", emoji: "🍌" }],
          reponse: 2,
          indice: "Regarde le fruit le plus près du sol.",
          explication: "La banane est tout en bas."
        },
      { type: "choix", id: "decouverte-orientation-11", niveau: 2, consigne: "Quel fruit est au milieu ?", consigne_kr: "Ki fwi ki nan mitan ?", visuel: {"svg":FRUITS_LIGNE}, choix: [{"texte":"La banane","emoji":"🍌"}, {"texte":"La mangue","emoji":"🥭"}, {"texte":"L'orange","emoji":"🍊"}], reponse: 0, indice: "Il y a un fruit de chaque côté de lui.", explication: "La banane est au milieu." },
      { type: "choix", id: "decouverte-orientation-12", niveau: 3, consigne: "Quel fruit est tout en haut ?", consigne_kr: "Ki fwi ki tou anlè ?", visuel: {"svg":FRUITS_COLONNE}, choix: [{"texte":"L'orange","emoji":"🍊"}, {"texte":"La mangue","emoji":"🥭"}, {"texte":"La banane","emoji":"🍌"}], reponse: 0, indice: "Regarde le fruit le plus près du ciel.", explication: "L'orange est tout en haut." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-paysages",
      matiere: "decouverte",
      titre: "Les paysages",
      titre_kr: "Peyizaj yo",
      icone: "⛰️",
      officiel: true,
      items: [
        {
          id: "decouverte-paysages-01", type: "choix", niveau: 1,
          consigne: "Touche la montagne.",
          consigne_kr: "Touche mòn nan.",
          choix: [{ svg: MONTAGNE, dire: "La montagne" }, { svg: MER, dire: "La mer" }],
          reponse: 0,
          indice: "La montagne est très haute.",
          explication: "Voici la montagne : elle est très haute."
        },
        {
          id: "decouverte-paysages-02", type: "choix", niveau: 1,
          consigne: "Touche la mer.",
          consigne_kr: "Touche lanmè a.",
          choix: [{ svg: PLAINE, dire: "La plaine" }, { svg: MER, dire: "La mer" }],
          reponse: 1,
          indice: "La mer, c'est beaucoup d'eau bleue avec des vagues.",
          explication: "Voici la mer, avec ses vagues."
        },
        {
          id: "decouverte-paysages-03", type: "choix", niveau: 1,
          consigne: "Touche la rivière.",
          consigne_kr: "Touche rivyè a.",
          choix: [{ svg: RIVIERE, dire: "La rivière" }, { svg: MONTAGNE, dire: "La montagne" }],
          reponse: 0,
          indice: "La rivière est une eau qui coule comme un long chemin.",
          explication: "Voici la rivière : son eau coule."
        },
        {
          id: "decouverte-paysages-04", type: "choix", niveau: 2,
          consigne: "Touche la colline.",
          // À VÉRIFIER (créole)
          consigne_kr: "Touche ti mòn nan.",
          choix: [{ svg: MONTAGNE, dire: "La montagne" }, { svg: COLLINE, dire: "La colline" }, { svg: MER, dire: "La mer" }],
          reponse: 1,
          indice: "La colline est basse et toute ronde.",
          explication: "Voici la colline : elle est plus basse qu'une montagne."
        },
        {
          id: "decouverte-paysages-05", type: "choix", niveau: 2,
          consigne: "Touche la plaine.",
          consigne_kr: "Touche plèn nan.",
          choix: [{ svg: PLAINE, dire: "La plaine" }, { svg: COLLINE, dire: "La colline" }, { svg: RIVIERE, dire: "La rivière" }],
          reponse: 0,
          indice: "La plaine est toute plate.",
          explication: "Voici la plaine : elle est plate, on y cultive des champs."
        },
        {
          id: "decouverte-paysages-06", type: "choix", niveau: 2,
          consigne: "Où l'eau est-elle salée ?",
          consigne_kr: "Ki kote dlo a sale ?",
          choix: [{ texte: "Dans la rivière", svg: RIVIERE }, { texte: "Dans la mer", svg: MER }, { texte: "Dans la plaine", svg: PLAINE }],
          reponse: 1,
          indice: "C'est là où on se baigne à la plage.",
          explication: "L'eau de la mer est salée."
        },
        {
          id: "decouverte-paysages-07", type: "choix", niveau: 3,
          consigne: "Quel paysage est très haut et pointu ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Ki peyizaj ki wo anpil e ki gen pwent ?",
          choix: [{ texte: "La colline" }, { texte: "La montagne" }, { texte: "La plaine" }, { texte: "La mer" }],
          reponse: 1,
          indice: "Haïti en a beaucoup.",
          explication: "La montagne est très haute et pointue."
        },
        {
          id: "decouverte-paysages-08", type: "choix", niveau: 3,
          consigne: "Quel paysage est plat et large ?",
          consigne_kr: "Ki peyizaj ki plat e ki laj ?",
          choix: [{ texte: "La plaine" }, { texte: "La colline" }, { texte: "La montagne" }],
          reponse: 0,
          indice: "On y voit loin, il n'y a pas de bosse.",
          explication: "La plaine est plate et large."
        },
        {
          id: "decouverte-paysages-09", type: "choix", niveau: 3,
          consigne: "Une eau qui coule vers la mer, c'est… ?",
          consigne_kr: "Yon dlo k ap koule al nan lanmè, se… ?",
          choix: [{ texte: "Une rivière" }, { texte: "Une colline" }, { texte: "Une plaine" }, { texte: "Une montagne" }],
          reponse: 0,
          indice: "Elle coule entre deux rives.",
          explication: "Une rivière, c'est une eau qui coule jusqu'à la mer."
        },
        {
          id: "decouverte-paysages-10", type: "autoeval", niveau: 2,
          consigne: "Dis un paysage que tu vois près de chez toi.",
          consigne_kr: "Di yon peyizaj ou wè toupre lakay ou.",
          reponse_texte: "Par exemple : une montagne, une colline, une plaine, une rivière ou la mer.",
          reponse_lang: "fr",
          indice: "Regarde autour de ta maison.",
          explication: "Autour de nous, il y a des montagnes, des collines, des plaines, des rivières et la mer."
        },
      { type: "choix", id: "decouverte-paysages-11", niveau: 2, consigne: "Où voit-on de grandes vagues ?", consigne_kr: "Ki kote nou wè gwo vag ?", choix: [{"texte":"Dans la mer","emoji":"🌊"}, {"texte":"Sur la montagne","emoji":"⛰️"}, {"texte":"Dans la plaine","emoji":"🌾"}], reponse: 0, indice: "C'est là où on se baigne à la plage.", explication: "Les grandes vagues sont dans la mer." },
      { type: "choix", id: "decouverte-paysages-12", niveau: 3, consigne: "Quel paysage est rond et moins haut qu'une montagne ?", consigne_kr: "Ki peyizaj ki won epi ki pi ba pase yon mòn ?", choix: [{"texte":"La colline"}, {"texte":"La plaine"}, {"texte":"La mer"}, {"texte":"La rivière"}], reponse: 0, indice: "C'est une petite bosse de terre.", explication: "La colline est ronde et moins haute qu'une montagne." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-jours",
      matiere: "decouverte",
      titre: "Jours de la semaine",
      titre_kr: "Jou nan semèn nan",
      icone: "📅",
      officiel: true,
      items: [
        {
          id: "decouverte-jours-01", type: "choix", niveau: 1,
          consigne: "Quel jour vient après lundi ?",
          consigne_kr: "Ki jou ki vini apre lendi ?",
          choix: [{ texte: "mardi" }, { texte: "dimanche" }],
          reponse: 0,
          indice: "Lundi, …, mercredi.",
          explication: "Après lundi, c'est mardi."
        },
        {
          id: "decouverte-jours-02", type: "choix", niveau: 1,
          consigne: "Quel jour vient après samedi ?",
          consigne_kr: "Ki jou ki vini apre samdi ?",
          choix: [{ texte: "jeudi" }, { texte: "dimanche" }],
          reponse: 1,
          indice: "C'est le dernier jour de la semaine.",
          explication: "Après samedi, c'est dimanche."
        },
        {
          id: "decouverte-jours-03", type: "choix", niveau: 1,
          consigne: "Combien y a-t-il de jours dans une semaine ?",
          consigne_kr: "Konbyen jou ki genyen nan yon semèn ?",
          choix: [{ texte: "7" }, { texte: "3" }],
          reponse: 0,
          indice: "Compte : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.",
          explication: "Il y a 7 jours dans une semaine."
        },
        {
          id: "decouverte-jours-04", type: "ordre", niveau: 1,
          consigne: "Range ces jours dans l'ordre.",
          consigne_kr: "Mete jou sa yo nan lòd.",
          choix: [{ texte: "lundi" }, { texte: "mardi" }, { texte: "mercredi" }],
          indice: "La semaine commence par lundi.",
          explication: "Lundi, mardi, mercredi."
        },
        {
          id: "decouverte-jours-05", type: "choix", niveau: 2,
          consigne: "Quel jour vient juste avant mercredi ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Ki jou ki vini jis anvan mèkredi ?",
          choix: [{ texte: "jeudi" }, { texte: "mardi" }, { texte: "samedi" }],
          reponse: 1,
          indice: "Lundi, mardi, mercredi…",
          explication: "Juste avant mercredi, c'est mardi."
        },
        {
          id: "decouverte-jours-06", type: "ordre", niveau: 2,
          consigne: "Range ces jours dans l'ordre.",
          consigne_kr: "Mete jou sa yo nan lòd.",
          choix: [{ texte: "jeudi" }, { texte: "vendredi" }, { texte: "samedi" }, { texte: "dimanche" }],
          indice: "La semaine finit par dimanche.",
          explication: "Jeudi, vendredi, samedi, dimanche."
        },
        {
          id: "decouverte-jours-07", type: "choix", niveau: 2,
          consigne: "Quel jour n'y a-t-il pas d'école ?",
          consigne_kr: "Ki jou ki pa gen lekòl ?",
          choix: [{ texte: "dimanche", emoji: "🏠" }, { texte: "mardi", emoji: "🏫" }, { texte: "jeudi", emoji: "🏫" }],
          reponse: 0,
          indice: "C'est le jour du repos en famille.",
          explication: "Le dimanche, il n'y a pas d'école."
        },
        {
          id: "decouverte-jours-08", type: "ordre", niveau: 3,
          consigne: "Range les sept jours de la semaine.",
          consigne_kr: "Mete sèt jou semèn nan nan lòd.",
          choix: [{ texte: "lundi" }, { texte: "mardi" }, { texte: "mercredi" }, { texte: "jeudi" }, { texte: "vendredi" }, { texte: "samedi" }, { texte: "dimanche" }],
          indice: "Commence par lundi.",
          explication: "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche."
        },
        {
          id: "decouverte-jours-09", type: "choix", niveau: 3,
          consigne: "Quel jour vient après vendredi ?",
          consigne_kr: "Ki jou ki vini apre vandredi ?",
          choix: [{ texte: "jeudi" }, { texte: "samedi" }, { texte: "dimanche" }, { texte: "lundi" }],
          reponse: 1,
          indice: "Vendredi, …, dimanche.",
          explication: "Après vendredi, c'est samedi."
        },
        {
          id: "decouverte-jours-10", type: "autoeval", niveau: 3,
          consigne: "Dis les sept jours de la semaine.",
          consigne_kr: "Di sèt jou semèn nan.",
          reponse_texte: "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.",
          reponse_lang: "fr",
          indice: "Commence par lundi.",
          explication: "Les sept jours sont : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche."
        },
      { type: "choix", id: "decouverte-jours-11", niveau: 2, consigne: "Quel jour vient après mercredi ?", consigne_kr: "Ki jou ki vini apre mèkredi ?", choix: [{"texte":"jeudi"}, {"texte":"mardi"}, {"texte":"dimanche"}], reponse: 0, indice: "Mardi, mercredi, …", explication: "Après mercredi, c'est jeudi." },
      { type: "choix", id: "decouverte-jours-12", niveau: 3, consigne: "Quel jour vient juste avant lundi ?", consigne_kr: "Ki jou ki vini jis anvan lendi ?", choix: [{"texte":"dimanche"}, {"texte":"mardi"}, {"texte":"samedi"}, {"texte":"vendredi"}], reponse: 0, indice: "C'est le dernier jour de la semaine.", explication: "Juste avant lundi, c'est dimanche. Puis la semaine recommence." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-famille",
      matiere: "decouverte",
      titre: "Ma famille",
      titre_kr: "Fanmi mwen",
      icone: "👨‍👩‍👧",
      officiel: true,
      items: [
        {
          id: "decouverte-famille-01", type: "choix", niveau: 1,
          consigne: "Touche la maman.",
          consigne_kr: "Touche manman an.",
          choix: [{ texte: "La maman", emoji: "👩" }, { texte: "Le papa", emoji: "👨" }],
          reponse: 0,
          indice: "La maman est une femme.",
          explication: "Voici la maman."
        },
        {
          id: "decouverte-famille-02", type: "choix", niveau: 1,
          consigne: "Touche le papa.",
          consigne_kr: "Touche papa a.",
          choix: [{ texte: "La sœur", emoji: "👧" }, { texte: "Le papa", emoji: "👨" }],
          reponse: 1,
          indice: "Le papa est un homme.",
          explication: "Voici le papa."
        },
        {
          id: "decouverte-famille-03", type: "choix", niveau: 1,
          consigne: "Touche le bébé.",
          consigne_kr: "Touche ti bebe a.",
          choix: [{ texte: "Le bébé", emoji: "👶" }, { texte: "Le grand-père", emoji: "👴" }],
          reponse: 0,
          indice: "Le bébé est tout petit.",
          explication: "Voici le bébé."
        },
        {
          id: "decouverte-famille-04", type: "autoeval", niveau: 1,
          consigne: "Dis ton nom et ton âge.",
          consigne_kr: "Di non ou ak laj ou.",
          visuel: { emoji: "🧒" },
          reponse_texte: "Bravo ! Tu connais ton nom et ton âge.",
          reponse_lang: "fr",
          indice: "Je m'appelle… J'ai … ans.",
          explication: "On dit : « Je m'appelle…, j'ai six ans. »"
        },
        {
          id: "decouverte-famille-05", type: "choix", niveau: 1,
          consigne: "Nous sommes tous différents. C'est beau ?",
          consigne_kr: "Nou tout diferan. Èske sa bèl ?",
          visuel: { emojis: "👧🏿👦🏽👧🏻👦🏾" },
          choix: [{ texte: "Oui, c'est beau !", emoji: "😊" }, { texte: "Non", emoji: "😞" }],
          reponse: 0,
          indice: "Chaque personne est unique et belle.",
          explication: "Oui ! Peau, cheveux, taille : nos différences sont belles."
        },
        {
          id: "decouverte-famille-06", type: "choix", niveau: 2,
          consigne: "Le frère de papa, c'est mon… ?",
          consigne_kr: "Frè papa m, se… mwen ?",
          choix: [{ texte: "tonton", emoji: "👨" }, { texte: "grand-père", emoji: "👴" }, { texte: "bébé", emoji: "👶" }],
          reponse: 0,
          indice: "On l'appelle aussi « oncle ».",
          explication: "Le frère de papa, c'est mon tonton."
        },
        {
          id: "decouverte-famille-07", type: "choix", niveau: 2,
          consigne: "La sœur de maman, c'est ma… ?",
          consigne_kr: "Sè manman m, se… mwen ?",
          choix: [{ texte: "sœur", emoji: "👧" }, { texte: "tante", emoji: "👩" }, { texte: "grand-mère", emoji: "👵" }],
          reponse: 1,
          indice: "On dit aussi « tatie ».",
          explication: "La sœur de maman, c'est ma tante."
        },
        {
          id: "decouverte-famille-08", type: "choix", niveau: 2,
          consigne: "La maman de papa, c'est ma… ?",
          consigne_kr: "Manman papa m, se… mwen ?",
          choix: [{ texte: "grand-mère", emoji: "👵" }, { texte: "tante", emoji: "👩" }, { texte: "sœur", emoji: "👧" }],
          reponse: 0,
          indice: "C'est une personne âgée de la famille.",
          explication: "La maman de papa, c'est ma grand-mère."
        },
        {
          id: "decouverte-famille-09", type: "choix", niveau: 3,
          consigne: "Rose a un frère, Jean. Rose est la… de Jean ?",
          consigne_kr: "Woz gen yon frè, Jan. Woz se… Jan ?",
          choix: [{ texte: "sœur", emoji: "👧" }, { texte: "maman", emoji: "👩" }, { texte: "tante", emoji: "👩" }],
          reponse: 0,
          indice: "Ils ont le même papa et la même maman.",
          explication: "Rose est la sœur de Jean."
        },
        {
          id: "decouverte-famille-10", type: "choix", niveau: 3,
          consigne: "Le papa de maman, c'est mon… ?",
          consigne_kr: "Papa manman m, se… mwen ?",
          choix: [{ texte: "grand-père", emoji: "👴" }, { texte: "tonton", emoji: "👨" }, { texte: "frère", emoji: "👦" }, { texte: "papa", emoji: "👨" }],
          reponse: 0,
          indice: "C'est un monsieur âgé de la famille.",
          explication: "Le papa de maman, c'est mon grand-père."
        },
      { type: "choix", id: "decouverte-famille-11", niveau: 2, consigne: "Le fils de mon tonton, c'est mon… ?", consigne_kr: "Pitit gason tonton mwen, se… mwen ?", choix: [{"texte":"cousin","emoji":"👦"}, {"texte":"grand-père","emoji":"👴"}, {"texte":"papa","emoji":"👨"}], reponse: 0, indice: "Il est de la famille et il a à peu près ton âge.", explication: "Le fils de mon tonton, c'est mon cousin." },
      { type: "choix", id: "decouverte-famille-12", niveau: 3, consigne: "Jean a une sœur, Rose. Jean est le… de Rose ?", consigne_kr: "Jan gen yon sè, Woz. Jan se… Woz ?", choix: [{"texte":"frère","emoji":"👦"}, {"texte":"papa","emoji":"👨"}, {"texte":"tonton","emoji":"👨"}], reponse: 0, indice: "Ils ont le même papa et la même maman.", explication: "Jean est le frère de Rose." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-maison",
      matiere: "decouverte",
      titre: "Ma maison",
      titre_kr: "Kay mwen",
      icone: "🏠",
      officiel: true,
      items: [
        {
          id: "decouverte-maison-01", type: "choix", niveau: 1,
          consigne: "Dans quelle pièce dort-on ?",
          consigne_kr: "Nan ki pyès nou dòmi ?",
          choix: [{ texte: "La chambre", emoji: "🛏️" }, { texte: "La cuisine", emoji: "🍳" }],
          reponse: 0,
          indice: "Il y a un lit.",
          explication: "On dort dans la chambre."
        },
        {
          id: "decouverte-maison-02", type: "choix", niveau: 1,
          consigne: "Où prépare-t-on le repas ?",
          consigne_kr: "Ki kote nou fè manje ?",
          choix: [{ texte: "La salle de bain", emoji: "🛁" }, { texte: "La cuisine", emoji: "🍳" }],
          reponse: 1,
          indice: "Il y a des marmites.",
          explication: "On prépare le repas dans la cuisine."
        },
        {
          id: "decouverte-maison-03", type: "choix", niveau: 1,
          consigne: "Où se lave-t-on ?",
          consigne_kr: "Ki kote nou benyen ?",
          choix: [{ texte: "La salle de bain", emoji: "🚿" }, { texte: "Le salon", emoji: "🛋️" }],
          reponse: 0,
          indice: "Il y a de l'eau et du savon.",
          explication: "On se lave dans la salle de bain."
        },
        {
          id: "decouverte-maison-04", type: "autoeval", niveau: 1,
          consigne: "Combien de pièces a ta maison ?",
          consigne_kr: "Konbyen pyès kay ou genyen ?",
          visuel: { emoji: "🏠" },
          reponse_texte: "Bravo ! Chaque maison est différente.",
          reponse_lang: "fr",
          indice: "Compte la cuisine, les chambres, le salon…",
          explication: "Chaque maison a ses pièces : cuisine, chambre, salon…"
        },
        {
          id: "decouverte-maison-05", type: "choix", niveau: 2,
          consigne: "Que fait-on dans la cuisine ?",
          consigne_kr: "Kisa nou fè nan kizin nan ?",
          choix: [{ texte: "On prépare à manger", emoji: "🍳" }, { texte: "On dort", emoji: "😴" }, { texte: "On se lave", emoji: "🧼" }],
          reponse: 0,
          indice: "Ça sent bon le riz et les pois.",
          explication: "Dans la cuisine, on prépare à manger."
        },
        {
          id: "decouverte-maison-06", type: "choix", niveau: 2,
          consigne: "Que fait-on dans la chambre ?",
          consigne_kr: "Kisa nou fè nan chanm nan ?",
          choix: [{ texte: "On cuisine", emoji: "🍳" }, { texte: "On dort", emoji: "😴" }, { texte: "On se lave", emoji: "🧼" }],
          reponse: 1,
          indice: "Il y a un lit.",
          explication: "Dans la chambre, on dort."
        },
        {
          id: "decouverte-maison-07", type: "choix", niveau: 2,
          consigne: "Où reçoit-on les visiteurs ?",
          consigne_kr: "Ki kote nou resevwa vizitè yo ?",
          choix: [{ texte: "Le salon", emoji: "🛋️" }, { texte: "La salle de bain", emoji: "🚿" }, { texte: "La cuisine", emoji: "🍳" }],
          reponse: 0,
          indice: "Il y a des fauteuils pour s'asseoir.",
          explication: "On reçoit les visiteurs dans le salon."
        },
        {
          id: "decouverte-maison-08", type: "choix", niveau: 3,
          consigne: "Dans quelle pièce trouve-t-on le lit ?",
          consigne_kr: "Nan ki pyès nou jwenn kabann nan ?",
          choix: [{ texte: "La cuisine" }, { texte: "Le salon" }, { texte: "La chambre" }, { texte: "La salle de bain" }],
          reponse: 2,
          indice: "C'est là qu'on dort.",
          explication: "Le lit est dans la chambre."
        },
        {
          id: "decouverte-maison-09", type: "choix", niveau: 3,
          consigne: "Dans quelle pièce trouve-t-on la marmite ?",
          consigne_kr: "Nan ki pyès nou jwenn chodyè a ?",
          visuel: { emoji: "🍲" },
          choix: [{ texte: "La chambre" }, { texte: "La cuisine" }, { texte: "La salle de bain" }],
          reponse: 1,
          indice: "On y prépare les repas.",
          explication: "La marmite est dans la cuisine."
        },
        {
          id: "decouverte-maison-10", type: "choix", niveau: 3,
          consigne: "Où joue-t-on dehors, autour de la maison ?",
          consigne_kr: "Ki kote nou jwe deyò, bò kay la ?",
          choix: [{ texte: "Dans la cour", emoji: "🌳" }, { texte: "Dans la chambre", emoji: "🛏️" }, { texte: "Dans la salle de bain", emoji: "🚿" }],
          reponse: 0,
          indice: "C'est dehors, tout près de la maison.",
          explication: "On joue dehors, dans la cour."
        },
      { type: "choix", id: "decouverte-maison-11", niveau: 2, consigne: "Où range-t-on les habits ?", consigne_kr: "Ki kote nou ranje rad yo ?", visuel: {"emoji":"👕"}, choix: [{"texte":"Dans l'armoire","emoji":"🚪"}, {"texte":"Dans la marmite","emoji":"🍲"}, {"texte":"Dans le seau d'eau","emoji":"🪣"}], reponse: 0, indice: "Elle a des portes et des étagères.", explication: "On range les habits dans l'armoire." },
      { type: "choix", id: "decouverte-maison-12", niveau: 3, consigne: "Dans quelle pièce prend-on sa douche ?", consigne_kr: "Nan ki pyès nou benyen ?", choix: [{"texte":"La salle de bain","emoji":"🚿"}, {"texte":"La cuisine","emoji":"🍲"}, {"texte":"Le salon","emoji":"🛋️"}, {"texte":"La chambre","emoji":"🛏️"}], reponse: 0, indice: "Il y a de l'eau et du savon.", explication: "On prend sa douche dans la salle de bain." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-ecole",
      matiere: "decouverte",
      titre: "Mon école",
      titre_kr: "Lekòl mwen",
      icone: "🏫",
      officiel: true,
      items: [
        {
          id: "decouverte-ecole-01", type: "choix", niveau: 1,
          consigne: "Qui fait la classe ?",
          consigne_kr: "Kiyès ki fè klas la ?",
          choix: [{ texte: "La maîtresse", emoji: "👩‍🏫" }, { texte: "Le bébé", emoji: "👶" }],
          reponse: 0,
          indice: "Elle écrit au tableau.",
          explication: "C'est la maîtresse qui fait la classe."
        },
        {
          id: "decouverte-ecole-02", type: "choix", niveau: 1,
          consigne: "Où joue-t-on à la récréation ?",
          consigne_kr: "Ki kote nou jwe lè rekreyasyon ?",
          choix: [{ texte: "Dans la cour", emoji: "⚽" }, { texte: "Aux toilettes", emoji: "🚻" }],
          reponse: 0,
          indice: "C'est dehors, il y a de la place.",
          explication: "À la récréation, on joue dans la cour."
        },
        {
          id: "decouverte-ecole-03", type: "choix", niveau: 1,
          consigne: "Que met-on dans le cartable ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Kisa nou mete nan sak lekòl la ?",
          visuel: { emoji: "🎒" },
          choix: [{ texte: "Les livres", emoji: "📚" }, { texte: "La marmite", emoji: "🍲" }],
          reponse: 0,
          indice: "On les lit en classe.",
          explication: "Dans le cartable, on met les livres et les cahiers."
        },
        {
          id: "decouverte-ecole-04", type: "autoeval", niveau: 1,
          consigne: "Comment s'appelle ton école ?",
          consigne_kr: "Ki non lekòl ou ?",
          visuel: { emoji: "🏫" },
          reponse_texte: "Bravo ! Tu connais le nom de ton école.",
          reponse_lang: "fr",
          indice: "Le nom est souvent écrit à l'entrée.",
          explication: "Chaque école a un nom."
        },
        {
          id: "decouverte-ecole-05", type: "choix", niveau: 2,
          consigne: "Qui dirige toute l'école ?",
          consigne_kr: "Kiyès ki dirije tout lekòl la ?",
          choix: [{ texte: "Le directeur", emoji: "👔" }, { texte: "L'élève", emoji: "🧒" }, { texte: "Le bébé", emoji: "👶" }],
          reponse: 0,
          indice: "Il s'occupe de toutes les classes.",
          explication: "Le directeur ou la directrice dirige l'école."
        },
        {
          id: "decouverte-ecole-06", type: "choix", niveau: 2,
          consigne: "Où apprend-on à lire ?",
          consigne_kr: "Ki kote nou aprann li ?",
          choix: [{ texte: "Dans la salle de classe", emoji: "🏫" }, { texte: "Dans la cour", emoji: "⚽" }, { texte: "Aux toilettes", emoji: "🚻" }],
          reponse: 0,
          indice: "Il y a un tableau et des bancs.",
          explication: "On apprend à lire dans la salle de classe."
        },
        {
          id: "decouverte-ecole-07", type: "choix", niveau: 2,
          consigne: "Que fait-on avec un crayon ?",
          consigne_kr: "Kisa nou fè ak yon kreyon ?",
          visuel: { emoji: "✏️" },
          choix: [{ texte: "On écrit", emoji: "📝" }, { texte: "On mange", emoji: "🍽️" }, { texte: "On dort", emoji: "😴" }],
          reponse: 0,
          indice: "On l'utilise dans le cahier.",
          explication: "Avec un crayon, on écrit et on dessine."
        },
        {
          id: "decouverte-ecole-08", type: "choix", niveau: 3,
          consigne: "Qui garde la porte de l'école ?",
          consigne_kr: "Kiyès ki veye pòt lekòl la ?",
          choix: [{ texte: "Le gardien", emoji: "🔑" }, { texte: "La maîtresse", emoji: "👩‍🏫" }, { texte: "L'élève", emoji: "🧒" }],
          reponse: 0,
          indice: "Il ouvre et ferme la barrière.",
          explication: "Le gardien garde la porte de l'école."
        },
        {
          id: "decouverte-ecole-09", type: "choix", niveau: 3,
          consigne: "Quand la maîtresse parle, que fais-tu ?",
          consigne_kr: "Lè mètrès la ap pale, kisa ou fè ?",
          choix: [{ texte: "J'écoute", emoji: "👂" }, { texte: "Je crie", emoji: "📢" }, { texte: "Je dors", emoji: "😴" }],
          reponse: 0,
          indice: "On ouvre bien les oreilles.",
          explication: "Quand la maîtresse parle, j'écoute."
        },
        {
          id: "decouverte-ecole-10", type: "choix", niveau: 3,
          consigne: "Que fait-on en entrant en classe le matin ?",
          consigne_kr: "Kisa nou fè lè nou antre nan klas le maten ?",
          choix: [{ texte: "On dit bonjour", emoji: "👋" }, { texte: "On dit bonne nuit", emoji: "🌙" }, { texte: "On va dormir", emoji: "😴" }],
          reponse: 0,
          indice: "Le matin, on salue la maîtresse.",
          explication: "Le matin, on dit « Bonjour ! » en entrant en classe."
        },
      { type: "choix", id: "decouverte-ecole-11", niveau: 2, consigne: "Où la maîtresse écrit-elle pour toute la classe ?", consigne_kr: "Ki kote mètrès la ekri pou tout klas la ?", choix: [{"texte":"Au tableau"}, {"texte":"Dans le cartable","emoji":"🎒"}, {"texte":"Dans la cour","emoji":"🌳"}], reponse: 0, indice: "Il est grand et accroché au mur.", explication: "La maîtresse écrit au tableau." },
      { type: "choix", id: "decouverte-ecole-12", niveau: 3, consigne: "Que fais-tu pour parler en classe ?", consigne_kr: "Kisa ou fè pou ou pale nan klas la ?", choix: [{"texte":"Je lève la main","emoji":"🙋"}, {"texte":"Je crie très fort","emoji":"📢"}, {"texte":"Je cours dans la classe","emoji":"🏃"}, {"texte":"Je dors","emoji":"😴"}], reponse: 0, indice: "On attend que la maîtresse nous donne la parole.", explication: "Pour parler en classe, je lève la main." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-corps",
      matiere: "decouverte",
      titre: "Mon corps et l'hygiène",
      // À VÉRIFIER (créole)
      titre_kr: "Kò mwen ak lijyèn",
      icone: "🧼",
      officiel: true,
      items: [
        {
          id: "decouverte-corps-01", type: "choix", niveau: 1,
          consigne: "Touche la main.",
          consigne_kr: "Touche men an.",
          choix: [{ texte: "La main", emoji: "✋" }, { texte: "L'oreille", emoji: "👂" }],
          reponse: 0,
          indice: "Elle a cinq doigts.",
          explication: "Voici la main, avec ses cinq doigts."
        },
        {
          id: "decouverte-corps-02", type: "choix", niveau: 1,
          consigne: "Avec quoi voit-on ?",
          consigne_kr: "Ak kisa nou wè ?",
          choix: [{ texte: "Les yeux", emoji: "👀" }, { texte: "Le nez", emoji: "👃" }],
          reponse: 0,
          indice: "On les ferme pour dormir.",
          explication: "On voit avec les yeux."
        },
        {
          id: "decouverte-corps-03", type: "choix", niveau: 1,
          consigne: "Avec quoi sent-on les fleurs ?",
          consigne_kr: "Ak kisa nou santi flè yo ?",
          choix: [{ texte: "Les oreilles", emoji: "👂" }, { texte: "Le nez", emoji: "👃" }],
          reponse: 1,
          indice: "Il est au milieu du visage.",
          explication: "On sent les odeurs avec le nez."
        },
        {
          id: "decouverte-corps-04", type: "choix", niveau: 1,
          consigne: "Avant de manger, que fait-on ?",
          consigne_kr: "Anvan nou manje, kisa nou fè ?",
          choix: [{ texte: "On se lave les mains", emoji: "🧼" }, { texte: "On joue au ballon", emoji: "⚽" }],
          reponse: 0,
          indice: "On utilise de l'eau et du savon.",
          explication: "Avant de manger, on se lave les mains avec de l'eau et du savon."
        },
        {
          id: "decouverte-corps-05", type: "choix", niveau: 1,
          consigne: "Peut-on mettre de l'argent dans la bouche ?",
          consigne_kr: "Èske nou ka mete lajan nan bouch ?",
          visuel: { emoji: "💰" },
          choix: [{ texte: "Non, c'est sale", emoji: "🚫" }, { texte: "Oui", emoji: "👅" }],
          reponse: 0,
          indice: "L'argent passe dans beaucoup de mains.",
          explication: "Non ! L'argent est sale : on ne le met jamais dans la bouche."
        },
        {
          id: "decouverte-corps-06", type: "choix", niveau: 2,
          consigne: "Avec quoi entend-on ?",
          consigne_kr: "Ak kisa nou tande ?",
          choix: [{ texte: "Les oreilles", emoji: "👂" }, { texte: "Les yeux", emoji: "👀" }, { texte: "La bouche", emoji: "👄" }],
          reponse: 0,
          indice: "Il y en a une de chaque côté de la tête.",
          explication: "On entend avec les oreilles."
        },
        {
          id: "decouverte-corps-07", type: "choix", niveau: 2,
          consigne: "Que fait-on après être allé aux toilettes ?",
          consigne_kr: "Kisa nou fè apre nou sot nan twalèt ?",
          choix: [{ texte: "On se lave les mains", emoji: "🧼" }, { texte: "On mange", emoji: "🍽️" }, { texte: "On dort", emoji: "😴" }],
          reponse: 0,
          indice: "On utilise de l'eau et du savon.",
          explication: "Après les toilettes, on se lave toujours les mains."
        },
        {
          id: "decouverte-corps-08", type: "choix", niveau: 3,
          consigne: "Avec quoi se brosse-t-on les dents ?",
          consigne_kr: "Ak kisa nou bwose dan nou ?",
          visuel: { emoji: "🦷" },
          choix: [{ texte: "Une brosse à dents" }, { texte: "Une chaussette", emoji: "🧦" }, { texte: "Une cuillère", emoji: "🥄" }],
          reponse: 0,
          indice: "Elle a des petits poils et du dentifrice.",
          explication: "On se brosse les dents avec une brosse à dents."
        },
        {
          id: "decouverte-corps-09", type: "choix", niveau: 3,
          consigne: "Quand faut-il se laver les mains ?",
          consigne_kr: "Kilè pou nou lave men nou ?",
          choix: [{ texte: "Avant de manger", emoji: "🍽️" }, { texte: "Seulement le dimanche", emoji: "📅" }, { texte: "Jamais", emoji: "🚫" }],
          reponse: 0,
          indice: "Les mains propres, c'est pour bien manger.",
          explication: "On se lave les mains avant de manger et après les toilettes."
        },
        {
          id: "decouverte-corps-10", type: "ordre", niveau: 3,
          consigne: "Range les étapes pour se laver les mains.",
          consigne_kr: "Mete etap pou lave men yo nan lòd.",
          choix: [{ texte: "Mouiller les mains", emoji: "💧" }, { texte: "Frotter avec du savon", emoji: "🧼" }, { texte: "Rincer à l'eau", emoji: "🚰" }, { texte: "Sécher les mains", emoji: "👐" }],
          indice: "D'abord l'eau, puis le savon.",
          explication: "On mouille, on frotte avec du savon, on rince, puis on sèche."
        },
      { type: "choix", id: "decouverte-corps-11", niveau: 2, consigne: "Avec quoi goûte-t-on le sucre ?", consigne_kr: "Ak kisa nou goute sik ?", choix: [{"texte":"La langue","emoji":"👅"}, {"texte":"Les oreilles","emoji":"👂"}, {"texte":"Les cheveux"}], reponse: 0, indice: "Elle est dans la bouche.", explication: "On goûte avec la langue." },
      { type: "choix", id: "decouverte-corps-12", niveau: 3, consigne: "Quand on tousse, que fait-on ?", consigne_kr: "Lè nou touse, kisa nou fè ?", choix: [{"texte":"On tousse dans son coude"}, {"texte":"On tousse sur son ami"}, {"texte":"On tousse dans l'assiette"}, {"texte":"On tousse sur le pain"}], reponse: 0, indice: "On protège les autres des microbes.", explication: "On tousse dans son coude pour ne pas donner ses microbes." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-animaux",
      matiere: "decouverte",
      titre: "Les animaux",
      titre_kr: "Bèt yo",
      icone: "🐐",
      officiel: true,
      items: [
        {
          id: "decouverte-animaux-01", type: "choix", niveau: 1,
          consigne: "Quel animal vole ?",
          consigne_kr: "Ki bèt ki vole ?",
          choix: [{ texte: "L'oiseau", emoji: "🐦" }, { texte: "Le cochon", emoji: "🐷" }],
          reponse: 0,
          indice: "Il a des ailes.",
          explication: "L'oiseau vole avec ses ailes."
        },
        {
          id: "decouverte-animaux-02", type: "choix", niveau: 1,
          consigne: "Quel animal nage dans l'eau ?",
          consigne_kr: "Ki bèt ki naje nan dlo ?",
          choix: [{ texte: "Le cabri", emoji: "🐐" }, { texte: "Le poisson", emoji: "🐟" }],
          reponse: 1,
          indice: "Il vit dans la mer ou la rivière.",
          explication: "Le poisson nage dans l'eau."
        },
        {
          id: "decouverte-animaux-03", type: "choix", niveau: 1,
          consigne: "Qu'est-ce qui couvre le corps de l'oiseau ?",
          consigne_kr: "Kisa ki kouvri kò zwazo a ?",
          visuel: { emoji: "🐦" },
          choix: [{ texte: "Des plumes" }, { texte: "Des écailles" }],
          reponse: 0,
          indice: "Elles sont douces et légères.",
          explication: "L'oiseau est couvert de plumes."
        },
        {
          id: "decouverte-animaux-04", type: "choix", niveau: 1,
          consigne: "Le mâle de la poule, c'est… ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Mal poul la, se… ?",
          choix: [{ texte: "Le coq", emoji: "🐓" }, { texte: "Le cochon", emoji: "🐷" }],
          reponse: 0,
          indice: "Il chante « cocorico » le matin.",
          explication: "Le mâle de la poule, c'est le coq."
        },
        {
          id: "decouverte-animaux-05", type: "choix", niveau: 2,
          consigne: "Qu'est-ce qui couvre le corps du poisson ?",
          consigne_kr: "Kisa ki kouvri kò pwason an ?",
          visuel: { emoji: "🐟" },
          choix: [{ texte: "Des poils" }, { texte: "Des plumes" }, { texte: "Des écailles" }],
          reponse: 2,
          indice: "Elles brillent comme de petites pièces.",
          explication: "Le poisson est couvert d'écailles."
        },
        {
          id: "decouverte-animaux-06", type: "choix", niveau: 2,
          consigne: "Qu'est-ce qui couvre le corps du chien ?",
          consigne_kr: "Kisa ki kouvri kò chen an ?",
          visuel: { emoji: "🐶" },
          choix: [{ texte: "Des poils" }, { texte: "Des plumes" }, { texte: "Des écailles" }],
          reponse: 0,
          indice: "On peut le caresser, c'est doux.",
          explication: "Le chien est couvert de poils."
        },
        {
          id: "decouverte-animaux-07", type: "choix", niveau: 2,
          consigne: "Le mâle de la chèvre, c'est… ?",
          // À VÉRIFIER (créole) — réponse en créole : bouk
          consigne_kr: "Mal kabrit la, se… ?",
          choix: [{ texte: "Le bouc", emoji: "🐐" }, { texte: "Le taureau", emoji: "🐂" }, { texte: "Le coq", emoji: "🐓" }],
          reponse: 0,
          indice: "Il fait « bê », comme la chèvre.",
          explication: "Le mâle de la chèvre, c'est le bouc."
        },
        {
          id: "decouverte-animaux-08", type: "choix", niveau: 2,
          consigne: "Le mâle de la vache, c'est… ?",
          // À VÉRIFIER (créole) — réponse en créole : towo
          consigne_kr: "Mal vach la, se… ?",
          choix: [{ texte: "Le taureau", emoji: "🐂" }, { texte: "Le coq", emoji: "🐓" }, { texte: "Le cabri", emoji: "🐐" }],
          reponse: 0,
          indice: "Il est grand et il a des cornes.",
          explication: "Le mâle de la vache, c'est le taureau."
        },
        {
          id: "decouverte-animaux-09", type: "choix", niveau: 3,
          consigne: "Comment se déplace le serpent ?",
          consigne_kr: "Kijan koulèv la deplase ?",
          visuel: { emoji: "🐍" },
          choix: [{ texte: "Il rampe" }, { texte: "Il vole" }, { texte: "Il galope" }],
          reponse: 0,
          indice: "Il n'a pas de pattes.",
          explication: "Le serpent rampe sur le ventre."
        },
        {
          id: "decouverte-animaux-10", type: "choix", niveau: 3,
          consigne: "Quel animal a des plumes ?",
          consigne_kr: "Ki bèt ki gen plim ?",
          choix: [{ texte: "La poule", emoji: "🐔" }, { texte: "Le poisson", emoji: "🐟" }, { texte: "Le cabri", emoji: "🐐" }, { texte: "Le cochon", emoji: "🐷" }],
          reponse: 0,
          indice: "Elle pond des œufs et elle a des ailes.",
          explication: "La poule a des plumes."
        },
      { type: "choix", id: "decouverte-animaux-11", niveau: 2, consigne: "Quel animal nous donne du lait ?", consigne_kr: "Ki bèt ki ban nou lèt ?", visuel: {"emoji":"🥛"}, choix: [{"texte":"La vache","emoji":"🐄"}, {"texte":"Le coq","emoji":"🐓"}, {"texte":"Le poisson","emoji":"🐟"}], reponse: 0, indice: "Elle mange de l'herbe dans le champ.", explication: "La vache nous donne du lait." },
      { type: "choix", id: "decouverte-animaux-12", niveau: 3, consigne: "Combien de pattes a la poule ?", consigne_kr: "Konbyen pat poul la genyen ?", visuel: {"emoji":"🐔"}, choix: [{"texte":"2","dire":"deux"}, {"texte":"4","dire":"quatre"}, {"texte":"6","dire":"six"}, {"texte":"8","dire":"huit"}], reponse: 0, indice: "Elle marche comme toi.", explication: "La poule a deux pattes, comme tous les oiseaux." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-plantes",
      matiere: "decouverte",
      titre: "Les plantes",
      titre_kr: "Plant yo",
      icone: "🌳",
      officiel: true,
      items: [
        {
          id: "decouverte-plantes-01", type: "choix", niveau: 1,
          consigne: "Quel fruit donne le manguier ?",
          consigne_kr: "Ki fwi pye mango a bay ?",
          visuel: { svg: MANGUIER },
          choix: [{ texte: "La mangue", emoji: "🥭" }, { texte: "L'orange", emoji: "🍊" }],
          reponse: 0,
          indice: "Le nom du fruit est caché dans « manguier ».",
          explication: "Le manguier donne des mangues."
        },
        {
          id: "decouverte-plantes-02", type: "choix", niveau: 1,
          consigne: "Quel fruit donne l'oranger ?",
          consigne_kr: "Ki fwi pye zoranj lan bay ?",
          visuel: { svg: ORANGER },
          choix: [{ texte: "L'avocat", emoji: "🥑" }, { texte: "L'orange", emoji: "🍊" }],
          reponse: 1,
          indice: "Le nom du fruit est caché dans « oranger ».",
          explication: "L'oranger donne des oranges."
        },
        {
          id: "decouverte-plantes-03", type: "choix", niveau: 1,
          consigne: "Touche la fleur d'hibiscus.",
          consigne_kr: "Touche flè choublak la.",
          choix: [{ texte: "L'hibiscus", emoji: "🌺" }, { texte: "Le cactus", emoji: "🌵" }],
          reponse: 0,
          indice: "C'est une grande fleur rose ou rouge.",
          explication: "Voici l'hibiscus, une belle fleur."
        },
        {
          id: "decouverte-plantes-04", type: "choix", niveau: 2,
          consigne: "Quel fruit donne l'avocatier ?",
          consigne_kr: "Ki fwi pye zaboka a bay ?",
          choix: [{ texte: "L'avocat", emoji: "🥑" }, { texte: "La mangue", emoji: "🥭" }, { texte: "La banane", emoji: "🍌" }],
          reponse: 0,
          indice: "Le nom du fruit est caché dans « avocatier ».",
          explication: "L'avocatier donne des avocats."
        },
        {
          id: "decouverte-plantes-05", type: "choix", niveau: 2,
          consigne: "Quel arbre se couvre de fleurs rouges ?",
          consigne_kr: "Ki pye bwa ki kouvri ak flè wouj ?",
          choix: [{ svg: FLAMBOYANT, dire: "Le flamboyant" }, { svg: MANGUIER, dire: "Le manguier" }, { svg: ORANGER, dire: "L'oranger" }],
          reponse: 0,
          indice: "Ses fleurs rouges sont comme du feu.",
          explication: "Le flamboyant se couvre de fleurs rouges."
        },
        {
          id: "decouverte-plantes-06", type: "choix", niveau: 2,
          consigne: "Que faut-il à une plante pour pousser ?",
          consigne_kr: "Kisa yon plant bezwen pou l grandi ?",
          visuel: { emoji: "🌱" },
          choix: [{ texte: "De l'eau et du soleil", emoji: "💧" }, { texte: "Du sel", emoji: "🧂" }, { texte: "Du chocolat", emoji: "🍫" }],
          reponse: 0,
          indice: "La pluie et la lumière l'aident.",
          explication: "Une plante a besoin d'eau, de soleil et de terre."
        },
        {
          id: "decouverte-plantes-07", type: "autoeval", niveau: 2,
          consigne: "Quel arbre donne les avocats ?",
          consigne_kr: "Ki pye bwa ki bay zaboka ?",
          visuel: { emoji: "🥑" },
          reponse_texte: "L'avocatier.",
          reponse_lang: "fr",
          indice: "Son nom ressemble à « avocat ».",
          explication: "L'avocatier donne les avocats."
        },
        {
          id: "decouverte-plantes-08", type: "choix", niveau: 3,
          consigne: "Sur quel arbre pousse la mangue ?",
          consigne_kr: "Sou ki pye bwa mango pouse ?",
          visuel: { emoji: "🥭" },
          choix: [{ texte: "L'oranger" }, { texte: "Le manguier" }, { texte: "L'avocatier" }, { texte: "Le flamboyant" }],
          reponse: 1,
          indice: "Écoute bien : mangue, mang…",
          explication: "La mangue pousse sur le manguier."
        },
        {
          id: "decouverte-plantes-09", type: "choix", niveau: 3,
          consigne: "Quelle plante a une belle fleur rouge ?",
          consigne_kr: "Ki plant ki gen yon bèl flè wouj ?",
          choix: [{ texte: "L'hibiscus", emoji: "🌺" }, { texte: "L'avocatier", emoji: "🥑" }, { texte: "L'oranger", emoji: "🍊" }],
          reponse: 0,
          indice: "Ce n'est pas un arbre fruitier.",
          explication: "L'hibiscus a une belle fleur rouge."
        },
        {
          id: "decouverte-plantes-10", type: "ordre", niveau: 3,
          consigne: "Range : comment pousse un arbre.",
          consigne_kr: "Mete nan lòd : kijan yon pye bwa pouse.",
          choix: [{ texte: "La graine", emoji: "🌰" }, { texte: "La petite plante", emoji: "🌱" }, { texte: "Le grand arbre", emoji: "🌳" }, { texte: "Les fruits", emoji: "🥭" }],
          indice: "Tout commence par une graine.",
          explication: "La graine, puis la petite plante, puis l'arbre, puis les fruits."
        },
      { type: "choix", id: "decouverte-plantes-11", niveau: 2, consigne: "Quelle partie de la plante est sous la terre ?", consigne_kr: "Ki pati nan plant lan ki anba tè a ?", visuel: {"emoji":"🌱"}, choix: [{"texte":"Les racines"}, {"texte":"Les fleurs","emoji":"🌸"}, {"texte":"Les feuilles","emoji":"🍃"}], reponse: 0, indice: "Elles boivent l'eau dans le sol.", explication: "Les racines sont sous la terre. Elles boivent l'eau." },
      { type: "choix", id: "decouverte-plantes-12", niveau: 3, consigne: "On plante une graine dans la terre. Que pousse-t-il ?", consigne_kr: "Nou plante yon grenn nan tè a. Kisa ki pouse ?", choix: [{"texte":"Une petite plante","emoji":"🌱"}, {"texte":"Un poisson","emoji":"🐟"}, {"texte":"Une pierre","emoji":"🪨"}, {"texte":"Un nuage","emoji":"☁️"}], reponse: 0, indice: "Avec de l'eau et du soleil, elle grandit.", explication: "De la graine sort une petite plante." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-eau",
      matiere: "decouverte",
      titre: "L'eau",
      titre_kr: "Dlo",
      icone: "💧",
      officiel: true,
      items: [
        {
          id: "decouverte-eau-01", type: "choix", niveau: 1,
          consigne: "D'où tombe la pluie ?",
          consigne_kr: "Ki kote lapli a tonbe soti ?",
          visuel: { emoji: "🌧️" },
          choix: [{ texte: "Des nuages", emoji: "☁️" }, { texte: "Des arbres", emoji: "🌳" }],
          reponse: 0,
          indice: "Regarde dans le ciel.",
          explication: "La pluie tombe des nuages."
        },
        {
          id: "decouverte-eau-02", type: "choix", niveau: 1,
          consigne: "Quelle eau peut-on boire ?",
          consigne_kr: "Ki dlo nou ka bwè ?",
          choix: [{ texte: "L'eau traitée, bien propre", emoji: "💧" }, { texte: "L'eau de la flaque", emoji: "🟤" }],
          reponse: 0,
          indice: "Elle est claire et propre.",
          explication: "On boit de l'eau traitée ou bouillie, bien propre."
        },
        {
          id: "decouverte-eau-03", type: "choix", niveau: 1,
          consigne: "L'eau de mer est-elle bonne à boire ?",
          consigne_kr: "Èske dlo lanmè bon pou bwè ?",
          visuel: { svg: MER },
          choix: [{ texte: "Non, elle est salée", emoji: "🚫" }, { texte: "Oui", emoji: "🥤" }],
          reponse: 0,
          indice: "Goûte une goutte de mer : c'est très salé.",
          explication: "Non, l'eau de mer est salée : on ne la boit pas."
        },
        {
          id: "decouverte-eau-04", type: "autoeval", niveau: 1,
          consigne: "Dis un endroit où l'on trouve de l'eau.",
          consigne_kr: "Di yon kote nou jwenn dlo.",
          visuel: { emoji: "💧" },
          reponse_texte: "La pluie, la rivière, la source, le puits ou la mer.",
          reponse_lang: "fr",
          indice: "Pense à la pluie et à la rivière.",
          explication: "On trouve de l'eau dans la pluie, la rivière, la source, le puits et la mer."
        },
        {
          id: "decouverte-eau-05", type: "choix", niveau: 2,
          consigne: "Où trouve-t-on de l'eau dans la nature ?",
          consigne_kr: "Ki kote nou jwenn dlo nan lanati ?",
          choix: [{ texte: "Dans la rivière", svg: RIVIERE }, { texte: "Dans le feu", emoji: "🔥" }, { texte: "Dans le sable sec", emoji: "🏜️" }],
          reponse: 0,
          indice: "Elle coule vers la mer.",
          explication: "On trouve de l'eau dans la rivière."
        },
        {
          id: "decouverte-eau-06", type: "choix", niveau: 2,
          consigne: "Comment rendre l'eau bonne à boire ?",
          consigne_kr: "Kijan pou nou fè dlo a bon pou bwè ?",
          choix: [{ texte: "La faire bouillir ou la traiter", emoji: "🔥" }, { texte: "Y mettre du sucre", emoji: "🍬" }, { texte: "Y mettre du sel", emoji: "🧂" }],
          reponse: 0,
          indice: "On la chauffe très fort, ou on met un produit.",
          explication: "On fait bouillir l'eau ou on la traite pour la boire sans danger."
        },
        {
          id: "decouverte-eau-07", type: "choix", niveau: 2,
          consigne: "Une source, c'est… ?",
          consigne_kr: "Yon sous, se… ?",
          choix: [{ texte: "De l'eau qui sort de la terre", emoji: "💧" }, { texte: "Un nuage", emoji: "☁️" }, { texte: "Un poisson", emoji: "🐟" }],
          reponse: 0,
          indice: "L'eau sort du sol, souvent au pied d'une montagne.",
          explication: "Une source, c'est de l'eau qui sort de la terre."
        },
        {
          id: "decouverte-eau-08", type: "choix", niveau: 3,
          consigne: "Quelle eau est bonne à boire ?",
          consigne_kr: "Ki dlo ki bon pou bwè ?",
          choix: [{ texte: "L'eau traitée, dans un gobelet propre" }, { texte: "L'eau de la rivière" }, { texte: "L'eau de mer" }, { texte: "L'eau de la flaque" }],
          reponse: 0,
          indice: "Elle doit être traitée et propre.",
          explication: "On boit de l'eau traitée ou bouillie, dans un récipient propre."
        },
        {
          id: "decouverte-eau-09", type: "choix", niveau: 3,
          consigne: "Pourquoi faut-il couvrir le seau d'eau ?",
          consigne_kr: "Poukisa pou nou kouvri bokit dlo a ?",
          choix: [{ texte: "Pour garder l'eau propre" }, { texte: "Pour rendre l'eau salée" }, { texte: "Pour faire chauffer l'eau" }],
          reponse: 0,
          indice: "La poussière et les mouches ne doivent pas entrer.",
          explication: "On couvre le seau pour garder l'eau propre."
        },
        {
          id: "decouverte-eau-10", type: "choix", niveau: 3,
          consigne: "Qui a besoin d'eau pour vivre ?",
          consigne_kr: "Kiyès ki bezwen dlo pou viv ?",
          choix: [{ texte: "Les gens, les animaux et les plantes", emoji: "🌍" }, { texte: "Seulement les poissons", emoji: "🐟" }, { texte: "Seulement les plantes", emoji: "🌱" }],
          reponse: 0,
          indice: "Toi, ton chien et le manguier, vous buvez tous.",
          explication: "Les gens, les animaux et les plantes ont tous besoin d'eau."
        },
      { type: "choix", id: "decouverte-eau-11", niveau: 2, consigne: "Que fait-on pour ne pas gaspiller l'eau ?", consigne_kr: "Kisa nou fè pou nou pa gaspiye dlo ?", visuel: {"emoji":"🚰"}, choix: [{"texte":"On ferme bien le robinet"}, {"texte":"On laisse couler l'eau"}, {"texte":"On jette l'eau propre"}], reponse: 0, indice: "L'eau est précieuse, il ne faut pas la perdre.", explication: "On ferme bien le robinet pour ne pas gaspiller l'eau." },
      { type: "choix", id: "decouverte-eau-12", niveau: 3, consigne: "Le soleil chauffe une flaque d'eau. Que se passe-t-il ?", consigne_kr: "Solèy la chofe yon ma dlo. Kisa k pase ?", visuel: {"emoji":"☀️"}, choix: [{"texte":"La flaque sèche"}, {"texte":"La flaque devient du sel"}, {"texte":"La flaque devient un poisson"}, {"texte":"La flaque devient plus grande"}], reponse: 0, indice: "Après la pluie, le sol redevient sec.", explication: "Avec le soleil, l'eau s'en va dans l'air : la flaque sèche." }
      ]
    },

    // =====================================================================
    {
      id: "decouverte-carte",
      matiere: "decouverte",
      titre: "La carte d'Haïti",
      titre_kr: "Kat Ayiti",
      icone: "🗺️",
      officiel: false,
      option: "carte",
      items: [
        {
          id: "decouverte-carte-01", type: "choix", niveau: 1,
          consigne: "Qu'y a-t-il tout autour de l'île ?",
          consigne_kr: "Kisa ki gen tout otou zile a ?",
          visuel: { svg: CARTE },
          choix: [{ texte: "La mer", emoji: "🌊" }, { texte: "Le désert", emoji: "🏜️" }],
          reponse: 0,
          indice: "C'est tout bleu autour.",
          explication: "Notre île est entourée par la mer."
        },
        {
          id: "decouverte-carte-02", type: "choix", niveau: 1,
          consigne: "Haïti est à gauche de l'île. Quelle est sa couleur ?",
          consigne_kr: "Ayiti sou bò goch zile a. Ki koulè li ?",
          visuel: { svg: CARTE_SANS_NOM },
          choix: [{ texte: "Orange", emoji: "🟠" }, { texte: "Vert", emoji: "🟢" }],
          reponse: 0,
          indice: "Regarde la partie de gauche.",
          explication: "Sur cette carte, Haïti est en orange, à gauche."
        },
        {
          id: "decouverte-carte-03", type: "choix", niveau: 1,
          consigne: "Avec quel pays partageons-nous notre île ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Ak ki peyi nou pataje zile nou an ?",
          visuel: { svg: CARTE },
          choix: [{ texte: "La République dominicaine" }, { texte: "Le Japon" }],
          reponse: 0,
          indice: "C'est notre voisin, de l'autre côté de la frontière.",
          explication: "Haïti partage l'île avec la République dominicaine."
        },
        {
          id: "decouverte-carte-04", type: "choix", niveau: 2,
          consigne: "Quelle est la capitale d'Haïti ?",
          consigne_kr: "Ki kapital Ayiti ?",
          choix: [{ texte: "Port-au-Prince", emoji: "🏙️" }, { texte: "Jacmel" }, { texte: "Cap-Haïtien" }],
          reponse: 0,
          indice: "Son nom commence par « Port ».",
          explication: "La capitale d'Haïti, c'est Port-au-Prince."
        },
        {
          id: "decouverte-carte-05", type: "choix", niveau: 2,
          consigne: "L'étoile rouge montre quelle ville ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Zetwal wouj la montre ki vil ?",
          visuel: { svg: CARTE_SANS_NOM },
          choix: [{ texte: "Port-au-Prince" }, { texte: "Les Cayes" }, { texte: "Jérémie" }],
          reponse: 0,
          indice: "C'est la capitale.",
          explication: "L'étoile montre Port-au-Prince, la capitale."
        },
        {
          id: "decouverte-carte-06", type: "choix", niveau: 2,
          consigne: "Quel pays est à droite sur l'île ?",
          consigne_kr: "Ki peyi ki sou bò dwat zile a ?",
          visuel: { svg: CARTE_SANS_NOM },
          choix: [{ texte: "La République dominicaine" }, { texte: "Haïti" }, { texte: "Cuba" }],
          reponse: 0,
          indice: "Haïti est à gauche, son voisin est à droite.",
          explication: "À droite de l'île, c'est la République dominicaine."
        },
        {
          id: "decouverte-carte-07", type: "autoeval", niveau: 2,
          consigne: "Dans quelle ville habites-tu ?",
          consigne_kr: "Nan ki vil ou rete ?",
          visuel: { svg: CARTE },
          reponse_texte: "Bravo ! Cherche ta ville sur la carte avec un adulte.",
          reponse_lang: "fr",
          indice: "C'est le nom de l'endroit où est ta maison.",
          explication: "Chaque ville a un nom ; demande à un adulte de te la montrer."
        },
        {
          id: "decouverte-carte-08", type: "choix", niveau: 3,
          consigne: "Sur quelle carte l'étoile montre-t-elle Port-au-Prince ?",
          consigne_kr: "Sou ki kat zetwal la montre Pòtoprens ?",
          choix: [{ svg: carte(ORANGE, VERT, ETOILE_SDQ, false), dire: "Cette carte-ci." }, { svg: carte(ORANGE, VERT, ETOILE_CAP, false), dire: "Cette carte-là." }, { svg: CARTE_SANS_NOM, dire: "Et celle-ci." }],
          reponse: 2,
          indice: "Port-au-Prince est en Haïti, au fond de la grande baie.",
          explication: "Port-au-Prince est en Haïti, au bord de la mer, au fond de la baie."
        },
        {
          id: "decouverte-carte-09", type: "choix", niveau: 3,
          consigne: "Comment s'appelle notre île ?",
          consigne_kr: "Ki non zile nou an ?",
          choix: [{ texte: "Hispaniola" }, { texte: "Cuba" }, { texte: "La Jamaïque" }],
          reponse: 0,
          indice: "On l'appelle aussi « l'île d'Haïti ».",
          explication: "Notre île s'appelle Hispaniola, ou l'île d'Haïti."
        },
        {
          id: "decouverte-carte-10", type: "choix", niveau: 3,
          consigne: "Quelle mer est au sud d'Haïti ?",
          consigne_kr: "Ki lanmè ki nan sid Ayiti ?",
          choix: [{ texte: "La mer des Caraïbes" }, { texte: "La mer Rouge" }, { texte: "La mer Noire" }],
          reponse: 0,
          indice: "Elle porte le nom de notre région, la Caraïbe.",
          explication: "Au sud d'Haïti, c'est la mer des Caraïbes."
        },
      { type: "choix", id: "decouverte-carte-11", niveau: 2, consigne: "Combien de pays y a-t-il sur notre île ?", consigne_kr: "Konbyen peyi ki gen sou zile nou an ?", visuel: {"svg":CARTE}, choix: [{"texte":"2","dire":"deux"}, {"texte":"1","dire":"un"}, {"texte":"5","dire":"cinq"}], reponse: 0, indice: "Il y a Haïti et son voisin.", explication: "Il y a deux pays : Haïti et la République dominicaine." },
      { type: "choix", id: "decouverte-carte-12", niveau: 3, consigne: "Quelle grande ville est au nord d'Haïti ?", consigne_kr: "Ki gwo vil ki nan nò Ayiti ?", choix: [{"texte":"Cap-Haïtien"}, {"texte":"Les Cayes"}, {"texte":"Jacmel"}, {"texte":"Jérémie"}], reponse: 0, indice: "Son nom contient le mot « Haïtien ».", explication: "Cap-Haïtien est une grande ville au nord d'Haïti." }
      ]
    }
  );
})();
