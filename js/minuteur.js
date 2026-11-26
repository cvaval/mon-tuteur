/* Mon tuteur — minuteur visuel de l'enfant : un disque coloré qui se vide doucement.
 *
 * - Jamais de chiffres, de tic-tac ni d'alarme pour l'enfant ; le disque se vide, c'est tout.
 * - La question en cours n'est JAMAIS coupée : on s'arrête entre deux questions.
 * - Le temps ne compte que pendant les activités (pas à l'accueil, ni écran éteint).
 * - Deux façons de compter (réglage parent) :
 *     "seance"   : un temps total pour toutes les activités (profil.dureeSeance) ;
 *     "activite" : un temps pour chaque activité (profil.minuteur.minutesActivite).
 */
(function () {
  "use strict";
  var el = MT.el;
  var M = MT.minuteur = {};
  var NS = "http://www.w3.org/2000/svg";
  var activiteS = 0;          // secondes passées dans l'activité en cours
  var dernierTic = 0, depuisSauvegarde = 0;
  var annonceFaite = false, annonceEnAttente = false, pauseMontree = false;

  function P() { return MT.etat.profil.minuteur; }
  function E() { return MT.etat.minuteur; }
  function jour() { return MT.dateVersIso(MT.aujourdhui()); }

  M.actif = function () { return !!(MT.etat && P() && P().actif); };
  M.mode = function () { return P().mode === "activite" ? "activite" : "seance"; };

  function totalS() {
    return M.mode() === "activite" ? P().minutesActivite * 60 : MT.etat.profil.dureeSeance * 60 + E().bonusS;
  }
  /* Après un vrai repos (réglage parent) ou un nouveau jour, une nouvelle séance commence toute seule */
  function rafraichir() {
    var e = E(), repos = P().repos; // minutes ; 0 = jusqu'à demain
    // seulement vers l'avant : reculer l'heure de l'iPad ne redonne pas de temps
    var nouveauJour = !e.jour || jour() > e.jour;
    var reposFait = repos > 0 && e.dernierA > 0 && Date.now() - e.dernierA >= repos * 60000;
    if (nouveauJour || reposFait) {
      e.jour = jour(); e.utiliseS = 0; e.bonusS = 0; e.dernierA = 0;
      annonceFaite = false; annonceEnAttente = false; pauseMontree = false;
    }
  }
  function utiliseS() { if (M.mode() === "activite") return activiteS; rafraichir(); return E().utiliseS; }

  M.totalS = function () { return totalS(); };
  M.resteS = function () { var u = utiliseS(); return Math.max(0, totalS() - u); }; // utiliseS() d'abord : il peut lancer une nouvelle séance
  M.fraction = function () { var t = totalS(); return t > 0 ? Math.max(0, Math.min(1, M.resteS() / t)) : 0; };
  /* Le temps de l'activité (ou de la séance) est-il écoulé ? */
  M.ecoule = function () { return M.actif() && M.resteS() <= 0; };
  /* La séance entière est-elle finie ? (en mode « activité », on peut toujours relancer un jeu) */
  M.seanceFinie = function () { return M.actif() && M.mode() === "seance" && M.resteS() <= 0; };

  M.nouvelleSeance = function () {
    var e = E(); e.jour = jour(); e.utiliseS = 0; e.bonusS = 0; e.dernierA = 0;
    activiteS = 0; annonceFaite = false; annonceEnAttente = false; pauseMontree = false; MT.sauver(); peindre();
  };
  M.ajouterMinutes = function (min) {
    rafraichir();
    var e = E();
    if (e.utiliseS > totalS()) e.utiliseS = totalS(); // le dépassement de la dernière question n'est pas retenu
    e.bonusS += min * 60; annonceFaite = false; annonceEnAttente = false; pauseMontree = false; MT.sauver(); peindre();
  };
  M.debuterActivite = function () {
    activiteS = 0;
    if (M.actif() && M.mode() === "activite") { annonceFaite = false; annonceEnAttente = false; pauseMontree = false; }
    peindre();
  };

  /* ---------- Le temps ne compte que dans une activité visible ---------- */
  function ecranActif() {
    if (document.hidden || document.querySelector(".modale-fond")) return null; // « Tu veux t'arrêter ? » ouvert : pause
    var app = MT.$("#app");
    return app ? app.querySelector(".exercice, .ecran-carte, .ecran-hymne, .ecran-temps-jeu") : null;
  }
  M.tic = function (secondes) { // secondes : utile aux tests
    var maintenant = Date.now();
    var dt = secondes !== undefined ? secondes : (dernierTic ? Math.min(2, (maintenant - dernierTic) / 1000) : 0);
    dernierTic = maintenant;
    if (!M.actif()) return;
    var ecran = ecranActif();
    if (ecran && dt > 0) {
      if (M.mode() === "seance") {
        rafraichir();
        var e = E(); e.utiliseS += dt; e.dernierA = maintenant;
        depuisSauvegarde += dt;
        if (depuisSauvegarde >= 10) { depuisSauvegarde = 0; MT.sauver(); }
      }
      if (!ecran.classList.contains("lecon") && !ecran.classList.contains("ecran-temps-jeu")) activiteS += dt;
      if (!annonceFaite && M.fraction() > 0 && M.fraction() <= 0.2) { annonceFaite = true; annonceEnAttente = true; }
      // carte et hymne n'ont pas de « question suivante » : on propose la pause dès que le disque est vide
      if (M.seanceFinie() && !pauseMontree && !ecran.classList.contains("exercice")) {
        pauseMontree = true;
        MT.modale("C'est l'heure de la pause ! 🌴", [{ texte: "👍 D'accord", classe: "btn-principal", action: M.ecranPause }]);
      } else if (M.mode() === "activite" && M.ecoule() && !pauseMontree && !ecran.classList.contains("exercice")) {
        pauseMontree = true; // carte ou hymne en mode « chaque activité »
        MT.audio.arreterFichier();
        MT.modale("Le temps de cette activité est fini ! ⏳", [{ texte: "👍 D'accord", classe: "btn-principal", action: MT.accueil }]);
        MT.audio.dire("Le temps de cette activité est fini.", "fr");
      }
    }
    peindre();
  };
  /* Petit mot dit entre deux questions (jamais par-dessus une consigne) */
  M.annonce = function () {
    if (!annonceEnAttente) return "";
    annonceEnAttente = false;
    return "Il te reste un petit peu de temps.";
  };

  /* ---------- Le disque ---------- */
  function phrase() {
    var f = M.fraction();
    return f <= 0 ? "Le temps est fini." : f <= 0.2 ? "Il te reste un petit peu de temps." : f <= 0.55 ? "Il te reste à peu près la moitié du temps." : "Il te reste beaucoup de temps.";
  }
  function couleur(f) { return f <= 0.2 ? "#d9480f" : f <= 0.5 ? "#b07800" : "#157f44"; } // contraste ≥ 3:1 sur blanc

  /* Renvoie le disque (ou null s'il est désactivé). ou : "exercice" | "ecran" | "accueil" */
  M.noeud = function (ou) {
    if (!M.actif()) return null;
    if (M.mode() === "activite" && (ou === "accueil" || ou === "lecon")) return null; // pas de temps propre à afficher
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("aria-hidden", "true");
    function cercle(attrs) { var c = document.createElementNS(NS, "circle"); Object.keys(attrs).forEach(function (k) { c.setAttribute(k, attrs[k]); }); svg.appendChild(c); return c; }
    cercle({ cx: 50, cy: 50, r: 47, fill: "#ffffff", stroke: "#4b2a9c", "stroke-width": 5 });
    // secteur plein : un trait très épais sur un petit cercle (longueur ramenée à 100)
    var part = cercle({ cx: 50, cy: 50, r: 20.5, fill: "none", "stroke-width": 41, transform: "rotate(-90 50 50) scale(1 -1) translate(0 -100)", "class": "minuteur-part" });
    part.setAttribute("data-c", String(2 * Math.PI * 20.5));
    cercle({ cx: 50, cy: 50, r: 6, fill: "#4b2a9c" });
    // à l'accueil, toucher le disque ouvre le grand minuteur ; pendant un exercice, la voix dit le temps qui reste
    var b = el("button", { class: "minuteur minuteur-" + ou, type: "button", onclick: function () {
      MT.audio.debloquer(); MT.audio.sonToucher();
      if (ou === "accueil" && MT.ecranTemps) MT.ecranTemps("jeu"); else MT.audio.dire(phrase(), "fr");
    } });
    b.appendChild(svg);
    peindreUn(b);
    return b;
  };
  function peindreUn(b) {
    var f = M.fraction(), part = b.querySelector(".minuteur-part"), c = +part.getAttribute("data-c");
    part.setAttribute("stroke", couleur(f));
    part.setAttribute("stroke-dasharray", (c * f).toFixed(2) + " " + c.toFixed(2));
    part.style.visibility = f > 0 ? "visible" : "hidden"; // certains navigateurs dessinent un point pour un tiret de longueur nulle
    var texte = "Minuteur. " + phrase();
    if (b.getAttribute("aria-label") !== texte) b.setAttribute("aria-label", texte);
  }
  function peindre() { if (M.actif()) Array.prototype.forEach.call(document.querySelectorAll(".minuteur"), peindreUn); }

  /* ---------- Écran de pause ---------- */
  M.ecranPause = function () {
    MT.audio.stop(); MT.audio.arreterFichier();
    Array.prototype.forEach.call(document.querySelectorAll(".main-demo, .modale-fond"), function (n) { n.remove(); });
    var attendre = P().fin !== "proposer";
    var boutons = el("div", { class: "boutons" }, [
      attendre ? null : el("button", { class: "btn btn-principal", onclick: function () { M.nouvelleSeance(); MT.accueil(); } }, "▶ Continuer"),
      el("button", { class: "btn btn-violet", onclick: MT.accueil }, "🏠 Accueil"),
      el("button", { class: "btn", onclick: function () { MT.porteParent(M.choixAdulte); } }, "🔒 Un adulte : encore du temps")
    ]);
    MT.vider(MT.$("#app")).appendChild(el("section", { class: "ecran fin ecran-pause" }, [
      el("div", { class: "gros", "aria-hidden": "true" }, "🌴"),
      el("h2", {}, "C'est l'heure de la pause !"),
      el("p", { class: "score" }, ["Tu as bien travaillé. Va jouer, bouger ou boire de l'eau.", el("br"), el("small", { lang: "ht" }, "Ou travay byen. Pran yon ti repo.")]),
      boutons
    ]));
    MT.audio.dire("C'est l'heure de la pause ! Tu as bien travaillé.", "fr");
  };
  M.choixAdulte = function () {
    MT.modale("Donner encore du temps ?", [
      { texte: "+ 5 min", classe: "btn-principal", action: function () { M.ajouterMinutes(5); MT.accueil(); } },
      { texte: "+ 10 min", classe: "btn-principal", action: function () { M.ajouterMinutes(10); MT.accueil(); } },
      { texte: "Nouvelle séance", classe: "btn-violet", action: function () { M.nouvelleSeance(); MT.accueil(); } },
      { texte: "Non", action: M.ecranPause }
    ]);
  };

  setInterval(function () { if (MT.etat) M.tic(); }, 1000);
  document.addEventListener("visibilitychange", function () { dernierTic = 0; if (document.hidden && MT.etat && M.actif()) MT.sauver(); });
})();
