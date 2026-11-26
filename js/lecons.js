/* Mon tuteur — espace « Je comprends » : explications imagées, interactives et simples
 * Chaque leçon est une suite d'étapes courtes. L'enfant agit (toucher, compter, sauter),
 * la voix raconte, et le bouton « Suivant » ne s'allume que quand l'étape est réussie.
 */
(function () {
  "use strict";
  var el = MT.el;

  MT.LECONS = [];

  /* ---------- Petits éléments réutilisables ---------- */
  function equation(a, b, c, trouPos) {
    // trouPos : "b" (a + ? = c) ou "a" (? + b = c)
    var trou = el("span", { class: "trou", "aria-label": "nombre caché" }, "?");
    var parts = trouPos === "a" ? [trou, "+", String(b), "=", String(c)] : [String(a), "+", trou, "=", String(c)];
    return { noeud: el("div", { class: "equation", "aria-label": "équation" }, parts.map(function (p) { return typeof p === "string" ? el("span", {}, p) : p; })), trou: trou };
  }
  function remplirTrou(eq, valeur) { eq.trou.textContent = String(valeur); eq.trou.classList.add("rempli"); }

  /* Panier : a objets + (c - a) cases vides. Si interactif, toucher une case vide y ajoute un objet. */
  function panier(a, c, e, interactif, surAjout) {
    var z = el("div", { class: "emplacements" });
    var ajoutes = 0;
    for (var i = 0; i < a; i++) z.appendChild(el("span", { class: "empl plein", "aria-hidden": "true" }, e));
    var vides = [];
    for (var j = 0; j < c - a; j++) {
      var v = interactif ? el("button", { class: "empl vide", "aria-label": "case vide" }, "❔") : el("span", { class: "empl vide", "aria-hidden": "true" }, "❔");
      vides.push(v); z.appendChild(v);
    }
    if (interactif) {
      vides.forEach(function (v) {
        v.addEventListener("click", function () {
          if (!v.classList.contains("vide")) return;
          // on remplit toujours la première case vide, pour compter dans l'ordre
          var cible = vides.filter(function (x) { return x.classList.contains("vide"); })[0];
          cible.classList.remove("vide"); cible.classList.add("plein", "ajoute"); cible.textContent = e;
          ajoutes++;
          MT.audio.sonToucher(); MT.vibrer(15);
          surAjout(ajoutes, a + ajoutes);
        });
      });
    }
    return { noeud: z, vides: vides };
  }

  /* =================================================================
     Leçon : l'addition à trou
     ================================================================= */
  MT.LECONS.push({
    id: "lecon-trou", matiere: "maths", activite: "m-trou",
    titre: "Comprendre l'addition à trou", titre_kr: "Konprann adisyon ak twou", icone: "💡",
    etapes: [
      /* 1. L'histoire */
      function (z, api) {
        var eq = equation(3, 2, 5, "b");
        z.appendChild(el("div", { class: "recit" }, ["🧺 Rose a 3 mangues dans son panier.", el("br"), "Elle veut 5 mangues.", el("small", { lang: "ht" }, "Rose gen 3 mango nan panye li. Li vle 5 mango.")]));
        z.appendChild(panier(3, 5, "🥭", false).noeud);
        z.appendChild(eq.noeud);
        z.appendChild(el("div", { class: "recit" }, "Combien de mangues manque-t-il ? C'est le nombre caché !"));
        api.raconter("Rose a 3 mangues dans son panier. Elle veut 5 mangues. Combien de mangues manque-t-il ? C'est le nombre caché, sous le point d'interrogation !");
        api.pret();
      },
      /* 2. À toi : remplir le panier */
      function (z, api) {
        var eq = equation(3, 2, 5, "b");
        var compteur = el("div", { class: "compteur", "aria-live": "polite" }, "");
        z.appendChild(el("div", { class: "recit" }, ["👆 Touche les cases vides pour ajouter des mangues.", el("small", { lang: "ht" }, "Touche kare vid yo pou ajoute mango.")]));
        var p = panier(3, 5, "🥭", true, function (ajoutes, total) {
          compteur.textContent = "J'ajoute " + ajoutes + " mangue" + (ajoutes > 1 ? "s" : "") + " → ça fait " + total;
          MT.audio.dire(String(total), "fr");
          if (total === 5) {
            remplirTrou(eq, 2); api.pret();
            setTimeout(function () {
              api.raconter("Bravo ! Le panier est plein. On a ajouté 2 mangues. Le nombre caché est 2. 3 plus 2 égale 5.");
              MT.audio.sonJuste();
            }, 600);
          }
        });
        z.appendChild(p.noeud); z.appendChild(compteur); z.appendChild(eq.noeud);
        api.raconter("À toi ! Touche les cases vides pour ajouter des mangues. Compte avec moi à partir de 3.");
        api.cibles([p.vides[0]]);
      },
      /* 3. La bande des nombres : la grenouille saute */
      function (z, api) {
        var depart = 3, but = 5, pos = depart, sauts = 0;
        var eq = equation(depart, but - depart, but, "b");
        var compteur = el("div", { class: "compteur", "aria-live": "polite" }, "");
        var bande = el("div", { class: "bande", role: "group", "aria-label": "Bande des nombres" });
        var cases = [];
        for (var n = 1; n <= 8; n++) {
          (function (n) {
            var b = el("button", { class: "case-n" + (n === depart ? " depart" : "") + (n === but ? " but" : ""), "aria-label": String(n) }, String(n));
            b.addEventListener("click", function () {
              if (pos >= but) return;
              if (n !== pos + 1) { MT.audio.dire("Saute sur le nombre juste après " + pos + " !", "fr"); return; }
              cases[pos - 1].querySelector(".grenouille").remove();
              pos = n; sauts++;
              b.classList.add("passe"); b.appendChild(el("span", { class: "grenouille", "aria-hidden": "true" }, "🐸"));
              MT.audio.sonToucher();
              compteur.textContent = sauts + " saut" + (sauts > 1 ? "s" : "");
              MT.audio.dire(sauts + (sauts > 1 ? " sauts" : " saut"), "fr");
              if (pos === but) {
                remplirTrou(eq, sauts); api.pret();
                setTimeout(function () { api.raconter("Bravo ! La grenouille a fait 2 sauts pour aller de 3 à 5. Le nombre caché est 2."); MT.audio.sonJuste(); }, 700);
              }
            });
            if (n === depart) b.appendChild(el("span", { class: "grenouille", "aria-hidden": "true" }, "🐸"));
            cases.push(b); bande.appendChild(b);
          })(n);
        }
        z.appendChild(el("div", { class: "recit" }, ["🐸 La grenouille est sur 3. Elle veut aller sur 5 🚩.", el("br"), "Fais-la sauter, case par case !", el("small", { lang: "ht" }, "Krapo a sou 3. Li vle ale sou 5. Fè l sote.")]));
        z.appendChild(bande); z.appendChild(compteur); z.appendChild(eq.noeud);
        api.raconter("Une autre façon : la grenouille est sur le 3. Elle veut aller sur le 5. Touche le nombre suivant pour la faire sauter, et compte les sauts.");
        api.cibles([cases[depart]]);
      },
      /* 4. Ce qu'il faut retenir */
      function (z, api) {
        z.appendChild(el("div", { class: "recit" }, "⭐ Le truc à retenir"));
        z.appendChild(el("div", { class: "retenir" }, [
          el("div", { class: "etape-r" }, [el("b", {}, "1"), "Je pars du premier nombre : 3"]),
          el("div", { class: "etape-r" }, [el("b", {}, "2"), "Je compte jusqu'au résultat : 4, 5"]),
          el("div", { class: "etape-r" }, [el("b", {}, "3"), "J'ai compté 2 nombres : le nombre caché est 2 !"])
        ]));
        var eq = equation(3, 2, 5, "b"); remplirTrou(eq, 2);
        z.appendChild(eq.noeud);
        api.raconter("Le truc à retenir. Un : je pars du premier nombre, 3. Deux : je compte jusqu'au résultat, 4, 5. Trois : j'ai compté 2 nombres, alors le nombre caché est 2 !");
        api.pret();
      },
      /* 5 et 6. Essaie tout seul (nombres au hasard) */
      essaiSeul, essaiSeul
    ]
  });

  function essaiSeul(z, api) {
    var e = MT.unParmi(["🍊", "🍌", "🐟", "🎈", "⭐"]);
    var c = MT.alea(4, 9), a = MT.alea(1, c - 2), x = c - a;
    var eq = equation(a, x, c, "b");
    var compteur = el("div", { class: "compteur", "aria-live": "polite" }, "");
    z.appendChild(el("div", { class: "recit" }, ["🙋 À toi tout seul ! Il y a " + a + ". Il en faut " + c + ".", el("small", { lang: "ht" }, "Ou menm ! Gen " + a + ". Fòk gen " + c + ".")]));
    var p = panier(a, c, e, true, function (aj, total) { compteur.textContent = "+" + aj + " → " + total; MT.audio.dire(String(total), "fr"); });
    z.appendChild(p.noeud); z.appendChild(eq.noeud); z.appendChild(compteur);
    var choix = MT.melanger([x, x + 1, Math.max(1, x - 1) === x ? x + 2 : Math.max(1, x - 1)]);
    var zc = el("div", { class: "choix-liste" });
    var fini = false;
    choix.forEach(function (v) {
      var b = el("button", { class: "choix", "aria-label": String(v) }, el("span", { class: "tx", style: "font-size:40px" }, String(v)));
      b.addEventListener("click", function () {
        if (fini) return;
        MT.audio.sonToucher();
        if (v === x) {
          fini = true; b.classList.add("juste"); remplirTrou(eq, x); MT.audio.sonJuste();
          api.raconter("Oui ! " + a + " plus " + x + " égale " + c + ". Bravo !"); api.pret();
        } else {
          b.classList.add("faux"); setTimeout(function () { b.classList.remove("faux"); }, 900);
          MT.audio.sonEncore();
          api.raconter("Pas encore. Remplis les cases vides et compte-les !");
          p.vides.forEach(function (vv) { if (vv.classList.contains("vide")) { vv.classList.remove("rebond"); void vv.offsetWidth; vv.classList.add("rebond"); } });
        }
      });
      zc.appendChild(b);
    });
    z.appendChild(el("div", { class: "recit", style: "font-size:20px" }, "Quel est le nombre caché ? Touche la bonne réponse."));
    z.appendChild(zc);
    api.raconter("À toi tout seul ! Il y a " + a + ". Il en faut " + c + ". Quel est le nombre caché ? Tu peux remplir les cases pour t'aider.");
  }

  /* =================================================================
     Lecteur de leçon
     ================================================================= */
  MT.ouvrirLecon = function (lecon, retour) {
    if (typeof lecon === "string") lecon = MT.LECONS.filter(function (l) { return l.id === lecon; })[0];
    if (!lecon) return;
    if (MT.minuteur && MT.minuteur.seanceFinie()) { MT.minuteur.ecranPause(); return; }
    retour = retour || function () { MT.ouvrirMatiere(lecon.matiere); };
    var app = MT.$("#app");
    var i = 0, narration = "";

    function rendre() {
      if (MT.minuteur && MT.minuteur.seanceFinie()) { MT.minuteur.ecranPause(); return; }
      MT.audio.stop();
      var total = lecon.etapes.length + 1; // + écran final
      var points = el("div", { class: "points-etapes", "aria-label": "Étape " + (i + 1) + " sur " + total });
      for (var k = 0; k < total; k++) points.appendChild(el("span", { class: k <= i ? "fait" : "" }));
      var zone = el("div", { class: "etape" });
      var btnPrec = el("button", { class: "btn btn-effacer", "aria-label": "Étape précédente", onclick: function () { if (i > 0) { i--; rendre(); } } }, "◀");
      var btnSuiv = el("button", { class: "btn btn-valider", "aria-label": "Étape suivante", disabled: true, onclick: function () { i++; rendre(); } }, "▶");
      if (i === 0) btnPrec.classList.add("cache");
      var ecran = el("section", { class: "ecran lecon exercice" }, [
        el("div", { class: "barre-haut" + (MT.minuteur && MT.minuteur.actif() && MT.minuteur.mode() === "seance" ? " avec-minuteur" : "") }, [
          el("button", { class: "btn btn-rond", "aria-label": "Retour", onclick: function () { MT.audio.stop(); retour(); } }, "🏠"),
          points,
          MT.minuteur ? MT.minuteur.noeud("lecon") : null,
          el("button", { class: "btn btn-rond btn-jaune", "aria-label": "Réécouter", onclick: function () { MT.audio.dire(narration, "fr"); } }, "🔊")
        ]),
        el("h2", { style: "text-align:center;margin:8px 0 0;font-size:22px" }, lecon.icone + " " + lecon.titre),
        zone,
        el("div", { class: "barre-bas" }, [btnPrec, btnSuiv])
      ]);
      MT.vider(app).appendChild(ecran);

      if (i >= lecon.etapes.length) { final(zone, btnSuiv, btnPrec); return; }
      var api = {
        raconter: function (t) { narration = t; MT.audio.dire(t, "fr"); },
        pret: function () { btnSuiv.disabled = false; btnSuiv.classList.add("pret"); },
        cibles: function (c) { setTimeout(function () { if (c[0] && document.body.contains(c[0])) { c[0].classList.remove("rebond"); void c[0].offsetWidth; c[0].classList.add("rebond"); } }, 1200); }
      };
      lecon.etapes[i](zone, api);
    }

    function final(zone, btnSuiv, btnPrec) {
      btnSuiv.classList.add("cache");
      MT.etat.leconsVues = MT.etat.leconsVues || {};
      var premiereFois = !MT.etat.leconsVues[lecon.id];
      MT.etat.leconsVues[lecon.id] = true;
      if (premiereFois) { MT.etat.etoiles += 2; if (MT.verifierAutocollants) MT.verifierAutocollants(); }
      MT.sauver();
      MT.confettis(); MT.audio.sonFete();
      var act = lecon.activite ? MT.activite(lecon.activite) : null;
      zone.appendChild(el("div", { class: "gros", style: "font-size:84px" }, "🏆"));
      zone.appendChild(el("div", { class: "recit" }, ["Tu as compris, " + MT.etat.profil.prenom + " !", premiereFois ? el("small", {}, "+2 ⭐") : null]));
      zone.appendChild(el("div", { class: "boutons", style: "display:flex;gap:14px;flex-wrap:wrap;justify-content:center" }, [
        act ? el("button", { class: "btn btn-principal", onclick: function () { MT.demarrer(act, { sansLecon: true, onFin: function () { MT.ouvrirMatiere(lecon.matiere); }, onQuitter: function () { MT.ouvrirMatiere(lecon.matiere); } }); } }, "▶ Je m'entraîne") : null,
        el("button", { class: "btn btn-violet", onclick: function () { i = 0; rendre(); } }, "🔁 Revoir")
      ]));
      narration = "Bravo, tu as compris ! Maintenant, on s'entraîne.";
      MT.audio.dire(narration, "fr");
    }

    rendre();
  };

  MT.leconsDe = function (matiere) { return MT.LECONS.filter(function (l) { return l.matiere === matiere; }); };
})();
