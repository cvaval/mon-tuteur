/* Mon tuteur — activités générées : maths, lexique, drapeaux, épellation, tracé, prénom */
(function () {
  "use strict";
  var A = MT.alea, P = MT.prendre, U = MT.unParmi, M = MT.melanger;

  MT.MATIERES = [
    { id: "maths", titre: "Maths", kr: "Matematik", icone: "🔢" },
    { id: "lecture", titre: "Lecture", kr: "Lekti", icone: "📖" },
    { id: "mots", titre: "Mots", kr: "Mo ak fraz", icone: "💬" },
    { id: "epelle", titre: "J'épelle", kr: "Mwen eple", icone: "🔤", option: "epellation" },
    { id: "decouverte", titre: "Découverte", kr: "Dekouvèt", icone: "🌿" },
    { id: "haiti", titre: "Haïti", kr: "Ayiti", icone: "🏝️" },
    { id: "drapeaux", titre: "Drapeaux", kr: "Drapo", icone: "🌎", option: "drapeaux" },
    { id: "english", titre: "English", kr: "Angle", icone: "🎧", option: "anglais" }
  ];

  var OBJETS = ["🥭", "🍊", "🍌", "⭐", "🐟", "🦋", "🎈", "🐔", "🌺", "⚽", "🍬", "🐞"];
  var NOMS_OBJ = { "🥭": "mangues", "🍊": "oranges", "🍌": "bananes", "⭐": "étoiles", "🐟": "poissons", "🦋": "papillons", "🎈": "ballons", "🐔": "poules", "🌺": "fleurs", "⚽": "ballons", "🍬": "bonbons", "🐞": "coccinelles" };
  var PRENOMS = ["Rose", "Jean", "Nadège", "Ti Paul", "Marie", "Junior", "Sophonie", "Wilson", "Fabienne", "Jacques"];
  var FILLES = ["Rose", "Nadège", "Marie", "Sophonie", "Fabienne"];
  function fille(p) { return FILLES.indexOf(p) >= 0; }

  function repete(e, n, groupe) {
    var s = "";
    for (var i = 0; i < n; i++) { s += e; if (groupe && (i + 1) % groupe === 0 && i < n - 1) s += "  "; }
    return s;
  }
  function nb(id, consigne, kr, visuel, reponse, indice, expl, indiceVisuel) {
    return { id: id, type: "nombre", consigne: consigne, consigne_kr: kr, visuel: visuel, reponse: reponse, indice: indice, explication: expl, indiceVisuel: indiceVisuel };
  }
  /* Choix numériques distincts autour de la bonne réponse */
  function choixNombres(rep, n, min, max) {
    var s = [rep], garde = 0;
    while (s.length < n && garde++ < 100) {
      var x = rep + A(-3, 3);
      if (x >= min && x <= max && s.indexOf(x) < 0) s.push(x);
    }
    return s;
  }
  function serie(n, fabrique) {
    var res = [], cles = {}, garde = 0;
    while (res.length < n && garde++ < 200) {
      var q = fabrique();
      if (!q || cles[q.id]) continue;
      cles[q.id] = true; res.push(q);
    }
    return res;
  }
  function nbChoix(niv) { return niv === 1 ? 2 : niv === 2 ? 3 : 4; }

  var G = [];
  function act(def) { def.genere = true; G.push(def); return def; }

  /* ============================ MATHS ============================ */
  act({ id: "m-compter", matiere: "maths", titre: "Je compte", titre_kr: "Mwen konte", icone: "🔢", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var max = niv === 1 ? 9 : niv === 2 ? 20 : 69, min = niv === 3 ? 21 : 1;
        var k = A(min, max), e = U(OBJETS);
        if (niv === 3) return nb("compter-" + k, "Combien de points en tout ?", "Konbyen pwen genyen an tout ?", { svg: MT.svg.dizaines(k) }, k,
          "Chaque paquet jaune contient 10 points.", "Il y a " + Math.floor(k / 10) + " paquets de dix et " + (k % 10) + " points seuls : " + k + ".");
        return nb("compter-" + k, "Combien y a-t-il de " + NOMS_OBJ[e] + " ?", "Konbyen genyen ?", { emojis: repete(e, k, niv === 2 ? 5 : 0) }, k,
          "Touche chaque objet du doigt en comptant.", "Il y en a " + k + ".", "<div class='emojis'>" + repete(e, k, 5) + "</div>");
      });
    } });

  act({ id: "m-suite", matiere: "maths", titre: "Avant, après", titre_kr: "Anvan, apre", icone: "⏭️", officiel: true,
    generer: function (niv, n) {
      var max = niv === 1 ? 10 : niv === 2 ? 20 : 69;
      return serie(n, function () {
        var t = A(0, 2), x = A(1, max - 1);
        if (t === 0) return nb("apres-" + x, "Quel nombre vient juste après " + x + " ?", "Ki nonb ki vini jis apre " + x + " ?", { operation: x + " → ?" }, x + 1, "Compte : " + x + ", puis…", "Après " + x + ", il y a " + (x + 1) + ".");
        if (t === 1) return nb("avant-" + x, "Quel nombre vient juste avant " + x + " ?", "Ki nonb ki vini jis anvan " + x + " ?", { operation: "? → " + x }, x - 1, "Compte à l'envers à partir de " + x + ".", "Avant " + x + ", il y a " + (x - 1) + ".");
        var d = A(0, Math.max(0, max - 4)), trou = A(1, 3), s = [];
        for (var i = 0; i < 5; i++) s.push(i === trou ? "?" : String(d + i));
        return nb("suite-" + d + "-" + trou, "Quel nombre manque ?", "Ki nonb ki manke ?", { operation: s.join(" · ") }, d + trou, "Les nombres se suivent, un par un.", "Il manque " + (d + trou) + ".");
      });
    } });

  act({ id: "m-comparer", matiere: "maths", titre: "Plus ou moins", titre_kr: "Plis oswa mwens", icone: "⚖️", officiel: true,
    generer: function (niv, n) {
      var max = niv === 1 ? 10 : niv === 2 ? 20 : 69;
      return serie(n, function () {
        var a = A(0, max), b = A(0, max);
        if (niv === 1 || (niv === 2 && Math.random() < .5)) {
          if (a === b) b = (a + 1) % (max + 1);
          var grand = Math.random() < .5;
          var rep = grand ? (a > b ? 0 : 1) : (a < b ? 0 : 1);
          return { id: "cmp-" + a + "-" + b + grand, type: "choix", consigne: "Touche le nombre le plus " + (grand ? "grand" : "petit") + ".", consigne_kr: "Touche nonb ki pi " + (grand ? "gwo" : "piti") + " a.",
            choix: [{ texte: String(a) }, { texte: String(b) }], reponse: rep, indice: "Compte jusqu'à chaque nombre : lequel arrive " + (grand ? "après" : "avant") + " ?",
            explication: "Le plus " + (grand ? "grand" : "petit") + " est " + (rep === 0 ? a : b) + "." };
        }
        var signe = a < b ? 0 : a > b ? 1 : 2;
        return { id: "sgn-" + a + "-" + b, type: "choix", consigne: "Quel signe va entre " + a + " et " + b + " ?", consigne_kr: "Ki siy ki ale ant " + a + " ak " + b + " ?",
          visuel: { operation: a + "  ?  " + b },
          choix: [{ texte: "<", dire: "plus petit que" }, { texte: ">", dire: "plus grand que" }, { texte: "=", dire: "égal à" }], reponse: signe,
          indice: "La pointe du signe montre le plus petit nombre.", explication: a + (signe === 0 ? " est plus petit que " : signe === 1 ? " est plus grand que " : " est égal à ") + b + "." };
      });
    } });

  act({ id: "m-ranger", matiere: "maths", titre: "Je range", titre_kr: "Mwen ranje", icone: "📶", officiel: true,
    generer: function (niv, n) {
      var max = niv === 1 ? 10 : niv === 2 ? 20 : 69, k = niv === 1 ? 3 : 4;
      return serie(n, function () {
        var s = [];
        while (s.length < k) { var x = A(0, max); if (s.indexOf(x) < 0) s.push(x); }
        var croiss = niv < 3 || Math.random() < .5;
        s.sort(function (a, b) { return croiss ? a - b : b - a; });
        return { id: "ranger-" + s.join("-"), type: "ordre", consigne: croiss ? "Range du plus petit au plus grand." : "Range du plus grand au plus petit.",
          consigne_kr: croiss ? "Ranje soti nan pi piti rive nan pi gwo." : "Ranje soti nan pi gwo rive nan pi piti.",
          choix: s.map(function (x) { return { texte: String(x) }; }), indice: "Commence par le plus " + (croiss ? "petit" : "grand") + " : " + s[0] + ".",
          explication: "Le bon ordre : " + s.join(", ") + "." };
      });
    } });

  act({ id: "m-dizaines", matiere: "maths", titre: "Dizaines et unités", titre_kr: "Dizèn ak inite", icone: "🧮", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        if (niv === 1) { var t = A(2, 10), a = A(1, t - 1); return nb("dec-" + t + "-" + a, t + " = " + a + " + ?", t + " = " + a + " + ?", { operation: t + " = " + a + " + ?" }, t - a, "Compte de " + a + " jusqu'à " + t + ".", t + " = " + a + " + " + (t - a) + "."); }
        if (niv === 2) { var u = A(1, 9); return nb("diz-" + u, "10 + ? = " + (10 + u), "10 + ? = " + (10 + u), { operation: (10 + u) + " = 10 + ?" }, u, "Regarde le dernier chiffre de " + (10 + u) + ".", (10 + u) + " = 10 + " + u + "."); }
        var k = A(11, 69);
        if (Math.random() < .5) return nb("paq-" + k, "Combien de paquets de dix ?", "Konbyen pake dis ?", { svg: MT.svg.dizaines(k) }, Math.floor(k / 10), "Compte les paquets jaunes.", k + " : " + Math.floor(k / 10) + " paquets de dix.");
        return nb("uni-" + k, "Combien de points seuls (unités) ?", "Konbyen pwen poukont yo ?", { svg: MT.svg.dizaines(k) }, k % 10, "Compte les points rouges.", k + " : " + (k % 10) + " unités.");
      });
    } });

  act({ id: "m-addition", matiere: "maths", titre: "J'additionne", titre_kr: "Mwen adisyone", icone: "➕", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var a, b, c;
        if (niv === 1) { a = A(0, 9); b = A(0, 10 - a); var e = U(OBJETS);
          return nb("add-" + a + "-" + b, a + " + " + b + " = ?", a + " + " + b + " = ?", { operation: a + " + " + b + " = ?", emojis: repete(e, a) + "   ➕   " + repete(e, b) }, a + b, "Compte tous les objets ensemble.", a + " + " + b + " = " + (a + b) + "."); }
        if (niv === 2) {
          if (Math.random() < .3) { a = A(1, 5); b = A(1, 5); c = A(1, 5);
            return nb("add3-" + a + b + c, a + " + " + b + " + " + c + " = ?", a + " + " + b + " + " + c + " = ?", { operation: a + " + " + b + " + " + c + " = ?" }, a + b + c, "Additionne d'abord " + a + " + " + b + ".", a + " + " + b + " + " + c + " = " + (a + b + c) + "."); }
          a = A(2, 9); b = A(2, 9);
          return nb("add-" + a + "-" + b, a + " + " + b + " = ?", a + " + " + b + " = ?", { operation: a + " + " + b + " = ?" }, a + b, "Pars de " + Math.max(a, b) + " et compte encore " + Math.min(a, b) + ".", a + " + " + b + " = " + (a + b) + ".");
        }
        // sans retenue, somme < 70
        var da = A(1, 5), ua = A(0, 8), db = A(0, 6 - da), ub = A(0, 9 - ua);
        a = da * 10 + ua; b = db * 10 + ub;
        if (b === 0) b = 1;
        if (ua + (b % 10) > 9 || a + b >= 70) return null;
        return nb("add-" + a + "-" + b, a + " + " + b + " = ?", a + " + " + b + " = ?", { operation: a + " + " + b + " = ?" }, a + b,
          "Additionne d'abord les unités, puis les dizaines.", a + " + " + b + " = " + (a + b) + ".");
      });
    } });

  /* Cases : objets déjà là + cases vides en pointillés (aide visuelle de l'addition à trou) */
  MT.htmlEmplacements = function (a, x, e) {
    var h = "<div class='emplacements' aria-hidden='true'>";
    for (var i = 0; i < a; i++) h += "<span class='empl plein'>" + e + "</span>";
    for (var j = 0; j < x; j++) h += "<span class='empl vide'>❔</span>";
    return h + "</div>";
  };

  act({ id: "m-trou", matiere: "maths", titre: "Additions à trou", titre_kr: "Adisyon ak twou", icone: "🧺", officiel: true, lecon: "lecon-trou",
    generer: function (niv, n) {
      return serie(n, function () {
        var e = U(["🥭", "🍊", "🍌", "🐟", "🎈", "⭐"]), nom = { "🥭": "mangues", "🍊": "oranges", "🍌": "bananes", "🐟": "poissons", "🎈": "ballons", "⭐": "étoiles" }[e];
        var a, x, c, devant = false;
        if (niv === 1) {
          c = A(3, 10); a = A(1, c - 1); x = c - a;
        } else if (niv === 2) {
          c = A(8, 20); x = A(1, Math.min(9, c - 1)); a = c - x; devant = Math.random() < .35;
        } else {
          c = A(21, 69);
          if (c % 10 === 0) return null;
          x = A(1, c % 10); a = c - x;                       // sans retenue
          if (Math.random() < .4) { var d = A(1, 4) * 10; c = d + A(1, 2) * 10; a = d; x = c - d; }
          devant = Math.random() < .35;
        }
        if (a < 1 || x < 1) return null;
        var p = U(PRENOMS);
        if (devant) {
          // ? + b = c : le trou est devant
          return nb("trou-d-" + x + "-" + a + "-" + c, "? + " + a + " = " + c + ". Quel nombre est caché ?", "? + " + a + " = " + c + ". Ki nonb ki kache ?",
            { operation: "? + " + a + " = " + c }, x,
            "Pars de " + a + " et compte jusqu'à " + c + ".", x + " + " + a + " = " + c + ".",
            c <= 20 ? MT.htmlEmplacements(a, x, e) : null);
        }
        var histoire = niv === 1 && Math.random() < .6;
        return nb("trou-" + a + "-" + c,
          histoire ? p + " a " + a + " " + (a === 1 ? nom.replace(/s$/, "") : nom) + ". Il en faut " + c + ". Combien en ajouter ?" : "Quel nombre est caché ?",
          histoire ? p + " gen " + a + ". Li bezwen " + c + ". Konbyen pou l ajoute ?" : "Ki nonb ki kache ?",
          niv === 1 ? { emojis: repete(e, a) + "  ➕  ❔", operation: a + " + ? = " + c } : { operation: a + " + ? = " + c },
          x,
          niv === 3 ? "Compte de " + a + " jusqu'à " + c + " : de combien as-tu avancé ?" : "Pars de " + a + " et compte jusqu'à " + c + " sur tes doigts.",
          "On part de " + a + " et on compte jusqu'à " + c + " : il en manque " + x + ". " + a + " + " + x + " = " + c + ".",
          c <= 20 ? MT.htmlEmplacements(a, x, e) : null);
      });
    } });

  act({ id: "m-soustraction", matiere: "maths", titre: "J'enlève", titre_kr: "Mwen retire", icone: "➖", officiel: false, option: "soustraction",
    generer: function (niv, n) {
      return serie(n, function () {
        var a = niv === 1 ? A(2, 10) : A(6, 20), b = A(1, niv === 1 ? a : Math.min(9, a)), e = U(OBJETS);
        if (niv === 3) { a = A(11, 20); b = A(1, a % 10 || 1); if (b > a % 10) return null; }
        return nb("sous-" + a + "-" + b, a + " − " + b + " = ?", a + " − " + b + " = ?",
          niv === 1 ? { operation: a + " − " + b + " = ?", emojis: repete(e, a - b) + repete("❌", b) } : { operation: a + " − " + b + " = ?" },
          a - b, "Pars de " + a + " et recule de " + b + ".", a + " − " + b + " = " + (a - b) + ".");
      });
    } });

  act({ id: "m-fois", matiere: "maths", titre: "Plusieurs fois", titre_kr: "Plizyè fwa", icone: "✖️", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var g = niv === 1 ? 2 : niv === 2 ? 3 : A(3, 4), k = A(2, niv === 1 ? 3 : niv === 2 ? 4 : 5), e = U(OBJETS);
        var grp = []; for (var i = 0; i < g; i++) grp.push(repete(e, k));
        return nb("fois-" + g + "-" + k, g + " fois " + k + ", ça fait combien ?", g + " fwa " + k + ", sa fè konbyen ?", { emojis: grp.join("   |   ") }, g * k,
          "Additionne : " + grp.map(function () { return k; }).join(" + ") + ".", g + " fois " + k + " = " + grp.map(function () { return k; }).join(" + ") + " = " + (g * k) + ".");
      });
    } });

  act({ id: "m-partage", matiere: "maths", titre: "Je partage", titre_kr: "Mwen pataje", icone: "🍬", officiel: true,
    generer: function (niv, n) {
      var enfants = ["👧🏾", "👦🏾", "👧🏿", "👦🏿"];
      return serie(n, function () {
        var p = niv === 1 ? 2 : A(2, niv === 2 ? 3 : 4), c = A(1, niv === 1 ? 4 : niv === 2 ? 5 : Math.floor(19 / p)), tot = p * c, e = U(["🍬", "🥭", "🍊", "🍌"]);
        return nb("part-" + tot + "-" + p, tot + " " + NOMS_OBJ[e] + " pour " + p + " enfants. Combien chacun ?", tot + " pou " + p + " timoun. Konbyen chak moun ap jwenn ?",
          { emojis: repete(e, tot, p), texte: enfants.slice(0, p).join(" ") }, c, "Donne un objet à chaque enfant, chacun son tour.", "Chaque enfant reçoit " + c + " " + (c === 1 ? NOMS_OBJ[e].replace(/s$/, "") : NOMS_OBJ[e]) + ".");
      });
    } });

  var FORMES = ["rond", "carre", "triangle", "rectangle"], NOM_FORME = { rond: "rond", carre: "carré", triangle: "triangle", rectangle: "rectangle" };
  act({ id: "m-formes", matiere: "maths", titre: "Les formes", titre_kr: "Fòm yo", icone: "🔺", officiel: true,
    generer: function (niv, n) {
      var coul = ["rouge", "bleu", "jaune", "vert"];
      return serie(n, function () {
        var k = nbChoix(niv), cible = U(FORMES);
        var autres = FORMES.filter(function (x) { return x !== cible && !((cible === "carre" && x === "rectangle") || (cible === "rectangle" && x === "carre")); });
        var f = [cible].concat(P(autres, Math.min(k - 1, autres.length)));
        var avecCouleur = niv === 3;
        var cs = f.map(function () { return U(coul); });
        var idx = f.indexOf(cible);
        return { id: "forme-" + cible + cs[idx] + f.join(""), type: "choix", consigne: "Touche le " + NOM_FORME[cible] + (avecCouleur ? " " + cs[idx] : "") + ".", consigne_kr: "Touche " + { rond: "won an", carre: "kare a", triangle: "triyang lan", rectangle: "rektang lan" }[cible] + ".",
          choix: f.map(function (x, i) { return { svg: MT.svg.forme(x, cs[i], 110), dire: "le " + NOM_FORME[x] + (avecCouleur ? " " + cs[i] : ""), aria: NOM_FORME[x] }; }), reponse: idx,
          indice: { rond: "Le rond n'a pas de coin.", carre: "Le carré a 4 côtés pareils.", triangle: "Le triangle a 3 côtés.", rectangle: "Le rectangle est long, avec 4 coins." }[cible],
          explication: "Voici le " + NOM_FORME[cible] + "." };
      });
    } });

  act({ id: "m-moitie", matiere: "maths", titre: "Moitié et quart", titre_kr: "Mwatye ak ka", icone: "🍕", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var quart = niv === 3 && Math.random() < .6, parts = quart ? 4 : 2, f = U(["rond", "carre", "rectangle"]);
        var k = niv === 1 ? 2 : 3;
        var ch = [{ svg: MT.svg.fraction(f, parts, true), dire: "celle-ci" }];
        for (var i = 1; i < k; i++) ch.push({ svg: MT.svg.fraction(U(["rond", "carre", "rectangle"]), parts, false), dire: "celle-ci" });
        return { id: "frac-" + f + parts + "-" + k, type: "choix",
          consigne: quart ? "Où est le quart colorié ?" : "Où est la moitié coloriée ?", consigne_kr: quart ? "Ki kote yon ka a kolorye ?" : "Ki kote mwatye a kolorye ?",
          choix: ch, reponse: 0, indice: quart ? "Le quart : 4 parts toutes pareilles." : "La moitié : 2 parts toutes pareilles.",
          explication: quart ? "Le quart, c'est une part sur 4 parts égales." : "La moitié, c'est une part sur 2 parts égales." };
      });
    } });

  act({ id: "m-heure", matiere: "maths", titre: "Quelle heure ?", titre_kr: "Ki lè li ye ?", icone: "🕒", officiel: true,
    generer: function (niv, n) {
      function nom(h) { return h === 12 ? "midi" : h + (h === 1 ? " heure" : " heures"); }
      return serie(n, function () {
        var h = A(1, 12), ch = [h];
        while (ch.length < nbChoix(niv)) { var x = A(1, 12); if (ch.indexOf(x) < 0) ch.push(x); }
        return { id: "heure-" + h, type: "choix", consigne: "Quelle heure est-il ?", consigne_kr: "Ki lè li ye ?", visuel: { svg: MT.svg.horloge(h) },
          choix: ch.map(function (x) { return { texte: nom(x) }; }), reponse: 0,
          indice: "Regarde la petite aiguille rouge : elle montre l'heure.", explication: "La petite aiguille est sur le " + h + " : il est " + nom(h) + "." };
      });
    } });

  act({ id: "m-quadrillage", matiere: "maths", titre: "Le quadrillage", titre_kr: "Kadriyaj la", icone: "🔲", officiel: true,
    generer: function (niv, n) {
      var lig = ["du triangle", "du rond", "du carré"], col = ["rouge", "bleue", "verte"], em = ["🐔", "🐟", "🦋", "🍊", "⚽", "🌺", "🎈", "🐞", "🥭"];
      return serie(n, function () {
        var t = M(em), grille = [[t[0], t[1], t[2]], [t[3], t[4], t[5]], [t[6], t[7], t[8]]];
        var l = A(0, 2), c = A(0, 2), rep = grille[l][c];
        var ch = [rep].concat(P(t, nbChoix(niv) - 1, [rep]));
        return { id: "quad-" + l + c + rep, type: "choix", consigne: "Qu'y a-t-il sur la ligne " + lig[l] + ", colonne " + col[c] + " ?", consigne_kr: "Kisa ki nan kare liy " + ["triyang", "won", "kare"][l] + " ak kolòn " + ["wouj", "ble", "vèt"][c] + " ?",
          visuel: { svg: MT.svg.quadrillage(grille) }, choix: ch.map(function (x) { return { emoji: x, dire: "celui-ci" }; }), reponse: 0,
          indice: "Suis la ligne avec un doigt et la colonne avec un autre doigt.", explication: "Les deux doigts se rencontrent sur " + rep + "." };
      });
    } });

  act({ id: "m-problemes", matiere: "maths", titre: "Petits problèmes", titre_kr: "Ti pwoblèm", icone: "🧺", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var a = U(PRENOMS), b = U(PRENOMS.filter(function (x) { return x !== a; })), max = niv === 1 ? 10 : niv === 2 ? 20 : 69;
        var t = A(0, 2), x, y;
        if (t === 0) {
          x = A(1, Math.min(9, max - 1)); y = A(1, Math.min(9, max - x));
          if (niv === 3) { x = A(1, 5) * 10 + A(0, 4); y = A(1, 5); if (x + y >= 70) return null; }
          return nb("pb-add-" + x + "-" + y, a + " a " + x + " mangue" + (x > 1 ? "s" : "") + ". " + b + " lui en donne " + y + ". Combien en a-t-" + (fille(a) ? "elle" : "il") + " ?", a + " gen " + x + " mango. " + b + " ba li " + y + ". Konbyen li genyen ?",
            niv === 3 ? { operation: x + " + " + y + " = ?" } : { emojis: repete("🥭", x) + " + " + repete("🥭", y) }, x + y, "On ajoute : " + x + " + " + y + ".", x + " + " + y + " = " + (x + y) + " mangues.");
        }
        if (t === 1) {
          var p = A(2, 3), c = A(2, niv === 1 ? 3 : 5);
          return nb("pb-part-" + p + "-" + c, "On partage " + (p * c) + " billes entre " + p + " enfants. Combien chacun ?", "Nou pataje " + (p * c) + " mab ant " + p + " timoun. Konbyen chak ?",
            { emojis: repete("🔵", p * c, c) }, c, "Fais " + p + " tas pareils.", "Chaque enfant a " + c + " bille" + (c > 1 ? "s" : "") + ".");
        }
        var c3 = U(PRENOMS.filter(function (z) { return z !== a && z !== b; }));
        return { id: "pb-taille-" + a + b + c3, type: "choix", consigne: a + " est plus " + (fille(a) ? "grande" : "grand") + " que " + b + ". " + b + " est plus " + (fille(b) ? "grande" : "grand") + " que " + c3 + ". Qui est le plus grand ?",
          consigne_kr: a + " pi wo pase " + b + ". " + b + " pi wo pase " + c3 + ". Kiyès ki pi wo ?",
          choix: [{ texte: a }, { texte: b }, { texte: c3 }], reponse: 0, indice: a + " est plus grand que " + b + ", et " + b + " est plus grand que " + c3 + ".", explication: "Le plus grand, c'est " + a + "." };
      });
    } });

  act({ id: "m-monnaie", matiere: "maths", titre: "Les gourdes", titre_kr: "Goud yo", icone: "💰", officiel: false, option: "monnaie",
    generer: function (niv, n) {
      return serie(n, function () {
        var vals = niv === 1 ? [1, 5] : niv === 2 ? [1, 5, 10] : [5, 10, 20, 25], k = A(2, niv === 1 ? 3 : 4), pieces = [], tot = 0;
        for (var i = 0; i < k; i++) { var v = U(vals); pieces.push(v); tot += v; }
        if (tot > (niv === 3 ? 50 : 20)) return null;
        pieces.sort(function (a, b) { return b - a; });
        return nb("mon-" + pieces.join("-"), "Combien de gourdes en tout ?", "Konbyen goud an tout ?", { svg: "<div>" + pieces.map(MT.svg.monnaie).join(" ") + "</div>" }, tot,
          "Additionne : " + pieces.join(" + ") + ".", pieces.join(" + ") + " = " + tot + " gourdes.");
      });
    } });

  /* ============================ LEXIQUE ============================ */
  function lex() { return (MT_DATA.lexique || []).filter(function (m) { return m.emoji; }); }
  /* Images qui se ressemblent trop pour être proposées ensemble */
  var SOSIES_IMG = [["🧒", "👦", "👧", "👶"], ["🌧️", "☁️", "⛈️"], ["🌴", "🌳", "🌲"], ["🚕", "🚗", "🚙"], ["🌊", "🏖️"], ["🐴", "🐎"], ["👨", "👴"], ["👩", "👵"]];
  function seConfondent(a, b) { return SOSIES_IMG.some(function (g) { return g.indexOf(a) >= 0 && g.indexOf(b) >= 0; }); }
  function compatible(x, m, champ) {
    return x !== m && x.emoji !== m.emoji && MT.norm(x.fr) !== MT.norm(m.fr) && (!x.en || !m.en || MT.norm(x.en) !== MT.norm(m.en)) && !seConfondent(x.emoji, m.emoji) && (!champ || x[champ]);
  }
  function leurres(m, k, champ, liste) {
    var res = [];
    MT.melanger((liste || lex()).filter(function (x) { return x.theme === m.theme; })).concat(MT.melanger((liste || lex()).filter(function (x) { return x.theme !== m.theme; }))).forEach(function (x) {
      if (res.length < k && compatible(x, m, champ) && res.every(function (y) { return compatible(x, y); })) res.push(x);
    });
    return res;
  }
  function memeTheme(m, k, champ) { return leurres(m, k, champ); }
  /* k mots sans doublon de nom ni image trop proche (pour les paires) */
  function distincts(liste, k) {
    var res = [];
    MT.melanger(liste).forEach(function (x) { if (res.length < k && res.every(function (y) { return compatible(x, y); })) res.push(x); });
    return res;
  }
  var NON_COMPTABLES = ["riz", "lait", "jus", "pois", "maïs", "eau", "pain", "farine", "sucre", "sel", "huile"];
  function comptable(m) { return NON_COMPTABLES.indexOf(MT.norm(m.fr)) < 0 && ["couleurs", "nombres"].indexOf(m.theme) < 0; }
  function avecArticle(m) {
    if (["nombres", "couleurs"].indexOf(m.theme) >= 0) return m.fr; return (/^[aeiouyéèêhâîô]/i.test(m.fr) && m.art === "un" ? "un " : m.art + " ") + m.fr; }

  act({ id: "lx-image-mot", matiere: "mots", titre: "Le bon mot", titre_kr: "Bon mo a", icone: "🖼️", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var m = U(lex()); if (!m) return null;
        var ch = [m].concat(memeTheme(m, nbChoix(niv) - 1));
        return { id: "im-" + m.id, type: "choix", consigne: "Qu'est-ce que c'est ? Touche le bon mot.", consigne_kr: "Kisa sa ye ? Touche bon mo a.", visuel: { emoji: m.emoji },
          choix: ch.map(function (x) { return { texte: x.fr, dire: avecArticle(x) }; }), reponse: 0,
          indice: "Touche chaque mot pour l'entendre.", explication: "C'est " + avecArticle(m) + "." };
      });
    } });

  act({ id: "lx-mot-image", matiere: "mots", titre: "J'écoute le mot", titre_kr: "Mwen tande mo a", icone: "👂", officiel: true,
    generer: function (niv, n) {
      return serie(n, function () {
        var m = U(lex()); if (!m) return null;
        var ch = [m].concat(memeTheme(m, nbChoix(niv) - 1));
        return { id: "mi-" + m.id, type: "choix", consigne: "Écoute et touche la bonne image.", consigne_kr: "Koute epi touche bon imaj la.", dire: avecArticle(m),
          visuel: niv >= 2 && MT.etat.profil.langueLecture === "fr_ecrit" ? { texte: m.fr } : null,
          choix: ch.map(function (x) { return { emoji: x.emoji, dire: avecArticle(x), aria: x.fr }; }), reponse: 0,
          indice: "Écoute encore : " + avecArticle(m) + ".", explication: "Voici " + avecArticle(m) + "." };
      });
    } });

  act({ id: "lx-un-une", matiere: "mots", titre: "Un ou une ?", titre_kr: "Un oswa une ?", icone: "⚖️", officiel: false, option: "grammaire",
    generer: function (niv, n) {
      return serie(n, function () {
        var m = U(lex().filter(function (x) { return x.art && comptable(x); })); if (!m) return null;
        return { id: "uu-" + m.id, type: "choix", consigne: "On dit « un » ou « une » ?", consigne_kr: "Nou di « un » oswa « une » ?", dire: m.fr,
          visuel: { emoji: m.emoji, texte: "___ " + m.fr },
          choix: [{ texte: "un", dire: "un " + m.fr }, { texte: "une", dire: "une " + m.fr }], reponse: m.art === "un" ? 0 : 1,
          indice: "Écoute les deux et choisis ce qui sonne juste.", explication: "On dit « " + m.art + " " + m.fr + " »." };
      });
    } });

  act({ id: "lx-pluriel", matiere: "mots", titre: "Un ou plusieurs ?", titre_kr: "Youn oswa plizyè ?", icone: "👥", officiel: false, option: "grammaire",
    generer: function (niv, n) {
      return serie(n, function () {
        var m = U(lex().filter(function (x) { return x.pluriel && x.pluriel !== x.fr && comptable(x); })); if (!m) return null;
        var plus = Math.random() < .5;
        return { id: "pl-" + m.id + plus, type: "choix", consigne: "Touche : " + (plus ? "des " + m.pluriel : avecArticle(m)) + ".", consigne_kr: plus ? "Touche plizyè." : "Touche youn sèlman.",
          visuel: niv >= 2 && MT.etat.profil.langueLecture === "fr_ecrit" ? { texte: plus ? "des " + m.pluriel : avecArticle(m) } : null,
          choix: [{ emoji: m.emoji, dire: avecArticle(m), aria: "un seul" }, { emoji: m.emoji + m.emoji + m.emoji, dire: "des " + m.pluriel, aria: "plusieurs" }], reponse: plus ? 1 : 0,
          indice: plus ? "« Des », c'est plusieurs." : "« " + m.art + " », c'est un seul.", explication: plus ? "Des " + m.pluriel + " : il y en a plusieurs." : avecArticle(m).charAt(0).toUpperCase() + avecArticle(m).slice(1) + " : il n'y en a qu'" + m.art + "." };
      });
    } });

  act({ id: "lx-paires", matiere: "mots", titre: "Les paires", titre_kr: "Pè yo", icone: "🃏", officiel: true, nb: 2,
    generer: function (niv, n) {
      var res = [];
      for (var i = 0; i < n; i++) {
        var ms = distincts(lex(), niv === 3 ? 6 : 4);
        res.push({ id: "paires-" + i + ms.map(function (m) { return m.id; }).join(""), type: "paires", consigne: niv === 1 ? "Trouve les images pareilles." : "Trouve l'image et son mot.", consigne_kr: "Jwenn pè yo.",
          paires: ms.map(function (m) { return niv === 1 ? [{ emoji: m.emoji, dire: avecArticle(m) }, { emoji: m.emoji, dire: avecArticle(m) }] : [{ emoji: m.emoji, dire: avecArticle(m) }, { texte: m.fr, dire: avecArticle(m) }]; }) });
      }
      return res;
    } });

  /* ============================ ENGLISH ============================ */
  act({ id: "en-ecoute", matiere: "english", titre: "Listen and touch", titre_kr: "Koute epi touche", icone: "🎧", officiel: false, option: "anglais",
    generer: function (niv, n) {
      var l = lex().filter(function (m) { return m.en; });
      return serie(n, function () {
        var m = U(l); if (!m) return null;
        var ch = [m].concat(leurres(m, nbChoix(niv) - 1, "en", l));
        return { id: "en-" + m.id, type: "choix", consigne: "Écoute le mot anglais et touche la bonne image.", consigne_kr: "Koute mo angle a epi touche bon imaj la.", dire: m.en, dire_lang: "en",
          choix: ch.map(function (x) { return { emoji: x.emoji, dire: x.en, lang: "en", aria: x.en }; }), reponse: 0, indice: "Écoute encore le mot, puis regarde bien les images.", explication: "C'est " + avecArticle(m) + "." };
      });
    } });
  act({ id: "en-say", matiere: "english", titre: "Say it!", titre_kr: "Di l !", icone: "🗣️", officiel: false, option: "anglais",
    generer: function (niv, n) {
      var l = lex().filter(function (m) { return m.en && m.en.indexOf(" ") < 0; });
      return serie(n, function () {
        var m = U(l); if (!m) return null;
        var voisins = P(l.filter(function (x) { return x.theme === m.theme && x !== m; }), 5);
        return { id: "say-" + m.id, type: "autoeval", consigne: "Dis le mot en anglais.", consigne_kr: "Di mo a an angle.", visuel: { emoji: m.emoji },
          reponse_texte: m.en, reponse_lang: "en", vosk: [m.en.toLowerCase()].concat(voisins.map(function (x) { return x.en.toLowerCase(); })), vosk_juste: [m.en.toLowerCase()] };
      });
    } });
  act({ id: "en-paires", matiere: "english", titre: "Memory", titre_kr: "Memwa", icone: "🃏", officiel: false, option: "anglais", nb: 2,
    generer: function (niv, n) {
      var l = lex().filter(function (m) { return m.en; }), res = [];
      for (var i = 0; i < n; i++) {
        var ms = distincts(l, niv === 3 ? 6 : 4);
        res.push({ id: "enp-" + i + ms.map(function (m) { return m.id; }).join(""), type: "paires", consigne: "Trouve l'image et son mot anglais.", consigne_kr: "Jwenn imaj la ak mo angle li.",
          paires: ms.map(function (m) { return [{ emoji: m.emoji, dire: m.en, lang: "en" }, { texte: m.en, dire: m.en, lang: "en" }]; }) });
      }
      return res;
    } });

  /* ============================ DRAPEAUX ============================ */
  function drap(niv) { return (MT_DATA.drapeaux || []).filter(function (d) { return (d.niveau || 1) <= niv; }); }
  function nomDit(d) { return d.fr + (MT.etat.profil.nomsDrapeauxEn ? ". En anglais :" : ""); }
  function nomEn(d) { return MT.etat.profil.nomsDrapeauxEn ? d.en : null; }
  function surDrapeau(q, juste) { if (juste && q.drapeauId) { MT.etat.drapeaux[q.drapeauId] = (MT.etat.drapeaux[q.drapeauId] || 0) + 1; } }

  act({ id: "dr-regarde", matiere: "drapeaux", titre: "Regarde et choisis", titre_kr: "Gade epi chwazi", icone: "👀", officiel: false, option: "drapeaux", surReponse: surDrapeau,
    generer: function (niv, n) {
      var l = drap(niv);
      return serie(n, function () {
        var d = U(l); if (!d) return null;
        var ch = [d].concat(P(l, niv === 3 ? 3 : 2, [d]));
        return { id: "drr-" + d.id, drapeauId: d.id, type: "choix", consigne: "C'est le drapeau de quel pays ?", consigne_kr: "Se drapo ki peyi ?", visuel: { svg: d.svg, drapeau: true },
          choix: ch.map(function (x) { return { texte: x.fr, dire: nomDit(x), dire_en: nomEn(x) }; }), reponse: 0, indice: "Touche chaque nom pour l'entendre.", explication: "Ce pays, c'est : " + d.fr + "." };
      });
    } });
  act({ id: "dr-ecoute", matiere: "drapeaux", titre: "Écoute et trouve", titre_kr: "Koute epi jwenn", icone: "👂", officiel: false, option: "drapeaux", surReponse: surDrapeau,
    generer: function (niv, n) {
      var l = drap(niv);
      return serie(n, function () {
        var d = U(l); if (!d) return null;
        var ch = [d].concat(P(l, niv === 1 ? 2 : 3, [d]));
        return { id: "dre-" + d.id, drapeauId: d.id, type: "choix", consigne: "Touche le drapeau du pays que tu entends.", consigne_kr: "Touche drapo peyi ou tande a.", dire: d.fr,
          choix: ch.map(function (x) { return { svg: x.svg, drapeau: true, dire: nomDit(x), dire_en: nomEn(x), aria: x.fr }; }), reponse: 0, indice: "Écoute encore : " + d.fr + ".", explication: "Voici le drapeau de ce pays : " + d.fr + "." };
      });
    } });
  act({ id: "dr-dis", matiere: "drapeaux", titre: "Dis-le !", titre_kr: "Di l !", icone: "🗣️", officiel: false, option: "drapeaux", surReponse: surDrapeau,
    generer: function (niv, n) {
      var l = drap(niv);
      return serie(n, function () {
        var d = U(l); if (!d) return null;
        var autres = niv === 3 ? l.filter(function (x) { return x !== d; }) : P(l, 2, [d]);
        var voix = MT.voix && MT.voix.utilisable("fr");
        var vosk = (d.vosk || [MT.norm(d.fr)]);
        autres.forEach(function (x) { vosk = vosk.concat(x.vosk || [MT.norm(x.fr)]); });
        return { id: "drd-" + d.id, drapeauId: d.id, type: "autoeval", consigne: "Dis le nom de ce pays tout haut.", consigne_kr: "Di non peyi sa a byen fò.",
          visuel: { svg: d.svg, drapeau: true, texte: voix && niv < 3 ? M([d].concat(autres)).map(function (x) { return x.fr; }).join(" • ") : null },
          reponse_texte: d.fr, reponse_dire: d.fr, reponse_lang: "fr", vosk: vosk, vosk_juste: d.vosk || [MT.norm(d.fr)] };
      });
    } });
  act({ id: "dr-paires", matiere: "drapeaux", titre: "Paires de drapeaux", titre_kr: "Pè drapo", icone: "🃏", officiel: false, option: "drapeaux", nb: 2,
    generer: function (niv, n) {
      var res = [];
      for (var i = 0; i < n; i++) {
        var ds = P(drap(niv), niv === 3 ? 6 : 4);
        res.push({ id: "drp-" + i + ds.map(function (d) { return d.id; }).join(""), type: "paires", consigne: "Trouve les drapeaux pareils.", consigne_kr: "Jwenn drapo ki sanble yo.",
          paires: ds.map(function (d) { return [{ svg: d.svg, dire: d.fr }, { svg: d.svg, dire: d.fr }]; }) });
      }
      return res;
    } });

  /* ============================ ÉPELLATION ============================ */
  MT.epel = { periode: null }; // période forcée par le parent (« Faire travailler ces mots »)
  function periodeActive() { return MT.epel.periode || MT.cal.periodeCourante(); }
  function motsSeance(nMax) {
    var p = periodeActive();
    var mots;
    if (p === null) { // après la semaine 30 : grande révision
      var tous = [];
      for (var i = 1; i <= MT.cal.nbPeriodes(); i++) MT.cal.motsPeriode(i).forEach(function (m) { var r = MT.cal.resultat(i, m.mot); if (!r || r.statut !== "ok1") tous.push(Object.assign({ p: i }, m)); });
      mots = P(tous, nMax);
    } else {
      mots = M(MT.cal.motsPeriode(p).map(function (m) { return Object.assign({ p: p }, m); })).slice(0, nMax);
      var rev = P(MT.cal.motsARevoir(p), 2);
      mots = mots.concat(rev);
    }
    return mots.filter(function (m) { return m.mot && /^[a-zàâçéèêëîïôûùüœòáíóú'-]+$/i.test(m.mot); });
  }
  function noterEpel(q, juste, essais) { if (q.motEpel) { MT.cal.noterMot(q.periodeEpel, q.motEpel, juste, essais); } }
  function qLettres(m, extra, niv) {
    return Object.assign({ id: "ep-" + m.p + "-" + m.mot, type: "lettres", consigne: "Écris le mot que tu entends.", consigne_kr: "Ekri mo ou tande a.",
      dire: m.langue === "kr" ? null : m.mot + ". " + (m.phrase || ""), reponse: m.mot, langue: m.langue, motEpel: m.mot, periodeEpel: m.p,
      visuel: niv < 3 && m.emoji ? { emoji: m.emoji } : (m.langue === "kr" ? { texte: "🔊 " + m.mot } : null),
      nbPieges: niv === 1 ? 2 : niv === 2 ? 3 : 4, indice: "Écoute bien chaque son du mot.", explication: null }, extra || {});
  }
  act({ id: "ep-ecoute", matiere: "epelle", titre: "Écoute et écris", titre_kr: "Koute epi ekri", icone: "👂", officiel: false, option: "epellation", surReponse: noterEpel,
    generer: function (niv, n) { return motsSeance(6).map(function (m) { return qLettres(m, null, niv); }); } });
  act({ id: "ep-cache", matiere: "epelle", titre: "Regarde, cache, écris", titre_kr: "Gade, kache, ekri", icone: "🙈", officiel: false, option: "epellation", surReponse: noterEpel,
    generer: function (niv, n) { return motsSeance(6).map(function (m) { return qLettres(m, { consigne: "Regarde bien le mot, puis écris-le.", consigne_kr: "Gade mo a byen, epi ekri l.", montrerAvant: 4000, visuel: m.emoji ? { emoji: m.emoji } : null }, niv); }); } });
  act({ id: "ep-melange", matiere: "epelle", titre: "Lettres mélangées", titre_kr: "Lèt melanje", icone: "🔀", officiel: false, option: "epellation", surReponse: noterEpel,
    generer: function (niv, n) { return motsSeance(6).map(function (m) { return qLettres(m, { consigne: "Remets les lettres dans l'ordre.", consigne_kr: "Mete lèt yo nan lòd.", melange: true, nbPieges: 0, visuel: m.emoji ? { emoji: m.emoji } : null }, 1); }); } });
  act({ id: "ep-haut", matiere: "epelle", titre: "Épelle tout haut", titre_kr: "Eple byen fò", icone: "🗣️", officiel: false, option: "epellation",
    generer: function (niv, n) {
      return motsSeance(6).map(function (m) {
        var lettres = m.mot.split("");
        return { id: "eph-" + m.p + "-" + m.mot, type: "autoeval", consigne: "Épelle ce mot tout haut, lettre par lettre.", consigne_kr: "Eple mo sa a byen fò, lèt pa lèt.",
          dire: m.langue === "kr" ? null : m.mot, visuel: { texte: niv === 1 ? m.mot : "🔊", emoji: m.emoji || null },
          reponse_texte: lettres.join(" - ").toUpperCase(), reponse_dire: m.langue === "kr" ? null : lettres.map(MT.audio.nomLettre).join(", ") };
      });
    } });
  act({ id: "ep-controle", matiere: "epelle", titre: "Petit contrôle", titre_kr: "Ti kontwòl", icone: "📝", officiel: false, option: "epellation", surReponse: noterEpel,
    generer: function (niv, n) {
      var p = periodeActive();
      var mots = p === null ? motsSeance(8) : M(MT.cal.motsPeriode(p).map(function (m) { return Object.assign({ p: p }, m); })).slice(0, MT.etat.profil.periodeSemaines === 2 ? 8 : 6);
      return mots.map(function (m) { return qLettres(m, { visuel: null, sansIndice: true, nbPieges: 4 }, 3); });
    } });

  /* ============================ LECTURE : tracé et prénom ============================ */
  var LETTRES_SEMAINE = ["a", "i", "o", "u", "l", "m", "r", "s", "p", "t", "n", "d", "e", "f", "v", "b", "c", "j", "g", "z"];
  act({ id: "lec-trace", matiere: "lecture", titre: "Je trace les lettres", titre_kr: "Mwen trase lèt yo", icone: "✍️", officiel: true, nb: 5,
    generer: function (niv, n) {
      var lim = niv === 1 ? 8 : niv === 2 ? 14 : LETTRES_SEMAINE.length;
      return P(LETTRES_SEMAINE.slice(0, lim), n).map(function (l) {
        return { id: "trace-" + l, type: "trace", consigne: "Avec ton doigt, repasse sur la lettre " + MT.audio.nomLettre(l) + ".", consigne_kr: "Avèk dwèt ou, pase sou lèt la.", reponse: l,
          indice: "Suis bien les pointillés, sans te presser.", explication: "Voici la lettre " + MT.audio.nomLettre(l) + "." };
      });
    } });
  act({ id: "lec-prenom", matiere: "lecture", titre: "Mon prénom", titre_kr: "Non mwen", icone: "📛", officiel: true, nb: 3,
    generer: function (niv, n) {
      var prenom = (MT.etat.profil.prenom || "Ami").trim();
      var res = [];
      for (var i = 0; i < n; i++) res.push({ id: "prenom-" + i, type: "lettres", consigne: "Écris ton prénom avec les lettres.", consigne_kr: "Ekri non ou ak lèt yo.", dire: prenom,
        visuel: niv === 1 ? { texte: prenom } : null, reponse: prenom, melange: niv === 1, nbPieges: niv === 1 ? 0 : 3, indice: "Ton prénom commence par " + prenom[0] + "." });
      return res;
    } });

  /* ============ Compléments du programme officiel 1AF ============ */
  /* Trier / l'intrus : forme, couleur, taille */
  act({ id: "m-trier", matiere: "maths", titre: "Je trie", titre_kr: "Mwen triye", icone: "🔷", officiel: true,
    generer: function (niv, n) {
      var coul = ["rouge", "bleu", "jaune", "vert"];
      return serie(n, function () {
        var critere = niv === 1 ? U(["forme", "couleur"]) : U(["forme", "couleur", "taille"]);
        if (niv === 3 && Math.random() < .4) {
          var f0 = U(FORMES), c0 = U(coul);
          return { id: "taille-ordre-" + f0 + "-" + c0, type: "ordre", consigne: "Range du plus petit au plus grand.", consigne_kr: "Ranje soti nan pi piti rive nan pi gwo.",
            choix: [60, 95, 130].map(function (t, i) { return { svg: MT.svg.forme(f0, c0, t), dire: ["le petit", "le moyen", "le grand"][i], aria: ["petit", "moyen", "grand"][i], texte: "" }; }),
            indice: "Commence par le plus petit.", explication: "Petit, moyen, grand." };
        }
        var f = U(FORMES), c = U(coul), t = 100, k = 4, items = [];
        var autreF = U(FORMES.filter(function (x) { return x !== f; })), autreC = U(coul.filter(function (x) { return x !== c; }));
        // l'autre attribut est identique pour les 4 : un seul intrus possible
        for (var i = 0; i < k - 1; i++) items.push(critere === "forme" ? { f: f, c: c, t: t } : critere === "couleur" ? { f: f, c: c, t: t } : { f: f, c: c, t: 110 });
        var intrus = critere === "forme" ? { f: autreF, c: c, t: t } : critere === "couleur" ? { f: f, c: autreC, t: t } : { f: f, c: c, t: 55 };
        items.push(intrus);
        return { id: "trier-" + critere + "-" + f + "-" + c + "-" + (critere === "forme" ? autreF : critere === "couleur" ? autreC : "petit"), type: "choix",
          consigne: "Touche celui qui n'est pas comme les autres.", consigne_kr: "Touche sa ki pa tankou lòt yo.",
          choix: items.map(function (x) { return { svg: MT.svg.forme(x.f, x.c, x.t), dire: "celui-ci", aria: NOM_FORME[x.f] + " " + x.c }; }), reponse: k - 1,
          indice: { forme: "Regarde bien les formes.", couleur: "Regarde bien les couleurs.", taille: "Regarde bien la taille : petit ou grand ?" }[critere],
          explication: { forme: "C'est la seule forme différente.", couleur: "C'est la seule couleur différente.", taille: "C'est le seul qui est petit." }[critere] };
      });
    } });

  /* Pareil ! : discrimination visuelle (lettres, syllabes, mots) */
  var SOSIES = { b: "d", d: "b", p: "q", q: "p", m: "n", n: "m", u: "n", a: "o", o: "a", e: "c", c: "e", i: "l", l: "i", t: "f", f: "t" };
  function sosie(mot) {
    var res = [], ess = 0;
    while (res.length < 4 && ess++ < 40) {
      var s = mot.split(""), i = A(0, s.length - 1);
      if (Math.random() < .5 && SOSIES[s[i]]) s[i] = SOSIES[s[i]];
      else if (s.length > 2 && i < s.length - 1) { var x = s[i]; s[i] = s[i + 1]; s[i + 1] = x; }
      var v = s.join("");
      if (v !== mot && res.indexOf(v) < 0) res.push(v);
    }
    return res;
  }
  act({ id: "lec-pareil", matiere: "lecture", titre: "Pareil !", titre_kr: "Menm bagay !", icone: "👯", officiel: true,
    generer: function (niv, n) {
      var kr = MT.etat.profil.langueLecture === "officiel";
      var mots = lex().map(function (m) { return MT.norm(kr ? m.kr : m.fr); }).filter(function (w) { return /^[a-zàèéòç]+$/.test(w); });
      return serie(n, function () {
        var modele;
        if (niv === 1) modele = U(Object.keys(SOSIES));
        else if (niv === 2) modele = U(mots.filter(function (w) { return w.length >= 2; })).slice(0, 2);
        else modele = U(mots.filter(function (w) { return w.length >= 3 && w.length <= 7; }));
        var leurres = niv === 1 ? [SOSIES[modele]].concat(P(Object.keys(SOSIES), 2, [modele, SOSIES[modele]])) : sosie(modele);
        leurres = leurres.slice(0, nbChoix(niv) - 1);
        if (leurres.length < nbChoix(niv) - 1) return null;
        return { id: "pareil-" + modele, type: "choix", consigne: "Touche le même que le modèle.", consigne_kr: "Touche sa ki menm jan ak modèl la.",
          visuel: { texte: modele }, choix: [modele].concat(leurres).map(function (w) { return { texte: w, dire: "celui-ci", aria: w }; }), reponse: 0,
          indice: "Regarde chaque lettre, une par une, dans l'ordre.", explication: "Le même : « " + modele + " »." };
      });
    } });

  /* L'histoire dans l'ordre : remettre 3 images dans l'ordre */
  var SEQUENCES = [
    [["🥚", "l'œuf"], ["🐣", "le poussin sort"], ["🐔", "la poule"]],
    [["🥜", "la graine"], ["🌱", "la plante pousse"], ["🌳", "le grand arbre"]],
    [["🌅", "le matin"], ["☀️", "midi"], ["🌙", "la nuit"]],
    [["🧼", "je me lave les mains"], ["🍽️", "je mange"], ["😋", "j'ai bien mangé"]],
    [["🎒", "je prends mon sac"], ["🚶🏾", "je marche"], ["🏫", "j'arrive à l'école"]],
    [["☁️", "les nuages"], ["🌧️", "la pluie"], ["🌈", "l'arc-en-ciel"]],
    [["🛏️", "je me réveille"], ["🚿", "je me lave"], ["👕", "je m'habille"]],
    [["🥭", "je cueille la mangue"], ["🍽️", "on la met dans l'assiette"], ["😋", "je la mange"]],
    [["🎂", "le gâteau"], ["🕯️", "on souffle les bougies"], ["🎁", "les cadeaux"]],
    [["🌱", "je plante"], ["💧", "j'arrose"], ["🌺", "la fleur pousse"]]
  ];
  act({ id: "lec-histoire-ordre", matiere: "lecture", titre: "L'histoire dans l'ordre", titre_kr: "Istwa a nan lòd", icone: "🎞️", officiel: true,
    generer: function (niv, n) {
      return P(SEQUENCES, n).map(function (s, i) {
        return { id: "seq-" + s[0][0] + s[2][0], type: "ordre", consigne: "Remets les images dans l'ordre de l'histoire.", consigne_kr: "Mete imaj yo nan lòd istwa a.",
          choix: s.map(function (x) { return { emoji: x[0], dire: x[1], aria: x[1] }; }), indice: "Qu'est-ce qui vient en premier ? " + s[0][1].charAt(0).toUpperCase() + s[0][1].slice(1) + ".", explication: "D'abord " + s[0][1] + ", puis " + s[1][1] + ", et enfin " + s[2][1] + "." };
      });
    } });

  /* Colorier le drapeau d'Haïti (programme officiel : « colorier le drapeau ») */
  act({ id: "ha-colorie", matiere: "haiti", titre: "Colorie le drapeau", titre_kr: "Kolorye drapo a", icone: "🖍️", officiel: true, nb: 2,
    generer: function (niv, n) {
      var palette = [{ id: "bleu", nom: "bleu", hex: "#00209F" }, { id: "rouge", nom: "rouge", hex: "#D21034" }, { id: "vert", nom: "vert", hex: "#2f9e44" }, { id: "jaune", nom: "jaune", hex: "#fcc419" }, { id: "noir", nom: "noir", hex: "#222222" }];
      var res = [];
      for (var i = 0; i < n; i++) res.push({ id: "colorie-" + i, type: "colorier", consigne: "Colorie le drapeau d'Haïti : choisis une couleur, puis touche.", consigne_kr: "Kolorye drapo Ayiti : chwazi yon koulè, epi touche.",
        viewBox: "0 0 50 30", palette: niv === 1 ? palette.slice(0, 3) : palette,
        zones: [{ id: "haut", d: "M0 0H50V15H0Z", couleur: "bleu" }, { id: "bas", d: "M0 15H50V30H0Z", couleur: "rouge" }],
        decor: "<rect x='19' y='10' width='12' height='10' fill='#fff' stroke='#2a2340' stroke-width='.3'/><path d='M25 11.2v7' stroke='#6b4f2a' stroke-width='.8'/><path d='M25 11.5c-2-1-3.5 0-4 1M25 11.5c2-1 3.5 0 4 1M25 11.5c-1.5-1.5-2.5-1.5-3.5-.5M25 11.5c1.5-1.5 2.5-1.5 3.5-.5' stroke='#2f9e44' stroke-width='.7' fill='none'/><path d='M21 19h8' stroke='#2f9e44' stroke-width='.8'/>",
        indice: "Le bleu est en haut, le rouge est en bas.", texteSolution: "bleu en haut, rouge en bas", explication: "Le drapeau d'Haïti : bleu en haut, rouge en bas." });
      return res;
    } });

  /* « Je lis tout haut » : mots dont les sons sont déjà vus (listes d'épellation jusqu'à la période en cours) */
  act({ id: "lec-haut", matiere: "lecture", titre: "Je lis tout haut", titre_kr: "Mwen li byen fò", icone: "🗣️", officiel: false, option: "francais_ecrit",
    generer: function (niv, n) {
      var p = MT.cal.periodeCourante() || MT.cal.nbPeriodes(), mots = [];
      for (var i = 1; i <= p; i++) MT.cal.motsPeriode(i).forEach(function (m) { if (m.langue !== "kr" && /^[a-zàâçéèêëîïôûùüœò]+$/.test(m.mot)) mots.push(m); });
      if (niv === 1) mots = mots.filter(function (m) { return m.mot.length <= 4; });
      return P(mots, n).map(function (m) {
        var proches = P(mots.filter(function (x) { return x.mot !== m.mot; }), 2).map(function (x) { return x.mot; });
        return { id: "haut-" + m.mot, type: "autoeval", consigne: "Lis ce mot tout haut.", consigne_kr: "Li mo sa a byen fò.", visuel: { texte: m.mot },
          reponse_texte: m.mot, reponse_dire: m.mot, reponse_lang: "fr", vosk: [m.mot].concat(proches), vosk_juste: [m.mot] };
      });
    } });

  MT.ACTIVITES_GENEREES = G;
})();
