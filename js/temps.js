/* Mon tuteur — onglet « ⏳ Mon temps » : un grand minuteur en gros chiffres, avec un décompte dit à voix haute.
 *
 *  - « Mon temps de jeu » : le temps qui reste dans la séance accordée par l'adulte (minuteur de js/minuteur.js).
 *     Il continue de s'écouler pendant que l'enfant regarde cet écran : c'est son temps.
 *  - « Minuteur libre » : un minuteur de cuisine (1 à 20 minutes) pour apprendre à sentir le temps qui passe.
 *  La voix dit le temps qui reste à chaque minute, à 30 secondes, puis compte 10, 9, 8… jusqu'à 0.
 */
(function () {
  "use strict";
  var el = MT.el;
  var NS = "http://www.w3.org/2000/svg";

  /* Minuteur libre (en mémoire : il continue si l'on change d'onglet) */
  var libre = { totalS: 300, finA: 0, resteS: 300, enMarche: false };
  var intervalle = null, dernierDit = null;

  function resteLibre() { return libre.enMarche ? Math.max(0, (libre.finA - Date.now()) / 1000) : libre.resteS; }

  /* « 4:05 » */
  MT.formatTemps = function (s) {
    s = Math.max(0, Math.ceil(s));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  };
  /* « Il te reste 4 minutes et 5 secondes » */
  MT.phraseTemps = function (s) {
    s = Math.max(0, Math.ceil(s));
    if (s === 0) return "Le temps est fini.";
    var m = Math.floor(s / 60), r = s % 60, morceaux = [];
    if (m) morceaux.push(m + (m > 1 ? " minutes" : " minute"));
    if (r) morceaux.push(r + (r > 1 ? " secondes" : " seconde"));
    return "Il te reste " + morceaux.join(" et ") + ".";
  };
  /* Ce que la voix dit automatiquement en passant à s secondes (ou null) */
  MT.annonceDecompte = function (s, totalS) {
    s = Math.ceil(s);
    if (s <= 0) return null;
    if (s <= 10) return String(s);                       // 10, 9, 8…
    if (s === 30 && totalS > 45) return "Il te reste 30 secondes.";
    if (s % 60 === 0 && s < totalS) { var m = s / 60; return "Il te reste " + m + (m > 1 ? " minutes." : " minute."); }
    return null;
  };

  function voixActive() { var mn = MT.etat.profil.minuteur; return mn.voixDecompte !== false; }

  function anneau() {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 200 200"); svg.setAttribute("class", "temps-anneau"); svg.setAttribute("aria-hidden", "true");
    var fond = document.createElementNS(NS, "circle");
    fond.setAttribute("cx", 100); fond.setAttribute("cy", 100); fond.setAttribute("r", 86); fond.setAttribute("fill", "none"); fond.setAttribute("stroke", "#ebe5fb"); fond.setAttribute("stroke-width", 22);
    var arc = document.createElementNS(NS, "circle");
    arc.setAttribute("cx", 100); arc.setAttribute("cy", 100); arc.setAttribute("r", 86); arc.setAttribute("fill", "none"); arc.setAttribute("stroke-width", 22);
    arc.setAttribute("stroke-linecap", "round"); arc.setAttribute("transform", "rotate(-90 100 100)"); arc.setAttribute("class", "temps-arc");
    svg.appendChild(fond); svg.appendChild(arc);
    return svg;
  }
  function couleur(f) { return f <= 0.2 ? "#d9480f" : f <= 0.5 ? "#b07800" : "#157f44"; } // ≥ 3:1 sur le fond crème

  MT.ecranTemps = function (onglet) {
    MT.audio.stop();
    var app = MT.$("#app");
    var M = MT.minuteur;
    var jeuDispo = M && M.actif() && M.mode() === "seance";
    if (!onglet) onglet = jeuDispo ? "jeu" : "libre";
    if (onglet === "jeu" && !jeuDispo) onglet = "libre";
    clearInterval(intervalle); dernierDit = null;
    var majBoutons = function () {};

    var chiffres = el("div", { class: "temps-chiffres", role: "timer", "aria-live": "off" }, "0:00");
    var ring = anneau();
    var etat = el("p", { class: "temps-etat" }, "");
    var boutons = el("div", { class: "temps-boutons" });
    var btnVoix = el("button", { class: "btn btn-rond", "aria-label": "Voix du décompte", onclick: function () {
      MT.etat.profil.minuteur.voixDecompte = !voixActive(); MT.sauver(); majVoix();
      MT.audio.dire(voixActive() ? "Je te dis le temps qui reste." : "Je me tais.", "fr");
    } });
    function majVoix() { btnVoix.textContent = voixActive() ? "🔔" : "🔕"; btnVoix.setAttribute("aria-pressed", voixActive() ? "true" : "false"); }
    majVoix();

    var segments = el("div", { class: "onglets temps-onglets", role: "tablist" }, [
      jeuDispo ? el("button", { class: "btn" + (onglet === "jeu" ? " actif" : ""), role: "tab", "aria-selected": onglet === "jeu" ? "true" : "false", onclick: function () { MT.ecranTemps("jeu"); } }, "🎮 Mon temps de jeu") : null,
      el("button", { class: "btn" + (onglet === "libre" ? " actif" : ""), role: "tab", "aria-selected": onglet === "libre" ? "true" : "false", onclick: function () { MT.ecranTemps("libre"); } }, "⏱️ Minuteur libre")
    ]);

    var cadran = el("button", { class: "temps-cadran", "aria-label": "Dire le temps qui reste", onclick: function () { MT.audio.debloquer(); MT.audio.dire(MT.phraseTemps(reste()), "fr"); } }, [ring, chiffres]);

    MT.vider(app).appendChild(el("section", { class: "ecran ecran-temps" + (onglet === "jeu" ? " ecran-temps-jeu" : "") }, [
      el("div", { class: "barre-haut" }, [
        el("button", { class: "btn btn-rond", "aria-label": "Retour à l'accueil", onclick: function () { clearInterval(intervalle); MT.audio.stop(); MT.accueil(); } }, "🏠"),
        el("h2", { class: "titre-carte" }, "⏳ Mon temps"),
        btnVoix
      ]),
      segments, cadran, etat, boutons
    ]));

    function reste() { return onglet === "jeu" ? M.resteS() : resteLibre(); }
    function total() { return onglet === "jeu" ? M.totalS() : libre.totalS; }

    /* ---------- Boutons ---------- */
    if (onglet === "jeu") {
      boutons.appendChild(el("button", { class: "btn btn-principal temps-gros", onclick: function () { clearInterval(intervalle); MT.audio.debloquer(); MT.parcours(); } }, "▶ Je joue"));
    } else {
      var presets = el("div", { class: "temps-presets", role: "group", "aria-label": "Durée" }, [1, 2, 3, 5, 10, 15, 20].map(function (m) {
        return el("button", { class: "btn" + (libre.totalS === m * 60 ? " actif" : ""), "aria-label": m + (m > 1 ? " minutes" : " minute"), onclick: function () {
          libre = { totalS: m * 60, resteS: m * 60, finA: 0, enMarche: false }; dernierDit = null;
          MT.audio.sonToucher(); MT.audio.dire(m + (m > 1 ? " minutes" : " minute"), "fr"); MT.ecranTemps("libre");
        } }, m + " min");
      }));
      var btnGo = el("button", { class: "btn btn-principal temps-gros", onclick: function () {
        MT.audio.debloquer();
        if (libre.enMarche) { libre.resteS = resteLibre(); libre.enMarche = false; MT.audio.dire("Pause.", "fr"); }
        else {
          if (resteLibre() <= 0) libre.resteS = libre.totalS;
          libre.finA = Date.now() + libre.resteS * 1000; libre.enMarche = true; dernierDit = Math.ceil(libre.resteS);
          MT.audio.dire("C'est parti ! " + MT.phraseTemps(libre.resteS), "fr");
        }
        majBoutons();
      } });
      var btnZero = el("button", { class: "btn temps-gros", onclick: function () { libre.enMarche = false; libre.resteS = libre.totalS; dernierDit = null; MT.audio.sonToucher(); majBoutons(); peindre(); } }, "↺ Recommencer");
      majBoutons = function () { btnGo.textContent = libre.enMarche ? "⏸ Pause" : (resteLibre() < libre.totalS && resteLibre() > 0 ? "▶ Reprendre" : "▶ Démarrer"); };
      majBoutons();
      boutons.appendChild(presets);
      boutons.appendChild(el("div", { class: "temps-actions" }, [btnGo, btnZero]));
    }

    /* ---------- Affichage + voix, 4 fois par seconde ---------- */
    function peindre() {
      var s = reste(), t = Math.max(1, total()), f = Math.max(0, Math.min(1, s / t));
      var txt = MT.formatTemps(s);
      if (chiffres.textContent !== txt) chiffres.textContent = txt;
      chiffres.style.color = couleur(f);
      var arc = ring.querySelector(".temps-arc"), c = 2 * Math.PI * 86;
      arc.setAttribute("stroke", couleur(f));
      arc.setAttribute("stroke-dasharray", (c * f).toFixed(1) + " " + c.toFixed(1));
      arc.style.visibility = f > 0 ? "visible" : "hidden";
      chiffres.setAttribute("aria-label", MT.phraseTemps(s));
      if (onglet === "jeu") {
        etat.textContent = M.seanceFinie() ? "🌴 Le temps de jeu est fini." : "Le temps passe quand tu joues… et aussi quand tu regardes cet écran.";
      } else {
        etat.textContent = s <= 0 ? "🎉 C'est fini !" : libre.enMarche ? "Le temps passe…" : "Choisis un temps, puis touche ▶.";
      }
      // la voix : une seule fois par seconde franchie
      var sec = Math.ceil(s);
      var enCours = onglet === "jeu" ? !M.seanceFinie() : libre.enMarche;
      if (enCours && dernierDit !== null && sec < dernierDit) {
        var mot = null;
        for (var k = dernierDit - 1; k >= sec && !mot; k--) mot = MT.annonceDecompte(k, t);
        if (mot && voixActive()) MT.audio.dire(mot, "fr");
      }
      if (onglet === "libre" && libre.enMarche && s <= 0) {
        libre.enMarche = false; libre.resteS = 0;
        MT.audio.sonFete(); MT.vibrer(200);
        if (voixActive()) MT.audio.dire("Zéro ! C'est fini !", "fr");
        majBoutons();
      }
      dernierDit = sec;
    }
    peindre();
    dernierDit = Math.ceil(reste());
    intervalle = setInterval(function () {
      if (!document.body.contains(chiffres)) { clearInterval(intervalle); return; }
      peindre();
    }, 250);
    setTimeout(function () { MT.audio.dire((onglet === "jeu" ? "Mon temps de jeu. " : "Le minuteur. ") + MT.phraseTemps(reste()), "fr"); }, 250);
  };
})();
