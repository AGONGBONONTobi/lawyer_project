# DESIGN.md — Maître Moradéké Badirou · Direction « Zéro PPRD · Métaphores Sculpturales & Billboard » (v9)

## 1. Principe Directeur : « L'Astronaute en Orbite » × Zéro PPRD
Chaque section associe **1 Objet / Image Métaphorique 3D Studio Fort** à **L'Info Chiffre/Droit Monumentale retenue en 3 secondes**.
- **Zéro PPRD (« Parler Pour ne Rien Dire »)** : suppression de ~70 % des textes de remplissage (chapôs bavards, introductions redondantes, biographie fleuve de 4 paragraphes).
- **Métaphores Visuelles Épurées** :
  1. **Hero** : *L'Arche Haussmannienne & La Clé-Boussole en Lévitation* (`/assets/img/metaphor-hero-arch-key.png`) + signature validée *« Devenez français – ou vérifiez si vous l'êtes déjà. »* + badge choc `8 VOIES · BILAN 150 € TTC (DÉDUIT)` + 3 repères chiffrés.
  2. **Les 8 Voies & Réforme 2026** : *La Boussole Orbitale / Astrolabe du Code Civil* (`/assets/img/metaphor-compass-8voies.png`) interactive (survol/clic sur les 8 voies `01` à `08` avec `Art. 18` à `21-15`) + 2 badges choc 2026 (`NIVEAU B2` & `EXAMEN CIVIQUE`) + rampe de lancement `Diagnostic 8 voies · 12 questions · 3 min`.
  3. **Urgence OQTF & Séjour** : *Le Chronographe Nocturne en Verre Optique* (`/assets/img/metaphor-chronograph-oqtf.png`) sur fond **Ardoise Minérale Nocturne (`#12161F`)** + **3 chiffres géants interactifs** (`48H` · `15 JOURS` · `30 JOURS`) + appel direct `06 71 42 96 95` + **4 cartes Séjour** scannables en un coup d'œil.
  4. **Honoraires & Employeurs** : *Le Jeton-Clé Sculptural « 150 € Déduit »* (`/assets/img/metaphor-token-150.png`) en composition asymétrique `1 + 2` avec **3 prix monumentaux** (`150 € TTC` · `2 160 € TTC` avec jauge 3 segments `3× sans frais` · `Dès 1 800 € TTC`) + pilules `+ 360 € TTC Francisation` et `Employeurs : Audit 300 € HT · Forfait 1 500 € HT`.
  5. **Cabinet, FAQ & Agenda Direct** : *Grand Portrait de Maître Moradéké Badirou* (`/assets/img/moradeke-badirou-portrait.jpg`) accompagné uniquement de **4 badges d'autorité secs** (`Barreau de Paris · Serment 2024` · `EMLYON & M2 Cergy` · `FR / EN / IT` · `2 rue Mariotte, Paris 17e` — zéro roman) + FAQ condensée (1–2 lignes par réponse) + **Passeport de Rendez-Vous (`BookingCalendar`)**.

## 2. Système de Couleurs & Surfaces
- `--paper`: `#F6F4EF` (Pierre calcaire chaude)
- `--paper-2`: `#ECE8DF` (Sable minéral)
- `--card`: `#FFFFFF` (Blanc galerie)
- `--slate-night`: `#12161F` (Ardoise nocturne pour la rupture dramatique OQTF)
- `--slate-card`: `#1A202C` (Surface carte nocturne)
- `--ink`: `#141413` (Encre noire profonde)
- `--ink-2`: `#4A4843` (Gris secondaire AA)
- `--vermillion`: `#B8291E` (Vermillon signature)
- `--brass`: `#B58E4C` (Laiton brossé des repères orbitaux)

## 3. Typographie & Hiérarchie Billboard
- `--font-display`: `'Fraunces', Georgia, serif` (Titres & Chiffres Géants `48H`, `150 € TTC`, `2 160 € TTC`)
- `--font-body`: `'Public Sans', system-ui, sans-serif` (Textes courts scannables)
- `--font-mono`: `'IBM Plex Mono', monospace` (Articles du Code civil, badges, numéros `01–08`)

## 4. v12 — Hero, header, chapitres, MobileBar (en vigueur pour la page d'accueil)
Grammaire unique : Plus Jakarta Sans partout (titres inclus), rayons 32 px / 999 px, palette Ivoire `#FAF8F4` · Forêt `#1B312A` · Soleil `#F4E676` (pâle `#F7F0B8`) · Terracotta `#C95B34` (fond portant du texte blanc : `#AD4926`, 5,6:1). Les sections 1 à 3 ci-dessus sont historiques ; les valeurs ci-dessous prévalent. Variables : bloc « v12 » de `react-app/src/direction.css` (`--shell-gutter` 24 px / 12 px mobile, `--shell-radius`, `--notch-h`, `--bar-h`).
- **Hero** : carte `calc(100svh − 2 × gutter)` (moins 58 px de MobileBar ≤ 900 px), min 600 px, photo `hero-parc-dor-2k.jpg` zoomée ×1,28 ancrée en bas à gauche (visages libérés). Dégradé bas Forêt 88 % → 0 sur 72 % de la hauteur (allégé à droite sur desktop), liseré haut 80 % sur 170 px pour le logo. Accroche 13 px uppercase, h1 72–76 px (36 px mobile) 800 en Soleil pâle, sous-titre « Nationalité · Titres de séjour · Recours OQTF ». CTA : pilule Terracotta `#AD4926` « OQTF reçue ? Appelez maintenant » (`tel:`, pleine largeur mobile) + « Bilan 1h · 150 € TTC » (Soleil). Coin bas-droit découpé couleur `--paper`, pastille Soleil 64 px (56 px mobile) vers `/diagnostic`, libellé visible « Diagnostic gratuit ».
- **Header** : `position: fixed`, posé sur la photo (aucun bandeau). Desktop : logo MB• à gauche, pilule blanche 56 px à droite (Nationalité · Titres de séjour · OQTF · Honoraires · Le cabinet + « Rendez-vous » Forêt) ; au défilement logo en pastille Soleil, pilule 48 px. Mobile (< 960 px) : 64 px, logo, pastille « Urgence OQTF » Terracotta, burger rond 48 px (`aria-expanded`, focus piégé, Échap ferme et rend le focus).
- **Chapitres** (`ScrollStoryShowcase`) : ordre 01 Urgence & Séjour → 02 Réforme 2026 → 03 Votre histoire. Cartes `position: sticky; top: gutter`, hauteur `calc(100svh − 2 × gutter)`, z-index croissant, ~100 vh de défilement par carte (110 vh ≤ 640 px) ; la carte précédente passe à ×0,92 et +35 % de Forêt (motion `useScroll`/`useTransform`, sans dépendance ni scroll-jacking). Index 01·02·03 : pilule fixe (colonne à droite desktop, rangée au-dessus de la MobileBar mobile), cibles 44 px, actif Soleil + `aria-current`. `prefers-reduced-motion` : flux normal, 70 svh, aucun transform.
- **MobileBar** (≤ 900 px) : fixe `bottom/left/right: 0`, `width: 100 %`, `padding-bottom: env(safe-area-inset-bottom)`, hauteur 58 px, « Rendez-vous » en Terracotta `#AD4926` ; `body` reçoit le même padding-bottom.
- **Contrastes mesurés** (p99 des pixels sous le texte, Chrome) : accroche/titre/sous-titre hero 6,7 à 9,8:1 ; textes des chapitres 6,5 à 10,7:1 ; logo MB• (grand texte) ≥ 4,1:1.
