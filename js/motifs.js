/* ==================================================
   Matricule : 24145
   Rôle      : motifs animés des 7 formations
   ================================================== */

/* Un quart de motif par formation : 6 lignes de 6 chiffres.
   0 : vide, 1 : blanc, 2 : orange, 3 : vert clair */
const MOTIFS = {
  dsi: ["111110", "100010", "102201", "102011", "110110", "001102"],
  rss: ["100001", "010010", "003301", "003010", "010100", "101002"],
  dwm: ["002220", "010002", "201102", "201010", "200100", "022002"],
  ids: ["000001", "000031", "000301", "003011", "030101", "111112"],
  isca: ["110011", "110001", "001111", "001222", "101200", "111202"],
  deml: ["200200", "020020", "002002", "200111", "020110", "002102"],
  cyber: ["111111", "133333", "130000", "130111", "130122", "130120"]
};

const COULEURS_MOTIF = { 1: "#ffffff", 2: "#ffa53b", 3: "#6fd08c" };

/* Copie une liste en miroir, sans répéter le milieu : [a, b, c] devient [a, b, c, b, a] */
function copierEnMiroir(liste) {
  const debut = liste.slice(0, -1);
  return [...liste, ...debut.reverse()];
}

/* dessine un quart du motif, puis le copie en miroir */
function dessinerMotif(id) {
  const adresse = "http://www.w3.org/2000/svg"; // obligatoire pour créer du SVG
  const svg = document.createElementNS(adresse, "svg");
  svg.setAttribute("viewBox", "0 0 11 11");
  svg.setAttribute("class", "motif");
  svg.setAttribute("aria-hidden", "true");

  // 6 lignes de 6 chiffres deviennent 11 lignes de 11 chiffres
  const quart = MOTIFS[id].map((ligne) => copierEnMiroir([...ligne]));
  const grille = copierEnMiroir(quart);

  grille.forEach((ligne, y) => {
    ligne.forEach((chiffre, x) => {
      if (chiffre === "0") return;

      const carre = document.createElementNS(adresse, "rect");
      carre.setAttribute("x", x);
      carre.setAttribute("y", y);
      carre.setAttribute("width", 0.94);
      carre.setAttribute("height", 0.94);
      carre.setAttribute("fill", COULEURS_MOTIF[chiffre]);

      // Le centre est en (5, 5) : plus un carré est loin, plus il apparaît tard
      const distance = Math.hypot(x - 5, y - 5);
      carre.style.animationDelay = `${distance * 55}ms`;
      svg.append(carre);
    });
  });

  return svg;
}
