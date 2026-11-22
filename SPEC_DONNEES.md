# Spécification des fichiers de données — « Mon tuteur »

Tous les fichiers `data/*.js` sont des scripts classiques (pas de modules, pas de fetch), chargés par `<script src>` depuis `file://`.
Chaque fichier commence par :

```js
window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };
```

puis **ajoute** ses données (`MT_DATA.activites.push(...)`, `MT_DATA.lexique.push(...)`, etc.). Ne jamais réassigner `MT_DATA`.

JavaScript strict ES2017 maximum (pas de `?.`, pas de `??`), guillemets doubles, fichiers UTF-8. Vérifier la syntaxe avec `node --check fichier.js`.

## 1. Activité

```js
{
  id: "fr-saluer",                 // unique, kebab-case, préfixé par la matière
  matiere: "lecture" | "mots" | "decouverte" | "haiti" | "english" | "maths" | "drapeaux" | "epelle",
  titre: "Je dis bonjour",         // français, 4 mots max
  titre_kr: "Mwen di bonjou",      // créole (graphie officielle IPN 1979)
  icone: "👋",                     // 1 émoji Unicode ≤ 12
  officiel: true,                  // true = programme MENFP 1AF ; false = enrichissement
  option: "grammaire",             // seulement si officiel:false — clé d'option parent : "grammaire" | "histoire" | "carte" | "anglais" | "francais_ecrit" | "monnaie"
  items: [ /* 8 à 16 questions, mélangeant niveaux 1, 2 et 3 */ ]
}
```

## 2. Question (item)

Champs communs :

```js
{
  id: "fr-saluer-01",              // unique
  type: "choix" | "ordre" | "autoeval",
  niveau: 1 | 2 | 3,               // 🌱 / 🌿 / 🌳
  consigne: "Que dit Rose le matin ?",   // FRANÇAIS, ≤ 12 mots, sera LUE par la voix française
  consigne_kr: "Kisa Rose di le maten ?",// créole, AFFICHÉ seulement (jamais lu)
  dire: "Bonjour, madame !",       // optionnel : texte lu après la consigne (dialogue, mot à écouter…)
  dire_lang: "fr" | "en",          // optionnel, langue de `dire` (défaut "fr")
  visuel: { emoji: "🌞" }          // optionnel : { emoji } | { texte: "papa" } (grand texte) | { svg: "<svg…>" } | { emojis: "🥭🥭🥭" }
  indice: "Le matin, on dit bonjour.",   // phrase courte en français, lue à la 2e erreur
  explication: "Le matin, on dit « Bonjour ».", // lue à la 3e erreur avec la bonne réponse
}
```

### type "choix"
```js
  choix: [ { texte: "Bonjour", emoji: "🌞", dire: "Bonjour", lang: "fr" }, ... ],  // 2 à 4 choix
  reponse: 0     // index de la bonne réponse dans `choix` (le moteur mélange l'affichage)
```
- `texte` et/ou `emoji` ou `svg` (au moins un). `dire` = ce qui est lu quand l'enfant touche le choix (défaut : `texte`). `lang` : "fr" (défaut), "en", ou "kr" (créole → affiché, pas lu).

### type "ordre"
```js
  choix: [ {texte:"Le chat"}, {texte:"mange"}, {texte:"la souris."} ]   // DANS LE BON ORDRE ; le moteur mélange
```
L'enfant touche les éléments un par un dans l'ordre.

### type "autoeval"
```js
  reponse_texte: "Haïti",          // ce que l'application dit après que l'enfant a répondu à voix haute
  reponse_lang: "fr"
```
L'enfant répond tout haut, écoute la réponse, puis touche 👍 ou 🔁.

## 3. Lexique (`MT_DATA.lexique.push(...)`)

```js
{ id: "chat", fr: "chat", art: "un", pluriel: "chats", kr: "chat", en: "cat", theme: "animaux", emoji: "🐱" }
```
- `art` : "un" ou "une" (genre). `en` : "" si le mot n'a pas d'équivalent à enseigner en anglais.
- `theme` ∈ "classe", "maison", "famille", "corps", "animaux", "fruits", "aliments", "nature", "vetements", "transport", "couleurs", "nombres".
- Pour "couleurs" et "nombres" : `emoji` = un émoji représentatif (🔴, 3️⃣ …).
- Émojis Unicode ≤ 12 uniquement, **un seul émoji par mot**, non ambigu pour un enfant.

## 4. Épellation (`MT_DATA.epellation = {...}`)

```js
MT_DATA.epellation = {
  semaines: [ { semaine: 1, titre: "Sons a, i, o, l, m", mots: [ { mot: "ami", phrase: "Paul est mon ami.", emoji: "🤝" }, ... 6 mots ] }, ... 30 semaines ],
  noms_lettres: { a: "a", b: "bé", c: "cé", ... z: "zède", "é": "é accent aigu", "è": "è accent grave", "ê": "ê accent circonflexe", "à": "a accent grave", "ç": "cé cédille", "î": "i accent circonflexe", "ô": "o accent circonflexe", "û": "u accent circonflexe", "ë": "e tréma", "ï": "i tréma" }
};
```

Progression des sons (identique à la lecture) :
- semaines 1–6 : a, i, o, u, é, e, l, m, r, s, p, t, n, d (cumulés au fil des semaines)
- semaines 7–15 : + ou, on, an, oi, ch, è, f, v, b, c/k, j
- semaines 16–30 : + in, eu, ai, gn, g, qu, z, x, mots des thèmes et mots-outils (et, un, une, le, la, les, dans, avec)

Un mot de la semaine N n'utilise que des lettres/sons introduits jusqu'à la semaine N.

## 5. Drapeaux (`MT_DATA.drapeaux.push(...)`)

```js
{ id: "haiti", fr: "Haïti", kr: "Ayiti", en: "Haiti", niveau: 1, vosk: ["haïti", "ayiti"], svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'>…</svg>" }
```
- `vosk` : mots en minuscules, sans tirets (« trinité et tobago »), variantes de prononciation.
- SVG : viewBox aux proportions officielles du drapeau ; emblèmes complexes simplifiés mais reconnaissables ; commentaire `// À VÉRIFIER` juste au-dessus de l'entrée si l'emblème est simplifié.
