/* Mon tuteur — moteur d'exercices : affichage, geste unique, correction bienveillante */
(function () {
  "use strict";
  var el = MT.el;

  var BRAVO = [
    ["Bravo !", "Bravo !"], ["Super !", "Siperb !"], ["C'est juste !", "Se sa !"], ["Très bien !", "Byen fè !"],
    ["Magnifique !", "Bèl bagay !"], ["Tu es fort !", "Ou fò !"], ["Génial !", "Ou chanpyon !"], ["Excellent !", "Ekselan !"],
    ["Quel champion !", "Ala chanpyon !"], ["Bien joué !", "Ou jwe byen !"], ["Oui, c'est ça !", "Wi, se sa menm !"]
  ];
  var dernierBravo = -1;
  function bravo() {
    var i;
    do { i = Math.floor(Math.random() * BRAVO.length); } while (i === dernierBravo && BRAVO.length > 1);
    dernierBravo = i;
    return BRAVO[i];
  }

  /* ---------------- Choix des questions d'une séance ---------------- */
  MT.questionsPour = function (act, n) {
    var niv = MT.niveauDe(act.id);
    if (typeof act.generer === "function") {
      var nn = n || act.nb || 6;
      var gen = act.generer(niv, nn) || [];
      var aRev = ((MT.etat.revoirQ || {})[act.id] || []).slice(0, 2);
      if (!aRev.length || act.matiere === "epelle") return gen;
      var ids = aRev.map(function (q) { return q.id; });
      return MT.melanger(aRev.concat(gen.filter(function (q) { return ids.indexOf(q.id) < 0; })).slice(0, Math.max(nn, aRev.length)));
    }
    var items = act.items || [];
    n = n || act.nb || 6;
    var dispo = items.filter(function (it) { return (it.niveau || 1) <= niv; });
    if (dispo.length < n) dispo = items.slice();
    var aRevoir = MT.etat.aRevoir.filter(function (r) { return r.activite === act.id; }).map(function (r) { return r.item; });
    var revus = MT.prendre(dispo.filter(function (it) { return aRevoir.indexOf(it.id) >= 0; }), 2);
    var duNiveau = MT.melanger(dispo.filter(function (it) { return (it.niveau || 1) === niv && revus.indexOf(it) < 0; }));
    var autres = MT.melanger(dispo.filter(function (it) { return (it.niveau || 1) !== niv && revus.indexOf(it) < 0; }));
    var res = revus.concat(duNiveau.slice(0, Math.ceil(n * 0.65)));
    autres.concat(duNiveau).forEach(function (it) { if (res.length < n && res.indexOf(it) < 0) res.push(it); });
    return MT.melanger(res.slice(0, n));
  };

  /* ---------------- Main de démonstration ---------------- */
  var mainEl = null, mainTimer = null;
  function cacherMain() { if (mainEl) { mainEl.remove(); mainEl = null; } clearTimeout(mainTimer); }
  function montrerMain(cibles) {
    cacherMain();
    cibles = cibles.filter(Boolean);
    if (!cibles.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    mainEl = el("div", { class: "main-demo", "aria-hidden": "true" }, "👆");
    document.body.appendChild(mainEl);
    var i = 0;
    function suivant() {
      if (!mainEl) return;
      if (i >= cibles.length) { mainTimer = setTimeout(cacherMain, 500); return; }
      var r = cibles[i].getBoundingClientRect();
      mainEl.style.left = (r.left + r.width / 2 - 20) + "px";
      mainEl.style.top = (r.top + r.height / 2) + "px";
      i++;
      mainTimer = setTimeout(suivant, 1100);
    }
    var r0 = cibles[0].getBoundingClientRect();
    mainEl.style.left = (r0.left + r0.width / 2 - 20) + "px";
    mainEl.style.top = (window.innerHeight - 40) + "px";
    setTimeout(suivant, 60);
  }

  /* ---------------- Confettis ---------------- */
  MT.confettis = function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var couls = ["#6b3fd4", "#ffc928", "#1f9d55", "#1f6fe0", "#ff6f61"];
    for (var i = 0; i < 60; i++) {
      var c = el("div", { class: "confetti" });
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = couls[i % couls.length];
      c.style.animationDuration = (1.8 + Math.random() * 1.8) + "s";
      c.style.animationDelay = (Math.random() * .6) + "s";
      document.body.appendChild(c);
      setTimeout(function (n) { return function () { n.remove(); }; }(c), 4200);
    }
  };

  /* ---------------- Modale simple ---------------- */
  MT.modale = function (titre, boutons, contenu) {
    var fond = el("div", { class: "modale-fond", role: "dialog", "aria-modal": "true", "aria-label": titre });
    var m = el("div", { class: "modale" }, [el("h3", {}, titre), contenu || null]);
    var zb = el("div", { class: "boutons" });
    boutons.forEach(function (b) {
      zb.appendChild(el("button", { class: "btn " + (b.classe || ""), "aria-label": b.aria || b.texte, onclick: function () { fond.remove(); if (b.action) b.action(); } }, b.texte));
    });
    m.appendChild(zb); fond.appendChild(m); document.body.appendChild(fond);
    var avant = document.activeElement;
    var premier = zb.querySelector("button"); if (premier) premier.focus();
    fond.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { fond.remove(); if (avant && avant.focus) avant.focus(); }
      if (e.key === "Tab") { // garder le focus dans la fenêtre
        var f = fond.querySelectorAll("button, input, select"); if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { f[f.length - 1].focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
      }
    });
    return fond;
  };

  /* =================================================================
     Lecteur d'activité
     ================================================================= */
  MT.lancerActivite = function (act, opts) {
    opts = opts || {};
    var questions = opts.questions || MT.questionsPour(act, opts.n);
    if (!questions.length) {
      if (opts.onVide) { opts.onVide(); return; }   // parcours du jour : on passe à la suite
      MT.modale("Pas encore d'exercice ici.", [{ texte: "OK", classe: "btn-principal", action: opts.onQuitter || MT.accueil }]); return;
    }
    var idx = 0, nbJustes = 0, nbJuste1 = 0, etoilesGagnees = 0;
    var app = MT.$("#app");
    var inactif = null;
    var vivant = true, minuteries = [];
    MT._seance = (MT._seance || 0) + 1;
    var maSeance = MT._seance;
    function enVie() { return vivant && MT._seance === maSeance; }
    function plusTard(fn, ms) { minuteries.push(setTimeout(function () { if (enVie()) fn(); }, ms)); }
    function arreter() { vivant = false; minuteries.forEach(clearTimeout); minuteries = []; clearTimeout(inactif); cacherMain(); MT._clavier = null; }
    if (MT.minuteur) MT.minuteur.debuterActivite();

    function rendre() {
      cacherMain();
      clearTimeout(inactif);
      var q = questions[idx];
      var essais = 0, termine = false;
      MT.audio.stop();

      var btnMaison = el("button", { class: "btn btn-rond", "aria-label": "Retour à l'accueil", onclick: quitter }, "🏠");
      var barre = el("div", { class: "progression", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(questions.length), "aria-valuenow": String(idx) }, el("div", {}));
      barre.firstChild.style.width = (100 * idx / questions.length) + "%";
      var btnEcoute = el("button", { class: "btn btn-rond btn-jaune ecoute", "aria-label": "Écouter la consigne", onclick: direConsigne }, "🔊");
      var consigne = el("div", { class: "consigne" }, [
        el("div", { class: "fr" }, q.consigne || ""),
        q.consigne_kr ? el("div", { class: "kr", lang: "ht" }, q.consigne_kr) : null
      ]);
      if (MT.etat.profil.creoleDabord && q.consigne_kr) consigne.insertBefore(consigne.lastChild, consigne.firstChild);
      var zone = el("div", { class: "zone-jeu" });
      var retour = el("div", { class: "retour", role: "status" });
      var btnEff = el("button", { class: "btn btn-effacer", "aria-label": "Effacer" }, "⌫");
      var btnOk = el("button", { class: "btn btn-valider", "aria-label": "Valider" }, "✓");
      var bas = el("div", { class: "barre-bas" }, [btnEff, btnOk]);

      var disque = MT.minuteur ? MT.minuteur.noeud("exercice") : null;
      MT.vider(app).appendChild(el("section", { class: "ecran exercice" }, [
        el("div", { class: "barre-haut" + (disque ? " avec-minuteur" : "") }, [btnMaison, barre, disque, btnEcoute]), consigne, zone, retour, bas
      ]));

      var ctrl = (TYPES[q.type] || TYPES.choix)(q, zone, {
        valider: valider, retour: retour, btnOk: btnOk, btnEff: btnEff, act: act,
        reussir: function (ess) { if (!enVie() || termine) return; essais = ess || 1; succes(); },
        echouer: function () { if (!enVie() || termine) return; essais = 3; echec(); },
        repondre: function (juste) { if (!enVie() || termine) return; essais++; if (juste) succes(); else erreur(); },
        activite: function () { relancerInactivite(); }
      });
      btnEff.classList.toggle("cache", !ctrl.effacer);
      btnOk.classList.toggle("cache", ctrl.sansValider === true);
      if (ctrl.effacer) btnEff.onclick = function () { MT.audio.sonToucher(); ctrl.effacer(); relancerInactivite(); };
      btnOk.onclick = valider;
      MT._clavier = function (e) {
        if (e.key === "Enter") { valider(); return true; }
        if (ctrl.touche) return ctrl.touche(e);
        return false;
      };

      function direConsigne() {
        MT.audio.dire(q.consigne, "fr").then(function () {
          if (q.dire) return MT.audio.dire(q.dire, q.dire_lang || "fr");
        });
      }
      function relancerInactivite() {
        clearTimeout(inactif);
        inactif = setTimeout(function () { if (enVie() && !termine && ctrl.cibles) montrerMain(ctrl.cibles()); }, 10000);
      }

      function valider() {
        if (termine) return;
        var v = ctrl.valeur();
        if (v === null || v === undefined || v === "") { ctrl.attention && ctrl.attention(); MT.audio.sonToucher(); return; }
        essais++;
        if (ctrl.verifier(v)) succes(); else erreur();
      }

      function succes() {
        if (termine || !enVie()) return;
        termine = true; cacherMain(); clearTimeout(inactif);
        var b = bravo();
        retour.className = "retour bien";
        retour.innerHTML = "";
        retour.appendChild(document.createTextNode("🎉 " + b[0] + " "));
        retour.appendChild(el("small", { lang: "ht" }, "(" + b[1] + ")"));
        if (essais === 1) { MT.etat.etoiles++; etoilesGagnees++; nbJuste1++; retour.appendChild(document.createTextNode(" ⭐")); }
        nbJustes++;
        ctrl.montrerJuste && ctrl.montrerJuste();
        MT.audio.sonJuste(); MT.vibrer(30);
        MT.noter(act.id, q.id || ("q" + idx), q.libelle || q.consigne, true, essais);
        if (act.generer && MT.revoirGenere) MT.revoirGenere(act.id, q, true, essais);
        if (opts.surReponse) opts.surReponse(q, true, essais);
        if (act.surReponse) act.surReponse(q, true, essais);
        MT.sauver();
        btnOk.disabled = true; btnEff.disabled = true;
        MT.audio.dire(b[0], "fr").then(function () { plusTard(suivante, 500); });
      }

      function erreur() {
        MT.audio.sonEncore(); MT.vibrer(15);
        if (essais === 1 || (essais === 2 && q.sansIndice)) {
          retour.className = "retour encore";
          retour.textContent = "Essaie encore, tu peux y arriver !";
          MT.audio.dire("Essaie encore, tu peux y arriver !", "fr");
          ctrl.apresErreur && ctrl.apresErreur(1);
        } else if (essais === 2) {
          retour.className = "retour info";
          retour.textContent = "💡 " + (q.indice || "Regarde bien, je t'aide.");
          MT.audio.dire(q.indice || "Regarde bien, je t'aide.", "fr");
          ctrl.apresErreur && ctrl.apresErreur(2);
          ctrl.indice && ctrl.indice();
        } else {
          echec();
        }
        relancerInactivite();
      }

      function echec() {
        if (termine || !enVie()) return;
        termine = true; cacherMain(); clearTimeout(inactif);
        ctrl.solution && ctrl.solution();
        var expl = q.explication || ("La bonne réponse est : " + (ctrl.texteSolution ? ctrl.texteSolution() : "") + ".");
        retour.className = "retour info";
        retour.textContent = "👀 " + expl;
        MT.noter(act.id, q.id || ("q" + idx), q.libelle || q.consigne, false, essais);
        if (act.generer && MT.revoirGenere) MT.revoirGenere(act.id, q, false, essais);
        if (opts.surReponse) opts.surReponse(q, false, essais);
        if (act.surReponse) act.surReponse(q, false, essais);
        MT.sauver();
        btnOk.disabled = true; btnEff.disabled = true;
        MT.audio.dire(expl, "fr").then(function () { plusTard(suivante, 1500); });
      }

      // Consigne dite automatiquement (précédée, une seule fois, d'un mot doux du minuteur) + démonstration la 1re fois
      plusTard(function () {
        var mot = MT.minuteur ? MT.minuteur.annonce() : "";
        if (!mot) { direConsigne(); return; }
        MT.audio.dire(mot, "fr").then(function () { if (enVie() && !termine) direConsigne(); });
      }, 250);
      var typeDemo = q.type || "choix";
      if (!MT.etat.demos[typeDemo] && ctrl.cibles) {
        MT.etat.demos[typeDemo] = true; MT.sauver();
        plusTard(function () { montrerMain(ctrl.cibles()); }, 900);
      }
      relancerInactivite();
    }

    function suivante() {
      idx++;
      // quand le temps est écoulé, on s'arrête ENTRE deux questions, jamais au milieu d'une
      if (idx >= questions.length || (MT.minuteur && MT.minuteur.ecoule())) fin(); else rendre();
    }

    function quitter() {
      MT.audio.stop();
      MT.modale("Tu veux t'arrêter ?", [
        { texte: "✓", aria: "Oui, arrêter", classe: "btn-corail btn-rond", action: function () { arreter(); MT.audio.stop(); MT.sauver(); (opts.onQuitter || MT.accueil)(); } },
        { texte: "↩", aria: "Non, continuer", classe: "btn-principal btn-rond" }
      ]);
    }

    function fin() {
      if (!enVie()) return;
      arreter();
      var fait = Math.max(1, idx), complet = idx >= questions.length;   // nombre de questions réellement faites
      var tempsFini = !complet;
      var pauseSeance = MT.minuteur && MT.minuteur.seanceFinie();
      // séance arrêtée par le minuteur au milieu d'une activité : on la reprendra au prochain parcours
      if (opts.surFin && (complet || !pauseSeance)) opts.surFin();
      var pct = Math.round(100 * nbJuste1 / fait);
      // le niveau ne change pas sur trop peu de questions
      var evol = act.sansNiveau || (!complet && fait < 4) ? {} : MT.finSeance(act.id, pct);
      var nouveaux = MT.verifierAutocollants ? MT.verifierAutocollants() : [];
      MT.sauver();
      if (opts.onFinBrute) { opts.onFinBrute({ pct: pct, justes: nbJustes }); return; }
      var msg = pct >= 80 ? ["Formidable !", "Tu as tout compris !"] : pct >= 50 ? ["Bravo !", "Tu progresses bien !"] : ["Bien essayé !", "On continue ensemble, tu vas y arriver !"];
      if (tempsFini || pauseSeance) msg = [msg[0], "Le temps est fini. " + msg[1]];
      MT.confettis(); MT.audio.sonFete();
      var boutons = el("div", { class: "boutons" });
      if (pauseSeance) {
        boutons.appendChild(el("button", { class: "btn btn-jouer", "aria-label": "La pause", onclick: function () { MT.minuteur.ecranPause(); } }, [el("span", { class: "ico" }, "🌴"), " La pause"]));
      } else if (opts.parcours) {
        boutons.appendChild(el("button", { class: "btn btn-jouer", "aria-label": "Activité suivante", onclick: function () { opts.onFin && opts.onFin(); } }, [el("span", { class: "ico" }, "▶"), " Suite"]));
      } else {
        boutons.appendChild(el("button", { class: "btn btn-principal", onclick: function () { MT.lancerActivite(act, opts); } }, "🔁 Encore"));
        boutons.appendChild(el("button", { class: "btn btn-violet", onclick: function () { (opts.onFin || MT.accueil)(); } }, "🎲 Autre jeu"));
      }
      if (act.lecon && pct < 80 && MT.ouvrirLecon) {
        boutons.appendChild(el("button", { class: "btn btn-jaune", onclick: function () { MT.ouvrirLecon(act.lecon, function () { MT.ouvrirMatiere(act.matiere); }); } }, "💡 Revoir l'explication"));
      }
      MT.vider(app).appendChild(el("section", { class: "ecran fin" }, [
        el("div", { class: "gros" }, pct >= 80 ? "🏆" : pct >= 50 ? "🌟" : "💪"),
        el("h2", {}, msg[0]),
        el("p", { class: "score" }, nbJustes + " / " + fait + "   •   +" + etoilesGagnees + " ⭐"),
        tempsFini || pauseSeance ? el("p", { class: "score" }, "⏳ Le temps est fini.") : null,
        evol.monte ? el("p", { class: "score" }, "🌿 Tu passes au niveau suivant !") : null,
        nouveaux.length ? el("p", { class: "score" }, "🎁 Nouvel autocollant : " + nouveaux.map(function (a) { return a.emoji; }).join(" ")) : null,
        boutons
      ]));
      MT.audio.dire(msg[0] + " " + msg[1], "fr");
      if (MT.verifierPause) MT.verifierPause();
    }

    rendre();
  };

  /* =================================================================
     Types de questions — chacun renvoie un contrôleur
     ================================================================= */
  function visuel(v) {
    if (!v) return null;
    var w = el("div", { class: "visuel" });
    if (v.svg) w.appendChild(el("div", { class: v.drapeau ? "drapeau" : "", html: v.svg }));
    if (v.emoji) w.appendChild(el("div", { class: "emoji", "aria-hidden": "true" }, v.emoji));
    if (v.emojis) w.appendChild(el("div", { class: "emojis", "aria-label": "objets à compter" }, v.emojis));
    if (v.operation) w.appendChild(el("div", { class: "operation" }, v.operation));
    if (v.texte) w.appendChild(el("div", { class: "texte" + (String(v.texte).length > 24 ? " long" : ""), lang: v.lang === "kr" ? "ht" : null }, v.texte));
    return w;
  }

  function contenuChoix(c) {
    var parts = [];
    if (c.svg) parts.push(el("span", { html: c.svg }));
    if (c.emoji) parts.push(el("span", { class: "em", "aria-hidden": "true" }, c.emoji));
    if (c.texte !== undefined && c.texte !== "") parts.push(el("span", { class: "tx", lang: c.lang === "kr" ? "ht" : (c.lang === "en" ? "en" : null) }, String(c.texte)));
    return parts;
  }

  function direChoix(c) {
    var t = c.dire || c.texte;
    if (t) MT.audio.dire(t, c.lang || "fr").then(function () { if (c.dire_en) MT.audio.dire(c.dire_en, "en"); });
  }
  MT.direChoix = direChoix;

  var TYPES = {};

  /* ---- choix : toucher = entendre + sélectionner ; ✓ = valider ---- */
  TYPES.choix = function (q, zone, api) {
    var v = visuel(q.visuel); if (v) zone.appendChild(v);
    var ordreAff = MT.melanger(q.choix.map(function (c, i) { return i; }));
    var liste = el("div", { class: "choix-liste", role: "group" });
    var boutons = [], sel = null;
    ordreAff.forEach(function (i) {
      var c = q.choix[i];
      var b = el("button", { class: "choix" + (c.drapeau ? " drap" : "") + (c.svg && !c.drapeau && !c.texte ? " img" : ""), "aria-label": c.aria || c.dire || c.texte || ("choix " + (i + 1)), onclick: function () {
        if (b.classList.contains("elimine")) return;
        boutons.forEach(function (x) { x.classList.remove("choisi"); });
        b.classList.add("choisi"); sel = i;
        b.classList.remove("rebond"); void b.offsetWidth; b.classList.add("rebond");
        MT.audio.sonToucher(); direChoix(c); api.activite();
      } }, contenuChoix(c));
      b.dataset.i = i;
      boutons.push(b); liste.appendChild(b);
    });
    zone.appendChild(liste);
    return {
      valeur: function () { return sel; },
      verifier: function (val) { return val === q.reponse; },
      apresErreur: function () {
        boutons.forEach(function (b) { if (+b.dataset.i === sel) { b.classList.add("faux"); setTimeout(function () { b.classList.remove("faux"); }, 900); } b.classList.remove("choisi"); });
        sel = null;
      },
      indice: function () {
        var faux = boutons.filter(function (b) { return +b.dataset.i !== q.reponse && !b.classList.contains("elimine"); });
        if (faux.length > 1) MT.unParmi(faux).classList.add("elimine");
      },
      montrerJuste: function () { boutons.forEach(function (b) { if (+b.dataset.i === q.reponse) b.classList.add("juste"); }); },
      solution: function () { boutons.forEach(function (b) { b.classList.remove("choisi"); if (+b.dataset.i === q.reponse) b.classList.add("juste"); else b.classList.add("faux"); }); },
      texteSolution: function () { var c = q.choix[q.reponse]; return c.dire || c.texte || ""; },
      cibles: function () { return [boutons[0], api.btnOk]; },
      attention: function () { liste.classList.remove("rebond"); void liste.offsetWidth; liste.classList.add("rebond"); }
    };
  };

  /* ---- ordre : toucher les éléments dans le bon ordre ---- */
  TYPES.ordre = function (q, zone, api) {
    var v = visuel(q.visuel); if (v) zone.appendChild(v);
    var saisie = el("div", { class: "saisie", "aria-label": "Ta réponse" });
    var liste = el("div", { class: "choix-liste" });
    var choisis = [], boutons = [];
    function maj() {
      MT.vider(saisie);
      if (!choisis.length) saisie.appendChild(el("div", { class: "case" }, "…"));
      choisis.forEach(function (i) { var c = q.choix[i]; saisie.appendChild(el("div", { class: "case", style: "font-size:30px" }, contenuChoix(c))); });
      boutons.forEach(function (b) { b.classList.toggle("fait", choisis.indexOf(+b.dataset.i) >= 0); });
    }
    var ordre = MT.melanger(q.choix.map(function (c, i) { return i; }));
    if (ordre.join() === q.choix.map(function (c, i) { return i; }).join() && ordre.length > 1) ordre.reverse();
    ordre.forEach(function (i) {
      var c = q.choix[i];
      var b = el("button", { class: "choix", "aria-label": c.dire || c.texte, onclick: function () {
        if (choisis.indexOf(i) >= 0) return;
        choisis.push(i); MT.audio.sonToucher(); direChoix(c); maj(); api.activite();
      } }, contenuChoix(c));
      b.dataset.i = i; boutons.push(b); liste.appendChild(b);
    });
    zone.appendChild(saisie); zone.appendChild(liste); maj();
    return {
      valeur: function () { return choisis.length === q.choix.length ? choisis.slice() : null; },
      verifier: function (val) {
        // juste si la suite obtenue est la même (gère les éléments identiques, ex. deux vers pareils)
        function cle(c, i) { return c.texte || c.emoji || c.aria || c.dire || ("#" + i); }
        var t = val.map(function (i) { return cle(q.choix[i], i); }).join("|");
        return t === q.choix.map(cle).join("|");
      },
      effacer: function () { choisis.pop(); maj(); },
      apresErreur: function () { choisis = []; maj(); },
      indice: function () { choisis = [0]; maj(); },
      solution: function () { choisis = q.choix.map(function (c, i) { return i; }); maj(); saisie.querySelectorAll(".case").forEach(function (c) { c.classList.add("ok"); }); },
      montrerJuste: function () { saisie.querySelectorAll(".case").forEach(function (c) { c.classList.add("ok"); }); },
      texteSolution: function () { return q.choix.map(function (c) { return c.texte || ""; }).join(" "); },
      cibles: function () { return boutons.slice(0, 2).concat([api.btnOk]); },
      attention: function () { MT.audio.dire("Touche tous les éléments, dans l'ordre.", "fr"); }
    };
  };

  /* ---- nombre : pavé numérique géant ---- */
  TYPES.nombre = function (q, zone, api) {
    var v = visuel(q.visuel); if (v) zone.appendChild(v);
    var saisie = el("div", { class: "saisie" }), valeur = "";
    var max = String(q.reponse).length > 1 ? 2 : 2;
    function maj() { MT.vider(saisie).appendChild(el("div", { class: "case", "aria-live": "polite" }, valeur || "?")); }
    var pave = el("div", { class: "pave", role: "group", "aria-label": "Pavé numérique" });
    var touches = [];
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(function (n) {
      var b = el("button", { class: "btn", "aria-label": String(n), onclick: function () { taper(String(n)); } }, String(n));
      touches.push(b); pave.appendChild(b);
    });
    function taper(c) {
      if (valeur.length >= max) valeur = "";
      valeur += c; MT.audio.sonToucher(); maj(); api.activite();
      MT.audio.dire(String(+valeur), "fr");
    }
    zone.appendChild(saisie); zone.appendChild(pave); maj();
    return {
      touche: function (e) {
        if (/^[0-9]$/.test(e.key)) { taper(e.key); return true; }
        if (e.key === "Backspace") { valeur = valeur.slice(0, -1); maj(); return true; }
        return false;
      },
      valeur: function () { return valeur === "" ? null : +valeur; },
      verifier: function (val) { return val === +q.reponse; },
      effacer: function () { valeur = valeur.slice(0, -1); maj(); },
      apresErreur: function () { valeur = ""; maj(); },
      indice: function () { if (q.indiceVisuel) { var iv = el("div", { class: "visuel", html: q.indiceVisuel }); zone.insertBefore(iv, saisie); } },
      montrerJuste: function () { saisie.firstChild.classList.add("ok"); },
      solution: function () { valeur = String(q.reponse); maj(); saisie.firstChild.classList.add("ok"); },
      texteSolution: function () { return String(q.reponse); },
      cibles: function () { return [pave, api.btnOk]; } // montre le geste, jamais la réponse
    };
  };

  /* ---- lettres : composer un mot avec des tuiles qui disent leur nom ---- */
  TYPES.lettres = function (q, zone, api) {
    var mot = q.reponse;
    var lettresMot = mot.split("");
    var v = visuel(q.visuel);
    if (v) zone.appendChild(v);
    if (q.montrerAvant) {
      // « Regarde, cache, écris » : le mot s'affiche 4 secondes
      var apercu = el("div", { class: "visuel" }, el("div", { class: "texte" }, mot));
      zone.appendChild(apercu);
      setTimeout(function () { apercu.remove(); }, q.montrerAvant);
    }
    var saisie = el("div", { class: "saisie", "aria-label": "Ton mot" });
    var compose = [];
    var etats = []; // "ok" | "ko" | "aide" par position
    var pieges = q.melange ? [] : MT.prendre("abcdefghijlmnoprstuv".split(""), q.nbPieges === undefined ? 3 : q.nbPieges, lettresMot);
    var tuilesTxt = MT.melanger(lettresMot.concat(pieges));
    var zoneT = el("div", { class: "tuiles-lettres", role: "group", "aria-label": "Lettres" });
    var tuiles = [];
    function maj() {
      MT.vider(saisie);
      var n = Math.max(lettresMot.length, compose.length);
      for (var i = 0; i < n; i++) {
        var c = el("div", { class: "case" + (etats[i] ? " " + etats[i] : "") }, compose[i] ? compose[i].l : (etats[i] === "aide" ? lettresMot[i] : " "));
        if (etats[i] === "aide" && !compose[i]) c.style.color = "#b8b0d6";
        saisie.appendChild(c);
      }
      tuiles.forEach(function (t) { t.disabled = q.melange && compose.some(function (x) { return x.t === t; }); });
    }
    tuilesTxt.forEach(function (l) {
      var t = el("button", { class: "btn", "aria-label": "lettre " + MT.audio.nomLettre(l), onclick: function () {
        if (compose.length >= lettresMot.length + 2) return;
        compose.push({ l: l, t: t });
        etats = etats.map(function (e) { return e === "ko" ? "" : e; });
        MT.audio.sonToucher();
        if (q.langue !== "kr") MT.audio.dire(MT.audio.nomLettre(l), "fr");
        maj(); api.activite();
      } }, l);
      tuiles.push(t); zoneT.appendChild(t);
    });
    zone.appendChild(saisie); zone.appendChild(zoneT); maj();
    function premiereErreur() {
      for (var i = 0; i < lettresMot.length; i++) if (!compose[i] || compose[i].l !== lettresMot[i]) return i;
      return compose.length > lettresMot.length ? lettresMot.length : -1;
    }
    return {
      valeur: function () { return compose.length ? compose.map(function (x) { return x.l; }).join("") : null; },
      verifier: function (val) { return val === mot; },
      effacer: function () { compose.pop(); etats = etats.map(function (e) { return e === "ko" ? "" : e; }); maj(); },
      apresErreur: function (n) {
        // correction lettre par lettre : bonnes lettres en vert, 1re erreur en corail
        var e = premiereErreur();
        etats = [];
        for (var i = 0; i < lettresMot.length; i++) etats[i] = i < e ? "ok" : "";
        if (e >= 0) etats[e] = "ko";
        compose = compose.slice(0, Math.max(0, e));
        maj();
        if (e >= 0 && e < lettresMot.length) {
          var c = saisie.children[e]; if (c) c.classList.add("ko");
        }
      },
      indice: function () {
        var e = premiereErreur();
        if (e >= 0 && e < lettresMot.length) {
          etats[e] = "aide"; maj();
          var t = tuiles.filter(function (x) { return x.textContent === lettresMot[e] && !x.disabled; })[0];
          if (t) { t.classList.add("rebond"); t.style.background = "#ffc928"; setTimeout(function () { t.style.background = ""; }, 2500); }
          if (q.langue !== "kr") MT.audio.dire("La lettre qui vient est : " + MT.audio.nomLettre(lettresMot[e]), "fr");
        }
      },
      montrerJuste: function () { etats = lettresMot.map(function () { return "ok"; }); maj(); },
      solution: function () { compose = lettresMot.map(function (l) { return { l: l }; }); etats = lettresMot.map(function () { return "ok"; }); maj(); },
      texteSolution: function () { return mot + ". On l'épelle : " + lettresMot.map(MT.audio.nomLettre).join(", "); },
      cibles: function () { return [zoneT, api.btnOk]; }
    };
  };

  /* ---- autoeval : l'enfant dit tout haut, écoute, puis 👍 / 🔁 (ou micro si le module voix est prêt) ---- */
  TYPES.autoeval = function (q, zone, api) {
    var v = visuel(q.visuel); if (v) zone.appendChild(v);
    var essais = 0, echecsVoix = 0;
    var bloc = el("div", { class: "autoeval" });
    zone.appendChild(bloc);
    var voixOk = q.vosk && MT.voix && MT.voix.utilisable(q.reponse_lang || "fr");

    function modeSansMicro() {
      MT.vider(bloc);
      var revele = el("div", { class: "visuel cache" }, el("div", { class: "texte" }, q.reponse_texte));
      var btnEc = el("button", { class: "btn btn-jaune", "aria-label": "Écouter la réponse", onclick: function () {
        revele.classList.remove("cache");
        MT.audio.dire(q.reponse_dire || q.reponse_texte, q.reponse_lang || "fr");
        btnOui.classList.remove("cache"); btnNon.classList.remove("cache"); btnEc.classList.add("cache");
        api.activite();
      } }, "🔊 La réponse");
      var btnOui = el("button", { class: "btn btn-principal cache", "aria-label": "J'avais trouvé", onclick: function () { if (btnOui.disabled) return; btnOui.disabled = true; btnNon.disabled = true; essais++; api.reussir(essais); } }, "👍 J'avais trouvé");
      var btnNon = el("button", { class: "btn btn-violet cache", "aria-label": "Je réessaie", onclick: function () {
        essais++;
        if (essais >= 3) { api.echouer(); return; }
        revele.classList.add("cache"); btnOui.classList.add("cache"); btnNon.classList.add("cache"); btnEc.classList.remove("cache");
        MT.audio.dire("D'accord, redis-le tout haut, puis écoute.", "fr");
      } }, "🔁 Je réessaie");
      bloc.style.flexDirection = "column"; bloc.style.alignItems = "center";
      bloc.appendChild(el("p", { class: "consigne" }, el("span", { class: "fr", style: "font-size:22px" }, "🗣️ Dis-le tout haut !")));
      bloc.appendChild(btnEc); bloc.appendChild(revele);
      bloc.appendChild(el("div", { class: "autoeval" }, [btnOui, btnNon]));
      ctrl.cibles = function () { return [btnEc]; };
    }

    function modeMicro() {
      MT.vider(bloc);
      var etat = el("div", { class: "retour info", style: "min-height:0" }, "Touche le micro et parle.");
      var micro = el("button", { class: "micro", "aria-label": "Parler au micro", onclick: function () {
        if (micro.classList.contains("ecoute")) return;
        micro.classList.add("ecoute"); etat.textContent = "Je t'écoute…";
        MT.audio.stop();
        MT.voix.ecouter(q.vosk, q.reponse_lang || "fr").then(function (entendu) {
          micro.classList.remove("ecoute");
          var bons = (q.vosk_juste || [MT.norm(q.reponse_texte)]).map(MT.norm);
          if (entendu && bons.indexOf(MT.norm(entendu)) >= 0) { essais++; api.reussir(essais); return; }
          echecsVoix++;
          if (!entendu) { etat.textContent = "Je n'ai pas bien entendu, redis-le !"; MT.audio.dire("Je n'ai pas bien entendu, redis-le !", "fr"); }
          else { essais++; etat.textContent = "J'ai entendu : « " + entendu + " ». Essaie encore !"; MT.audio.dire("Essaie encore, tu peux y arriver !", "fr"); }
          if (echecsVoix >= 2) { setTimeout(modeSansMicro, 1200); }
        });
      } }, "🎤");
      bloc.style.flexDirection = "column"; bloc.style.alignItems = "center";
      bloc.appendChild(micro); bloc.appendChild(etat);
      ctrl.cibles = function () { return [micro]; };
    }

    var ctrl = {
      sansValider: true,
      valeur: function () { return null; },
      verifier: function () { return false; },
      solution: function () { MT.vider(bloc).appendChild(el("div", { class: "visuel" }, el("div", { class: "texte" }, q.reponse_texte))); },
      texteSolution: function () { return q.reponse_texte; }
    };
    if (voixOk) modeMicro(); else modeSansMicro();
    return ctrl;
  };

  /* ---- paires : jeu de mémoire (toute la grille = une question) ---- */
  TYPES.paires = function (q, zone, api) {
    var cartes = [];
    q.paires.forEach(function (p, i) { cartes.push({ id: i, face: p[0] }); cartes.push({ id: i, face: p[1] }); });
    cartes = MT.melanger(cartes);
    var grille = el("div", { class: "grille-paires" });
    var ouvertes = [], trouvees = 0, ratees = 0, bloque = false;
    var btns = cartes.map(function (c) {
      var b = el("button", { class: "carte-paire", "aria-label": "carte cachée", onclick: function () {
        if (bloque || b.classList.contains("ouverte") || b.classList.contains("trouvee")) return;
        b.classList.add("ouverte"); b.innerHTML = "";
        contenuChoix(c.face).forEach(function (x) { b.appendChild(x); });
        if (c.face.texte && !c.face.emoji && !c.face.svg) b.firstChild.className = "mot";
        MT.audio.sonToucher(); direChoix(c.face); api.activite();
        ouvertes.push({ b: b, c: c });
        if (ouvertes.length === 2) {
          bloque = true;
          var a = ouvertes[0], d = ouvertes[1];
          setTimeout(function () {
            if (a.c.id === d.c.id) { a.b.classList.add("trouvee"); d.b.classList.add("trouvee"); trouvees++; MT.audio.sonJuste(); }
            else { ratees++; [a, d].forEach(function (o) { o.b.classList.remove("ouverte"); o.b.textContent = "❓"; }); }
            ouvertes = []; bloque = false;
            if (trouvees === q.paires.length) api.reussir(ratees <= q.paires.length ? 1 : 2);
          }, 900);
        }
      } }, "❓");
      grille.appendChild(b); return b;
    });
    zone.appendChild(grille);
    return { sansValider: true, valeur: function () { return null; }, verifier: function () { return false; }, cibles: function () { return btns.slice(0, 2); } };
  };

  /* ---- trace : suivre une lettre en pointillés avec le doigt ---- */
  TYPES.trace = function (q, zone, api) {
    var cadre = el("div", { class: "trace-zone" });
    var fond = el("canvas", { "aria-hidden": "true" }), dessin = el("canvas", { "aria-label": "Zone de tracé" });
    cadre.appendChild(fond); cadre.appendChild(dessin); zone.appendChild(cadre);
    var T = 300, traits = 0;
    [fond, dessin].forEach(function (c) { c.width = T; c.height = T; });
    var police = "900 230px " + getComputedStyle(document.body).fontFamily;
    var fx = fond.getContext("2d");
    fx.font = police; fx.textAlign = "center"; fx.textBaseline = "middle";
    fx.setLineDash([10, 10]); fx.lineWidth = 6; fx.strokeStyle = "#9b8fd0";
    fx.strokeText(q.reponse, T / 2, T / 2 + 10);
    fx.setLineDash([]); fx.fillStyle = "#f1edff"; fx.fillText(q.reponse, T / 2, T / 2 + 10);
    fx.strokeText(q.reponse, T / 2, T / 2 + 10);
    // masque de la lettre (pour l'évaluation)
    var m = document.createElement("canvas"); m.width = T; m.height = T;
    var mx = m.getContext("2d"); mx.font = police; mx.textAlign = "center"; mx.textBaseline = "middle"; mx.fillText(q.reponse, T / 2, T / 2 + 10);
    var masque = mx.getImageData(0, 0, T, T).data;
    var large = document.createElement("canvas"); large.width = T; large.height = T;
    var lx = large.getContext("2d"); lx.font = police; lx.textAlign = "center"; lx.textBaseline = "middle"; lx.lineWidth = 46; lx.lineJoin = "round";
    lx.fillText(q.reponse, T / 2, T / 2 + 10); lx.strokeText(q.reponse, T / 2, T / 2 + 10);
    var masqueLarge = lx.getImageData(0, 0, T, T).data;

    var dx = dessin.getContext("2d");
    dx.lineWidth = 26; dx.lineCap = "round"; dx.lineJoin = "round"; dx.strokeStyle = "rgba(31,111,224,.75)";
    var actif = false;
    function pos(e) { var r = dessin.getBoundingClientRect(); return { x: (e.clientX - r.left) * T / r.width, y: (e.clientY - r.top) * T / r.height }; }
    function debut(p) { actif = true; traits++; dx.beginPath(); dx.moveTo(p.x, p.y); dx.lineTo(p.x + .1, p.y); dx.stroke(); api.activite(); }
    function suite(p) { if (!actif) return; dx.lineTo(p.x, p.y); dx.stroke(); }
    if (window.PointerEvent) {
      dessin.addEventListener("pointerdown", function (e) { debut(pos(e)); try { dessin.setPointerCapture(e.pointerId); } catch (x) { /* rien */ } });
      dessin.addEventListener("pointermove", function (e) { suite(pos(e)); });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { dessin.addEventListener(ev, function () { actif = false; }); });
    } else { // anciens iPad / Android : événements tactiles
      dessin.addEventListener("touchstart", function (e) { e.preventDefault(); debut(pos(e.touches[0])); });
      dessin.addEventListener("touchmove", function (e) { e.preventDefault(); suite(pos(e.touches[0])); });
      dessin.addEventListener("touchend", function () { actif = false; });
      dessin.addEventListener("mousedown", function (e) { debut(pos(e)); });
      dessin.addEventListener("mousemove", function (e) { suite(pos(e)); });
      dessin.addEventListener("mouseup", function () { actif = false; });
    }

    function score() {
      var d = dx.getImageData(0, 0, T, T).data;
      var lettre = 0, couverte = 0, encre = 0, dehors = 0;
      for (var i = 3; i < d.length; i += 16) {
        var dansLettre = masque[i] > 100, encreIci = d[i] > 40;
        if (dansLettre) { lettre++; if (encreIci) couverte++; }
        if (encreIci) { encre++; if (masqueLarge[i] < 40) dehors++; }
      }
      return { couverture: lettre ? couverte / lettre : 0, dehors: encre ? dehors / encre : 1 };
    }
    return {
      valeur: function () { return traits ? "trace" : null; },
      verifier: function () { var s = score(); return s.couverture >= 0.5 && s.dehors <= 0.35; },
      effacer: function () { dx.clearRect(0, 0, T, T); traits = 0; },
      apresErreur: function () { dx.clearRect(0, 0, T, T); traits = 0; },
      indice: function () { fx.fillStyle = "#d9d0f5"; fx.fillText(q.reponse, T / 2, T / 2 + 10); },
      solution: function () { dx.clearRect(0, 0, T, T); dx.fillStyle = "rgba(31,157,85,.7)"; dx.font = police; dx.textAlign = "center"; dx.textBaseline = "middle"; dx.fillText(q.reponse, T / 2, T / 2 + 10); },
      texteSolution: function () { return "la lettre " + MT.audio.nomLettre(q.reponse); },
      cibles: function () { return [cadre, api.btnOk]; }
    };
  };

  /* ---- colorier : choisir une couleur, puis toucher une zone du dessin ---- */
  TYPES.colorier = function (q, zone, api) {
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", q.viewBox); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Dessin à colorier");
    svg.style.width = "min(80vw, 360px)"; svg.style.borderRadius = "6px"; svg.style.boxShadow = "0 2px 10px rgba(0,0,0,.25)";
    var couleurActive = null, peint = {}, formes = {};
    q.zones.forEach(function (z) {
      var r = document.createElementNS(NS, "path");
      r.setAttribute("d", z.d); r.setAttribute("fill", "#ffffff"); r.setAttribute("stroke", "#2a2340"); r.setAttribute("stroke-width", "0.4");
      r.style.cursor = "pointer";
      r.addEventListener("click", function () {
        if (!couleurActive) { MT.audio.dire("Choisis d'abord une couleur.", "fr"); return; }
        r.setAttribute("fill", couleurActive.hex); peint[z.id] = couleurActive.id;
        MT.audio.sonToucher(); api.activite();
      });
      formes[z.id] = r; svg.appendChild(r);
    });
    if (q.decor) { var g = document.createElementNS(NS, "g"); g.innerHTML = q.decor; g.style.pointerEvents = "none"; svg.appendChild(g); }
    var pal = el("div", { class: "choix-liste", role: "group", "aria-label": "Couleurs" });
    var pots = q.palette.map(function (c) {
      var b = el("button", { class: "choix", "aria-label": c.nom, style: "min-width:72px;min-height:72px", onclick: function () {
        pots.forEach(function (x) { x.classList.remove("choisi"); }); b.classList.add("choisi"); couleurActive = c;
        MT.audio.sonToucher(); MT.audio.dire(c.nom, "fr"); api.activite();
      } }, el("span", { style: "display:block;width:44px;height:44px;border-radius:50%;background:" + c.hex + ";box-shadow:inset 0 0 0 2px rgba(0,0,0,.25)" }));
      pal.appendChild(b); return b;
    });
    zone.appendChild(svg); zone.appendChild(pal);
    function hex(id) { return q.palette.filter(function (c) { return c.id === id; })[0].hex; }
    return {
      valeur: function () { return Object.keys(peint).length ? peint : null; },
      verifier: function (v) { return q.zones.every(function (z) { return v[z.id] === z.couleur; }); },
      effacer: function () { q.zones.forEach(function (z) { formes[z.id].setAttribute("fill", "#ffffff"); }); peint = {}; },
      indice: function () { var z = q.zones.filter(function (z) { return peint[z.id] !== z.couleur; })[0]; if (z) { formes[z.id].setAttribute("fill", hex(z.couleur)); peint[z.id] = z.couleur; } },
      montrerJuste: function () {},
      solution: function () { q.zones.forEach(function (z) { formes[z.id].setAttribute("fill", hex(z.couleur)); }); },
      texteSolution: function () { return q.texteSolution || ""; },
      cibles: function () { return [pots[0], svg]; }
    };
  };

  MT.TYPES = TYPES;

  /* Un seul écouteur clavier pour toute l'application ; ignoré quand une fenêtre est ouverte */
  document.addEventListener("keydown", function (e) {
    if (document.querySelector(".modale-fond")) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || "")) return;
    if (e.key === "Enter" && e.target && e.target.tagName === "BUTTON" && !e.target.classList.contains("btn-valider")) return; // Entrée active le bouton qui a le focus
    if (MT._clavier && MT._clavier(e)) e.preventDefault();
  });
})();
