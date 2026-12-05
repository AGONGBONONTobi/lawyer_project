// Photos des cartes (DESIGN.md 7.1) et du split séjour. Les 8 photos des voies viennent de passeport/data/voies.js.
import { VOIES_PHOTOS as VOIES_PHOTOS_SOURCE } from "../../passeport/data/voies";

// Mêmes 8 photos que VOIES_PHOTOS (passeport/data/voies.js), servies en WebP optimisé quand un dérivé existe.
const WEBP = {
  "voie-01-filiation.jpg": "voie-01-filiation-1600.webp",
  "voie-04-ascendant.jpg": "voie-04-ascendant-1600.webp",
  "voie-06-mariage.jpg": "voie-06-mariage-1600.webp",
  "droit-famille-paris-2k.jpg": "droit-famille-paris-2k-1600.webp",
  "u10-facade-balcons.jpg": "u10-facade-balcons-1000.webp",
};
export const VOIES_PHOTOS = VOIES_PHOTOS_SOURCE.map((src) => {
  const nom = src.split("/").pop();
  return WEBP[nom] ? src.replace(nom, WEBP[nom]) : src;
});

export const PHOTO_CARTES = {
  nationalite: { src: "/assets/img/honoraires-parc-paris-2k-1600.webp", position: "28% 60%" },
  sejour: { src: "/assets/img/p05-porte-verte-paris-1000.webp", position: "50% 45%" },
  oqtf: { src: "/assets/img/oqtf-paris-crepuscule-2k-1600.webp", position: "38% 50%" },
};

// Seconde photo « séjour » prise parmi SEJOUR_SITUATIONS (hero-jardin-luxembourg) : Panthéon et jardin, aucun portrait.
export const PHOTO_SEJOUR_SPLIT = { src: "/assets/img/hero-jardin-luxembourg-2k-1600.webp", position: "80% 40%", width: 1600, height: 893 };
export const PHOTO_EMPLOYEURS = { src: "/assets/img/employeurs-rh-paris-2k-1600.webp", position: "62% 50%", width: 1600, height: 893 };
export const PORTRAIT = { src: "/assets/img/moradeke-badirou-portrait.jpg", width: 900, height: 1200 };

// Cadrages des 8 voies (même ordre que VOIES_PHOTOS).
export const VOIES_POSITIONS = ["50% 40%", "50% 50%", "50% 50%", "35% 50%", "50% 50%", "50% 50%", "50% 50%", "50% 20%"];
