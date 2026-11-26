/* Mon tuteur — état et sauvegarde (localStorage protégé par try/catch) */
(function () {
  "use strict";
  var CLE = "montuteur.v1";

  function rentreeParDefaut() {
    // 1er lundi d'octobre de l'année scolaire en cours
    var auj = MT.aujourdhui();
    var annee = auj.getMonth() >= 7 ? auj.getFullYear() : auj.getFullYear() - 1;
    var d = MT.dateLocale(annee, 9, 1);
    while (d.getDay() !== 1) d = MT.ajouterJours(d, 1);
    return MT.dateVersIso(d);
  }

  function etatInitial() {
    return {
      version: 1,
      profil: {
        prenom: "",
        configure: false,
        langueLecture: "fr_ecrit",          // "fr_ecrit" | "officiel"
        creoleDabord: false,
        rentree: rentreeParDefaut(),
        conges: [],                          // [{nom, debut:"AAAA-MM-JJ", fin:"AAAA-MM-JJ"}]
        periodeSemaines: 1,
        dureeSeance: 20,                     // minutes accordées par séance (minuteur visuel)
        minuteur: { actif: true, mode: "seance", minutesActivite: 5, fin: "adulte", repos: 30, voixDecompte: true },
        sons: true,
        vitesseVoix: 0.7,                    // 0.55 très lente · 0.7 lente · 0.85 normale
        voixFr: "",                          // nom de la voix française choisie par le parent ("" = automatique)
        vibrations: true,
        options: {
          grammaire: true, histoire: true, carte: true, anglais: true, francais_ecrit: true,
          soustraction: true, monnaie: false, couplet2: true, drapeaux: true, epellation: true
        },
        nomsDrapeauxEn: false,
        voix: { actif: false, langues: ["fr"] },
        contenusVerifies: false
      },
      etoiles: 0,
      niveaux: {},            // activiteId -> {niveau, seances:[pct]}
      stats: {},              // activiteId -> {ok, total, ok1}
      erreurs: {},            // cle -> {n, libelle, activite}
      aRevoir: [],            // [{activite, item}] questions à reproposer
      epellation: { listesParent: {}, resultats: {}, controle: {} },
      drapeaux: {},           // id -> nombre de fois trouvé
      autocollants: [],
      demos: {},
      minuteur: { jour: "", utiliseS: 0, bonusS: 0, dernierA: 0 },
      leconsVues: {},         // leçons « Je comprends » déjà vues
      revoirQ: {},            // activiteId -> questions générées ratées, reproposées plus tard
      reprise: null,          // {activite, index}
      parcours: null,         // {date, liste:[ids], index}
      hymneRythme: [],        // secondes par vers (réglé par le parent)
      derniereActivite: {}    // activiteId -> date iso
    };
  }

  function genre(v) { return v === null ? "null" : Array.isArray(v) ? "tableau" : typeof v; }
  function fusion(base, sauve) {
    // Ajoute les champs manquants et REMPLACE toute valeur d'un mauvais type (fichier abîmé ou trafiqué)
    if (genre(sauve) !== "object") return base;
    Object.keys(base).forEach(function (k) {
      var b = base[k], s = sauve[k];
      if (s === undefined || (b !== null && genre(s) !== genre(b))) sauve[k] = b;
      else if (genre(b) === "object" && Object.keys(b).length) fusion(b, s);
    });
    return sauve;
  }
  /* Nettoie les parties libres (dictionnaires) dont le contenu est variable */
  function nettoyer(e) {
    var lp = e.epellation.listesParent, propre = {};
    Object.keys(lp).forEach(function (k) {
      if (!/^\d+$/.test(k) || !Array.isArray(lp[k])) return;
      var mots = lp[k].filter(function (m) { return m && typeof m.mot === "string" && m.mot.trim(); }).map(function (m) {
        return { mot: MT.norm(m.mot).slice(0, 30), phrase: typeof m.phrase === "string" ? m.phrase.slice(0, 120) : "", emoji: typeof m.emoji === "string" ? m.emoji.slice(0, 8) : "", langue: m.langue === "kr" ? "kr" : "fr" };
      });
      if (mots.length) propre[k] = mots.slice(0, 20);
    });
    e.epellation.listesParent = propre;
    e.aRevoir = e.aRevoir.filter(function (r) { return r && typeof r.activite === "string"; });
    e.profil.conges = (e.profil.conges || []).filter(function (c) { return c && typeof c.debut === "string" && typeof c.fin === "string"; });
    if (!(e.etoiles >= 0)) e.etoiles = 0;
    if ([1, 2].indexOf(e.profil.periodeSemaines) < 0) e.profil.periodeSemaines = 1;
    if (!(e.profil.vitesseVoix > 0.3 && e.profil.vitesseVoix < 1.5)) e.profil.vitesseVoix = 0.7;
    if (!(e.profil.dureeSeance >= 5 && e.profil.dureeSeance <= 120)) e.profil.dureeSeance = 20;
    var mn = e.profil.minuteur;
    if (["seance", "activite"].indexOf(mn.mode) < 0) mn.mode = "seance";
    if (["adulte", "proposer"].indexOf(mn.fin) < 0) mn.fin = "adulte";
    if (!(mn.minutesActivite >= 1 && mn.minutesActivite <= 30)) mn.minutesActivite = 5;
    if (!(mn.repos >= 0 && mn.repos <= 240)) mn.repos = 30;
    var me = e.minuteur;
    ["utiliseS", "bonusS", "dernierA"].forEach(function (k) { if (!(me[k] >= 0) || me[k] > 1e13) me[k] = 0; });
    if (me.bonusS > 4 * 3600) me.bonusS = 4 * 3600;
    if (typeof e.profil.prenom !== "string") e.profil.prenom = "";
    e.profil.prenom = e.profil.prenom.slice(0, 20);
    Object.keys(e.niveaux).forEach(function (k) { var n = e.niveaux[k]; if (!n || [1, 2, 3].indexOf(n.niveau) < 0 || !Array.isArray(n.seances)) delete e.niveaux[k]; });
    return e;
  }

  MT.stockageDispo = true;

  MT.charger = function () {
    var brut = null;
    try { brut = window.localStorage.getItem(CLE); } catch (e) { MT.stockageDispo = false; }
    var etat = etatInitial();
    if (brut) {
      try { etat = nettoyer(fusion(etatInitial(), JSON.parse(brut))); }
      catch (e) {
        // sauvegarde illisible : on la met de côté (jamais écrasée en silence) et on repart à zéro
        try { window.localStorage.setItem(CLE + ".corrompu." + Date.now(), brut); } catch (x) { /* rien */ }
        etat = etatInitial();
      }
    }
    MT.etat = etat;
    return etat;
  };

  MT.sauver = function () {
    try { window.localStorage.setItem(CLE, JSON.stringify(MT.etat)); MT.stockageDispo = true; }
    catch (e) { MT.stockageDispo = false; }
  };

  MT.reinitialiser = function () {
    var profil = MT.etat.profil;
    MT.etat = etatInitial();
    MT.etat.profil = profil; // on garde les réglages du parent
    MT.sauver();
  };

  MT.exporter = function () {
    var json = JSON.stringify({ app: "Mon tuteur", exporte: new Date().toISOString(), etat: MT.etat }, null, 1);
    var nom = "mon-tuteur-" + MT.norm(MT.etat.profil.prenom || "enfant").replace(/[^a-z0-9-]/g, "") + "-" + MT.dateVersIso(MT.aujourdhui()) + ".json";
    // Dans l'application iPad (Xcode), le fichier est confié à l'iPad (menu Partager → Enregistrer dans Fichiers)
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.exporter) {
      window.webkit.messageHandlers.exporter.postMessage({ nom: nom, contenu: json });
      return;
    }
    var blob = new Blob([json], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nom;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  MT.importerTexte = function (texte) {
    var obj = JSON.parse(texte);
    var etat = obj && obj.etat ? obj.etat : obj;
    if (!etat || typeof etat !== "object" || !etat.profil || typeof etat.profil !== "object") throw new Error("Fichier non reconnu");
    var nouveau = nettoyer(fusion(etatInitial(), etat));   // lève une erreur si le contenu est inutilisable
    try { window.localStorage.setItem(CLE + ".avant-import", JSON.stringify(MT.etat)); } catch (x) { /* rien */ }
    MT.etat = nouveau;
    MT.sauver();
  };

  /* ---------- Statistiques ---------- */
  MT.noter = function (activiteId, itemCle, libelle, juste, essais) {
    var s = MT.etat.stats[activiteId] || (MT.etat.stats[activiteId] = { ok: 0, total: 0, ok1: 0 });
    s.total++;
    if (juste) { s.ok++; if (essais === 1) s.ok1++; }
    var cle = activiteId + "|" + itemCle;
    if (!juste || essais > 1) {
      var er = MT.etat.erreurs[cle] || (MT.etat.erreurs[cle] = { n: 0, libelle: libelle, activite: activiteId });
      er.n++; er.libelle = libelle;
    }
    // répétition espacée : raté → reproposé plus tard ; réussi du 1er coup → retiré
    var idx = -1;
    MT.etat.aRevoir.forEach(function (r, i) { if (r.activite === activiteId && r.item === itemCle) idx = i; });
    if (!juste || essais > 2) { if (idx < 0) MT.etat.aRevoir.push({ activite: activiteId, item: itemCle }); }
    else if (essais === 1 && idx >= 0) MT.etat.aRevoir.splice(idx, 1);
    if (MT.etat.aRevoir.length > 200) MT.etat.aRevoir.shift();
  };

  /* Questions générées ratées : gardées (5 au plus par activité) pour revenir plus tard */
  MT.revoirGenere = function (activiteId, q, juste, essais) {
    var r = MT.etat.revoirQ[activiteId] || (MT.etat.revoirQ[activiteId] = []);
    var i = -1; r.forEach(function (x, k) { if (x.id === q.id) i = k; });
    if (juste && essais === 1) { if (i >= 0) r.splice(i, 1); }
    else if (i < 0) { try { r.push(JSON.parse(JSON.stringify(q))); } catch (e) { /* rien */ } if (r.length > 5) r.shift(); }
    if (!r.length) delete MT.etat.revoirQ[activiteId];
  };

  MT.niveauDe = function (activiteId) {
    var n = MT.etat.niveaux[activiteId];
    return n ? n.niveau : 1;
  };

  /* Adapte le niveau après une séance : ↑ après 2 séances ≥ 80 %, ↓ sous 50 % */
  MT.finSeance = function (activiteId, pct) {
    var n = MT.etat.niveaux[activiteId] || (MT.etat.niveaux[activiteId] = { niveau: 1, seances: [] });
    n.seances.push(pct);
    if (n.seances.length > 6) n.seances.shift();
    var der = n.seances.slice(-2);
    var monte = false, descend = false;
    if (der.length === 2 && der[0] >= 80 && der[1] >= 80 && n.niveau < 3) { n.niveau++; n.seances = []; monte = true; }
    else if (pct < 50 && n.niveau > 1) { n.niveau--; n.seances = []; descend = true; }
    MT.etat.derniereActivite[activiteId] = MT.dateVersIso(MT.aujourdhui());
    MT.sauver();
    return { monte: monte, descend: descend, niveau: n.niveau };
  };

  MT.pctActivite = function (id) {
    var s = MT.etat.stats[id];
    if (!s || !s.total) return null;
    return Math.round(100 * s.ok1 / s.total);
  };
})();
