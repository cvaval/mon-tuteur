// Mon tuteur — préparation de la carte du monde (à lancer une seule fois, sur l'ordinateur)
//
//   node outils/preparer-carte.mjs [tolerance]
//
// Lit outils/sources/ (Natural Earth 1:50m via world-atlas 2.0.2, domaine public ;
// codes et noms français via i18n-iso-countries 7.11.0, licence MIT) et écrit data/carte-monde.js :
// chemins SVG déjà projetés (Natural Earth, 960 × 500), simplifiés, avec une couleur par pays
// telle que deux voisins n'ont jamais la même. Aucune bibliothèque : l'application n'en charge aucune.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ICI = dirname(fileURLToPath(import.meta.url));
const SRC = join(ICI, "sources");
const SORTIE = join(ICI, "..", "data", "carte-monde.js");
const TOL = Number(process.argv[2] || 0.08); // tolérance de simplification, en pixels
const L = 960, H = 500, MARGE = 8;

const topo = JSON.parse(readFileSync(join(SRC, "countries-50m.json"), "utf8"));
const codes = JSON.parse(readFileSync(join(SRC, "codes.json"), "utf8"));
const fr = JSON.parse(readFileSync(join(SRC, "fr.json"), "utf8")).countries;
const num2a2 = Object.fromEntries(codes.map(c => [c[2], c[0]]));

// Noms plus simples pour un enfant de 6 ans (les autres viennent de la norme ISO, en français)
const NOMS = {
  US: "États-Unis", DO: "République dominicaine", CZ: "République tchèque", CI: "Côte d'Ivoire", SZ: "Eswatini",
  CD: "République démocratique du Congo", CF: "Centrafrique", TZ: "Tanzanie", VA: "Vatican", KN: "Saint-Kitts-et-Nevis",
  MF: "Saint-Martin", SX: "Sint Maarten", VG: "Îles Vierges britanniques", VI: "Îles Vierges américaines",
  BQ: "Pays-Bas caribéens", GS: "Géorgie du Sud", HM: "Îles Heard-et-MacDonald", IO: "Territoire britannique de l'océan Indien",
  SJ: "Svalbard", UM: "Îles mineures des États-Unis", TC: "Îles Turques-et-Caïques", PM: "Saint-Pierre-et-Miquelon"
};
// Les 30 pays de « Mes drapeaux » : code ISO → identifiant dans data/drapeaux.js
const CONNUS = {
  HT: "haiti", DO: "republique-dominicaine", CU: "cuba", JM: "jamaique", BS: "bahamas", US: "etats-unis", CA: "canada", FR: "france",
  MX: "mexique", BR: "bresil", VE: "venezuela", CO: "colombie", CL: "chili", AR: "argentine", DM: "dominique", TT: "trinite-et-tobago",
  PA: "panama", GY: "guyana", BJ: "benin", SN: "senegal", GH: "ghana", NG: "nigeria", ZA: "afrique-du-sud", ES: "espagne",
  IT: "italie", DE: "allemagne", GB: "royaume-uni", CN: "chine", JP: "japon", IN: "inde"
};

// ---- Projection Natural Earth (même formule que d3.geoNaturalEarth1) ----
function ne1(lon, lat) {
  const l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
  return [
    l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
    p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))
  ];
}
const XM = ne1(180, 0)[0], YM = ne1(0, 90)[1];
const K = Math.min((L - 2 * MARGE) / (2 * XM), (H - 2 * MARGE) / (2 * YM));
const projeter = (lon, lat) => { const r = ne1(lon, lat); return [L / 2 + K * r[0], H / 2 - K * r[1]]; };

// ---- Décodage des arcs TopoJSON + projection ----
const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
const arcsLL = topo.arcs.map(arc => {
  let x = 0, y = 0;
  return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; });
});
const arcs = arcsLL.map(a => a.map(p => projeter(p[0], p[1])));

/* Anneaux qui traversent la ligne de changement de date (Russie, Fidji) :
   on les coupe à ±180° et on referme chaque morceau en suivant le bord de la carte. */
function traverse(r) { for (let i = 1; i < r.length; i++) if (Math.abs(r[i][0] - r[i - 1][0]) > 180) return true; return false; }
function couper(r) {
  const morceaux = []; let cur = [r[0]];
  for (let i = 1; i < r.length; i++) {
    const p = r[i - 1], q = r[i];
    if (Math.abs(q[0] - p[0]) > 180) {
      const bord = p[0] > 0 ? 180 : -180, qx = q[0] + (p[0] > 0 ? 360 : -360);
      const t = (bord - p[0]) / (qx - p[0]), lat = p[1] + t * (q[1] - p[1]);
      cur.push([bord, lat]); morceaux.push(cur); cur = [[-bord, lat]];
    }
    cur.push(q);
  }
  if (morceaux.length) { morceaux[0] = cur.concat(morceaux[0].slice(1)); } else morceaux.push(cur);
  return morceaux.map(m => {
    const a = m[m.length - 1], b = m[0], ferme = m.slice();
    if (Math.abs(Math.abs(a[0]) - 180) < 1e-9 && Math.abs(Math.abs(b[0]) - 180) < 1e-9) {
      for (let k = 1; k < 12; k++) ferme.push([a[0], a[1] + (b[1] - a[1]) * k / 12]);
    }
    return ferme;
  });
}

// ---- Simplification Douglas-Peucker par arc (les frontières partagées restent identiques) ----
function dp(pts, tol) {
  if (pts.length <= 2) return pts.slice();
  const garde = new Uint8Array(pts.length); garde[0] = garde[pts.length - 1] = 1;
  const pile = [[0, pts.length - 1]];
  while (pile.length) {
    const [a, b] = pile.pop();
    let max = 0, idx = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++) {
      const d = len > 1e-9 ? Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len : Math.hypot(pts[i][0] - ax, pts[i][1] - ay);
      if (d > max) { max = d; idx = i; }
    }
    if (max > tol && idx > 0) { garde[idx] = 1; pile.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => garde[i]);
}
const arcsS = arcs.map(a => dp(a, TOL));

const arcIndex = i => (i < 0 ? ~i : i);
function anneauLL(liste) { return anneau(liste, arcsLL); }
function anneau(liste, source) {
  const pts = [];
  liste.forEach((i, k) => {
    let a = source[arcIndex(i)];
    if (i < 0) a = a.slice().reverse();
    (k ? a.slice(1) : a).forEach(p => pts.push(p));
  });
  return pts;
}
const aire = r => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return s / 2; };
function centre(r) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f;
  }
  if (Math.abs(a) < 1e-9) return [r[0][0], r[0][1]];
  return [cx / (3 * a), cy / (3 * a)];
}
// Chemin SVG relatif, en dixièmes de pixel (pas de dérive d'arrondi)
function chemin(anneaux) {
  let s = "";
  anneaux.forEach(r => {
    const q = r.map(p => [Math.round(p[0] * 10), Math.round(p[1] * 10)]);
    const u = q.filter((p, i) => i === 0 || p[0] !== q[i - 1][0] || p[1] !== q[i - 1][1]);
    if (u.length > 1 && u[0][0] === u[u.length - 1][0] && u[0][1] === u[u.length - 1][1]) u.pop();
    if (u.length < 3) return;
    const n = v => { const t = (v / 10).toString(); return t.replace(/^(-?)0\./, "$1."); };
    s += "M" + n(u[0][0]) + " " + n(u[0][1]) + "l";
    let px = u[0][0], py = u[0][1], morceaux = [];
    for (let i = 1; i < u.length; i++) { morceaux.push(n(u[i][0] - px) + " " + n(u[i][1] - py)); px = u[i][0]; py = u[i][1]; }
    s += morceaux.join(" ").replace(/ -/g, "-") + "z";
  });
  return s;
}

const geos = topo.objects.countries.geometries;
const pays = [];
const arcsDe = [];
geos.forEach((g, gi) => {
  const polys = g.type === "Polygon" ? [g.arcs] : g.type === "MultiPolygon" ? g.arcs : [];
  const utilises = new Set();
  polys.forEach(p => p.forEach(r => r.forEach(i => utilises.add(arcIndex(i)))));
  arcsDe[gi] = utilises;
  let anneaux = [];
  polys.forEach(p => p.forEach(r => {
    const ll = anneauLL(r);
    if (traverse(ll)) couper(ll).forEach(m => anneaux.push(dp(m.map(q => projeter(q[0], q[1])), TOL)));
    else anneaux.push(anneau(r, arcsS));
  }));
  // les anneaux devenus trop petits disparaissent, sauf si le pays n'aurait plus rien
  const gardes = anneaux.filter(r => Math.abs(aire(r)) > 0.04);
  if (!gardes.length) anneaux = polys.flatMap(p => p.map(r => anneau(r, arcs))); else anneaux = gardes;
  const vrais = polys.flatMap(p => p.flatMap(r => { const ll = anneauLL(r); return traverse(ll) ? couper(ll).map(m => m.map(q => projeter(q[0], q[1]))) : [anneau(r, arcs)]; }));
  const aireTot = vrais.reduce((s, r) => s + Math.abs(aire(r)), 0);
  const plusGrand = vrais.slice().sort((a, b) => Math.abs(aire(b)) - Math.abs(aire(a)))[0];
  const c = plusGrand ? centre(plusGrand) : [0, 0];
  const a2 = num2a2[g.id];
  let nom = a2 && (NOMS[a2] || fr[a2]);
  if (Array.isArray(nom)) nom = nom[0];
  const gris = !a2 || a2 === "AQ" || !nom;
  pays.push({ gi, id: g.id || "", a2: gris ? "" : a2, fr: gris ? "" : nom, d: chemin(anneaux), cx: +c[0].toFixed(1), cy: +c[1].toFixed(1), aire: aireTot, gris });
});

// ---- Voisins (arcs partagés) et coloration : deux voisins n'ont jamais la même couleur ----
const parArc = new Map();
pays.forEach(p => arcsDe[p.gi].forEach(a => { if (!parArc.has(a)) parArc.set(a, []); parArc.get(a).push(p.gi); }));
const voisins = pays.map(() => new Set());
parArc.forEach(l => l.forEach(a => l.forEach(b => { if (a !== b) voisins[a].add(b); })));
const ordre = pays.map(p => p.gi).sort((a, b) => voisins[b].size - voisins[a].size);
const couleur = [];
ordre.forEach(i => {
  const prises = new Set([...voisins[i]].map(j => couleur[j]));
  let c = 0; while (prises.has(c)) c++;
  couleur[i] = c;
});
const maxCoul = Math.max(...couleur);
if (maxCoul > 5) throw new Error("Plus de 6 couleurs nécessaires : " + (maxCoul + 1));

// ---- Vues de zoom (en coordonnées de la carte) ----
function cadre(lon0, lat0, lon1, lat1) {
  const pts = [];
  for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) pts.push(projeter(lon0 + (lon1 - lon0) * i / 20, lat0 + (lat1 - lat0) * j / 20));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)].map(v => +v.toFixed(1));
}
const vues = { monde: [0, 0, L, H], caraibe: cadre(-90, 8, -58, 28), ameriques: cadre(-170, -57, -30, 75) };

const sortie = {
  largeur: L, hauteur: H, vues,
  source: "Natural Earth 1:50m (domaine public) via world-atlas 2.0.2 ; noms : i18n-iso-countries 7.11.0 (MIT)",
  pays: pays.map(p => {
    const o = { id: p.id, a2: p.a2, fr: p.fr, d: p.d, cx: p.cx, cy: p.cy, c: couleur[p.gi] };
    if (p.aire < 30) o.petit = 1;
    if (p.gris) o.gris = 1;
    if (CONNUS[p.a2]) o.drapeau = CONNUS[p.a2];
    return o;
  }).filter(o => o.d)
};
const js = "/* Carte du monde — généré par outils/preparer-carte.mjs (ne pas modifier à la main). " + sortie.source + " */\n" +
  "window.MT_DATA = window.MT_DATA || { activites: [], lexique: [], drapeaux: [], epellation: null };\n" +
  "MT_DATA.carte = " + JSON.stringify(sortie) + ";\n";
writeFileSync(SORTIE, js);
const cliquables = sortie.pays.filter(p => !p.gris).length;
const manquants = Object.keys(CONNUS).filter(a2 => !sortie.pays.some(p => p.a2 === a2 && !p.gris));
console.log("Tolérance", TOL, "px —", sortie.pays.length, "territoires dont", cliquables, "cliquables —", (js.length / 1024).toFixed(0), "Ko —", maxCoul + 1, "couleurs");
if (manquants.length) console.log("⚠️ Pays de « Mes drapeaux » absents de la carte :", manquants.join(", "));
