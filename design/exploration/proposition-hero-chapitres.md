# Proposition : hero plein cadre et 3 chapitres qui se remplacent

Critique d'abord : le hero actuel empile bandeau de 210 px, titre centré et deux gros boutons. L'écran 1 ne dit pas « séjour », et les 3 photos font 1900 px de défilement. On garde les vraies photos, la palette Ivoire/Forêt/Soleil/Terracotta et on corrige la composition.

## 1. Hero

**Coque** : 100svh moins 48 px, marge 24 px (12 px sur mobile), rayon 32 px, même largeur de coque que le reste du site. Photo `hero-parc-dor-2k.jpg` conservée : lumière dorée, vraies familles, pas de voile sur les visages. Seul un dégradé bas (Forêt 0 → 72 % sur les 45 % inférieurs) porte le texte. Contraste du texte Ivoire sur ce fond : au moins 7:1 (à mesurer à l'intégration).

**Header posé sur la photo** (plus de bandeau) :
- Desktop : logo « MB• » (pastille Soleil) en haut à gauche à 32 px du bord. Pilule blanche (999 px, 56 px de haut) en haut à droite : Nationalité · Titres de séjour · OQTF · Honoraires · Le cabinet, puis bouton Forêt « Rendez-vous ».
- Mobile : logo à gauche, pastille Terracotta « Urgence OQTF » à droite, burger rond blanc 48 px. Hauteur 64 px.
- Au défilement, la pilule reste fixe. Le logo se replie en pastille.

**Titre** en bas à gauche, 8 colonnes sur 12 :
- Accroche uppercase de 13 px au-dessus : « Maître Moradéké Badirou · Avocate en droit des étrangers ».
- Titre : « Devenez français – ou vérifiez si vous l'êtes déjà. » en 72/76 px desktop et 36/40 px mobile, couleur Soleil pâle #F7F0B8.
- Sous-titre d'une ligne : **« Nationalité · Titres de séjour · Recours OQTF »**.
- Police : on garde Plus Jakarta Sans 800 et on ne passe pas au serif. Le blueprint impose une seule police, et un serif créerait une exception sans gain de lisibilité pour un public âgé. Les accents caractère viennent de l'échelle de taille et de la couleur Soleil.

**Coin bas-droit découpé** : SVG masque couleur Ivoire (rayon intérieur 32 px, zone 120×120 px desktop, 88 px mobile). Dessus, pastille ronde Soleil avec flèche. **Lien : diagnostic gratuit** (12 questions, 3 min), avec le libellé visible « Diagnostic gratuit » à côté, pour que ce ne soit pas une icône muette.

**Karim au-dessus du pli (390×844)** : la ligne sous-titre « séjour » se trouve vers y=640. Juste dessous, une pilule Terracotta pleine largeur : « OQTF reçue ? Appelez maintenant » (lien `tel:`). Elle est à y≈720, visible sans défiler. Le Bilan 150 € TTC passe en lien texte sous la photo, à la place du second gros bouton.

## 2. Les 3 chapitres

**Pattern retenu : cartes sticky empilées (CSS sticky + `useScroll`/`useTransform` de motion), sans nouvelle dépendance.**

Pourquoi : c'est le seul pattern où chaque photo « prend la place » de la précédente, sans épinglage ni détournement du scroll. Il est lisible au pouce et fonctionne avec motion déjà installé. Écarté : ScrollStack de React Bits (dépendance GSAP/Lenis, risque de scroll-jacking) ; clip-path façon Balans (séduisant mais lourd sur mobile) ; Aceternity (pas plein cadre). On écrit donc 1 composant maison, inspiré de Stacking Cards (Daniel Petho, MIT).

**Mécanique** : chaque carte est `position: sticky; top: 24px` (12 px mobile), z-index croissant, hauteur `100svh − 48px`, rayon 32 px. Quand la suivante monte, la précédente passe de 1 à 0,92 d'échelle et s'assombrit de 0 à 35 % (Forêt). Easing linéaire, lié au scroll.

**Ordre** : 01 **Urgence & Séjour** d'abord, puis 02 Réforme 2026, puis 03 Votre histoire. Arbitrage : la cible commerciale première reste la nationalité (hero), mais Karim ne peut pas attendre 2400 px. La signature du hero parle déjà de nationalité, donc la 1re carte répond à l'autre porte. À valider (question 1).

**Durée** : desktop 100vh par carte ; mobile 110vh (le doigt avance plus vite). Total ≈ 3,3 écrans, contre ≈ 5 aujourd'hui.

**Index** 01·02·03 retenu : pilule fixe en bas à gauche de la zone, cliquable (scroll fluide natif), chapitre actif en Soleil. Rond de 44 px minimum.

**Reduced-motion** : plus de sticky ni de transformation ; cartes empilées en flux normal, 70svh chacune, sans animation.

## 3. Corrections Karim

**Retenues dans ce lot** : MobileBar (bottom 0, `width: 100%`, `env(safe-area-inset-bottom)`, plus de débordement horizontal) ; header mobile 64 px ; « séjour » dès l'écran 1 ; urgence au-dessus du pli ; photo séjour en 1er chapitre.

**Reportées** : bloc chiffré séjour/OQTF dans Honoraires (aucun prix OQTF n'existe dans `new_direction/` : l'audit à 300 € HT et le forfait 1 500 € HT concernent l'embauche d'un salarié étranger, pas l'OQTF. **Prix OQTF à faire valider par la cliente**) ; glossaire du jargon (effet suspensif, juge unique, récépissé ANEF), à traiter avec la révision des textes.

## 4. Images (3 nouvelles maximum)

Dans le style : 35mm Kodak Portra 400, lumière dorée, grain léger, pas de texte, aucun cliché juridique (balance, marteau, menottes).

1. **Chapitre Urgence & Séjour (nouvelle, 4:5 portrait puis recadrage 16:9)** : « Candid 35mm Kodak Portra 400 photograph, golden hour, a man in his forties in a navy jacket standing on the steps of a Paris metro entrance, Batignolles, holding a phone and a folded paper, calm and focused expression, face lit by warm light, haussmannian buildings behind, shallow depth of field, no text, no logos »
2. **Chapitre Réforme 2026 (nouvelle, 16:9)** : « 35mm Kodak Portra 400, late afternoon golden light, three friends in their thirties and forties, in ordinary everyday Paris clothes (jeans, coats, knit sweaters), sitting at a zinc table of a Paris café terrace, reading a letter together, natural smiles, Place des Batignolles, warm tones, no text »
3. **Chapitre Votre histoire (recadrage de l'existant)** : on garde la photo actuelle, recadrée en 16:9.
   La troisième nouvelle est réservée à une alternative hero si la photo du parc ne tient pas dans le cadre mobile : « 35mm Kodak Portra 400, golden hour, a grandmother and an adult granddaughter walking arm in arm along the Parc Monceau path, Paris, warm backlight, faces visible, no text ».

Hero : `hero-parc-dor-2k.jpg` recadré avec le sujet principal à droite pour libérer le titre à gauche.

## 5. À valider par l'utilisatrice

1. Les chapitres commencent-ils par « Urgence & Séjour » (recommandé) ou par « Votre histoire » ?
2. Le lien de la pastille Soleil mène-t-il au diagnostic gratuit (recommandé) plutôt qu'au Bilan à 150 € ?
3. Garde-t-on Plus Jakarta Sans pour le titre (recommandé) ou accepte-t-on un serif en exception ?
