/* Mon tuteur — espace parent : réglages, progrès, calendrier des mots, voix, sauvegarde */
(function () {
  "use strict";
  var el = MT.el;

  /* Porte d'entrée : une multiplication d'adulte (pas de mot de passe) */
  var echecsPorte = 0, bloqueJusqua = 0;
  MT.porteParent = function (ensuite) {
    if (Date.now() < bloqueJusqua) { MT.modale("Patiente un peu…", [{ texte: "OK", classe: "btn-principal" }], el("p", { class: "note" }, "Réessayez dans " + Math.ceil((bloqueJusqua - Date.now()) / 1000) + " secondes.")); return; }
    var ensuite0 = ensuite;
    ensuite = function () { echecsPorte = 0; ensuite0(); };
    function rate() { echecsPorte++; if (echecsPorte >= 2) { bloqueJusqua = Date.now() + 30000; echecsPorte = 0; } MT.accueil(); }
    var a = MT.alea(6, 9), b = MT.alea(6, 9);
    var champ = el("input", { type: "number", inputmode: "numeric", "aria-label": "Réponse", autocomplete: "off" });
    var msg = el("p", { class: "note" }, "Réservé aux adultes.");
    var fond = MT.modale("Combien font " + a + " × " + b + " ?", [
      { texte: "Entrer", classe: "btn-principal", action: function () { if (+champ.value === a * b) ensuite(); else rate(); } },
      { texte: "Annuler" }
    ], el("div", {}, [champ, msg]));
    setTimeout(function () { champ.focus(); }, 50);
    champ.addEventListener("keydown", function (e) { if (e.key === "Enter") { fond.remove(); if (+champ.value === a * b) ensuite(); else rate(); } });
  };

  var ongletCourant = "reglages";

  MT.ecranParent = function (onglet) {
    if (onglet) ongletCourant = onglet;
    MT.audio.stop();
    var app = MT.$("#app");
    var onglets = [["reglages", "⚙️ Réglages"], ["progres", "📊 Progrès"], ["mots", "📅 Mots à épeler"], ["voix", "🎤 Voix"], ["sauvegarde", "💾 Sauvegarde"]];
    var corps = el("div", {});
    MT.vider(app).appendChild(el("section", { class: "ecran parent" }, [
      el("div", { class: "entete" }, [el("button", { class: "btn btn-rond", "aria-label": "Retour à l'accueil", onclick: MT.accueil }, "🏠"), el("h2", {}, "Espace parent")]),
      el("div", { class: "onglets", role: "tablist" }, onglets.map(function (o) {
        return el("button", { class: "btn" + (o[0] === ongletCourant ? " actif" : ""), role: "tab", "aria-selected": o[0] === ongletCourant ? "true" : "false", onclick: function () { MT.ecranParent(o[0]); } }, o[1]);
      })),
      corps
    ]));
    ({ reglages: reglages, progres: progres, mots: mots, voix: voix, sauvegarde: sauvegarde })[ongletCourant](corps);
  };

  function sauverEt(fn) { return function () { fn.apply(this, arguments); MT.sauver(); }; }
  function caseOption(texte, obj, cle, apres) {
    var c = el("input", { type: "checkbox" }); c.checked = !!obj[cle];
    c.addEventListener("change", sauverEt(function () { obj[cle] = c.checked; if (apres) apres(c.checked); }));
    return el("label", {}, [c, texte]);
  }

  /* ---------------- Réglages ---------------- */
  function reglages(z) {
    var p = MT.etat.profil;
    var prenom = el("input", { type: "text", value: p.prenom, maxlength: "20" });
    prenom.addEventListener("change", sauverEt(function () { p.prenom = prenom.value.trim() || "Ami"; }));
    var langue = el("select", {}, [el("option", { value: "fr_ecrit" }, "Français écrit aussi (par défaut)"), el("option", { value: "officiel" }, "Créole écrit + français oral (programme officiel)")]);
    langue.value = p.langueLecture;
    langue.addEventListener("change", sauverEt(function () { p.langueLecture = langue.value; p.options.francais_ecrit = langue.value === "fr_ecrit"; }));
    var duree = el("select", {}, [5, 10, 15, 20, 25, 30, 45, 60].map(function (m) { return el("option", { value: String(m) }, m + " minutes"); }));
    duree.value = String(p.dureeSeance);
    duree.addEventListener("change", sauverEt(function () { p.dureeSeance = +duree.value; MT.ecranParent("reglages"); }));
    var o = p.options;
    z.appendChild(el("section", {}, [el("h3", {}, "L'enfant"),
      el("label", {}, ["Prénom : ", prenom]),
      el("label", {}, ["Langue de lecture : ", langue]),
      caseOption("Consignes en créole d'abord", p, "creoleDabord")
    ]));
    // ---- Minuteur visuel ----
    var mn = p.minuteur, M = MT.minuteur;
    function choix(options, valeur, quand) {
      var s = el("select", {}, options.map(function (o) { return el("option", { value: String(o[0]) }, o[1]); }));
      s.value = String(valeur);
      s.addEventListener("change", sauverEt(function () { quand(s.value); MT.ecranParent("reglages"); }));
      return s;
    }
    var etat = M && M.actif() ? (M.mode() === "seance" ? (M.seanceFinie() ? "Le temps de la séance est fini." : "Il reste environ " + Math.ceil(M.resteS() / 60) + " min dans cette séance.") : "Chaque activité a " + mn.minutesActivite + " min.") : "Le minuteur est éteint.";
    z.appendChild(el("section", {}, [el("h3", {}, "⏳ Minuteur de l'enfant"),
      el("p", { class: "note" }, "Un disque coloré se vide doucement pendant les activités, sans chiffres ni sonnerie. La question en cours n'est jamais coupée : l'arrêt se fait entre deux questions."),
      caseOption("Afficher le minuteur et limiter le temps", mn, "actif", function () { MT.ecranParent("reglages"); }),
      el("label", {}, ["Le temps compte : ", choix([["seance", "pour toute la séance"], ["activite", "pour chaque activité"]], mn.mode, function (v) { mn.mode = v; })]),
      mn.mode === "seance" ? el("label", {}, ["Temps accordé par séance : ", duree]) :
        el("label", {}, ["Temps par activité : ", choix([[2, "2 minutes"], [3, "3 minutes"], [5, "5 minutes"], [8, "8 minutes"], [10, "10 minutes"]], mn.minutesActivite, function (v) { mn.minutesActivite = +v; })]),
      mn.mode === "seance" ? el("label", {}, ["Quand le temps est fini : ", choix([["adulte", "pause : un adulte décide de continuer"], ["proposer", "pause proposée : l'enfant peut continuer"]], mn.fin, function (v) { mn.fin = v; })]) : null,
      mn.mode === "seance" ? el("label", {}, ["Nouvelle séance automatique après un repos de : ", choix([[15, "15 minutes"], [30, "30 minutes"], [60, "1 heure"], [120, "2 heures"], [0, "seulement le lendemain"]], mn.repos, function (v) { mn.repos = +v; })]) : null,
      el("p", {}, [el("b", {}, etat)]),
      mn.actif && mn.mode === "seance" ? el("div", { style: "display:flex;gap:10px;flex-wrap:wrap" }, [
        el("button", { class: "btn", onclick: function () { M.ajouterMinutes(5); MT.ecranParent("reglages"); } }, "+ 5 min"),
        el("button", { class: "btn", onclick: function () { M.ajouterMinutes(10); MT.ecranParent("reglages"); } }, "+ 10 min"),
        el("button", { class: "btn btn-principal", onclick: function () { M.nouvelleSeance(); MT.ecranParent("reglages"); } }, "Nouvelle séance (temps plein)")
      ]) : null
    ]));
    z.appendChild(el("section", {}, [el("h3", {}, "Matières en plus du programme officiel"),
      el("p", { class: "note" }, "Les activités du programme officiel 1AF (MENFP) sont toujours actives."),
      caseOption("Grammaire (un/une, un/plusieurs, ordre des mots, majuscule et point)", o, "grammaire"),
      caseOption("Histoire d'Haïti : nos héros, 1804, la devise", o, "histoire"),
      caseOption("Carte d'Haïti", o, "carte"),
      caseOption("Anglais (English Time)", o, "anglais"),
      caseOption("Drapeaux du monde", o, "drapeaux"),
      caseOption("Mots à épeler (J'épelle)", o, "epellation"),
      caseOption("Soustraction avec le signe −", o, "soustraction"),
      caseOption("Les gourdes (monnaie)", o, "monnaie"),
      caseOption("2e couplet de l'hymne", o, "couplet2"),
      caseOption("Dire aussi le nom des pays en anglais", p, "nomsDrapeauxEn")
    ]));
    var vit = el("select", {}, [["0.55", "Très lente"], ["0.7", "Lente (conseillée)"], ["0.85", "Normale"]].map(function (o) { return el("option", { value: o[0] }, o[1]); }));
    vit.value = String(p.vitesseVoix || 0.7);
    vit.addEventListener("change", sauverEt(function () { p.vitesseVoix = +vit.value; MT.audio.debloquer(); MT.audio.dire("Bonjour " + p.prenom + ". Écoute bien : combien y a-t-il de mangues ?", "fr"); }));
    var choixVoix = el("select", {}, [el("option", { value: "" }, "Automatique (la plus claire)")].concat((MT.audio.listeFr || []).map(function (v) {
      return el("option", { value: v.name }, v.name + " (" + v.lang + (v.localService ? "" : ", en ligne") + ")");
    })));
    choixVoix.value = p.voixFr || "";
    choixVoix.addEventListener("change", sauverEt(function () { p.voixFr = choixVoix.value; MT.audio.choisirVoix(); MT.audio.debloquer(); MT.audio.dire("Bonjour " + p.prenom + ", je suis ta nouvelle voix.", "fr"); }));
    z.appendChild(el("section", {}, [el("h3", {}, "Voix qui lit les consignes"),
      el("label", {}, ["Vitesse : ", vit]),
      el("label", {}, ["Voix française : ", choixVoix]),
      el("button", { class: "btn", onclick: function () { MT.audio.debloquer(); MT.audio.dire("Bonjour " + p.prenom + ". Écoute bien : combien y a-t-il de mangues ?", "fr"); } }, "🔊 Écouter un exemple"),
      el("p", { class: "note" }, "Choisissez une voix marquée sans « en ligne » : elle marche sans Internet. Sur iPad, les voix « Améliorée » ou « Premium » sont les plus claires (Réglages → Accessibilité → Contenu énoncé → Voix).")
    ]));
    z.appendChild(el("section", {}, [el("h3", {}, "Sons"),
      caseOption("Petits sons de jeu", p, "sons"),
      caseOption("Vibrations (si l'appareil le permet)", p, "vibrations"),
      el("p", { class: "note" }, MT.audio.dispo.fr ? "Voix française trouvée sur cet appareil ✔" : "⚠️ Aucune voix française hors ligne sur cet appareil : un adulte lit les consignes affichées."),
      el("button", { class: "btn", onclick: function () { MT.reglerRythmeHymne(function () { MT.ecranParent("reglages"); }); } }, "🎵 Régler le rythme de l'hymne (avec audio/hymne.mp3)")
    ]));
    var verif = caseOption("J'ai relu les contenus (lexique, histoire, drapeaux, créole)", p, "contenusVerifies");
    z.appendChild(el("section", {}, [el("h3", {}, "Vérification"), verif,
      el("p", { class: "note" }, "Les drapeaux à emblème simplifié et les phrases en créole douteuses sont marqués « À VÉRIFIER » dans les fichiers data/*.js.")]));
  }

  /* ---------------- Progrès ---------------- */
  function progres(z) {
    var toutes = MT.toutesActivites(true);
    var t = el("table", {}, [el("tr", {}, [el("th", {}, ""), el("th", {}, "Activité"), el("th", {}, "Niveau"), el("th", {}, "Réussite 1er essai"), el("th", {}, "Questions")])]);
    MT.MATIERES.forEach(function (m) {
      var acts = toutes.filter(function (a) { return a.matiere === m.id; });
      if (!acts.length) return;
      t.appendChild(el("tr", {}, el("th", { colspan: "5", style: "padding-top:14px" }, m.icone + " " + m.titre)));
      acts.forEach(function (a) {
        var s = MT.etat.stats[a.id], pct = MT.pctActivite(a.id);
        var c = pct === null ? "p-gris" : pct >= 80 ? "p-vert" : pct >= 50 ? "p-jaune" : "p-rouge";
        t.appendChild(el("tr", {}, [el("td", {}, el("span", { class: "pastille " + c })), el("td", {}, a.icone + " " + a.titre), el("td", {}, ["🌱", "🌿", "🌳"][MT.niveauDe(a.id) - 1]), el("td", {}, pct === null ? "—" : pct + " %"), el("td", {}, s ? String(s.total) : "0")]));
      });
    });
    z.appendChild(el("section", {}, [el("h3", {}, "⭐ " + MT.etat.etoiles + " étoiles — progrès par activité"), t]));
    var errs = Object.keys(MT.etat.erreurs).map(function (k) { return MT.etat.erreurs[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 10);
    z.appendChild(el("section", {}, [el("h3", {}, "Les 10 difficultés les plus fréquentes"),
      errs.length ? el("ol", {}, errs.map(function (e) { return el("li", {}, e.libelle + " (" + e.n + " fois)"); })) : el("p", { class: "note" }, "Rien à signaler pour l'instant.")]));
  }

  /* ---------------- Calendrier des mots à épeler ---------------- */
  var moisVu = null, dateChoisie = null;
  function mots(z) {
    var p = MT.etat.profil;
    // Réglages de l'année
    var rentree = el("input", { type: "date", value: p.rentree });
    rentree.addEventListener("change", sauverEt(function () { if (rentree.value) p.rentree = rentree.value; MT.ecranParent("mots"); }));
    var per = el("select", {}, [el("option", { value: "1" }, "1 semaine"), el("option", { value: "2" }, "2 semaines")]);
    per.value = String(p.periodeSemaines);
    per.addEventListener("change", sauverEt(function () { p.periodeSemaines = +per.value; MT.ecranParent("mots"); }));
    var listeConges = el("ul", {}, (p.conges || []).map(function (c, i) {
      return el("li", {}, [c.nom + " : du " + c.debut + " au " + c.fin + " ", el("button", { class: "btn", onclick: sauverEt(function () { p.conges.splice(i, 1); MT.ecranParent("mots"); }) }, "Supprimer")]);
    }));
    var cNom = el("input", { type: "text", placeholder: "Noël, Carnaval…" }), cDeb = el("input", { type: "date" }), cFin = el("input", { type: "date" });
    z.appendChild(el("section", {}, [el("h3", {}, "Année scolaire"),
      el("label", {}, ["Date de rentrée : ", rentree]),
      el("label", {}, ["Durée d'une période : ", per]),
      el("p", { class: "note" }, "Congés (semaines sans liste) :"), listeConges,
      el("label", {}, [cNom, " du ", cDeb, " au ", cFin, el("button", { class: "btn", onclick: sauverEt(function () {
        if (!cDeb.value || !cFin.value || cFin.value < cDeb.value) { alert("Indiquez une date de début et une date de fin."); return; }
        p.conges.push({ nom: cNom.value || "Congé", debut: cDeb.value, fin: cFin.value }); MT.ecranParent("mots");
      }) }, "Ajouter le congé")])
    ]));

    // Vue mois
    var auj = MT.aujourdhui();
    if (!moisVu) moisVu = MT.dateLocale(auj.getFullYear(), auj.getMonth(), 1);
    var cal = el("div", { class: "cal", role: "group", "aria-label": "Calendrier" });
    MT.JOURS.forEach(function (j) { cal.appendChild(el("div", { class: "jsem" }, j.slice(0, 3))); });
    var debut = MT.lundiDe(moisVu);
    var perCourante = MT.cal.periodeCourante();
    for (var i = 0; i < 42; i++) {
      var d = MT.ajouterJours(debut, i);
      if (i >= 35 && d.getMonth() !== moisVu.getMonth()) break;
      var info = MT.cal.infoDate(d);
      var cls = [];
      if (d.getMonth() !== moisVu.getMonth()) cls.push("hors");
      if (info.etat === "conge") cls.push("conge");
      if (info.etat === "classe" && info.periode === perCourante) cls.push("courante");
      if (d.getTime() === auj.getTime()) cls.push("aujourdhui");
      if (dateChoisie && d.getTime() === dateChoisie.getTime()) cls.push("selection");
      var pastille = null;
      if (info.etat === "classe" && (d.getDay() === 1) && info.periode < (perCourante || 999)) {
        var pc = MT.cal.pctPeriode(info.periode);
        pastille = el("span", { class: "pastille " + (pc === null ? "p-gris" : pc >= 80 ? "p-vert" : pc >= 50 ? "p-jaune" : "p-rouge") });
      }
      (function (dd) {
        cal.appendChild(el("button", { class: cls.join(" "), "aria-label": MT.dateLongue(dd), onclick: function () { dateChoisie = dd; MT.ecranParent("mots"); } }, [String(dd.getDate()), pastille]));
      })(d);
    }
    var titreMois = MT.MOIS[moisVu.getMonth()] + " " + moisVu.getFullYear();
    var panneau = el("div", { class: "liste-mots" });
    z.appendChild(el("section", {}, [el("h3", {}, "📅 Calendrier — touchez une date pour voir les mots de la période"),
      el("div", { class: "cal-entete" }, [
        el("button", { class: "btn", "aria-label": "Mois précédent", onclick: function () { moisVu = MT.dateLocale(moisVu.getFullYear(), moisVu.getMonth() - 1, 1); MT.ecranParent("mots"); } }, "◀"),
        el("strong", {}, titreMois),
        el("button", { class: "btn", onclick: function () { moisVu = null; dateChoisie = MT.aujourdhui(); MT.ecranParent("mots"); } }, "Aujourd'hui"),
        el("button", { class: "btn", "aria-label": "Mois suivant", onclick: function () { moisVu = MT.dateLocale(moisVu.getFullYear(), moisVu.getMonth() + 1, 1); MT.ecranParent("mots"); } }, "▶")
      ]),
      cal,
      el("p", { class: "note" }, [el("span", { class: "pastille p-vert" }), " ≥ 80 %  ", el("span", { class: "pastille p-jaune" }), " 50–79 %  ", el("span", { class: "pastille p-rouge" }), " < 50 %  ", el("span", { class: "pastille p-gris" }), " pas travaillée — cadre violet : période en cours, gris : congé."]),
      panneau
    ]));
    afficherPeriode(panneau, dateChoisie || auj);
  }

  function afficherPeriode(z, d) {
    var info = MT.cal.infoDate(d);
    if (info.etat === "conge") { z.appendChild(el("p", {}, "🏖️ Pas de mots cette semaine (congé).")); return; }
    if (info.etat === "avant") { z.appendChild(el("p", {}, "Cette date est avant la rentrée : pas de mots.")); return; }
    if (info.etat === "apres") { z.appendChild(el("p", {}, "Cette date est après les 30 semaines de l'année : l'enfant révise les mots « à revoir ».")); return; }
    var p = info.periode;
    var motsP = MT.cal.motsPeriode(p);
    z.appendChild(el("h3", {}, MT.cal.titrePeriode(p)));
    var STAT = { ok1: "✓ réussi du premier coup", aide: "↻ réussi après aide", revoir: "✗ à revoir" };
    motsP.forEach(function (m) {
      var r = MT.cal.resultat(p, m.mot);
      z.appendChild(el("div", { class: "mot-ligne" }, [
        el("button", { class: "btn", "aria-label": "Écouter " + m.mot, onclick: function () { MT.audio.debloquer(); MT.audio.dire(m.mot + ". " + (m.phrase || ""), m.langue === "kr" ? "kr" : "fr"); } }, "🔊"),
        el("div", {}, [el("b", {}, (m.emoji ? m.emoji + " " : "") + m.mot), el("div", { class: "note" }, m.phrase || "")]),
        el("div", { class: "note" }, r && r.statut ? STAT[r.statut] + " (" + r.essais + " essai" + (r.essais > 1 ? "s" : "") + ")" : "— pas encore vu")
      ]));
    });
    var per = MT.cal.periode(p);
    z.appendChild(el("div", { style: "display:flex;gap:10px;flex-wrap:wrap;margin-top:12px" }, [
      el("button", { class: "btn", onclick: function () { modifier(z, per); } }, "✏️ Modifier la liste"),
      el("button", { class: "btn", onclick: function () { imprimer(p, motsP); } }, "🖨️ Imprimer la liste"),
      el("button", { class: "btn btn-principal", onclick: function () { MT.epel.periode = p; MT.ouvrirMatiere("epelle"); } }, "▶ Faire travailler ces mots maintenant")
    ]));
  }

  function modifier(z, per) {
    MT.vider(z);
    per.semaines.forEach(function (k) {
      var l = MT.cal.liste(k);
      var zone = el("textarea", { "aria-label": "Mots de la semaine " + k }, l.mots.map(function (m) { return m.mot + (m.phrase ? " | " + m.phrase : ""); }).join("\n"));
      var kr = el("input", { type: "checkbox" }); kr.checked = l.mots.some(function (m) { return m.langue === "kr"; });
      z.appendChild(el("h3", {}, "Semaine " + k + (l.perso ? " (liste de l'école)" : " (liste par défaut)")));
      z.appendChild(el("p", { class: "note" }, "Un mot par ligne. Facultatif : une phrase d'exemple après « | »."));
      z.appendChild(zone);
      z.appendChild(el("label", {}, [kr, "Cette liste est en créole (pas de lecture par la voix française)"]));
      z.appendChild(el("div", { style: "display:flex;gap:10px;flex-wrap:wrap" }, [
        el("button", { class: "btn btn-principal", onclick: function () {
          var mots = zone.value.split("\n").map(function (ligne) {
            var parts = ligne.split("|"); var mot = MT.norm(parts[0]);
            return mot ? { mot: mot, phrase: (parts[1] || "").trim(), emoji: "", langue: kr.checked ? "kr" : "fr" } : null;
          }).filter(Boolean);
          if (mots.length) MT.etat.epellation.listesParent[k] = mots; else delete MT.etat.epellation.listesParent[k];
          MT.sauver(); MT.ecranParent("mots");
        } }, "Enregistrer"),
        el("button", { class: "btn", onclick: function () { delete MT.etat.epellation.listesParent[k]; MT.sauver(); MT.ecranParent("mots"); } }, "Revenir à la liste par défaut")
      ]));
    });
  }

  function imprimer(p, motsP) {
    var zi = MT.$("#zone-impression");
    MT.vider(zi).appendChild(el("div", {}, [
      el("h1", {}, "Mots à épeler — " + MT.etat.profil.prenom),
      el("p", {}, MT.cal.titrePeriode(p)),
      el("ol", {}, motsP.map(function (m) { return el("li", {}, m.mot + (m.phrase ? " — " + m.phrase : "")); }))
    ]));
    window.print();
  }

  /* ---------------- Voix ---------------- */
  function voix(z) {
    var p = MT.etat.profil, V = MT.voix;
    var ok = V.contexteOk();
    var etat = el("p", {}, "État : français : " + V.etat.fr + " — anglais : " + V.etat.en);
    var actif = el("input", { type: "checkbox", disabled: ok ? null : true }); actif.checked = p.voix.actif && ok;
    var fr = el("input", { type: "checkbox", disabled: ok ? null : true }); fr.checked = p.voix.langues.indexOf("fr") >= 0;
    var en = el("input", { type: "checkbox", disabled: ok ? null : true }); en.checked = p.voix.langues.indexOf("en") >= 0;
    function majLangues() { p.voix.langues = []; if (fr.checked) p.voix.langues.push("fr"); if (en.checked) p.voix.langues.push("en"); MT.sauver(); }
    fr.onchange = majLangues; en.onchange = majLangues;
    actif.onchange = function () {
      if (!actif.checked) { p.voix.actif = false; MT.sauver(); return; }
      V.demanderMicro().then(function () {
        p.voix.actif = true; MT.sauver();
        etat.textContent = "Chargement du moteur… (une seule fois, environ 40 Mo par langue)";
        return Promise.all(p.voix.langues.map(function (l) { return V.charger(l); }));
      }).then(function () { MT.ecranParent("voix"); }).catch(function (e) {
        p.voix.actif = false; actif.checked = false; MT.sauver();
        etat.textContent = "⚠️ " + (e && e.message ? e.message : "Micro refusé ou fichiers absents.") + " Voir le README.";
      });
    };
    var test = el("button", { class: "btn", disabled: ok ? null : true, onclick: function () {
      etat.textContent = "Dites « Haïti »…";
      V.charger("fr").then(function () { return V.ecouter(["haïti", "ayiti", "cuba", "canada", "france"], "fr"); })
        .then(function (t) { etat.textContent = t ? "Entendu : « " + t + " »" : "Rien de clair entendu. Réessayez plus près du micro."; })
        .catch(function (e) { etat.textContent = "⚠️ " + e.message; });
    } }, "🎤 Tester le micro");
    var taille = el("p", { class: "note" }, "");
    V.tailleCache().then(function (o) { if (o !== null) taille.textContent = "Place utilisée par l'application : " + Math.round(o / 1048576) + " Mo"; });
    z.appendChild(el("section", {}, [el("h3", {}, "Reconnaissance vocale hors ligne (optionnelle)"),
      ok ? null : el("p", {}, "⚠️ Indisponible ici : la voix ne marche que quand l'application est installée (adresse https ou serveur local), pas en ouvrant index.html par double-clic. Voir le README."),
      el("label", {}, [actif, "Activer la reconnaissance vocale"]),
      el("label", {}, [fr, "Français (drapeaux, « Je lis tout haut »)"]),
      el("label", {}, [en, "Anglais (« Say it! »)"]),
      etat, test, taille,
      el("button", { class: "btn btn-corail", onclick: function () { V.supprimer().then(function () { p.voix.actif = false; MT.sauver(); MT.ecranParent("voix"); }); } }, "Supprimer le modèle"),
      el("p", { class: "note" }, "Confidentialité : la voix est analysée sur l'appareil puis oubliée. Rien n'est enregistré ni envoyé. Le micro ne s'allume que quand l'enfant touche 🎤, et s'éteint tout seul.")
    ]));
  }

  /* ---------------- Sauvegarde ---------------- */
  function sauvegarde(z) {
    var fichier = el("input", { type: "file", accept: ".json,application/json" });
    fichier.onchange = function () {
      var f = fichier.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () { try { MT.importerTexte(r.result); alert("Progression importée ✔"); MT.ecranParent("sauvegarde"); } catch (e) { alert("Fichier non reconnu."); } };
      r.readAsText(f);
    };
    z.appendChild(el("section", {}, [el("h3", {}, "Sauvegarde"),
      MT.stockageDispo ? el("p", { class: "note" }, "La progression est enregistrée automatiquement sur cet appareil.") : el("p", {}, "⚠️ Le stockage est bloqué sur ce navigateur : pensez à exporter."),
      el("p", { class: "note" }, "Sur iPad/iPhone, Safari peut effacer les données après 7 jours sans utilisation : exportez régulièrement."),
      el("button", { class: "btn btn-principal", onclick: MT.exporter }, "⬇️ Exporter la progression (.json)"),
      el("label", {}, ["⬆️ Importer une progression : ", fichier]),
      el("button", { class: "btn btn-corail", onclick: function () {
        if (confirm("Remettre à zéro les étoiles et les progrès ? Les réglages et les listes de l'école sont conservés. Cette action est définitive.")) {
          var listes = MT.etat.epellation.listesParent; MT.reinitialiser(); MT.etat.epellation.listesParent = listes; MT.sauver(); MT.ecranParent("sauvegarde");
        }
      } }, "Remettre à zéro")
    ]));
  }
})();
