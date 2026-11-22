/* Mon tuteur — dessins SVG générés dans le code (aucune image externe) */
(function () {
  "use strict";
  var S = MT.svg = {};
  var NS = "xmlns='http://www.w3.org/2000/svg'";

  /* Mascotte : un wanga nègès (colibri d'Haïti) */
  S.mascotte = function () {
    return "<svg " + NS + " viewBox='0 0 120 120' class='mascotte' role='img' aria-label='Le colibri, ton ami'>" +
      "<ellipse cx='60' cy='112' rx='30' ry='5' fill='#000' opacity='.08'/>" +
      "<path d='M20 70 Q8 40 30 30 Q38 52 46 62Z' fill='#1f9d55'/>" +             // aile arrière
      "<ellipse cx='62' cy='66' rx='30' ry='24' fill='#22b573'/>" +                // corps
      "<ellipse cx='62' cy='74' rx='20' ry='14' fill='#c8f5dc'/>" +                // ventre
      "<path d='M36 80 L14 100 L30 84 L22 104 L40 86Z' fill='#167a43'/>" +       // queue
      "<circle cx='84' cy='48' r='18' fill='#22b573'/>" +                          // tête
      "<path d='M78 58 Q84 66 92 60' fill='#e83e8c'/>" +                          // gorge rose
      "<path d='M100 46 L119 42 L100 50Z' fill='#3b2e1e'/>" +                    // bec
      "<circle cx='90' cy='44' r='6' fill='#fff'/><circle cx='91' cy='44' r='3.4' fill='#2a2340'/><circle cx='92' cy='42.6' r='1.2' fill='#fff'/>" +
      "<path d='M52 54 Q40 18 70 12 Q70 38 64 56Z' fill='#4fd18b' class='aile'/>" + // aile avant
      "<path d='M86 66 l2 10 M80 66 l-1 10' stroke='#3b2e1e' stroke-width='3' stroke-linecap='round'/>" +
      "</svg>";
  };

  S.icone = function () {
    return "<svg " + NS + " viewBox='0 0 120 120'><rect width='120' height='120' rx='28' fill='#6b3fd4'/>" +
      S.mascotte().replace(/^<svg[^>]*>/, "").replace("</svg>", "") + "</svg>";
  };

  var COUL = { rouge: "#e03131", bleu: "#1f6fe0", jaune: "#fcc419", vert: "#2f9e44", violet: "#7048e8", orange: "#f76707" };

  S.forme = function (nom, couleur, taille) {
    var c = COUL[couleur] || couleur || COUL.bleu;
    var t = taille || 100;
    var corps = {
      rond: "<circle cx='50' cy='50' r='40' fill='" + c + "'/>",
      carre: "<rect x='12' y='12' width='76' height='76' rx='4' fill='" + c + "'/>",
      triangle: "<polygon points='50,10 92,88 8,88' fill='" + c + "'/>",
      rectangle: "<rect x='4' y='26' width='92' height='48' rx='4' fill='" + c + "'/>"
    }[nom];
    return "<svg " + NS + " viewBox='0 0 100 100' width='" + t + "' height='" + t + "' role='img' aria-label='" + nom + "'>" + corps + "</svg>";
  };

  /* Forme partagée : parts = 2 ou 4 ; egal = parts égales ou non ; colorie 1 part */
  S.fraction = function (forme, parts, egal) {
    var c = "#fcc419", b = "#fff", tr = "#2a2340";
    var s = "<svg " + NS + " viewBox='0 0 100 100' width='120' height='120'>";
    if (forme === "rond") {
      s += "<circle cx='50' cy='50' r='42' fill='" + b + "' stroke='" + tr + "' stroke-width='3'/>";
      if (parts === 2) {
        var x = egal ? 50 : 70;
        // part gauche colorée (corde verticale à x)
        var dy = Math.sqrt(42 * 42 - (x - 50) * (x - 50));
        s += "<path d='M" + x + "," + (50 - dy) + " A42,42 0 " + (x > 50 ? 1 : 0) + ",0 " + x + "," + (50 + dy) + " Z' fill='" + c + "' stroke='" + tr + "' stroke-width='3'/>";
      } else {
        s += egal ? "<path d='M50,50 L50,8 A42,42 0 0,0 8,50 Z' fill='" + c + "' stroke='" + tr + "' stroke-width='3'/>" +
          "<line x1='50' y1='8' x2='50' y2='92' stroke='" + tr + "' stroke-width='3'/><line x1='8' y1='50' x2='92' y2='50' stroke='" + tr + "' stroke-width='3'/>"
          : "<path d='M50,50 L50,8 A42,42 0 0,0 15,73 Z' fill='" + c + "' stroke='" + tr + "' stroke-width='3'/><line x1='50' y1='8' x2='50' y2='92' stroke='" + tr + "' stroke-width='3'/><line x1='50' y1='50' x2='92' y2='50' stroke='" + tr + "' stroke-width='3'/>";
      }
    } else {
      var w = forme === "rectangle" ? 90 : 76, h = forme === "rectangle" ? 54 : 76, x0 = (100 - w) / 2, y0 = (100 - h) / 2;
      s += "<rect x='" + x0 + "' y='" + y0 + "' width='" + w + "' height='" + h + "' fill='" + b + "' stroke='" + tr + "' stroke-width='3'/>";
      if (parts === 2) {
        var cw = egal ? w / 2 : w * 0.7;
        s += "<rect x='" + x0 + "' y='" + y0 + "' width='" + cw + "' height='" + h + "' fill='" + c + "' stroke='" + tr + "' stroke-width='3'/>";
      } else {
        var qw = egal ? w / 2 : w * 0.65, qh = egal ? h / 2 : h * 0.65;
        s += "<rect x='" + x0 + "' y='" + y0 + "' width='" + qw + "' height='" + qh + "' fill='" + c + "' stroke='" + tr + "' stroke-width='3'/>" +
          "<line x1='" + (x0 + qw) + "' y1='" + y0 + "' x2='" + (x0 + qw) + "' y2='" + (y0 + h) + "' stroke='" + tr + "' stroke-width='3'/>" +
          "<line x1='" + x0 + "' y1='" + (y0 + qh) + "' x2='" + (x0 + w) + "' y2='" + (y0 + qh) + "' stroke='" + tr + "' stroke-width='3'/>";
      }
    }
    return s + "</svg>";
  };

  /* Horloge à aiguilles, heure exacte */
  S.horloge = function (h) {
    var s = "<svg " + NS + " viewBox='0 0 200 200' width='220' height='220' role='img' aria-label='Une horloge'>" +
      "<circle cx='100' cy='100' r='94' fill='#fff' stroke='#6b3fd4' stroke-width='8'/>";
    for (var i = 1; i <= 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180;
      s += "<text x='" + (100 + 72 * Math.cos(a)).toFixed(1) + "' y='" + (100 + 72 * Math.sin(a) + 9).toFixed(1) + "' font-size='26' font-weight='800' text-anchor='middle' fill='#2a2340' font-family='Arial'>" + i + "</text>";
    }
    var ah = ((h % 12) * 30 - 90) * Math.PI / 180;
    s += "<line x1='100' y1='100' x2='" + (100 + 44 * Math.cos(ah)).toFixed(1) + "' y2='" + (100 + 44 * Math.sin(ah)).toFixed(1) + "' stroke='#e03131' stroke-width='10' stroke-linecap='round'/>";
    s += "<line x1='100' y1='100' x2='100' y2='28' stroke='#1f6fe0' stroke-width='6' stroke-linecap='round'/>";
    return s + "<circle cx='100' cy='100' r='8' fill='#2a2340'/></svg>";
  };

  /* Paquets de dix (bâtonnets) + unités, pour compter jusqu'à 69 */
  S.dizaines = function (n) {
    var d = Math.floor(n / 10), u = n % 10;
    var larg = Math.max(1, d) * 34 + (u ? 44 : 0) + 10;
    var s = "<svg " + NS + " viewBox='0 0 " + larg + " 170' width='" + Math.min(larg * 1.6, 560) + "' role='img' aria-label='" + n + " objets'>";
    for (var i = 0; i < d; i++) {
      s += "<rect x='" + (6 + i * 34) + "' y='4' width='26' height='162' rx='6' fill='#ffe8a3' stroke='#e8a400' stroke-width='2'/>";
      for (var k = 0; k < 10; k++) s += "<circle cx='" + (19 + i * 34) + "' cy='" + (14 + k * 16) + "' r='6' fill='#1f6fe0'/>";
    }
    for (var j = 0; j < u; j++) s += "<circle cx='" + (6 + d * 34 + 20) + "' cy='" + (14 + j * 16) + "' r='6' fill='#e03131'/>";
    return s + "</svg>";
  };

  /* Pièces / billets stylisés en gourdes (pas de reproduction exacte) */
  S.monnaie = function (valeur) {
    if (valeur <= 5) {
      return "<svg " + NS + " viewBox='0 0 60 60' width='64' height='64'><circle cx='30' cy='30' r='27' fill='" + (valeur === 5 ? "#d4a017" : "#b8b8b8") + "' stroke='#7a5c00' stroke-width='3'/>" +
        "<text x='30' y='37' text-anchor='middle' font-size='22' font-weight='900' font-family='Arial' fill='#2a2340'>" + valeur + "</text></svg>";
    }
    var c = { 10: "#e8590c", 20: "#2f9e44", 25: "#1f6fe0", 50: "#7048e8" }[valeur] || "#999";
    return "<svg " + NS + " viewBox='0 0 120 60' width='120' height='60'><rect x='3' y='3' width='114' height='54' rx='6' fill='" + c + "' stroke='#2a2340' stroke-width='2'/>" +
      "<text x='60' y='40' text-anchor='middle' font-size='26' font-weight='900' font-family='Arial' fill='#fff'>" + valeur + " G</text></svg>";
  };

  /* Quadrillage 3×3 : lignes repérées par des formes, colonnes par des couleurs */
  S.quadrillage = function (contenu) {
    var lignes = ["▲", "●", "■"], couls = ["#e03131", "#1f6fe0", "#2f9e44"];
    var s = "<svg " + NS + " viewBox='0 0 260 260' width='280' role='img' aria-label='Un quadrillage'>";
    for (var c = 0; c < 3; c++) s += "<rect x='" + (62 + c * 64) + "' y='6' width='56' height='40' rx='8' fill='" + couls[c] + "'/>";
    for (var l = 0; l < 3; l++) {
      s += "<text x='30' y='" + (100 + l * 64) + "' text-anchor='middle' font-size='34' fill='#2a2340'>" + lignes[l] + "</text>";
      for (c = 0; c < 3; c++) {
        s += "<rect x='" + (58 + c * 64) + "' y='" + (54 + l * 64) + "' width='64' height='64' fill='#fff' stroke='#2a2340' stroke-width='2'/>";
        var em = contenu[l][c];
        if (em) s += "<text x='" + (90 + c * 64) + "' y='" + (98 + l * 64) + "' text-anchor='middle' font-size='34'>" + em + "</text>";
      }
    }
    return s + "</svg>";
  };

  /* Drapeau haïtien simplifié (secours si data/drapeaux.js est absent) */
  S.drapeauHaiti = function () {
    return "<svg " + NS + " viewBox='0 0 50 30'><rect width='50' height='15' fill='#00209F'/><rect y='15' width='50' height='15' fill='#D21034'/>" +
      "<rect x='19' y='10' width='12' height='10' fill='#fff'/><path d='M25 11 v7' stroke='#5a3' stroke-width='1.2'/><circle cx='25' cy='11.5' r='2' fill='#2f9e44'/></svg>";
  };
  S.drapeau = function (id) {
    var d = (MT_DATA.drapeaux || []).filter(function (x) { return x.id === id; })[0];
    return d ? d.svg : (id === "haiti" ? S.drapeauHaiti() : "");
  };
})();
