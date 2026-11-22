/* Mon tuteur — voix (synthèse vocale), petits sons, fichiers audio */
(function () {
  "use strict";
  var synth = window.speechSynthesis || null;
  var voix = { fr: null, en: null };
  var ctx = null;
  var debloque = false;
  var enCours = null; // fichier audio en cours (hymne…)

  var A = MT.audio = {
    dispo: { fr: false, en: false },
    pret: false
  };

  function choisirVoix() {
    if (!synth) return;
    var liste = [];
    try { liste = synth.getVoices() || []; } catch (e) { liste = []; }
    function meilleure(prefixe, preferees) {
      var cand = liste.filter(function (v) { return v.lang && v.lang.toLowerCase().replace("_", "-").indexOf(prefixe) === 0; });
      if (!cand.length) return null;
      // préférer les voix locales (hors ligne), puis les langues préférées
      // préférer les voix de bonne qualité, claires pour un enfant
      var BONNES = /(premium|enhanced|amélie|amelie|audrey|aurélie|aurelie|marie|thomas|google français|denise|julie|hortense)/i;
      cand.sort(function (a, b) {
        var sa = (a.localService ? 0 : 10) + (preferees.indexOf(a.lang.replace("_", "-")) >= 0 ? 0 : 1) + (BONNES.test(a.name) ? 0 : 2);
        var sb = (b.localService ? 0 : 10) + (preferees.indexOf(b.lang.replace("_", "-")) >= 0 ? 0 : 1) + (BONNES.test(b.name) ? 0 : 2);
        return sa - sb;
      });
      return cand[0];
    }
    A.listeFr = liste.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf("fr") === 0; });
    voix.fr = meilleure("fr", ["fr-FR", "fr-CA"]);
    var choisie = MT.etat && MT.etat.profil.voixFr;
    if (choisie) A.listeFr.forEach(function (v) { if (v.name === choisie) voix.fr = v; });
    voix.en = meilleure("en", ["en-US", "en-GB"]);
    A.dispo.fr = !!voix.fr;
    A.dispo.en = !!voix.en;
    A.pret = true;
    document.documentElement.classList.toggle("sans-voix", !A.dispo.fr);
  }

  A.init = function () {
    if (!synth) { A.pret = true; document.documentElement.classList.add("sans-voix"); return Promise.resolve(); }
    choisirVoix();
    if (A.dispo.fr) return Promise.resolve();
    return new Promise(function (res) {
      var fini = false;
      function ok() { if (fini) return; fini = true; choisirVoix(); res(); }
      try { synth.addEventListener("voiceschanged", ok); } catch (e) { synth.onvoiceschanged = ok; }
      setTimeout(ok, 1500);
    });
  };

  /* À appeler au premier toucher : débloque le son sur mobile */
  A.debloquer = function () {
    if (debloque) return;
    debloque = true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) { ctx = new AC(); if (ctx.state === "suspended") ctx.resume(); }
    } catch (e) { ctx = null; }
    try { if (synth) { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } } catch (e) { /* rien */ }
  };

  A.choisirVoix = choisirVoix;
  A.voixFr = function () { return voix.fr; };
  A.listeFr = [];

  /* Vitesse de la voix (réglage parent). 0.7 = lente et bien articulée (par défaut). */
  function vitesse() { var v = MT.etat && MT.etat.profil.vitesseVoix; return v > 0 ? v : 0.7; }

  A.stop = function () { try { if (synth) synth.cancel(); } catch (e) { /* rien */ } };

  /* Dit un texte. lang : "fr" | "en" | "kr". Le créole n'est JAMAIS lu par une voix française. */
  A.dire = function (texte, lang) {
    lang = lang || "fr";
    if (!texte || lang === "kr" || !synth || !debloque) return Promise.resolve(false);
    var v = voix[lang];
    if (!v) return Promise.resolve(false);
    A.stop();
    if (enCours) { try { enCours.pause(); } catch (e) { /* rien */ } }
    return new Promise(function (res) {
      var u;
      try { u = new SpeechSynthesisUtterance(String(texte)); } catch (e) { res(false); return; }
      var r = vitesse();
      u.voice = v; u.lang = v.lang; u.rate = r; u.pitch = 1.0;
      var fini = false;
      function fin() { if (!fini) { fini = true; res(true); } }
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, (1200 + String(texte).length * 120) / r); // garde-fou si onend ne vient pas
      try { synth.speak(u); } catch (e) { fin(); }
    });
  };

  /* Joue un fichier audio local (ex. audio/kreyol/byen-fe.mp3). Résout false s'il n'existe pas. */
  A.fichier = function (chemin) {
    return new Promise(function (res) {
      try {
        if (enCours) { enCours.pause(); }
        A.stop();
        var au = new Audio(chemin);
        enCours = au;
        au.onended = function () { res(true); };
        au.onerror = function () { res(false); };
        var p = au.play();
        if (p && p.catch) p.catch(function () { res(false); });
      } catch (e) { res(false); }
    });
  };
  A.arreterFichier = function () { try { if (enCours) enCours.pause(); } catch (e) { /* rien */ } };

  /* Petits sons générés (aucun fichier nécessaire) */
  function bip(freqs, duree, type, vol) {
    if (!ctx || !MT.etat || !MT.etat.profil.sons) return;
    try {
      var t = ctx.currentTime;
      freqs.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * duree);
        g.gain.exponentialRampToValueAtTime(vol || 0.15, t + i * duree + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (i + 1) * duree);
        o.connect(g); g.connect(ctx.destination);
        o.start(t + i * duree); o.stop(t + (i + 1) * duree + 0.02);
      });
    } catch (e) { /* rien */ }
  }
  A.sonToucher = function () { bip([660], 0.06, "sine", 0.06); };
  A.sonJuste = function () { bip([523, 659, 784], 0.11, "triangle", 0.16); };
  A.sonEncore = function () { bip([392, 349], 0.12, "sine", 0.07); }; // doux, jamais agressif
  A.sonFete = function () { bip([523, 659, 784, 1047], 0.13, "triangle", 0.16); };

  /* Nom d'une lettre (on ne donne jamais une lettre seule à la synthèse) */
  A.nomLettre = function (l) {
    var table = (MT_DATA.epellation && MT_DATA.epellation.noms_lettres) || {};
    return table[l] || table[MT.norm(l)] || l;
  };
})();
