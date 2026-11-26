/* Mon tuteur — navigation : premier lancement, accueil, matières, parcours du jour, collection */
(function () {
  "use strict";
  var el = MT.el;
  var app = null;
  var debutSeance = Date.now();

  /* ---------- Activités visibles ---------- */
  MT.toutesActivites = function (seulementVisibles) {
    var p = MT.etat.profil;
    var toutes = (MT_DATA.activites || []).concat(MT.ACTIVITES_GENEREES || []);
    var vus = {};
    toutes = toutes.filter(function (a) { if (vus[a.id]) return false; vus[a.id] = true; return true; });
    if (!seulementVisibles) return toutes;
    return toutes.filter(function (a) {
      var mat = MT.MATIERES.filter(function (m) { return m.id === a.matiere; })[0];
      if (mat && mat.option && !p.options[mat.option]) return false;
      if (a.officiel) return true;
      if (a.option === "francais_ecrit") return p.langueLecture === "fr_ecrit";
      return a.option ? !!p.options[a.option] : true;
    });
  };
  MT.activite = function (id) { return MT.toutesActivites(false).filter(function (a) { return a.id === id; })[0] || null; };

  MT.demarrer = function (act, opts) {
    opts = opts || {};
    if (MT.minuteur && MT.minuteur.seanceFinie()) { MT.minuteur.ecranPause(); return; }
    if (act.ecran) {
      var retourEcran = opts.onFin || function () { MT.ouvrirMatiere(act.matiere); };
      if (MT.minuteur) MT.minuteur.debuterActivite();
      if (act.ecran === "carte") MT.ecranCarte(retourEcran); else MT.ecranHymne(retourEcran);
      return;
    }
    // 1re fois : proposer l'explication imagée avant de s'entraîner
    if (act.lecon && !opts.sansLecon && !opts.parcours && !(MT.etat.leconsVues || {})[act.lecon]) {
      opts.sansLecon = true;
      MT.modale("Tu veux d'abord une explication ?", [
        { texte: "💡", aria: "Oui, voir l'explication", classe: "btn-jaune btn-rond", action: function () { MT.ouvrirLecon(act.lecon, function () { MT.ouvrirMatiere(act.matiere); }); } },
        { texte: "▶", aria: "Non, jouer tout de suite", classe: "btn-principal btn-rond", action: function () { MT.lancerActivite(act, opts); } }
      ], el("p", { class: "note" }, "💡 = je comprends d'abord   ·   ▶ = je joue tout de suite"));
      MT.audio.dire("Tu veux d'abord une explication ? Touche l'ampoule. Pour jouer tout de suite, touche la flèche verte.", "fr");
      return;
    }
    MT.lancerActivite(act, opts);
  };

  /* ---------- Autocollants ---------- */
  var AUTOCOLLANTS = [
    { id: "mangue", emoji: "🥭", nom: "Mangue" }, { id: "taptap", emoji: "🚌", nom: "Tap-tap" }, { id: "colibri", emoji: "🐦", nom: "Colibri" },
    { id: "tambour", emoji: "🥁", nom: "Tambour" }, { id: "citadelle", emoji: "🏰", nom: "Citadelle" }, { id: "hibiscus", emoji: "🌺", nom: "Hibiscus" },
    { id: "palmier", emoji: "🌴", nom: "Palmier" }, { id: "coco", emoji: "🥥", nom: "Coco" }, { id: "carnaval", emoji: "🎭", nom: "Carnaval" },
    { id: "joumou", emoji: "🍲", nom: "Soupe joumou" }, { id: "morne", emoji: "⛰️", nom: "Morne" }, { id: "bateau", emoji: "⛵", nom: "Bateau" }
  ];
  var ETOILES_PAR_AUTOCOLLANT = 15;
  MT.verifierAutocollants = function () {
    var dus = Math.min(AUTOCOLLANTS.length, Math.floor(MT.etat.etoiles / ETOILES_PAR_AUTOCOLLANT));
    var nouveaux = [];
    while (MT.etat.autocollants.length < dus) { var a = AUTOCOLLANTS[MT.etat.autocollants.length]; MT.etat.autocollants.push(a.id); nouveaux.push(a); }
    return nouveaux;
  };

  /* ---------- Pause ---------- */
  MT.verifierPause = function () {
    if (MT.minuteur) return; // le minuteur visuel décide seul ; éteint par le parent = aucune limite
    if ((Date.now() - debutSeance) / 60000 >= MT.etat.profil.dureeSeance) {
      debutSeance = Date.now();
      setTimeout(function () {
        MT.modale("C'est l'heure de la pause ! 🌴", [{ texte: "👍 D'accord", classe: "btn-principal", action: MT.accueil }], el("p", {}, "Tu as bien travaillé. Va jouer un peu, et reviens plus tard !"));
        MT.audio.dire("C'est l'heure de la pause ! Tu as bien travaillé.", "fr");
      }, 1500);
    }
  };

  /* ---------- Premier lancement (3 écrans au plus) ---------- */
  function premierLancement(etape) {
    var p = MT.etat.profil;
    etape = etape || 1;
    var contenu;
    if (etape === 1) {
      var prenom = el("input", { type: "text", value: p.prenom, maxlength: "20", "aria-label": "Prénom de l'enfant", style: "font-size:30px;padding:12px;border-radius:16px;border:3px solid #d9d0f5;width:100%;max-width:360px;text-align:center" });
      contenu = [el("h2", {}, "Bienvenue dans Mon tuteur 👋"), el("p", {}, "Pour l'adulte : quel est le prénom de l'enfant ?"), prenom,
        el("button", { class: "btn btn-principal", onclick: function () { p.prenom = prenom.value.trim() || "Ami"; MT.sauver(); premierLancement(2); } }, "Suivant ▶")];
    } else if (etape === 2) {
      var langue = el("select", { style: "font-size:20px;padding:10px;border-radius:12px" }, [el("option", { value: "fr_ecrit" }, "Français écrit aussi (recommandé)"), el("option", { value: "officiel" }, "Créole écrit + français oral (programme officiel)")]);
      langue.value = p.langueLecture;
      var rentree = el("input", { type: "date", value: p.rentree, style: "font-size:20px;padding:10px;border-radius:12px" });
      contenu = [el("h2", {}, "Langue de lecture et rentrée"),
        el("label", { style: "display:block;margin:12px 0" }, ["Langue de lecture : ", langue]),
        el("label", { style: "display:block;margin:12px 0" }, ["Date de la rentrée scolaire : ", rentree]),
        el("p", { class: "note" }, "Tout se modifie plus tard dans l'espace parent (bouton 🔒 Parent)."),
        el("button", { class: "btn btn-principal", onclick: function () { p.langueLecture = langue.value; p.options.francais_ecrit = langue.value === "fr_ecrit"; if (rentree.value) p.rentree = rentree.value; MT.sauver(); premierLancement(3); } }, "Suivant ▶")];
    } else {
      contenu = [el("div", { html: MT.svg.mascotte() }), el("h2", {}, "C'est parti, " + p.prenom + " !"),
        el("p", {}, "Touche ▶ pour jouer. Tout ce que tu touches, je te le dis à voix haute."),
        el("button", { class: "btn btn-jouer", onclick: function () { p.configure = true; MT.sauver(); MT.audio.debloquer(); MT.accueil(); } }, [el("span", { class: "ico" }, "▶"), " C'est parti"])];
    }
    MT.vider(app).appendChild(el("section", { class: "ecran fin" }, contenu));
  }

  /* ---------- Accueil ---------- */
  MT.accueil = function () {
    try { accueil(); }
    catch (e) {
      // filet de sécurité : jamais d'écran blanc
      MT.vider(app).appendChild(el("section", { class: "ecran fin" }, [
        el("h2", {}, "Oups, un problème est survenu."),
        el("p", {}, "Un adulte peut réparer en remettant les réglages à zéro (la progression exportée peut être réimportée ensuite)."),
        el("button", { class: "btn btn-corail", onclick: function () { if (confirm("Remettre l'application à zéro ?")) { try { localStorage.removeItem("montuteur.v1"); } catch (x) { /* rien */ } location.reload(); } } }, "Remettre à zéro")
      ]));
    }
  };
  function accueil() {
    MT.audio.stop();
    MT.epel.periode = null;
    var p = MT.etat.profil;
    if (!p.configure) { premierLancement(1); return; }
    var tuiles = MT.MATIERES.filter(function (m) { return !m.option || p.options[m.option]; }).map(function (m) {
      return el("button", { class: "tuile c-" + m.id, "aria-label": m.titre, onclick: function () { MT.audio.debloquer(); MT.ouvrirMatiere(m.id); } }, [
        m.id === "haiti" ? el("span", { class: "ico", html: "<svg viewBox='0 0 50 30' width='64' height='40' style='border-radius:4px'>" + MT.svg.drapeauHaiti().replace(/^<svg[^>]*>/, "").replace("</svg>", "") + "</svg>" }) : el("span", { class: "ico", "aria-hidden": "true" }, m.icone),
        el("span", {}, m.titre), el("small", { lang: "ht" }, m.kr)
      ]);
    });
    var bulle = el("div", { class: "bulle" }, ["Bonjou " + p.prenom + " !", el("small", {}, "Bonjour " + p.prenom + " ! Touche ▶ pour jouer.")]);
    var masc = el("div", { html: MT.svg.mascotte() });
    var dejaCommence = MT.etat.parcours && MT.etat.parcours.date === MT.dateVersIso(MT.aujourdhui()) && MT.etat.parcours.index > 0 && MT.etat.parcours.index < MT.etat.parcours.liste.length;
    MT.vider(app).appendChild(el("section", { class: "ecran" }, [
      el("div", { class: "accueil-haut" }, [el("h1", { class: "titre-app" }, "Mon tuteur"), el("div", { class: "accueil-droite" }, [MT.minuteur ? MT.minuteur.noeud("accueil") : null, el("div", { class: "etoiles", "aria-label": MT.etat.etoiles + " étoiles" }, "⭐ " + MT.etat.etoiles)])]),
      el("div", { class: "mascotte-zone", onclick: function () { MT.audio.debloquer(); masc.firstChild.classList.add("parle"); MT.audio.dire("Bonjour " + p.prenom + " ! Touche le bouton vert pour jouer.", "fr"); } }, [masc, bulle]),
      el("button", { class: "btn btn-jouer", "aria-label": "On joue", onclick: function () { MT.audio.debloquer(); MT.parcours(); } }, [el("span", { class: "ico" }, "▶"), dejaCommence ? " On continue !" : " On joue !"]),
      el("div", { class: "grille-tuiles" }, tuiles),
      el("div", { class: "bas-accueil" }, [
        el("button", { class: "btn btn-jaune", onclick: function () { MT.audio.debloquer(); MT.collection(); } }, "🎁 Ma collection"),
        el("button", { class: "btn btn-violet", "aria-label": "Mon temps", onclick: function () { MT.audio.debloquer(); MT.ecranTemps(); } }, "⏳ Mon temps"),
        el("button", { class: "btn", "aria-label": "Espace parent", style: "font-size:18px", onclick: function () { MT.porteParent(function () { MT.ecranParent(); }); } }, "🔒 Parent")
      ])
    ]));
    if (MT.audio.pret && !MT.audio.dispo.fr) {
      bulle.appendChild(el("small", {}, "(Pas de voix sur cet appareil : un adulte lit les consignes.)"));
    }
  }

  /* ---------- Écran d'une matière ---------- */
  MT.ouvrirMatiere = function (id) {
    MT.audio.stop();
    var m = MT.MATIERES.filter(function (x) { return x.id === id; })[0];
    var acts = MT.toutesActivites(true).filter(function (a) { return a.matiere === id; });
    var cartesLecons = (MT.leconsDe ? MT.leconsDe(id) : []).map(function (l) {
      return el("button", { class: "activite lecon-carte", "aria-label": l.titre, onclick: function () { MT.audio.dire(l.titre, "fr"); MT.ouvrirLecon(l); } },
        [el("span", { class: "ico", "aria-hidden": "true" }, "💡"), el("span", {}, "Je comprends"), el("small", { class: "note" }, l.titre.replace(/^Comprendre /, "")), MT.etat.leconsVues[l.id] ? el("span", { class: "niv" }, "✔") : null]);
    });
    var grille = el("div", { class: "grille-activites" }, cartesLecons.concat(acts.map(function (a) {
      return el("button", { class: "activite", style: "--coul: var(--c-" + id + ")", "aria-label": a.titre, onclick: function () {
        MT.audio.dire(a.titre, "fr");
        MT.demarrer(a, { onFin: function () { MT.ouvrirMatiere(id); }, onQuitter: function () { MT.ouvrirMatiere(id); } });
      } }, [el("span", { class: "ico", "aria-hidden": "true" }, a.icone), el("span", {}, a.titre), el("small", { lang: "ht", class: "note" }, a.titre_kr || ""), a.ecran ? null : el("span", { class: "niv" }, ["🌱", "🌿", "🌳"][MT.niveauDe(a.id) - 1])]);
    })));
    var titre = m ? m.titre : id;
    if (id === "epelle") {
      var per = MT.epel.periode || MT.cal.periodeCourante();
      titre += per ? " — " + MT.cal.titrePeriode(per).split(" — ")[0] : " — révisions";
    }
    MT.vider(app).appendChild(el("section", { class: "ecran" }, [
      el("div", { class: "entete" }, [el("button", { class: "btn btn-rond", "aria-label": "Retour à l'accueil", onclick: MT.accueil }, "🏠"), el("h2", {}, (m ? m.icone + " " : "") + titre)]),
      acts.length ? grille : el("p", {}, "Pas encore d'activité ici.")
    ]));
    MT.audio.dire(m ? m.titre : "", "fr");
  };

  /* ---------- Parcours du jour : 3 activités choisies automatiquement ---------- */
  function choisirParcours() {
    var p = MT.etat.profil;
    var acts = MT.toutesActivites(true).filter(function (a) { return !a.ecran && a.matiere !== "epelle"; });
    var liste = [];
    var auj = MT.aujourdhui();
    // Autour du 18 mai : l'hymne d'abord
    if (auj.getMonth() === 4 && auj.getDate() >= 11 && auj.getDate() <= 18) liste.push("hy-ecran");
    // Toujours 1 activité d'épellation
    if (p.options.epellation) {
      var courante = MT.cal.periodeCourante();
      var ratt = courante ? MT.cal.periodeARattraper(courante) : null;
      liste.push(ratt ? "ep-melange@" + ratt : (MT.niveauDe("ep-ecoute") === 1 ? "ep-melange" : "ep-ecoute"));
    }
    // Puis des activités d'autres matières : à revoir d'abord, puis jamais faites ou anciennes
    var revoir = {};
    MT.etat.aRevoir.forEach(function (r) { revoir[r.activite] = (revoir[r.activite] || 0) + 1; });
    var score = function (a) {
      var der = MT.etat.derniereActivite[a.id];
      var jours = der ? (auj - MT.isoVersDate(der)) / 86400000 : 30;
      return (revoir[a.id] || 0) * 5 + Math.min(jours, 30) + (a.officiel ? 3 : 0) + Math.random() * 6;
    };
    var tri = acts.slice().sort(function (x, y) { return score(y) - score(x); });
    var matieres = {};
    tri.forEach(function (a) {
      if (liste.length >= 3 + (liste[0] === "hy-ecran" ? 1 : 0)) return;
      if (matieres[a.matiere]) return;
      matieres[a.matiere] = true; liste.push(a.id);
    });
    return liste;
  }

  MT.parcours = function () {
    var iso = MT.dateVersIso(MT.aujourdhui());
    var pc = MT.etat.parcours;
    if (!pc || pc.date !== iso || pc.index >= pc.liste.length) { pc = MT.etat.parcours = { date: iso, liste: choisirParcours(), index: 0 }; MT.sauver(); }
    if (pc.index >= pc.liste.length || !pc.liste.length) { finParcours(); return; }
    var ref = pc.liste[pc.index].split("@");
    var act = MT.activite(ref[0]);
    MT.epel.periode = ref[1] ? +ref[1] : null;
    if (!act) { pc.index++; MT.sauver(); MT.parcours(); return; }
    // la progression est enregistrée dès la fin de l'activité (même si l'enfant ferme l'application ensuite)
    var avance = false;
    function avancer() { if (avance) return; avance = true; pc.index++; MT.sauver(); }
    function suite() { avancer(); MT.epel.periode = null; if (pc.index >= pc.liste.length) finParcours(); else MT.parcours(); }
    MT.demarrer(act, { parcours: true, n: act.matiere === "epelle" ? undefined : 5, surFin: avancer, onFin: suite, onVide: suite, onQuitter: MT.accueil });
  };

  function finParcours() {
    MT.confettis(); MT.audio.sonFete();
    MT.vider(app).appendChild(el("section", { class: "ecran fin" }, [
      el("div", { class: "gros" }, "🏆"), el("h2", {}, "Bravo " + MT.etat.profil.prenom + " !"),
      el("p", { class: "score" }, "Tu as fini ton parcours du jour."),
      el("div", { class: "boutons" }, [
        el("button", { class: "btn btn-principal", onclick: function () { MT.etat.parcours = { date: MT.dateVersIso(MT.aujourdhui()), liste: choisirParcours(), index: 0 }; MT.sauver(); MT.parcours(); } }, "▶ Encore 3 jeux"),
        el("button", { class: "btn btn-violet", onclick: MT.accueil }, "🏠 Accueil")
      ])
    ]));
    MT.audio.dire("Bravo ! Tu as fini ton parcours du jour.", "fr");
  }

  /* ---------- Ma collection ---------- */
  MT.collection = function () {
    var g = el("div", { class: "collection" }, AUTOCOLLANTS.map(function (a, i) {
      var a_ = MT.etat.autocollants.indexOf(a.id) >= 0;
      return el("button", { class: "autocollant" + (a_ ? "" : " verrou"), "aria-label": a_ ? a.nom : "Autocollant à gagner", onclick: function () { MT.audio.dire(a_ ? a.nom : "Encore " + ((i + 1) * ETOILES_PAR_AUTOCOLLANT - MT.etat.etoiles) + " étoiles pour le gagner !", "fr"); } },
        [a.emoji, el("small", {}, a_ ? a.nom : "⭐ " + ((i + 1) * ETOILES_PAR_AUTOCOLLANT))]);
    }));
    var album = null;
    if (MT.etat.profil.options.drapeaux && (MT_DATA.drapeaux || []).length) {
      album = el("div", { class: "collection" }, MT_DATA.drapeaux.map(function (d) {
        var n = MT.etat.drapeaux[d.id] || 0, ok = n >= 3;
        return el("button", { class: "autocollant" + (ok ? "" : " verrou"), "aria-label": ok ? d.fr : "Drapeau à découvrir", onclick: function () { if (ok) MT.audio.dire(d.fr, "fr").then(function () { if (MT.etat.profil.nomsDrapeauxEn) MT.audio.dire(d.en, "en"); }); else MT.audio.dire("Trouve ce drapeau 3 fois pour le gagner !", "fr"); } },
          [el("span", { html: d.svg }), el("small", {}, ok ? d.fr : n + " / 3")]);
      }));
    }
    MT.vider(app).appendChild(el("section", { class: "ecran" }, [
      el("div", { class: "entete" }, [el("button", { class: "btn btn-rond", "aria-label": "Retour", onclick: MT.accueil }, "🏠"), el("h2", {}, "🎁 Ma collection — ⭐ " + MT.etat.etoiles)]),
      g,
      album ? el("h2", { style: "margin:22px 0 12px" }, "🌎 Mon album des drapeaux") : null,
      album
    ]));
  };

  /* ---------- Démarrage ---------- */
  function demarrer() {
    app = MT.$("#app");
    MT.charger();
    // le premier toucher, n'importe où, débloque le son
    function deb() { MT.audio.debloquer(); document.removeEventListener("touchstart", deb); document.removeEventListener("mousedown", deb); document.removeEventListener("keydown", deb); }
    document.addEventListener("touchstart", deb); document.addEventListener("mousedown", deb); document.addEventListener("keydown", deb);
    // pause : une tablette laissée en veille ne compte pas comme du temps de jeu
    var cache = 0;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cache = Date.now();
      else if (cache && Date.now() - cache > 5 * 60000) debutSeance = Date.now();
    });
    MT.accueil();
    MT.audio.init();
    if (MT.voix) MT.voix.initialiser();
    // Service worker : uniquement en http(s), jamais en file://
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("service-worker.js").catch(function () { /* l'app marche sans */ });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})();
