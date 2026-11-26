/* Mon tuteur — carte du monde interactive (pays seulement) et jeu « Où est ce pays ? »
 * Données : data/carte-monde.js (chemins déjà projetés, voir outils/preparer-carte.mjs).
 */
(function () {
  "use strict";
  var el = MT.el;
  var NS = "http://www.w3.org/2000/svg";
  var PALETTE = ["#ff9f6b", "#8fb8ff", "#ffd25c", "#7fd6a2", "#d7a4f0", "#ff8fa3"];

  function C() { return MT_DATA.carte || null; }
  var carteVisible = null; // la carte affichée (un seul écouteur de redimensionnement pour toute l'application)
  window.addEventListener("resize", function () {
    if (carteVisible && document.body.contains(carteVisible.svg)) carteVisible.poser(); else carteVisible = null;
  });
  MT.paysParCode = function (a2) { var c = C(); return c ? c.pays.filter(function (p) { return p.a2 === a2; })[0] || null : null; };

  /* ---------- Drapeaux : image de « Mes drapeaux », sinon émoji, sinon rien ---------- */
  MT.emojiDrapeau = function (a2) {
    if (!/^[A-Z]{2}$/.test(a2 || "")) return "";
    return String.fromCodePoint(0x1F1E6 + a2.charCodeAt(0) - 65, 0x1F1E6 + a2.charCodeAt(1) - 65);
  };
  var emojiOk = null;
  MT.emojisDrapeauxDisponibles = function () {
    if (emojiOk !== null) return emojiOk;
    try {
      // On dessine 🇭🇹 : si l'appareil sait l'afficher, on voit du bleu ou du rouge ; sinon seulement des lettres grises.
      var cv = document.createElement("canvas"); cv.width = cv.height = 32;
      var x = cv.getContext("2d"); x.textBaseline = "top"; x.font = "28px sans-serif";
      x.fillText(MT.emojiDrapeau("HT"), 0, 0);
      var d = x.getImageData(0, 0, 32, 32).data, couleur = false;
      for (var i = 0; i < d.length; i += 4) { if (d[i + 3] > 50 && (Math.abs(d[i] - d[i + 1]) > 40 || Math.abs(d[i + 1] - d[i + 2]) > 40)) { couleur = true; break; } }
      emojiOk = couleur;
    } catch (e) { emojiOk = false; }
    return emojiOk;
  };
  /* Renvoie un nœud qui montre le drapeau, ou null s'il n'y en a pas d'affichable */
  MT.noeudDrapeau = function (pays) {
    if (pays.drapeau) {
      var d = (MT_DATA.drapeaux || []).filter(function (x) { return x.id === pays.drapeau; })[0];
      if (d) return el("span", { class: "fiche-drapeau-svg", html: d.svg });
    }
    if (MT.emojisDrapeauxDisponibles()) return el("span", { class: "fiche-drapeau-emoji", "aria-hidden": "true" }, MT.emojiDrapeau(pays.a2));
    return null;
  };
  function nomKr(pays) {
    if (!pays.drapeau) return "";
    var d = (MT_DATA.drapeaux || []).filter(function (x) { return x.id === pays.drapeau; })[0];
    return d ? d.kr : "";
  }

  /* =================================================================
     Carte réutilisable : MT.creerCarte(conteneur, options)
       options.vue        : "monde" | "caraibe" | "ameriques"
       options.surToucher : function (pays, noeud)
       options.surligner  : [codes a2] mis en valeur (les autres pâlissent)
       options.ici        : code a2 marqué d'une ⭐
     ================================================================= */
  MT.creerCarte = function (conteneur, opts) {
    opts = opts || {};
    var c = C();
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "carte-svg"); svg.setAttribute("role", "group"); svg.setAttribute("aria-label", "Carte du monde");
    var g = document.createElementNS(NS, "g"); svg.appendChild(g);
    var noeuds = {}, cibles = [];
    var surl = opts.surligner || null;
    // zones de toucher des petits pays : dessinées EN DESSOUS des pays, elles ne captent que les touchers sur la mer
    // autour d'une petite île ; les plus petits pays sont dessinés en dernier (au-dessus des autres zones)
    var petits = c.pays.filter(function (p) { return p.petit && !p.gris; });
    petits.forEach(function (p) {
      var cc = document.createElementNS(NS, "circle");
      cc.setAttribute("class", "carte-cible"); cc.setAttribute("cx", p.cx); cc.setAttribute("cy", p.cy); cc.setAttribute("data-a2", p.a2);
      // plusieurs zones peuvent se chevaucher (Caraïbe) : on choisit le petit pays dont le centre est le plus proche du doigt
      cc.addEventListener("click", function (e) {
        var m = g.getScreenCTM(), pt = svg.createSVGPoint(), meilleur = p, dMin = Infinity;
        if (m && e.clientX !== undefined) {
          pt.x = e.clientX; pt.y = e.clientY; pt = pt.matrixTransform(m.inverse());
          petits.forEach(function (q) { var d = (q.cx - pt.x) * (q.cx - pt.x) + (q.cy - pt.y) * (q.cy - pt.y); if (d < dMin) { dMin = d; meilleur = q; } });
        }
        toucher(meilleur);
      });
      cibles.push(cc); g.appendChild(cc);
    });
    c.pays.forEach(function (p) {
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", p.d);
      if (p.gris) { path.setAttribute("class", "carte-inactif"); g.appendChild(path); return; }
      path.setAttribute("class", "carte-pays" + (surl && surl.indexOf(p.a2) < 0 ? " pale" : ""));
      path.setAttribute("fill", PALETTE[p.c % PALETTE.length]);
      path.setAttribute("tabindex", "0"); path.setAttribute("role", "button"); path.setAttribute("aria-label", p.fr);
      path.addEventListener("click", function () { toucher(p); });
      path.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toucher(p); } });
      noeuds[p.a2] = path; g.appendChild(path);
    });
    var etoile = null;
    if (opts.ici) {
      var pi = MT.paysParCode(opts.ici);
      if (pi) { etoile = document.createElementNS(NS, "text"); etoile.setAttribute("class", "carte-ici"); etoile.setAttribute("text-anchor", "middle"); etoile.textContent = "⭐"; etoile.dataset.x = pi.cx; etoile.dataset.y = pi.cy; g.appendChild(etoile); }
    }
    conteneur.appendChild(svg);

    var vb = (c.vues[opts.vue || "monde"] || c.vues.monde).slice();
    function poserVue(v) {
      vb = v.slice();
      svg.setAttribute("viewBox", v.join(" "));
      // taille constante à l'écran pour les zones de toucher et l'étoile
      var r = svg.getBoundingClientRect(), largeur = r.width || 600, hauteur = r.height || 312;
      var unite = Math.max(v[2] / largeur, v[3] / hauteur); // unités de carte par pixel écran (le viewBox est « contenu »)
      cibles.forEach(function (cc) { cc.setAttribute("r", 22 * unite); });
      if (etoile) { etoile.setAttribute("x", etoile.dataset.x); etoile.setAttribute("y", +etoile.dataset.y - 8 * unite); etoile.setAttribute("font-size", 20 * unite); }
      g.style.setProperty("--trait", (1.2 * unite).toFixed(3));
    }
    function allerA(nom) {
      var cible = (c.vues[nom] || c.vues.monde).slice(), depart = vb.slice();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { poserVue(cible); return; }
      var t0 = null;
      function pas(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 700), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        poserVue(depart.map(function (v, i) { return v + (cible[i] - v) * e; }));
        if (k < 1 && document.body.contains(svg)) requestAnimationFrame(pas);
      }
      requestAnimationFrame(pas);
    }
    var choisi = null;
    function choisir(a2) {
      if (choisi) choisi.classList.remove("choisi");
      choisi = noeuds[a2] || null;
      if (choisi) { choisi.classList.add("choisi"); choisi.parentNode.insertBefore(choisi, etoile || null); }
    }
    function toucher(p) { MT.audio.sonToucher(); if (opts.surToucher) opts.surToucher(p, noeuds[p.a2]); }
    function clignoter(a2) {
      var n = noeuds[a2]; if (!n) return;
      n.classList.remove("clignote"); void n.getBoundingClientRect(); n.classList.add("clignote");
    }
    // la vue se pose quand le SVG a une taille réelle
    requestAnimationFrame(function () { poserVue(vb); });
    carteVisible = { svg: svg, poser: function () { poserVue(vb); } };
    poserVue(vb);
    return { svg: svg, allerA: allerA, choisir: choisir, clignoter: clignoter, noeud: function (a2) { return noeuds[a2]; } };
  };

  /* =================================================================
     Écran « La carte du monde »
     ================================================================= */
  MT.ecranCarte = function (retour) {
    var app = MT.$("#app");
    if (!C()) { MT.modale("La carte n'est pas installée.", [{ texte: "OK", action: retour || MT.accueil }]); return; }
    MT.audio.stop();
    var drap = el("div", { class: "fiche-drapeau" });
    var nom = el("p", { class: "fiche-nom" }, "");
    var aide = el("p", { class: "fiche-aide" }, "");
    var courant = null;
    var btnEcoute = el("button", { class: "btn btn-rond btn-jaune ecoute", "aria-label": "Écouter le nom du pays", onclick: function () { if (courant) MT.audio.dire(courant.fr, "fr"); } }, "🔊");
    var fiche = el("section", { class: "fiche-pays", "aria-live": "polite" }, [drap, el("div", { class: "fiche-texte" }, [nom, aide]), btnEcoute]);
    var mer = el("div", { class: "carte-mer" });
    var boutons = [["monde", "🌍 Le monde"], ["caraibe", "🔎 La Caraïbe"], ["ameriques", "🗺️ Les Amériques"]].map(function (b) {
      return el("button", { class: "btn zoom-btn" + (b[0] === "monde" ? " actif" : ""), "aria-pressed": b[0] === "monde" ? "true" : "false", onclick: function () {
        boutons.forEach(function (x) { x.classList.remove("actif"); x.setAttribute("aria-pressed", "false"); });
        this.classList.add("actif"); this.setAttribute("aria-pressed", "true");
        carte.allerA(b[0]); MT.audio.sonToucher();
      } }, b[1]);
    });
    MT.vider(app).appendChild(el("section", { class: "ecran ecran-carte" }, [
      el("div", { class: "barre-haut" + (MT.minuteur && MT.minuteur.actif() ? " avec-minuteur" : "") }, [
        el("button", { class: "btn btn-rond", "aria-label": "Retour", onclick: function () { MT.audio.stop(); (retour || MT.accueil)(); } }, "🏠"),
        el("h2", { class: "titre-carte" }, "🌍 La carte du monde"),
        MT.minuteur ? MT.minuteur.noeud("ecran") : null,
        el("span", {})
      ]),
      el("div", { class: "zoom-barre", role: "group", "aria-label": "Zoom" }, boutons),
      mer, fiche
    ]));
    function montrer(p, parler) {
      courant = p;
      carte.choisir(p.a2);
      MT.vider(drap);
      var n = MT.noeudDrapeau(p); if (n) drap.appendChild(n);
      drap.classList.toggle("vide", !n);
      nom.textContent = p.fr;
      var kr = nomKr(p);
      aide.textContent = p.a2 === "HT" ? "⭐ Tu es ici !" + (kr ? " — " + kr : "") : (kr ? "En créole : " + kr : "Touche 🔊 pour réentendre.");
      if (parler) MT.audio.dire(p.fr, "fr");
      if (parler && p.drapeau) { // album des drapeaux : même règle (trouvé 3 fois)
        MT.etat.drapeaux[p.drapeau] = (MT.etat.drapeaux[p.drapeau] || 0) + 1; MT.sauver();
      }
    }
    var carte = MT.creerCarte(mer, { vue: "monde", ici: "HT", surToucher: function (p) { montrer(p, true); } });
    var ht = MT.paysParCode("HT"); if (ht) montrer(ht, false);
    setTimeout(function () { MT.audio.dire("La carte du monde. Touche un pays pour entendre son nom.", "fr"); }, 300);
  };

  /* =================================================================
     Type de question « carte » pour le moteur : toucher le bon pays
     ================================================================= */
  MT.TYPES.carte = function (q, zone, api) {
    var mer = el("div", { class: "carte-mer carte-jeu" });
    zone.appendChild(mer);
    var fini = false;
    var carte = MT.creerCarte(mer, { vue: q.vue, surligner: q.surligner, ici: null, surToucher: function (p) {
      if (fini) return;
      carte.choisir(p.a2);
      MT.audio.dire(p.fr, "fr");
      api.activite();
      var juste = p.a2 === q.reponse;
      if (juste) fini = true;
      api.repondre(juste);
    } });
    var p0 = MT.paysParCode(q.reponse);
    return {
      sansValider: true,
      valeur: function () { return null; },
      verifier: function () { return false; },
      apresErreur: function () { carte.choisir(""); },
      indice: function () { carte.clignoter(q.reponse); },
      montrerJuste: function () { carte.choisir(q.reponse); },
      solution: function () {
        fini = true; carte.choisir(q.reponse); carte.clignoter(q.reponse);
        if (p0) { var n = MT.noeudDrapeau(p0); if (n) zone.appendChild(el("div", { class: "fiche-drapeau petit" }, n)); }
      },
      texteSolution: function () { return p0 ? p0.fr : ""; },
      cibles: function () { return [mer]; }
    };
  };

  /* =================================================================
     Activités
     ================================================================= */
  var AVEC_ARTICLE = {
    HT: "Haïti", DO: "la République dominicaine", CU: "Cuba", JM: "la Jamaïque", BS: "les Bahamas", US: "les États-Unis",
    CA: "le Canada", FR: "la France", MX: "le Mexique", BR: "le Brésil", VE: "le Venezuela", CO: "la Colombie", CL: "le Chili",
    AR: "l'Argentine", DM: "la Dominique", TT: "Trinité-et-Tobago", PA: "le Panama", GY: "le Guyana", BJ: "le Bénin",
    SN: "le Sénégal", GH: "le Ghana", NG: "le Nigeria", ZA: "l'Afrique du Sud", ES: "l'Espagne", IT: "l'Italie",
    DE: "l'Allemagne", GB: "le Royaume-Uni", CN: "la Chine", JP: "le Japon", IN: "l'Inde"
  };
  MT.nomAvecArticle = function (a2, defaut) { return AVEC_ARTICLE[a2] || defaut || ""; };
  var AMERIQUES = ["HT", "DO", "CU", "JM", "BS", "US", "CA", "MX", "BR", "VE", "CO", "CL", "AR", "DM", "TT", "PA", "GY"];
  var CARAIBE = ["HT", "DO", "CU", "JM", "BS"];
  var TOUS = ["HT", "DO", "CU", "JM", "BS", "US", "CA", "FR", "MX", "BR", "VE", "CO", "CL", "AR", "DM", "TT", "PA", "GY", "BJ", "SN", "GH", "NG", "ZA", "ES", "IT", "DE", "GB", "CN", "JP", "IN"];

  MT_DATA.activites.push({ id: "geo-carte", matiere: "decouverte", titre: "La carte du monde", titre_kr: "Kat mond lan", icone: "🌍", officiel: false, option: "carte", ecran: "carte" });
  MT_DATA.activites.push({ id: "geo-ou-est", matiere: "decouverte", titre: "Où est ce pays ?", titre_kr: "Ki kote peyi sa a ?", icone: "📍", officiel: false, option: "carte", genere: true, nb: 5,
    surReponse: function (q, juste) { var p = MT.paysParCode(q.reponse); if (juste && p && p.drapeau) MT.etat.drapeaux[p.drapeau] = (MT.etat.drapeaux[p.drapeau] || 0) + 1; },
    generer: function (niv, n) {
      if (!C()) return [];
      var liste = niv === 1 ? CARAIBE : niv === 2 ? AMERIQUES : TOUS;
      var vue = niv === 1 ? "caraibe" : niv === 2 ? "ameriques" : "monde";
      return MT.prendre(liste, n).map(function (a2) {
        var p = MT.paysParCode(a2), nom = MT.nomAvecArticle(a2, p.fr), pluriel = /^les /.test(nom);
        return { id: "ou-" + a2 + "-" + niv, type: "carte", reponse: a2, vue: vue, surligner: niv === 1 ? CARAIBE : null,
          consigne: (pluriel ? "Où sont " : "Où est ") + nom + " ? Touche ce pays.", consigne_kr: "Ki kote " + (nomKr(p) || p.fr) + " ye ? Touche peyi a.",
          indice: "Regarde le pays qui clignote.", explication: "Voici " + nom + " sur la carte." };
      });
    } });
})();
