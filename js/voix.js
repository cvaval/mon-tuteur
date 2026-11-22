/* Mon tuteur — reconnaissance vocale HORS LIGNE (Vosk, optionnelle)
 *
 * - Utilise vosk-browser déposé dans vendor/vosk/vosk.js et les modèles dans models/ (voir README).
 * - Ne fonctionne qu'en contexte sécurisé (https ou localhost) : micro + Web Workers.
 * - La reconnaissance du navigateur (SpeechRecognition) n'est JAMAIS utilisée : elle envoie la voix sur Internet.
 * - L'audio est analysé en mémoire puis oublié : rien n'est enregistré.
 * NB : ce module n'a pas pu être testé avec un vrai micro lors de la création ; à vérifier sur la tablette.
 */
(function () {
  "use strict";
  var MODELES = { fr: "models/vosk-model-small-fr.tar.gz", en: "models/vosk-model-small-en-us.tar.gz" };
  var V = MT.voix = { etat: { fr: "non installé", en: "non installé" }, modeles: {}, flux: null };

  V.contexteOk = function () { return !!window.isSecureContext && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && location.protocol !== "file:"; };

  V.utilisable = function (lang) {
    var p = MT.etat && MT.etat.profil;
    return !!(p && p.voix.actif && p.voix.langues.indexOf(lang) >= 0 && V.modeles[lang] && V.contexteOk());
  };

  function chargerScript(src) {
    return new Promise(function (res, rej) {
      if (window.Vosk) { res(); return; }
      var s = document.createElement("script");
      s.src = src; s.onload = function () { window.Vosk ? res() : rej(new Error("vosk-browser introuvable")); };
      s.onerror = function () { rej(new Error("Fichier " + src + " absent")); };
      document.head.appendChild(s);
    });
  }

  /* Charge (une seule fois par séance) le modèle d'une langue */
  V.charger = function (lang, progression) {
    if (!V.contexteOk()) { V.etat[lang] = "indisponible ici"; return Promise.reject(new Error("Disponible quand l'application est installée (https).")); }
    if (V.modeles[lang]) return Promise.resolve(V.modeles[lang]);
    V.etat[lang] = "en cours";
    if (progression) progression("Je prépare mes oreilles…");
    return chargerScript("vendor/vosk/vosk.js").then(function () {
      return window.Vosk.createModel(new URL(MODELES[lang], location.href).href);
    }).then(function (modele) {
      V.modeles[lang] = modele; V.etat[lang] = "prêt";
      return modele;
    }).catch(function (e) { V.etat[lang] = "erreur : " + e.message; throw e; });
  };

  /* Charge au démarrage les modèles activés par le parent (en arrière-plan) */
  V.initialiser = function () {
    var p = MT.etat.profil;
    if (!p.voix.actif || !V.contexteOk()) return;
    p.voix.langues.forEach(function (l) { V.charger(l).catch(function () { /* l'option reste sans effet */ }); });
  };

  V.demanderMicro = function () {
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 }, video: false })
      .then(function (flux) { flux.getTracks().forEach(function (t) { t.stop(); }); return true; });
  };

  /* Liste fermée envoyée au moteur : mots en minuscules, sans tirets, sans doublon, + "[unk]" */
  V.grammaire = function (mots) {
    var g = [];
    (mots || []).forEach(function (m) { m = MT.norm(m).replace(/-/g, " "); if (m && g.indexOf(m) < 0) g.push(m); });
    g.push("[unk]");
    return g;
  };

  /* Écoute une réponse parmi une LISTE FERMÉE de mots. Résout le texte reconnu, ou "" si rien de clair.
     Écoute 6 s au plus, s'arrête après ~1,2 s de silence une fois que l'enfant a parlé. */
  V.ecouter = function (mots, lang) {
    lang = lang || "fr";
    var modele = V.modeles[lang];
    if (!modele) return Promise.resolve("");
    var grammaire = V.grammaire(mots);
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 }, video: false }).then(function (flux) {
      return new Promise(function (res) {
        var AC = window.AudioContext || window.webkitAudioContext;
        var ctx = new AC();
        if (ctx.state === "suspended" && ctx.resume) ctx.resume();
        var rec = new modele.KaldiRecognizer(ctx.sampleRate, JSON.stringify(grammaire));
        var source = ctx.createMediaStreamSource(flux);
        var noeud = ctx.createScriptProcessor(4096, 1, 1);
        var fini = false, texte = "", minuterie = null;
        function terminer() {
          if (fini) return; fini = true;
          try { noeud.disconnect(); source.disconnect(); } catch (e) { /* rien */ }
          flux.getTracks().forEach(function (t) { t.stop(); });   // le micro s'éteint
          try { rec.remove(); } catch (e) { /* rien */ }
          try { ctx.close(); } catch (e) { /* rien */ }
          var propre = MT.norm(texte).replace(/\[unk\]/g, "").trim();
          res(propre);
        }
        rec.on("result", function (msg) {
          var t = msg && msg.result && msg.result.text;
          if (t && t.replace("[unk]", "").trim()) { texte = t; clearTimeout(minuterie); minuterie = setTimeout(terminer, 300); }
        });
        rec.on("partialresult", function (msg) {
          var t = msg && msg.result && msg.result.partial;
          if (t) { clearTimeout(minuterie); minuterie = setTimeout(terminer, 1200); }
        });
        noeud.onaudioprocess = function (ev) { if (!fini) { try { rec.acceptWaveform(ev.inputBuffer); } catch (e) { /* rien */ } } };
        source.connect(noeud); noeud.connect(ctx.destination);
        setTimeout(terminer, 6000); // jamais d'écoute en continu
      });
    }).catch(function () { return ""; });
  };

  /* Supprime le modèle du cache hors ligne */
  V.supprimer = function () {
    V.modeles = {}; V.etat = { fr: "non installé", en: "non installé" };
    if (!window.caches) return Promise.resolve();
    return caches.keys().then(function (cles) {
      return Promise.all(cles.map(function (k) {
        return caches.open(k).then(function (c) { return c.keys().then(function (reqs) { return Promise.all(reqs.filter(function (r) { return /\/(models|vendor\/vosk)\//.test(r.url); }).map(function (r) { return c.delete(r); })); }); });
      }));
    });
  };

  V.tailleCache = function () {
    if (!navigator.storage || !navigator.storage.estimate) return Promise.resolve(null);
    return navigator.storage.estimate().then(function (e) { return e.usage || 0; });
  };
})();
