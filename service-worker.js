/* Mon tuteur — service worker : met l'application en cache pour un usage hors ligne.
   Actif uniquement quand l'application est servie en http(s) (jamais en file://). */
var VERSION = "mon-tuteur-v10";
var FICHIERS = [
  "./", "index.html", "manifest.json", "img/icone.svg", "img/apple-touch-icon.png", "img/icone-192.png", "img/icone-512.png", "img/drapeau-haiti.png", "img/armoiries-haiti.png", "img/drapeau-republique-dominicaine.png", "css/styles.css",
  "js/outils.js", "js/stockage.js", "js/audio.js", "js/calendrier.js", "js/svg.js", "js/generateurs.js",
  "js/moteur.js", "js/minuteur.js", "js/temps.js", "js/voix.js", "js/hymne.js", "js/lecons.js", "js/carte.js", "js/parent.js", "js/app.js",
  "data/lexique.js", "data/epellation.js", "data/francais.js", "data/kreyol.js", "data/decouverte.js",
  "data/haiti.js", "data/hymne.js", "data/anglais.js", "data/drapeaux.js", "data/carte-monde.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    // fichier par fichier : un fichier manquant ne bloque pas l'installation
    return Promise.all(FICHIERS.map(function (f) { return c.add(f).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k !== VERSION && k !== "mon-tuteur-voix"; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* - Fichiers de voix (vendor/vosk, models, ~40 Mo) : cache d'abord (téléchargés une seule fois).
   - Reste de l'application : réseau d'abord (toujours à jour), puis cache si l'appareil est hors ligne. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  var voix = /\/(models|vendor\/vosk)\//.test(e.request.url);
  function telecharger() {
    return fetch(e.request).then(function (rep) {
      if (rep && rep.ok && rep.status === 200) {
        var copie = rep.clone();
        caches.open(voix ? "mon-tuteur-voix" : VERSION).then(function (c) { c.put(e.request, copie); });
      }
      return rep;
    });
  }
  if (voix) {
    e.respondWith(caches.match(e.request).then(function (r) { return r || telecharger(); }));
  } else {
    // réseau d'abord, mais pas plus de 3 s : sinon la version en cache (réseau très faible)
    var depuisCache = function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) {
        return r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error());
      });
    };
    e.respondWith(new Promise(function (resoudre) {
      var fini = false;
      var t = setTimeout(function () { depuisCache().then(function (r) { if (!fini && r && r.type !== "error") { fini = true; resoudre(r); } }); }, 3000);
      telecharger().then(function (r) { if (!fini) { fini = true; clearTimeout(t); resoudre(r); } })
        .catch(function () { if (!fini) { fini = true; clearTimeout(t); resoudre(depuisCache()); } });
    }));
  }
});
