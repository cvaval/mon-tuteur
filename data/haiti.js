// Mon tuteur — Histoire et civisme d'Haïti (matière "haiti")
// L'hymne national n'est PAS dans ce fichier (il est ajouté ailleurs).
window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };

(function () {
  // Petits drapeaux simplifiés pour les choix (pas d'emblème détaillé)
  var HT = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 30'><rect width='50' height='15' fill='#00209F'/><rect y='15' width='50' height='15' fill='#D21034'/><rect x='18' y='9' width='14' height='12' fill='#FFFFFF'/><rect x='24.5' y='12' width='1' height='7' fill='#6B4E16'/><ellipse cx='22.8' cy='12.6' rx='2.4' ry='0.8' fill='#016A16' transform='rotate(25 22.8 12.6)'/><ellipse cx='27.2' cy='12.6' rx='2.4' ry='0.8' fill='#016A16' transform='rotate(-25 27.2 12.6)'/><ellipse cx='25' cy='11.2' rx='0.8' ry='1.8' fill='#016A16'/><rect x='20' y='19' width='10' height='1.4' fill='#016A16'/></svg>";
  var HT_INV = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 30'><rect width='50' height='15' fill='#D21034'/><rect y='15' width='50' height='15' fill='#00209F'/><rect x='18' y='9' width='14' height='12' fill='#FFFFFF'/><rect x='24.5' y='12' width='1' height='7' fill='#6B4E16'/><ellipse cx='22.8' cy='12.6' rx='2.4' ry='0.8' fill='#016A16' transform='rotate(25 22.8 12.6)'/><ellipse cx='27.2' cy='12.6' rx='2.4' ry='0.8' fill='#016A16' transform='rotate(-25 27.2 12.6)'/><ellipse cx='25' cy='11.2' rx='0.8' ry='1.8' fill='#016A16'/><rect x='20' y='19' width='10' height='1.4' fill='#016A16'/></svg>";
  var FR = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'><rect width='1' height='2' fill='#002395'/><rect x='1' width='1' height='2' fill='#FFFFFF'/><rect x='2' width='1' height='2' fill='#ED2939'/></svg>";
  var JP = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'><rect width='30' height='20' fill='#FFFFFF'/><circle cx='15' cy='10' r='6' fill='#BC002D'/></svg>";
  var IT = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'><rect width='1' height='2' fill='#009246'/><rect x='1' width='1' height='2' fill='#FFFFFF'/><rect x='2' width='1' height='2' fill='#CE2B37'/></svg>";
  var CU = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 15'><rect width='30' height='15' fill='#002A8F'/><rect y='3' width='30' height='3' fill='#FFFFFF'/><rect y='9' width='30' height='3' fill='#FFFFFF'/><polygon points='0,0 12.99,7.5 0,15' fill='#CF142B'/></svg>";
  var DO = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'><rect width='30' height='20' fill='#FFFFFF'/><rect width='13.2' height='8.4' fill='#002D62'/><rect x='16.8' width='13.2' height='8.4' fill='#CE1126'/><rect y='11.6' width='13.2' height='8.4' fill='#CE1126'/><rect x='16.8' y='11.6' width='13.2' height='8.4' fill='#002D62'/></svg>";
  var PA = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'><rect width='30' height='20' fill='#FFFFFF'/><rect x='15' width='15' height='10' fill='#D21034'/><rect y='10' width='15' height='10' fill='#005293'/></svg>";

  MT_DATA.activites.push(
    {
      id: "haiti-drapeau",
      matiere: "haiti",
      titre: "Mon drapeau",
      titre_kr: "Drapo mwen",
      icone: "🚩",
      officiel: true,
      items: [
        {
          id: "haiti-drapeau-01", type: "choix", niveau: 1,
          consigne: "Touche le drapeau d'Haïti.",
          consigne_kr: "Touche drapo Ayiti a.",
          choix: [{ svg: HT, dire: "Ce drapeau-ci." }, { svg: FR, dire: "Ce drapeau-là." }],
          reponse: 0,
          indice: "Le drapeau d'Haïti est bleu en haut et rouge en bas.",
          explication: "Voici le drapeau d'Haïti : bleu en haut, rouge en bas."
        },
        {
          id: "haiti-drapeau-02", type: "choix", niveau: 1,
          consigne: "Touche le drapeau d'Haïti.",
          consigne_kr: "Touche drapo Ayiti a.",
          choix: [{ svg: JP, dire: "Ce drapeau-ci." }, { svg: HT, dire: "Ce drapeau-là." }],
          reponse: 1,
          indice: "Cherche le bleu et le rouge.",
          explication: "Le drapeau d'Haïti est bleu et rouge."
        },
        {
          id: "haiti-drapeau-03", type: "choix", niveau: 1,
          consigne: "De quelle couleur est le haut du drapeau ?",
          consigne_kr: "Ki koulè pati anwo drapo a ?",
          visuel: { svg: HT },
          choix: [{ texte: "Bleu", emoji: "🔵" }, { texte: "Rouge", emoji: "🔴" }],
          reponse: 0,
          indice: "Regarde la partie du haut, près du ciel.",
          explication: "Le haut du drapeau d'Haïti est bleu."
        },
        {
          id: "haiti-drapeau-04", type: "choix", niveau: 1,
          consigne: "De quelle couleur est le bas du drapeau ?",
          consigne_kr: "Ki koulè pati anba drapo a ?",
          visuel: { svg: HT },
          choix: [{ texte: "Bleu", emoji: "🔵" }, { texte: "Rouge", emoji: "🔴" }],
          reponse: 1,
          indice: "Regarde la partie du bas.",
          explication: "Le bas du drapeau d'Haïti est rouge."
        },
        {
          id: "haiti-drapeau-05", type: "choix", niveau: 2,
          consigne: "Touche le drapeau d'Haïti.",
          consigne_kr: "Touche drapo Ayiti a.",
          choix: [{ svg: IT, dire: "Ce drapeau-ci." }, { svg: HT, dire: "Ce drapeau-là." }, { svg: CU, dire: "Et celui-ci." }],
          reponse: 1,
          indice: "Bleu en haut, rouge en bas, avec un rectangle blanc au milieu.",
          explication: "Le drapeau d'Haïti a le bleu en haut, le rouge en bas et un rectangle blanc au milieu."
        },
        {
          id: "haiti-drapeau-06", type: "choix", niveau: 2,
          consigne: "Quel jour fête-t-on le drapeau ?",
          consigne_kr: "Ki jou nou fete drapo a ?",
          choix: [{ texte: "Le 18 mai", emoji: "🚩" }, { texte: "Le 25 décembre", emoji: "🎄" }, { texte: "Le 1er janvier", emoji: "🍲" }],
          reponse: 0,
          indice: "C'est au mois de mai.",
          explication: "La Fête du Drapeau, c'est le 18 mai."
        },
        {
          id: "haiti-drapeau-07", type: "autoeval", niveau: 2,
          consigne: "Comment s'appelle la fête du 18 mai ?",
          consigne_kr: "Ki non fèt 18 me a ?",
          visuel: { svg: HT },
          reponse_texte: "La Fête du Drapeau.",
          reponse_lang: "fr",
          indice: "C'est la fête de notre drapeau.",
          explication: "Le 18 mai, c'est la Fête du Drapeau."
        },
        {
          id: "haiti-drapeau-08", type: "choix", niveau: 3,
          consigne: "Dans quelle ville le drapeau a-t-il été créé ?",
          consigne_kr: "Nan ki vil yo te kreye drapo a ?",
          choix: [{ texte: "À l'Arcahaie" }, { texte: "À Jacmel" }, { texte: "Aux Cayes" }],
          reponse: 0,
          indice: "Le nom de la ville commence par « Ar ».",
          explication: "Le drapeau a été créé à l'Arcahaie, le 18 mai 1803."
        },
        {
          id: "haiti-drapeau-09", type: "choix", niveau: 3,
          consigne: "Touche le drapeau d'Haïti.",
          consigne_kr: "Touche drapo Ayiti a.",
          choix: [{ svg: DO, dire: "Ce drapeau-ci." }, { svg: HT, dire: "Ce drapeau-là." }, { svg: PA, dire: "Et celui-ci." }, { svg: HT_INV, dire: "Ou celui-là." }],
          reponse: 1,
          indice: "Le bleu est tout en haut, le rouge tout en bas.",
          explication: "Le drapeau d'Haïti a une grande bande bleue en haut et une grande bande rouge en bas."
        },
        {
          id: "haiti-drapeau-10", type: "choix", niveau: 3,
          consigne: "En quelle année le drapeau a-t-il été créé ?",
          consigne_kr: "Ki ane yo te kreye drapo a ?",
          choix: [{ texte: "1803" }, { texte: "1804" }, { texte: "1900" }],
          reponse: 0,
          indice: "C'est un an avant l'indépendance de 1804.",
          explication: "Le drapeau a été créé le 18 mai 1803, à l'Arcahaie."
        },
      { type: "choix", id: "haiti-drapeau-11", niveau: 2, consigne: "Qu'y a-t-il au milieu du drapeau ?", consigne_kr: "Kisa ki nan mitan drapo a ?", visuel: {"svg":HT}, choix: [{"texte":"Un rectangle blanc avec un palmier","emoji":"🌴"}, {"texte":"Un soleil jaune","emoji":"☀️"}, {"texte":"Une étoile rouge","emoji":"⭐"}], reponse: 0, indice: "Regarde bien le centre : il y a un arbre.", explication: "Au milieu, il y a un rectangle blanc avec les armes d'Haïti et un palmier." },
      { type: "choix", id: "haiti-drapeau-12", niveau: 3, consigne: "Touche le drapeau d'Haïti.", consigne_kr: "Touche drapo Ayiti a.", choix: [{"svg":HT,"dire":"Ce drapeau-ci."}, {"svg":HT_INV,"dire":"Ce drapeau-là."}, {"svg":DO,"dire":"Celui-ci."}, {"svg":PA,"dire":"Et celui-là."}], reponse: 0, indice: "Le bleu est en haut, le rouge est en bas.", explication: "Le drapeau d'Haïti a le bleu en haut, le rouge en bas et un rectangle blanc au milieu." }
      ]
    },

    {
      id: "haiti-fetes",
      matiere: "haiti",
      titre: "Les fêtes",
      titre_kr: "Fèt yo",
      icone: "🎉",
      officiel: true,
      items: [
        {
          id: "haiti-fetes-01", type: "choix", niveau: 1,
          consigne: "Que fête-t-on le 18 mai ?",
          consigne_kr: "Kisa nou fete 18 me ?",
          choix: [{ texte: "Le drapeau", svg: HT }, { texte: "Noël", emoji: "🎄" }],
          reponse: 0,
          indice: "On sort le bleu et le rouge.",
          explication: "Le 18 mai, c'est la Fête du Drapeau."
        },
        {
          id: "haiti-fetes-02", type: "choix", niveau: 1,
          consigne: "Quelle soupe mange-t-on le 1er janvier ?",
          consigne_kr: "Ki soup nou manje 1ye janvye ?",
          choix: [{ texte: "La soupe joumou", emoji: "🍲" }, { texte: "Une glace", emoji: "🍦" }],
          reponse: 0,
          indice: "C'est une soupe faite avec du giraumon.",
          explication: "Le 1er janvier, on mange la soupe joumou."
        },
        {
          id: "haiti-fetes-03", type: "choix", niveau: 1,
          consigne: "Que fête-t-on le 25 décembre ?",
          consigne_kr: "Kisa nou fete 25 desanm ?",
          choix: [{ texte: "Noël", emoji: "🎄" }, { texte: "Le Carnaval", emoji: "🎭" }],
          reponse: 0,
          indice: "On décore un sapin.",
          explication: "Le 25 décembre, c'est Noël."
        },
        {
          id: "haiti-fetes-04", type: "choix", niveau: 1,
          consigne: "Que met-on sur le gâteau d'anniversaire ?",
          consigne_kr: "Kisa nou mete sou gato fèt la ?",
          choix: [{ texte: "Des chaussures", emoji: "👟" }, { texte: "Des bougies", emoji: "🕯️" }],
          reponse: 1,
          indice: "On souffle dessus pour les éteindre.",
          explication: "Sur le gâteau d'anniversaire, on met des bougies."
        },
        {
          id: "haiti-fetes-05", type: "choix", niveau: 2,
          consigne: "Quelle fête a des masques et des chars ?",
          consigne_kr: "Ki fèt ki gen mas ak cha ?",
          choix: [{ texte: "Noël", emoji: "🎄" }, { texte: "Le Carnaval", emoji: "🎭" }, { texte: "Le 1er janvier", emoji: "🍲" }],
          reponse: 1,
          indice: "On danse dans la rue avec des masques.",
          explication: "Au Carnaval, on danse avec des masques et des chars."
        },
        {
          id: "haiti-fetes-06", type: "choix", niveau: 2,
          consigne: "Le jour de ton anniversaire, que te dit-on ?",
          consigne_kr: "Jou fèt ou, kisa yo di w ?",
          choix: [{ texte: "Bonne fête !", emoji: "🎂" }, { texte: "Bonne nuit !", emoji: "🌙" }, { texte: "Au revoir !", emoji: "👋" }],
          reponse: 0,
          indice: "On chante et on mange du gâteau.",
          explication: "Pour ton anniversaire, on te dit « Bonne fête ! »."
        },
        {
          id: "haiti-fetes-07", type: "ordre", niveau: 3,
          consigne: "Range les fêtes dans l'ordre de l'année.",
          consigne_kr: "Mete fèt yo nan lòd ane a.",
          choix: [{ texte: "1er janvier", emoji: "🍲" }, { texte: "Carnaval", emoji: "🎭" }, { texte: "18 mai", emoji: "🚩" }, { texte: "Noël", emoji: "🎄" }],
          indice: "L'année commence le 1er janvier et finit avec Noël.",
          explication: "1er janvier, puis le Carnaval, puis le 18 mai, puis Noël."
        },
        {
          id: "haiti-fetes-08", type: "autoeval", niveau: 3,
          consigne: "Pourquoi mange-t-on la soupe joumou le 1er janvier ?",
          consigne_kr: "Poukisa nou manje soup joumou 1ye janvye ?",
          visuel: { emoji: "🍲" },
          reponse_texte: "Pour fêter l'indépendance d'Haïti, le 1er janvier 1804.",
          reponse_lang: "fr",
          indice: "C'est le jour de l'indépendance.",
          explication: "Le 1er janvier, on fête l'indépendance d'Haïti avec la soupe joumou."
        },
      { type: "choix", id: "haiti-fetes-09", niveau: 1, consigne: "Que mange-t-on à son anniversaire ?", consigne_kr: "Kisa nou manje pou fèt nou ?", choix: [{"texte":"Du gâteau","emoji":"🎂"}, {"texte":"Du savon","emoji":"🧼"}], reponse: 0, indice: "On met des bougies dessus.", explication: "À l'anniversaire, on mange du gâteau." },
      { type: "choix", id: "haiti-fetes-10", niveau: 2, consigne: "En quel mois fête-t-on Noël ?", consigne_kr: "Nan ki mwa nou fete Nwèl ?", visuel: {"emoji":"🎄"}, choix: [{"texte":"En décembre"}, {"texte":"En mai"}, {"texte":"En janvier"}], reponse: 0, indice: "C'est le dernier mois de l'année.", explication: "Noël, c'est le 25 décembre." },
      { type: "choix", id: "haiti-fetes-11", niveau: 2, consigne: "Au Carnaval, que portent les gens sur le visage ?", consigne_kr: "Pandan Kanaval, kisa moun mete sou figi yo ?", choix: [{"texte":"Des masques","emoji":"🎭"}, {"texte":"Des bougies","emoji":"🕯️"}, {"texte":"Des cahiers","emoji":"📓"}], reponse: 0, indice: "On les met pour se déguiser.", explication: "Au Carnaval, les gens portent des masques." },
      { type: "choix", id: "haiti-fetes-12", niveau: 3, consigne: "Le 1er janvier, on fête aussi… ?", consigne_kr: "1ye janvye, nou fete tou… ?", choix: [{"texte":"Le Nouvel An","emoji":"🎆"}, {"texte":"Noël","emoji":"🎄"}, {"texte":"Le Carnaval","emoji":"🎭"}, {"texte":"Le 18 mai","emoji":"🚩"}], reponse: 0, indice: "C'est le premier jour de l'année.", explication: "Le 1er janvier, c'est le Nouvel An et la fête de l'Indépendance." }
      ]
    },

    {
      id: "haiti-heros",
      matiere: "haiti",
      titre: "Nos héros",
      titre_kr: "Ewo nou yo",
      icone: "⭐",
      officiel: false,
      option: "histoire",
      items: [
        {
          id: "haiti-heros-01", type: "choix", niveau: 1, source_a_verifier: true,
          consigne: "Quel jour fête-t-on l'indépendance d'Haïti ?",
          consigne_kr: "Ki jou nou fete endepandans Ayiti ?",
          choix: [{ texte: "Le 1er janvier", emoji: "🎆" }, { texte: "Le 25 décembre", emoji: "🎄" }],
          reponse: 0,
          indice: "C'est le premier jour de l'année.",
          explication: "Haïti est indépendante depuis le 1er janvier 1804."
        },
        {
          id: "haiti-heros-02", type: "choix", niveau: 1, source_a_verifier: true,
          consigne: "Qui est le père de la Patrie ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Kiyès ki papa Lapatri a ?",
          choix: [{ texte: "Jean-Jacques Dessalines", emoji: "🎖️" }, { texte: "Catherine Flon", emoji: "🧵" }],
          reponse: 0,
          indice: "Son prénom est Jean-Jacques.",
          explication: "Jean-Jacques Dessalines est le père de la Patrie."
        },
        {
          id: "haiti-heros-03", type: "choix", niveau: 1, source_a_verifier: true,
          consigne: "Quelle est la devise d'Haïti ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Ki deviz peyi Ayiti ?",
          choix: [{ texte: "L'union fait la force", emoji: "🤝" }, { texte: "Bonne nuit les amis", emoji: "🌙" }],
          reponse: 0,
          indice: "Ensemble, on est plus forts.",
          explication: "La devise d'Haïti est « L'union fait la force »."
        },
        {
          id: "haiti-heros-04", type: "choix", niveau: 1, source_a_verifier: true,
          consigne: "Selon la tradition, qui a cousu le drapeau ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Dapre tradisyon an, kiyès ki te koud drapo a ?",
          choix: [{ texte: "Henri Christophe", emoji: "🏰" }, { texte: "Catherine Flon", emoji: "🧵" }],
          reponse: 1,
          indice: "C'est une femme, elle avait du fil et une aiguille.",
          explication: "Selon la tradition, Catherine Flon a cousu le drapeau."
        },
        {
          id: "haiti-heros-05", type: "choix", niveau: 2, source_a_verifier: true,
          consigne: "Qui a fait construire la Citadelle Laferrière ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Kiyès ki te fè bati Sitadèl Laferyè a ?",
          choix: [{ texte: "Catherine Flon", emoji: "🧵" }, { texte: "Henri Christophe", emoji: "🏰" }, { texte: "Charlemagne Péralte", emoji: "⭐" }],
          reponse: 1,
          indice: "Il est devenu roi dans le Nord.",
          explication: "Henri Christophe a fait construire la Citadelle Laferrière."
        },
        {
          id: "haiti-heros-06", type: "choix", niveau: 2, source_a_verifier: true,
          consigne: "Quelle grande forteresse est sur une montagne du Nord ?",
          consigne_kr: "Ki gwo fò ki sou yon mòn nan Nò ?",
          choix: [{ texte: "Le marché", emoji: "🧺" }, { texte: "L'école", emoji: "🏫" }, { texte: "La Citadelle Laferrière", emoji: "🏰" }],
          reponse: 2,
          indice: "C'est un grand château de pierre.",
          explication: "La Citadelle Laferrière est une grande forteresse sur une montagne du Nord."
        },
        {
          id: "haiti-heros-07", type: "choix", niveau: 2, source_a_verifier: true,
          consigne: "En quelle année Haïti est-elle devenue indépendante ?",
          consigne_kr: "Ki ane Ayiti te vin endepandan ?",
          choix: [{ texte: "1804", emoji: "📜" }, { texte: "1803", emoji: "🚩" }, { texte: "1915", emoji: "📅" }],
          reponse: 0,
          indice: "C'est un an après la création du drapeau.",
          explication: "Haïti est devenue indépendante le 1er janvier 1804."
        },
        {
          id: "haiti-heros-08", type: "autoeval", niveau: 2, source_a_verifier: true,
          consigne: "Qui est Toussaint Louverture ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Kiyès Tousen Louvèti ye ?",
          visuel: { emoji: "🎖️" },
          reponse_texte: "Un grand chef qui a lutté pour la liberté des esclaves.",
          reponse_lang: "fr",
          indice: "Il voulait que tout le monde soit libre.",
          explication: "Toussaint Louverture est un grand chef qui a lutté pour la liberté."
        },
        {
          id: "haiti-heros-09", type: "choix", niveau: 3, source_a_verifier: true,
          consigne: "Quel est le premier pays noir indépendant ?",
          consigne_kr: "Ki premye peyi nwa ki te endepandan ?",
          choix: [{ texte: "La France" }, { texte: "Haïti" }, { texte: "Le Canada" }],
          reponse: 1,
          indice: "C'est notre pays.",
          explication: "En 1804, Haïti est devenue le premier pays noir indépendant."
        },
        {
          id: "haiti-heros-10", type: "choix", niveau: 3, source_a_verifier: true,
          consigne: "Alexandre Pétion a été président de quel pays ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Aleksann Petyon te prezidan ki peyi ?",
          choix: [{ texte: "Cuba" }, { texte: "Le Japon" }, { texte: "Haïti" }],
          reponse: 2,
          indice: "C'est un héros de notre pays.",
          explication: "Alexandre Pétion a été président d'Haïti."
        },
        {
          id: "haiti-heros-11", type: "choix", niveau: 3, source_a_verifier: true,
          consigne: "Charlemagne Péralte a défendu la liberté de quel pays ?",
          // À VÉRIFIER (créole)
          consigne_kr: "Chalmay Peralt te defann libète ki peyi ?",
          choix: [{ texte: "Haïti" }, { texte: "La Jamaïque" }, { texte: "Le Mexique" }],
          reponse: 0,
          indice: "C'est notre pays.",
          explication: "Charlemagne Péralte a défendu la liberté d'Haïti."
        },
        {
          id: "haiti-heros-12", type: "ordre", niveau: 3, source_a_verifier: true,
          consigne: "Remets la devise d'Haïti dans l'ordre.",
          consigne_kr: "Mete deviz Ayiti a nan lòd.",
          choix: [{ texte: "L'union" }, { texte: "fait" }, { texte: "la force." }],
          indice: "La devise commence par « L'union ».",
          explication: "La devise d'Haïti est « L'union fait la force »."
        }
      ]
    }
  );
})();
