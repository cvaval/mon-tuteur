/* Mon tuteur — calendrier scolaire et listes de mots à épeler par période */
(function () {
  "use strict";
  var C = MT.cal = {};
  var NB_LISTES = 30;

  function profil() { return MT.etat.profil; }

  function dansConge(d) {
    var iso = MT.dateVersIso(d);
    return (profil().conges || []).some(function (c) { return c.debut && c.fin && iso >= c.debut && iso <= c.fin; });
  }
  /* Une semaine est « congé » si ses 5 jours de classe sont tous en congé */
  function semaineEnConge(lundi) {
    for (var i = 0; i < 5; i++) if (!dansConge(MT.ajouterJours(lundi, i))) return false;
    return true;
  }

  /* Table des semaines de classe : [{k, lundi, vendredi}] (k = 1..30) */
  var cache = { cle: "", table: [] };
  C.table = function () {
    var p = profil();
    var cle = p.rentree + "|" + JSON.stringify(p.conges || []);
    if (cache.cle === cle) return cache.table;
    var table = [];
    var debut = MT.isoVersDate(p.rentree) || MT.aujourdhui();
    var lundi = MT.lundiDe(debut);
    var garde = 0;
    while (table.length < NB_LISTES && garde < 80) {
      if (!semaineEnConge(lundi)) table.push({ k: table.length + 1, lundi: lundi, vendredi: MT.ajouterJours(lundi, 4) });
      lundi = MT.ajouterJours(lundi, 7);
      garde++;
    }
    cache = { cle: cle, table: table };
    return table;
  };

  /* Infos sur une date : {etat: "avant"|"conge"|"classe"|"apres", k, periode} */
  C.infoDate = function (d) {
    var t = C.table();
    if (!t.length) return { etat: "avant" };
    var lundi = MT.lundiDe(d);
    if (lundi < t[0].lundi) return { etat: "avant" };
    for (var i = 0; i < t.length; i++) {
      if (t[i].lundi.getTime() === lundi.getTime()) return { etat: "classe", k: t[i].k, periode: C.periodeDeSemaine(t[i].k) };
    }
    if (lundi > t[t.length - 1].lundi) return { etat: "apres" };
    return { etat: "conge" };
  };

  C.periodeDeSemaine = function (k) {
    var n = profil().periodeSemaines === 2 ? 2 : 1;
    return Math.ceil(k / n);
  };

  /* Détails d'une période : semaines k, dates de début / fin */
  C.periode = function (p) {
    var n = profil().periodeSemaines === 2 ? 2 : 1;
    var t = C.table();
    var ks = [];
    for (var k = (p - 1) * n + 1; k <= p * n && k <= NB_LISTES; k++) ks.push(k);
    var semaines = t.filter(function (s) { return ks.indexOf(s.k) >= 0; });
    return {
      numero: p,
      semaines: ks,
      debut: semaines.length ? semaines[0].lundi : null,
      fin: semaines.length ? semaines[semaines.length - 1].vendredi : null
    };
  };

  C.nbPeriodes = function () { return Math.ceil(NB_LISTES / (profil().periodeSemaines === 2 ? 2 : 1)); };

  /* Liste d'une semaine k : liste du parent si elle existe, sinon liste par défaut */
  C.liste = function (k) {
    var perso = MT.etat.epellation.listesParent[k];
    if (perso && perso.length) return { titre: "Liste de l'école", mots: perso, perso: true };
    var def = MT_DATA.epellation && MT_DATA.epellation.semaines ? MT_DATA.epellation.semaines.filter(function (s) { return s.semaine === k; })[0] : null;
    return def ? { titre: def.titre, mots: def.mots, perso: false } : { titre: "", mots: [], perso: false };
  };

  C.motsPeriode = function (p) {
    var res = [];
    C.periode(p).semaines.forEach(function (k) {
      C.liste(k).mots.forEach(function (m) { res.push({ mot: m.mot, phrase: m.phrase || "", emoji: m.emoji || "", langue: m.langue || "fr", k: k }); });
    });
    return res;
  };

  /* Période en cours (aujourd'hui). Avant la rentrée : 1. Pendant un congé : la précédente. Après : null. */
  C.periodeCourante = function () {
    var info = C.infoDate(MT.aujourdhui());
    if (info.etat === "classe") return info.periode;
    if (info.etat === "avant") return 1;
    if (info.etat === "apres") return null;
    // congé : dernière période commencée
    var t = C.table(), auj = MT.aujourdhui(), dern = 1;
    t.forEach(function (s) { if (s.lundi <= auj) dern = C.periodeDeSemaine(s.k); });
    return dern;
  };

  /* ---------- Résultats par période ET par mot ---------- */
  function cle(p, mot) { return "p" + p + ":" + MT.norm(mot); }
  C.resultat = function (p, mot) { return MT.etat.epellation.resultats[cle(p, mot)] || null; };
  C.noterMot = function (p, mot, juste, essais) {
    var r = MT.etat.epellation.resultats[cle(p, mot)] || { statut: "", essais: 0 };
    r.essais += essais;
    var statut = !juste ? "revoir" : (essais === 1 ? "ok1" : "aide");
    // on garde le meilleur résultat obtenu, sauf si l'enfant rate à nouveau
    var rang = { "": 0, revoir: 1, aide: 2, ok1: 3 };
    if (!juste || rang[statut] > rang[r.statut]) r.statut = statut;
    MT.etat.epellation.resultats[cle(p, mot)] = r;
  };
  C.pctPeriode = function (p) {
    var mots = C.motsPeriode(p);
    var vus = 0, ok = 0;
    mots.forEach(function (m) {
      var r = C.resultat(p, m.mot);
      if (r && r.statut) { vus++; if (r.statut === "ok1") ok++; else if (r.statut === "aide") ok += 0.5; }
    });
    if (!vus) return null;
    return Math.round(100 * ok / mots.length);
  };

  /* Mots ratés des périodes précédentes (révision espacée) */
  C.motsARevoir = function (avantP) {
    var res = [];
    for (var p = 1; p < avantP; p++) {
      C.motsPeriode(p).forEach(function (m) { var r = C.resultat(p, m.mot); if (r && r.statut === "revoir") res.push(Object.assign({ p: p }, m)); });
    }
    return res;
  };

  /* Première période passée jamais travaillée (rattrapage) */
  C.periodeARattraper = function (courante) {
    for (var p = 1; p < (courante || 1); p++) {
      var travaillee = C.motsPeriode(p).some(function (m) { var r = C.resultat(p, m.mot); return r && r.statut; });
      if (!travaillee) return p;
    }
    return null;
  };

  C.titrePeriode = function (p) {
    var per = C.periode(p);
    if (!per.debut) return "Période " + p;
    var d = per.debut, f = per.fin;
    var memeMois = d.getMonth() === f.getMonth();
    var label = profil().periodeSemaines === 2 ? "Période " + p + " (semaines " + per.semaines.join(" et ") + ")" : "Semaine " + p;
    return label + " — du " + MT.JOURS[0] + " " + d.getDate() + (memeMois ? "" : " " + MT.MOIS[d.getMonth()]) +
      " au vendredi " + f.getDate() + " " + MT.MOIS[f.getMonth()] + " " + f.getFullYear();
  };
})();
