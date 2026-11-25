/* Mon tuteur — écran « Notre hymne » et petits jeux sur La Dessalinienne */
(function () {
  "use strict";
  var el = MT.el;
  function H() { return MT_DATA.hymne || null; }
  function couplets() {
    var h = H(); if (!h) return [];
    var c = [{ n: 1, vers: h.HYMNE_COUPLET_1 || [] }];
    if (MT.etat.profil.options.couplet2 && h.HYMNE_COUPLET_2 && h.HYMNE_COUPLET_2.length) c.push({ n: 2, vers: h.HYMNE_COUPLET_2 });
    return c.filter(function (x) { return x.vers.length; });
  }

  function infoMot(mot) {
    var h = H();
    return h.mots.filter(function (m) { return MT.norm(m.cle) === MT.norm(mot); })[0] || null;
  }

  /* Un vers avec ses mots-clés soulignés */
  function rendreVers(texte, onMot) {
    var cles = H().mots.map(function (m) { return m.cle; });
    var morceaux = texte.split(/(\s+|,)/);
    var parts = morceaux.map(function (m) {
      var propre = m.replace(/[^A-Za-zÀ-ÿ']/g, "");
      if (cles.some(function (c) { return MT.norm(c) === MT.norm(propre); })) {
        return el("span", { class: "mot-cle", onclick: function (e) { e.stopPropagation(); onMot(propre); } }, m);
      }
      return document.createTextNode(m);
    });
    return parts;
  }

  var bulle = null;
  function fermerBulle() { if (bulle) { bulle.remove(); bulle = null; } }
  function montrerMot(mot) {
    fermerBulle();
    var i = infoMot(mot); if (!i) return;
    bulle = el("div", { class: "bulle-mot", role: "dialog", onclick: fermerBulle }, [
      el("div", { style: "font-size:56px" }, i.emoji), el("b", {}, i.cle), el("p", {}, i.texte), el("p", { class: "note" }, "Touche pour fermer.")
    ]);
    document.body.appendChild(bulle);
    MT.audio.dire(i.cle + ". " + i.texte, "fr");
  }

  MT.ecranHymne = function (retour) {
    var app = MT.$("#app");
    var cs = couplets();
    var numero = 0;
    var stop = false;
    function rendre() {
      fermerBulle(); MT.audio.stop(); MT.audio.arreterFichier();
      var c = cs[numero];
      var lignes = [];
      var liste = el("div", { class: "hymne-vers" });
      c.vers.forEach(function (v, i) {
        var b = el("button", { class: "vers", "aria-label": v, onclick: function () { stop = true; surligner(i); MT.audio.dire(v, "fr"); } }, rendreVers(v, montrerMot));
        lignes.push(b); liste.appendChild(b);
      });
      function surligner(i) { lignes.forEach(function (l, k) { l.classList.toggle("actif", k === i); }); if (lignes[i] && lignes[i].scrollIntoView) lignes[i].scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      function toutLeCouplet() {
        stop = false;
        var i = 0;
        (function suivant() {
          if (stop || i >= c.vers.length || !document.body.contains(liste)) { surligner(-1); return; }
          surligner(i);
          MT.audio.dire(c.vers[i], "fr").then(function () { i++; setTimeout(suivant, 250); });
        })();
      }
      function chanter() {
        stop = true;
        var rythme = MT.etat.hymneRythme || [];
        var debut = Date.now();
        MT.audio.fichier("audio/hymne.mp3").then(function (ok) { if (!ok) MT.modale("L'enregistrement de l'hymne n'est pas encore installé.", [{ texte: "OK", classe: "btn-principal" }], el("p", { class: "note" }, "Un adulte peut déposer le fichier audio/hymne.mp3 (voir le README).")); surligner(-1); });
        if (rythme.length && numero === 0) {
          rythme.forEach(function (t, i) { setTimeout(function () { if (document.body.contains(liste)) surligner(i); }, t * 1000); });
        }
        void debut;
      }
      var btnMaison = el("button", { class: "btn btn-rond", "aria-label": "Retour", onclick: function () { stop = true; MT.audio.stop(); MT.audio.arreterFichier(); fermerBulle(); (retour || MT.accueil)(); } }, "🏠");
      var onglets = cs.length > 1 ? el("div", { class: "onglets" }, cs.map(function (x, k) {
        return el("button", { class: "btn" + (k === numero ? " actif" : ""), onclick: function () { numero = k; rendre(); } }, "Couplet " + x.n);
      })) : null;
      MT.vider(app).appendChild(el("section", { class: "ecran ecran-hymne" }, [
        el("div", { class: "entete" }, [btnMaison, el("h2", {}, "🎶 Notre hymne"), el("div", { class: "drapeau-flotte", html: MT.svg.drapeau("haiti"), style: "margin-left:auto;width:90px" }), MT.minuteur ? MT.minuteur.noeud("ecran") : null]),
        el("p", { class: "consigne" }, [el("span", { class: "fr", style: "font-size:22px" }, H().titre), el("div", { class: "kr", lang: "ht" }, "Touche yon vè pou tande l. Touche mo ki souliye yo pou konprann yo.")]),
        onglets,
        el("div", { class: "boutons", style: "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:12px" }, [
          el("button", { class: "btn btn-principal", onclick: toutLeCouplet }, "▶ Tout le couplet"),
          el("button", { class: "btn btn-jaune", onclick: chanter }, "🎵 Chanter")
        ]),
        el("div", { class: "zone-jeu", style: "justify-content:flex-start" }, liste)
      ]));
      setTimeout(function () { MT.audio.dire("Notre hymne national, La Dessalinienne. Touche un vers pour l'entendre.", "fr"); }, 300);
    }
    if (!cs.length) { MT.modale("Le texte de l'hymne est absent.", [{ texte: "OK", action: retour || MT.accueil }]); return; }
    rendre();
  };

  /* Réglage du rythme par le parent : un toucher par vers pendant l'enregistrement */
  MT.reglerRythmeHymne = function (fini) {
    var vers = (H() && H().HYMNE_COUPLET_1) || [];
    var temps = [], debut = 0, i = 0;
    var info = el("p", {}, "Touche « Vers suivant » au début de chaque vers du couplet 1.");
    var ligne = el("p", { style: "font-weight:900;font-size:22px" }, "");
    var btn = el("button", { class: "btn btn-principal" }, "▶ Démarrer");
    var fond = MT.modale("Rythme de l'hymne", [{ texte: "Annuler", action: function () { MT.audio.arreterFichier(); } }], el("div", {}, [info, ligne, btn]));
    btn.onclick = function () {
      if (!debut) {
        MT.audio.fichier("audio/hymne.mp3").then(function (ok) { if (!ok && i === 0) { info.textContent = "Fichier audio/hymne.mp3 introuvable."; } });
        debut = Date.now(); btn.textContent = "Vers suivant ⏭"; ligne.textContent = vers[0]; temps.push(0); i = 1; return;
      }
      temps.push((Date.now() - debut) / 1000);
      ligne.textContent = vers[i] || "";
      i++;
      if (i > vers.length - 1 && temps.length >= vers.length) {
        MT.etat.hymneRythme = temps.slice(0, vers.length); MT.sauver();
        MT.audio.arreterFichier(); fond.remove(); if (fini) fini();
      }
    };
  };

  /* ---------- Activités ---------- */
  function tousLesVers() { var r = []; couplets().forEach(function (c) { c.vers.forEach(function (v) { r.push({ c: c.n, v: v }); }); }); return r; }
  var MOTS_TROU = ["unis", "Ancêtres", "traîtres", "maîtres", "Pays", "joyeux", "Patrie", "Aïeux", "champ", "âme", "sol", "rangs"];

  MT_DATA.activites.push({ id: "hy-ecran", matiere: "haiti", titre: "Notre hymne", titre_kr: "Im nasyonal nou", icone: "🎶", officiel: true, ecran: true });
  MT_DATA.activites.push({ id: "hy-trou", matiere: "haiti", titre: "Le mot qui manque", titre_kr: "Mo ki manke a", icone: "🧩", officiel: true, genere: true,
    generer: function (niv, n) {
      var vs = tousLesVers().filter(function (x) { return niv > 1 || x.c === 1; });
      var res = [], vus = {};
      MT.melanger(vs).forEach(function (x) {
        if (res.length >= n || vus[x.v]) return;
        var mots = x.v.split(" ").map(function (m) { return m.replace(/,/g, ""); });
        var cand = mots.filter(function (m) { return MOTS_TROU.indexOf(m) >= 0; });
        if (!cand.length) return;
        vus[x.v] = true;
        var m = MT.unParmi(cand);
        var leurres = MT.prendre(MOTS_TROU.filter(function (z) { return mots.indexOf(z) < 0; }), niv === 3 ? 3 : 2);
        var ch = [m].concat(leurres);
        res.push({ id: "hy-trou-" + x.v + m, type: "choix", consigne: "Quel mot manque dans l'hymne ?", consigne_kr: "Ki mo ki manke nan im nan ?",
          visuel: { texte: x.v.replace(m, "___") }, choix: ch.map(function (z) { return { texte: z }; }), reponse: 0,
          indice: "Chante le vers dans ta tête.", explication: "Le vers complet : « " + x.v + " »." });
      });
      return res;
    } });
  MT_DATA.activites.push({ id: "hy-ordre", matiere: "haiti", titre: "Les vers dans l'ordre", titre_kr: "Vè yo nan lòd", icone: "🔢", officiel: true, genere: true, nb: 3,
    generer: function (niv, n) {
      var res = [];
      couplets().forEach(function (c) {
        if (c.n === 2 && niv < 3) return;
        var taille = niv === 1 ? 3 : 4;
        for (var d = 0; d + taille <= c.vers.length; d++) {
          var bloc = c.vers.slice(d, d + taille);
          // éviter des vers identiques dans un même bloc
          if (bloc.some(function (v, i) { return bloc.indexOf(v) !== i; })) continue;
          res.push({ id: "hy-ordre-" + c.n + "-" + d, type: "ordre", consigne: "Remets les vers dans l'ordre de l'hymne.", consigne_kr: "Mete vè yo nan lòd im nan.",
            choix: bloc.map(function (v) { return { texte: v }; }), indice: "Le premier vers est : « " + bloc[0] + " ».", explication: "L'ordre est : " + bloc.join(" / ") + "." });
        }
      });
      return MT.melanger(res).slice(0, n);
    } });
})();
