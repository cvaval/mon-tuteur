# Mon tuteur — guide pour les parents

**Mon tuteur** est une application d'exercices pour un enfant de 6 ans en **1ère Année Fondamentale** (Haïti). Elle fonctionne **sans Internet**.

Matières :
- Maths ;
- Lecture (en créole et en français) ;
- Mots et grammaire ;
- J'épelle ;
- Découverte (géographie, sciences) ;
- Haïti (drapeau, hymne, héros) ;
- Drapeaux du monde ;
- English.

---

## 1. Ouvrir l'application

1. Ouvrez le dossier **Mon tuteur**.
2. **Double-cliquez sur `index.html`.** L'application s'ouvre dans le navigateur (Chrome conseillé).
3. La première fois, 3 écrans demandent à l'adulte :
   - le prénom de l'enfant ;
   - la langue de lecture ;
   - la date de rentrée.

Ensuite, l'enfant touche le gros bouton vert **▶ On joue !** : l'application choisit pour lui 3 activités courtes, dont une d'épellation.

> Tout ce que l'enfant touche est dit à voix haute, si l'appareil a une voix française. Sinon, un adulte lit les consignes affichées.

## 2. Copier l'application sur une tablette ou un autre ordinateur

**Avec une clé USB ou une carte SD :**
1. Copiez **tout le dossier** `Mon tuteur` sur la clé ou la carte.
2. Recopiez-le sur l'appareil.
3. Sur une tablette Android : ouvrez l'application **Fichiers**, touchez `index.html` et choisissez **Chrome**.

**Pour l'installer comme une vraie application** (icône sur l'écran d'accueil, et obligatoire pour la reconnaissance vocale), voir la section 6.

## 2 ter. Installer sur un iPad (Apple)

Sur iPad, Safari **n'ouvre pas** une page posée dans l'application Fichiers. L'application doit donc être **installée une fois depuis une adresse sécurisée (https)**. Ensuite, elle marche **sans Internet**, comme une vraie application.

1. **C'est déjà fait :** l'application est en ligne à l'adresse **https://cvaval.github.io/mon-tuteur/** (dépôt https://github.com/cvaval/mon-tuteur).
2. **Sur l'iPad, avec Internet**, ouvrez cette adresse dans **Safari** (pas Chrome).
3. Touchez le bouton **Partager** (carré avec une flèche ↑), puis **« Sur l'écran d'accueil »**, puis **Ajouter**. L'icône du colibri apparaît.
4. **Ouvrez l'application depuis l'icône**, une première fois avec Internet. Faites le premier réglage (prénom, langue, rentrée), puis touchez quelques écrans pendant 30 secondes : l'iPad garde tout en mémoire.
5. **Vérifiez en mode avion** : l'application doit s'ouvrir et fonctionner normalement.

**Conseils pour l'iPad**
- **Voix plus claire :** Réglages → Accessibilité → Contenu énoncé → Voix → Français. Téléchargez une voix « Améliorée » ou « Premium » (Amélie ou Thomas, par exemple). Choisissez-la ensuite dans 🔒 Parent → Réglages.
- **Volume :** vérifiez que l'iPad n'est pas en mode silencieux, sinon la voix peut se taire.
- **Pour que l'enfant ne sorte pas de l'application :** Réglages → Accessibilité → **Accès guidé**. Ouvrez Mon tuteur, puis appuyez 3 fois sur le bouton latéral.
- **Sauvegarde :** l'application installée garde ses données. Exportez quand même la progression de temps en temps (🔒 Parent → Sauvegarde).
- **Mise à jour :** quand une nouvelle version est mise en ligne, ouvrez l'application avec Internet : elle se met à jour toute seule.

## 2 bis. L'espace « Je comprends » 💡

Dans **Maths**, la première carte **💡 Je comprends** ouvre une explication imagée de **l'addition à trou**, en 7 petites étapes :
1. **L'histoire :** Rose a 3 mangues et en veut 5.
2. **Le panier :** l'enfant remplit lui-même les cases vides, et la voix compte « 4, 5 ».
3. **La grenouille :** elle saute de 3 à 5 sur la bande des nombres, et l'enfant compte les sauts.
4. **Le truc à retenir :** « je pars du premier nombre, je compte jusqu'au résultat ».
5. **Deux essais tout seul.**
6. **Fin :** « ▶ Je m'entraîne » lance l'activité **Additions à trou**.

Le bouton « Suivant » ne s'allume que quand l'étape est réussie. La première fois que l'enfant ouvre *Additions à trou*, l'application lui propose l'explication (💡) ou de jouer tout de suite (▶). Après une partie à moins de 80 % de réussite, le bouton « 💡 Revoir l'explication » apparaît.

## 2 quater. La carte du monde 🌍

Dans **Découverte**, deux activités utilisent une carte du monde qui ne montre **que les pays** :
- **« La carte du monde »** :
  - l'enfant touche un pays : la voix dit son nom et la fiche montre son drapeau ;
  - Haïti est marquée d'une ⭐ « Tu es ici ! » ;
  - les boutons 🌍 Le monde, 🔎 La Caraïbe et 🗺️ Les Amériques agrandissent la carte.
- **« Où est ce pays ? »** : l'application dit le nom d'un pays, et l'enfant le touche sur la carte. Il y a 3 niveaux : la Caraïbe, puis les Amériques, puis le monde.

**Les drapeaux affichés :**
- les 30 pays de « Mes drapeaux » montrent leur vrai drapeau ;
- les autres pays montrent leur **drapeau en émoji** (bien affiché sur iPad et Android). Sur un appareil qui ne sait pas l'afficher, seul le nom apparaît.

**Fichiers et licences :**
- La carte est dans `data/carte-monde.js` (257 Ko). Elle est fabriquée une seule fois par `outils/preparer-carte.mjs` (commande : `node outils/preparer-carte.mjs`), à partir des fichiers de `outils/sources/`.
- Licences :
  - formes des pays : Natural Earth 1:50m, **domaine public** (via world-atlas 2.0.2) ;
  - noms français : i18n-iso-countries 7.11.0, **licence MIT**.

## 2 quinquies. Le minuteur visuel ⏳

Pendant les activités, un **disque coloré** se vide doucement en haut à droite. Il est aussi visible sur l'accueil. Il n'y a ni chiffres, ni tic-tac, ni sonnerie.
- **Couleurs du disque :** vert quand il reste beaucoup de temps, jaune vers la moitié, orange à la fin.
- **Quand l'enfant le touche,** la voix dit « Il te reste beaucoup de temps », « à peu près la moitié » ou « un petit peu de temps ».
- **Un seul avertissement :** quand il reste environ 20 % du temps, la voix le dit une fois, entre deux questions.
- **Jamais au milieu d'une question :** quand le temps est fini, l'enfant termine la question en cours, puis l'activité s'arrête avec ses étoiles. L'écran **« C'est l'heure de la pause ! 🌴 »** s'affiche ensuite.
- **Le temps ne compte que pendant les activités,** pas sur l'accueil ni quand l'écran est éteint.

**L'onglet « ⏳ Mon temps »** (bouton sur l'accueil, ou toucher le petit disque de l'accueil) montre un **grand minuteur en gros chiffres** (ex. « 12:30 ») avec un anneau qui se vide :
- **🎮 Mon temps de jeu :**
  - le temps qui reste dans la séance accordée ; il continue de s'écouler pendant que l'enfant regarde l'écran ;
  - le bouton **▶ Je joue** lance le parcours du jour.
- **⏱️ Minuteur libre :** 1, 2, 3, 5, 10, 15 ou 20 minutes, avec ▶ Démarrer, ⏸ Pause et ↺ Recommencer. Il sert à apprendre à sentir le temps qui passe (ranger, lire, se brosser les dents…).
- **La voix dit le temps qui reste :**
  - à chaque minute (« Il te reste 3 minutes ») et à 30 secondes ;
  - puis elle compte **10, 9, 8… jusqu'à zéro**.
- **Toucher les chiffres** fait redire le temps exact. Le bouton 🔔 / 🔕 coupe ou remet la voix du décompte.

**Réglages (🔒 Parent → Réglages → ⏳ Minuteur de l'enfant) :**
- **Le temps compte :**
  - **pour toute la séance** (par défaut, 20 minutes, de 5 à 60 minutes) ;
  - ou **pour chaque activité** (de 2 à 10 minutes ; l'enfant peut ensuite relancer un jeu).
- **Quand le temps est fini :**
  - **un adulte décide de continuer** (par défaut) : les jeux attendent, avec le bouton « 🔒 Un adulte : encore du temps » (+ 5 min, + 10 min ou nouvelle séance) ;
  - ou **pause proposée** : l'enfant peut continuer lui-même.
- **Nouvelle séance automatique** après un repos de 15 min, 30 min (par défaut), 1 h ou 2 h, ou seulement le lendemain.
- **Boutons de l'adulte :** + 5 min, + 10 min et « Nouvelle séance ». Un interrupteur éteint complètement le minuteur.

## 3. L'espace parent 🔒

Sur l'accueil, touchez **🔒 Parent** puis répondez à la multiplication. Vous y trouvez :
- **Réglages :**
  - prénom ;
  - langue de lecture ;
  - durée de séance ;
  - matières en plus du programme officiel ;
  - **voix qui lit les consignes** : vitesse (lente par défaut, ou très lente) et choix de la voix française, avec un bouton pour écouter un exemple ;
  - sons et vibrations ;
  - rythme de l'hymne.
- **Progrès :**
  - niveau 🌱 / 🌿 / 🌳 de chaque activité ;
  - % de réussite au 1er essai ;
  - les 10 difficultés les plus fréquentes.
- **📅 Mots à épeler :**
  - date de rentrée, congés et durée d'une période ;
  - **touchez une date** dans le calendrier pour voir les mots de cette période, avec le résultat de l'enfant pour chacun ;
  - boutons **Modifier la liste** (pour mettre celle de l'école), **Imprimer la liste** et **Faire travailler ces mots maintenant**.
- **🎤 Voix :** la reconnaissance vocale (voir section 6).
- **💾 Sauvegarde :** exporter, importer, remettre à zéro.

### Sauvegarde

La progression est enregistrée automatiquement sur l'appareil. **Exportez-la de temps en temps** (Espace parent → Sauvegarde → Exporter) :
- avant de changer d'appareil ;
- si vous utilisez un iPad ou un iPhone, car Safari peut tout effacer après 7 jours sans utilisation.

## 4. Ajouter des sons

La voix de l'appareil est française : **elle ne lit jamais le créole**. Le créole est donc seulement affiché.

- **Hymne chanté :** enregistrez ou procurez-vous un MP3 de *La Dessalinienne* et déposez-le sous le nom **`audio/hymne.mp3`**.
  - Le bouton 🎵 « Chanter » de l'écran *Notre hymne* le jouera.
  - Pour que les vers s'allument en même temps que le chant : Espace parent → Réglages → **Régler le rythme de l'hymne**, puis touchez « Vers suivant » au début de chaque vers.
- **Sons en créole :** le dossier `audio/kreyol/` est prévu pour de futurs enregistrements.

## 5. Ajouter ou modifier des questions

Les questions sont dans le dossier `data/`, un fichier par matière. On peut les ouvrir avec un simple éditeur de texte.

| Fichier | Contenu |
|---|---|
| `lexique.js` | les ≈150 mots illustrés (français, créole, anglais), qui servent à de nombreux jeux |
| `epellation.js` | les 30 listes de mots à épeler (ou utilisez plutôt l'espace parent) |
| `francais.js`, `kreyol.js` | lecture et français oral |
| `decouverte.js`, `haiti.js`, `anglais.js` | découverte du monde, Haïti, anglais |
| `drapeaux.js` | les 30 drapeaux dessinés |
| `hymne.js` | **ne pas modifier** : texte officiel de l'hymne |

Le format exact est décrit dans `SPEC_DONNEES.md`. Après une modification, ouvrez **`tests.html`** : la page doit afficher « ✔ Tout est bon ».

**À relire par un adulte :** les lignes marquées `// À VÉRIFIER` (drapeaux à emblème simplifié, mots créoles douteux). Ensuite, cochez « J'ai relu les contenus » dans l'espace parent.

## 6. Reconnaissance vocale (facultatif)

Avec ce module, l'enfant peut **parler** à l'application : il dit le nom d'un pays, lit un mot tout haut, ou dit un mot en anglais.
- Tout se passe **sur l'appareil** : la voix n'est jamais enregistrée ni envoyée.
- Sans ce module, ces jeux marchent quand même : l'enfant dit sa réponse tout haut, écoute la bonne réponse, puis touche 👍 ou 🔁.

**Pourquoi c'est plus compliqué :** les navigateurs refusent le micro quand on ouvre `index.html` par double-clic. Il faut donc **installer** l'application depuis une adresse sécurisée (https). Une fois installée, elle marche **hors ligne**.

### Étapes, à faire une seule fois par un adulte, avec Internet

1. **Télécharger la bibliothèque vosk-browser.**
   - Récupérez le fichier `vosk.js` du paquet npm officiel `vosk-browser`, par exemple version 0.0.8 : <https://www.npmjs.com/package/vosk-browser>, dossier `dist/`.
   - Déposez-le dans `vendor/vosk/vosk.js`.
2. **Télécharger les modèles.**
   - Ils viennent de la page officielle <https://alphacephei.com/vosk/models> :
     - français : `vosk-model-small-fr-0.22` ;
     - anglais, facultatif : `vosk-model-small-en-us-0.15`.
   - Ils sont fournis en `.zip`, alors que vosk-browser attend en général une archive **`.tar.gz`**. Décompressez le `.zip`, puis recréez l'archive, par exemple sur Mac ou Linux :
     ```bash
     tar -czf vosk-model-small-fr.tar.gz vosk-model-small-fr-0.22
     ```
   - Déposez le résultat dans `models/vosk-model-small-fr.tar.gz` (et `models/vosk-model-small-en-us.tar.gz` pour l'anglais).
   - Si le chargement échoue, vérifiez dans la documentation de vosk-browser le format attendu par la version utilisée.
3. **Mettre l'application en ligne une fois**, par exemple avec GitHub Pages (gratuit) en y déposant tout le dossier, **ou** la lancer sur un ordinateur avec un petit serveur local :
   ```bash
   python3 -m http.server 8000
   ```
   puis ouvrez `http://localhost:8000`.
4. **Sur la tablette**, ouvrez l'adresse dans Chrome, puis choisissez « Ajouter à l'écran d'accueil » ou « Installer l'application ».
5. **Ouvrez l'application installée**, puis allez dans Espace parent → 🎤 Voix :
   - cochez « Activer » et autorisez le micro ;
   - attendez la fin du chargement (environ 40 Mo par langue) ;
   - touchez « Tester le micro ».
6. **Vérifiez en mode avion** que tout fonctionne encore.

**Limites :**
- la reconnaissance se trompe parfois avec une voix d'enfant ou dans le bruit : après 2 essais non compris, l'application passe d'elle-même au mode 👍 / 🔁 ;
- pas de reconnaissance du créole ;
- elle marche mieux sur Android avec Chrome que sur iPad ;
- **ce module n'a pas pu être essayé avec un vrai micro lors de sa création** : testez-le avant de compter dessus.

## 7. Ce que l'application respecte

- **Programme officiel 1AF (MENFP)** : nombres jusqu'à 69, additions sans retenue (somme < 70), additions à trou, heure exacte, moitié et quart, jours de la semaine, paysages, drapeau du 18 mai, hymne… Les ajouts (grammaire, héros, anglais, drapeaux, soustraction, monnaie) se désactivent dans l'espace parent.
- **Simplicité :**
  - un seul geste : toucher = j'entends et je choisis, ✓ = je valide ;
  - des boutons qui ne bougent pas ;
  - un **minuteur visuel** doux : un disque coloré qui se vide, sans chiffres ni sonnerie (voir section 2 quinquies) ;
  - une pause proposée après la durée choisie.
- **Vie privée :** aucune publicité, aucun lien externe, aucune donnée envoyée.

## 8. Fichiers techniques

```
index.html          page principale
tests.html          tests automatiques (à ouvrir après une modification)
css/styles.css      apparence
js/                 code (moteur, maths, calendrier, voix, espace parent…)
data/               contenus pédagogiques
audio/              sons facultatifs (hymne.mp3, kreyol/)
vendor/vosk/, models/   reconnaissance vocale (facultatif)
manifest.json, service-worker.js   installation hors ligne
```
