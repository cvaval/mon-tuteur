/* Mon tuteur — petits outils partagés */
window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };
window.MT = window.MT || {};

/* Petits compléments pour les navigateurs anciens (Android 5, anciens iPad) */
if (typeof Object.assign !== "function") {
  Object.assign = function (cible) {
    for (var i = 1; i < arguments.length; i++) { var s = arguments[i]; if (s) for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) cible[k] = s[k]; }
    return cible;
  };
}
if (window.Element && !Element.prototype.remove) Element.prototype.remove = function () { if (this.parentNode) this.parentNode.removeChild(this); };

(function () {
  "use strict";

  MT.$ = function (sel, racine) { return (racine || document).querySelector(sel); };

  /* Création d'élément : el("div", {class: "x", onclick: fn}, [enfants | "texte"]) */
  MT.el = function (tag, attrs, enfants) {
    var n = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "text") n.textContent = v;
      else if (k.indexOf("on") === 0 && typeof v === "function") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (Array.isArray(enfants) ? enfants : (enfants === undefined || enfants === null ? [] : [enfants])).forEach(function (e) {
      if (e === null || e === undefined || e === false) return;
      n.appendChild(typeof e === "string" || typeof e === "number" ? document.createTextNode(String(e)) : e);
    });
    return n;
  };

  MT.vider = function (n) { while (n.firstChild) n.removeChild(n.firstChild); return n; };

  MT.alea = function (min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; };
  MT.melanger = function (t) {
    var a = t.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  };
  MT.unParmi = function (t) { return t[Math.floor(Math.random() * t.length)]; };
  MT.prendre = function (t, n, sauf) {
    return MT.melanger(t.filter(function (x) { return !sauf || sauf.indexOf(x) < 0; })).slice(0, n);
  };

  /* Normalise un mot : minuscules, sans espaces autour */
  MT.norm = function (s) { return String(s || "").trim().toLowerCase(); };

  /* Dates en heure locale, à midi (évite les décalages liés au changement d'heure) */
  MT.dateLocale = function (y, m, d) { return new Date(y, m, d, 12, 0, 0, 0); };
  MT.isoVersDate = function (iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return null;
    return MT.dateLocale(+p[0], +p[1] - 1, +p[2]);
  };
  MT.dateVersIso = function (d) {
    function z(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  };
  MT.aujourdhui = function () { var n = new Date(); return MT.dateLocale(n.getFullYear(), n.getMonth(), n.getDate()); };
  MT.ajouterJours = function (d, n) { return MT.dateLocale(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  MT.lundiDe = function (d) { var j = (d.getDay() + 6) % 7; return MT.ajouterJours(d, -j); };
  MT.JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  MT.MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  MT.dateLongue = function (d) { return MT.JOURS[(d.getDay() + 6) % 7] + " " + d.getDate() + " " + MT.MOIS[d.getMonth()] + " " + d.getFullYear(); };

  MT.vibrer = function (ms) {
    try { if (MT.etat && MT.etat.profil.vibrations && navigator.vibrate) navigator.vibrate(ms || 20); } catch (e) { /* rien */ }
  };

  MT.attendre = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  MT.echapper = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
})();
