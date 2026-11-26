# Spec V1 améliorée : « Huit voies » en parcours au scroll, démarches séjour, processus 4 étapes

Base : Phase 3, V1 (Figma NVqweUrtUCJYlwD8oO2IAw, frame 42:4). On ne remplace rien : on ajoute une séquence signature, une section et on transforme « Méthode ». Rien dans `react-app/` n'est touché. Les valeurs de ce document sont celles à saisir dans Figma ; elles servent ensuite de spec au code (motion/react).

## 0. Tokens et règles communes

| Rôle | Valeur | Contraste (calculé, WCAG) |
|---|---|---|
| Pierre (fond de page) | #F1ECE2 | |
| Fiche (papier plus clair que le fond) | #FBF8F2 | |
| Encre (texte) | #1E1B18 | sur fiche : 16:1 |
| Gris texte secondaire | #5A5248 | sur fiche : 7,2:1 |
| Vert café (actions, bandeaux) | #1F4A3A | sur fiche : 9,4:1 ; texte pierre sur vert : 8,5:1 |
| Rouge devanture (numéros, fil) | #A3312A | sur pierre : 5,9:1 ; sur fiche : 6,5:1 (valable pour texte ≥ 18 px gras ou numéros, et pour le fil, élément non textuel ≥ 3:1) |
| Sable (bandeaux alternés) | #E6DCCB | encre dessus : 13:1 |

- Titres : Bodoni Moda 400. Texte : Atkinson Hyperlegible Next 400 / 700. Aucun texte sous 16 px. Texte courant 17–18 px.
- Marges de page desktop : 72 px (grille de la capture, contenu sur 1296 px). Mobile : 20 px.
- Cible tactile des liens d'action : 52 px de haut minimum.
- Coins : 2 px sur les fiches et boutons (pas d'arrondi généralisé). Tirages photo : 0 px.
- Ombres : uniquement sous les tirages photo (voir 1.3). Les fiches, cartes et boutons n'ont pas d'ombre, seulement un filet #D9CFBD de 1 px.

## 1. Section « Huit voies » en séquence de scroll (desktop ≥ 1024 px de large ET ≥ 800 px de haut)

### 1.1 Principe et améliorations par rapport à la référence

La section est un conteneur haut avec, à l'intérieur, une zone collée en haut de l'écran (CSS `position: sticky`, pas de pin avec cales). Le défilement vertical fait glisser une piste horizontale de 9 cartes. Un fil pointillé rouge se dessine de carte en carte. On reprend la technique du site de référence, avec ces écarts voulus, tous justifiés par l'audience (âgée, parfois peu à l'aise sur le web) :

1. **Seul le tirage photo est incliné, le texte reste droit.** Un texte de 17 px incliné de 2° se lit moins bien (crénelage). Le tirage (photo à bord clair) est posé sur une fiche droite qui porte tout le texte.
2. **Vitesse 1:1.** La piste avance d'autant de pixels que la page défile, sans accélération ni accroche magnétique (pas de « scroll snapping »). Le geste reste prévisible.
3. **Repères de position visibles** : compteur « Voie 3 sur 8 », réglette à 9 crans cliquables, lien « Voir les huit voies en liste » toujours visible. Le site de référence n'a rien de tel ; ici une personne perdue peut sortir du dispositif.
4. **Repli fidèle** : la grille 4 × 2 de la capture `v1a-huit-voies.png` devient la version sans animation (mouvement réduit, écrans moyens). Les 8 cartes existent une seule fois dans le DOM, avec le même texte (SEO et lecteurs d'écran), seule la mise en page change.
5. **9e carte = les deux portes d'entrée** : diagnostic gratuit et Bilan nationalité 150 € TTC, avec mention que le diagnostic n'est pas une consultation juridique.

### 1.2 Frame de référence 1440 × 900 (état « viewport »)

- En-tête du site : 64 px de haut, collé en haut, visible dans les 4 frames (fond pierre, filet bas #D9CFBD).
- Zone collée : y 64 → 900 (836 px). Fond : pierre #F1ECE2.
- **Titre** : x 72, y 96, largeur 760. « Vous êtes peut-être déjà français. » Bodoni Moda 400, 48/52, encre. Une seule ligne ; si Figma la passe sur deux lignes, réduire à 44/48.
- **Introduction** : x 880, y 100, largeur 488. Atkinson 400, 18/28, encre, trois lignes. Texte : « Beaucoup de personnes demandent une naturalisation alors qu'une autre porte, parfois plus simple, leur est ouverte. Voici les situations que je vérifie systématiquement. »
- **Zone des cartes** : y 236 → 820 (584 px). Elle est la même pour toutes les cartes.
- **Réglette** : y 856 (voir 1.6).

### 1.3 Anatomie d'une carte (400 × 584)

Chaque carte = une **fiche** droite + un **tirage** incliné par-dessus.

**Fiche** : rectangle 400 × 584, fond #FBF8F2, filet 1 px #D9CFBD, rayon 2, sans ombre.

**Tirage** (la photo de porte) : cadre 360 × 344, fond #FDFBF6 (bord de 12 px), photo intérieure 336 × 320, recadrée `cover`. Position dans la fiche : x 20, y −24 (il dépasse de 24 px au-dessus de la fiche). Inclinaison variable (voir tableau). Ombre en deux couches : `0 14 28 rgba(30,27,24,0.16)` et `0 2 4 rgba(30,27,24,0.10)`. Un bout de ruban adhésif n'est pas ajouté (évite l'effet décoratif).

**Texte** (dans la fiche, droit, padding horizontal 28 px, largeur utile 344) :
- y 336 : ligne « numéro romain + article ». Numéro en Bodoni Moda italique 400, 40/40, rouge #A3312A. À droite du numéro, sur la même ligne de base : « Art. 18, 30-3 et 21-14 C. civ. », Atkinson 400, 16/24, gris #5A5248.
- y 384 (marge 8 px) : **question**, Bodoni Moda 400, 28/32, encre, deux lignes maximum.
- y 456 : **phrase d'appui**, Atkinson 400, 17/24, encre, deux lignes maximum (≈ 90 caractères).
- y 520 : lien d'action « Vérifier → », Atkinson 700, 18/24, vert #1F4A3A, souligné 2 px, zone cliquable 344 × 52 (la flèche → est dans le texte). Le lien porte le nom accessible « Vérifier la voie : [question] ».

Inclinaisons des tirages (degrés, sens horaire positif) : 01 : +1,6 ; 02 : −1,2 ; 03 : +0,8 ; 04 : −1,8 ; 05 : +1,2 ; 06 : −0,8 ; 07 : +1,8 ; 08 : −1,4. La carte 09 n'a pas de tirage (voir 1.5).

### 1.4 Piste, positions, fil

- Pas entre deux cartes : 560 px (carte 400 + espace 160). Carte *i* (1 à 9) : x = 72 + (i − 1) × 560 dans la piste. Carte 9 : x = 4552. Largeur de la piste : 4552 + 400 + 72 = **5024 px**. Déplacement maximal T = 5024 − 1440 = **3584 px**.
- Les cartes sont alignées en haut sur y 236 (aucun décalage vertical : le désordre vient des tirages).
- **Fil** : dans chacun des 8 espaces de 160 px (entre fiche *i* et fiche *i+1*), un trait pointillé rouge #A3312A, épaisseur 2,5 px, pointillé « point rond tous les 9 px » (dash 1, gap 8, bouts ronds), un cercle plein rayon 5 px à chaque extrémité, centré sur le bord de la fiche. Il passe derrière les fiches (les cercles les chevauchent de 5 px).
  - Espaces impairs (1, 3, 5, 7) : départ y 566, arrivée y 466 (coordonnées écran, soit 330 et 230 depuis le haut de la zone). Courbe : `M0,330 C80,330 80,230 160,230`.
  - Espaces pairs (2, 4, 6, 8) : l'inverse. `M0,230 C80,230 80,330 160,330`.
  - Ainsi le fil monte, descend, monte, comme un fil qu'on tire d'un dossier à l'autre. Le dernier (8 → 9) aboutit sur la carte verte.
- Dans Figma : dessiner chaque fil en un tracé vectoriel avec le pointillé ; pour montrer le dessin partiel dans les frames 1 à 4, ne tracer que la fraction indiquée (voir 1.7) et terminer par un cercle plein à l'extrémité atteinte.

### 1.5 Contenu exact des 9 cartes

Intitulés et articles repris de la capture et de `maquette-site-badirou.html`. Les phrases d'appui sont des versions raccourcies des paragraphes de la maquette ; elles sont à relire par la cliente [À CONFIRMER]. Aucune promesse : « peut », « parfois », « possible ».

Photos : fichiers de `design/photos-libres/` (correspondance relevée sur la capture et vérifiée sur les fichiers).

| # | Photo | Article (ligne grise) | Question (Bodoni 28) | Phrase d'appui (17) | Cible du lien |
|---|---|---|---|---|---|
| I | p09-portes-rouges-arche | Art. 18, 30-3 et 21-14 C. civ. | Un de vos parents est français ? | Né à l'étranger, vous pouvez être français : le certificat de nationalité en est la preuve. | /diagnostic?voie=filiation |
| II | p05-porte-verte-paris | Art. 21-13 C. civ. | Vous avez vécu comme un Français ? | Dix ans de papiers français, puis un refus de certificat ? Une déclaration est parfois possible. | ?voie=possession-etat |
| III | p07-porte-rouge-paris | Art. 24-1 et 24-2 C. civ. | Vous avez perdu la nationalité française ? | Mariage avec un étranger, autre nationalité : la réintégration se demande par déclaration ou décret. | ?voie=reintegration |
| IV | p08-grille-verte | Art. 21-13-1 C. civ. | Votre enfant est français ? | À 65 ans ou plus, avec vingt-cinq ans de résidence régulière, une simple déclaration peut suffire. | ?voie=parent-age |
| V | p06-portes-rouge-bleu | Art. 21-13-2 C. civ. | Votre frère ou votre sœur est français ? | Vous vivez en France depuis vos 6 ans et y avez été scolarisé : une voie existe dès la majorité. | ?voie=fratrie |
| VI | u02-porte-rouge | Art. 21-2 C. civ. | Vous êtes marié à un Français ? | Durée du mariage et vie commune : des conditions précises, et le niveau B2 est exigé. | ?voie=mariage |
| VII | p20-pots-fleurs-porte | Art. 21-12 C. civ. | Un enfant adopté ou recueilli ? | Adoption simple, enfant recueilli ou confié à l'aide sociale : déclaration possible jusqu'à la majorité. | ?voie=adoption |
| VIII | u01-porte-verte | Art. 21-15 et s. C. civ. | Aucune autre voie ne s'ouvre à vous ? | La naturalisation reste le chemin principal ; ses exigences se sont durcies en 2026. | ?voie=naturalisation |

Libellé du lien sur les 8 cartes : « Vérifier → ». Les paramètres `?voie=` sont des propositions de nom [À CONFIRMER avec le développement, sans toucher au parcours ni à la notation du diagnostic] : la présélection ne fait qu'indiquer la voie à examiner en premier.

**Carte 09 (la dernière)** : fiche 400 × 584 fond vert #1F4A3A, pas de tirage, pas de filet. Contenu, padding 36 px :
- Pas de numéro romain. En haut, Atkinson 700 16/24 pierre : « Votre dossier commence ici » (seule étiquette de toute la section).
- Titre Bodoni Moda 400, 36/40, pierre : « Vous ne savez pas quelle porte est la vôtre ? »
- Texte Atkinson 400, 18/28, pierre : « Répondez à 12 questions : le diagnostic vous indique les pistes à vérifier en priorité. »
- Bouton plein pierre #F1ECE2, texte vert 700 18, 344 × 56 : « Faire mon diagnostic gratuit → ».
- Sous le bouton, 16/24 pierre : « 3 minutes, gratuit, sans engagement. Ce n'est pas une consultation juridique. »
- Filet pierre 30 % puis lien souligné pierre 700 18 : « Ou réserver un Bilan nationalité, 150 € TTC ».

### 1.6 Réglette de position (y 856, présente aux 4 frames)

- Compteur à x 72 : Atkinson 700 18/24 encre. Texte : « Voie 3 sur 8 ». À l'entrée (progression 0) : « Faites défiler : voie 1 sur 8 ». Sur la carte 9 : « Votre dossier ».
- Ligne de x 300 à x 1060, y 868, 2 px, encre à 25 %. Remplissage de gauche à droite en rouge #A3312A selon la progression. 9 crans : 8 ronds de 10 px (ronds pleins pierre, bord encre 1,5 px ; devient rouge plein quand la voie est atteinte) et un rond de 16 px en bord rouge pour le diagnostic. Chaque cran est un bouton (zone 44 × 44) : « Aller à la voie 3 : [question] ».
- Lien à droite, aligné à x 1368 : « Voir les huit voies en liste » Atkinson 700 16/24 encre, souligné. Il fait défiler jusqu'à la grille de repli (voir 1.9).

### 1.7 Storyboard : 4 frames 1440 × 900

La translation T est celle de la piste vers la gauche. La progression de défilement p correspond à la formule du 2.1 (marche de 3 813 px de défilement au total).

**Frame 1 : entrée (T = 0, p = 0,03, défilement ≈ 114 px dans la séquence)**
- Cartes : 01 en x 72 → 472, 02 en x 632 → 1032, 03 en x 1192 → 1440 (coupée à droite, 248 px visibles).
- Fils : espace 1 (472 → 632) entièrement tracé (dessin automatique à l'arrivée, voir 2.3). Espace 2 (1032 → 1192) tracé à 33 %. Espace 3 hors écran, non tracé.
- Titre et introduction visibles. Compteur : « Faites défiler : voie 1 sur 8 ». Réglette : rien de rempli, cran 1 plein.
- Photos des tirages 01 et 02 à l'échelle 1 ; la photo 03 à 1,08 (dézoom en cours, voir 2.4).

**Frame 2 : milieu, voies 3 et 4 (T = 1232, p ≈ 0,353, défilement ≈ 1 346 px)**
- Cartes : 03 en x −40 → 360 (coupée à gauche), 04 en x 520 → 920 (centrée sur l'écran, cadre net), 05 en x 1080 → 1440 (coupée à droite, 360 visibles).
- Fils : espace 3 (360 → 520) entièrement tracé ; espace 4 (920 → 1080) tracé à 47 % avec le point d'extrémité en cours ; espace 5 non tracé.
- Compteur : « Voie 4 sur 8 ». Réglette remplie jusqu'au cran 4.
- La carte 04 a son tirage à l'échelle 1 (net), la 05 à 1,06.

**Frame 3 : fin, voies 7 et 8 (T = 3300, p ≈ 0,896, défilement ≈ 3 414 px)**
- Cartes : 07 en x 132 → 532, 08 en x 692 → 1092, 09 (verte) en x 1252 → 1440 (188 px visibles : la couleur verte annonce la suite).
- Fils : espace 7 (532 → 692) tracé à 98 % ; espace 8 (1092 → 1252) tracé à 40 %.
- Compteur : « Voie 8 sur 8 ». Réglette remplie jusqu'au cran 8.

**Frame 4 : sortie vers le diagnostic (T = 3584, p = 0,97 puis la zone se décolle, défilement ≈ 3 699 px)**
- Cartes : 08 en x 408 → 808, 09 verte en x 968 → 1368, pleinement visible avec ses deux boutons.
- Fil 8 → 9 entièrement tracé, point d'arrivée posé sur le bord gauche de la carte verte.
- Zone décalée de 60 px vers le haut (le conteneur se décolle) : sous elle, une bande verte #1F4A3A de 60 px (y 840 → 900) : le début de « Naturalisation 2026 ». Compteur : « Votre dossier ».
- Titre et introduction ont glissé hors cadre (ils ne sont pas dans la piste : ils sont collés et partent avec la zone, voir 2.2).

### 1.8 Comportement mobile 390 × 844 (et tout écran < 768 px)

Pas de pin, pas de piste horizontale : pile verticale de 9 cartes.
- Section : padding 56 px haut et bas, fond pierre. Titre Bodoni 400 34/38. Introduction Atkinson 18/28. Juste dessous (avant les cartes) : lien « Pas sûr de votre situation ? Faire le diagnostic gratuit → » 700 18, souligné, zone 52 px. Il évite de faire descendre 9 cartes à qui veut juste le diagnostic.
- Carte : fiche pleine largeur 350 px (marges 20), fond #FBF8F2. Tirage : cadre 310 × 224 (bord 12, photo 286 × 200), x 20, y −20, inclinaison ±1° (alternance : +1, −1). Texte dès y 220, padding horizontal 24 : numéro romain 36/36 et article 16/24 sur la même ligne ; question Bodoni 28/32 ; phrase 17/26 (trois lignes) ; lien « Vérifier → » 700 18, pleine largeur, 52 px. Hauteur de fiche ≈ 486 px.
- Fil vertical entre les fiches : espace de 56 px. Pointillé identique (2,5 px, point rond, cercles rayon 5). Courbes alternées : `M60,0 C60,28 290,28 290,56` puis `M290,0 C290,28 60,28 60,56`. Dessin à l'entrée dans l'écran, une seule fois (2.5).
- Carte 09 : même fiche verte, boutons pleine largeur, 56 px.
- Barre fixe en bas (pour tout le site, hors page diagnostic) : hauteur 64 px, fond vert, deux boutons côte à côte : « Diagnostic gratuit » (pierre, texte vert 700 18) et « Appeler » (contour pierre). Apparaît après la sortie du hero.
- 768 – 1023 px et écrans < 800 px de haut (portables 1366 × 768 compris) : grille de repli en 2 colonnes (768–1023) ou 4 × 2 (≥ 1024 px de large mais < 800 px de haut), voir 1.9. Même contenu.

### 1.9 Repli sans animation (mouvement réduit, ≥ 768 px mais conditions du 1.2 non remplies)

La grille 4 × 2 de la capture : photos 306 × 400, numéro romain, article, question, plus la phrase d'appui et le lien « Vérifier → » sous chaque photo (nouveauté par rapport à la capture : la phrase et le lien). Le bandeau vert de la capture (« Vous ne savez pas quelle porte est la vôtre ? ») reste en pied de grille et joue le rôle de la carte 09. Aucun fil. Aucun mouvement. L'ancre « Voir les huit voies en liste » pointe vers le haut de cette grille.

## 2. Paramètres de mouvement (pour le futur code, motion/react)

### 2.1 Piste horizontale
- Hauteur de la section = 100 vh + 3 813 px (T maximal 3 584 ÷ 0,94). Zone intérieure : `position: sticky; top: 64px; height: calc(100vh - 64px)`.
- `useScroll({ target: section, offset: ["start start", "end end"] })` donne p de 0 à 1.
- `x = useTransform(p, [0.03, 0.97], [0, -(largeurPiste - largeurFenêtre)])`. Les 3 % d'arrêt au début et à la fin laissent le temps de lire la première et la dernière carte.
- Lissage équivalent au « scrub 0,6 s » de la référence : `useSpring(x, { stiffness: 120, damping: 26, mass: 0.5 })`. Aucune accroche magnétique.
- La largeur de piste et T sont mesurés au chargement et au redimensionnement (ResizeObserver), pas codés en dur ; les valeurs ci-dessus valent pour 1440.
- Activation : `matchMedia("(min-width:1024px) and (min-height:800px) and (prefers-reduced-motion: no-preference)")`. Sinon, repli 1.9.
- Seul `transform: translate3d` est animé (pas de `left`). `will-change: transform` sur la piste seulement.

### 2.2 Titre et introduction
Collés dans la zone, ne suivent pas la piste. Ils partent avec la zone au décollement final.

### 2.3 Fil (8 tracés)
- Technique : un tracé pointillé fixe, révélé par un masque (même courbe en trait plein de 6 px) dont `pathLength` va de 0 à 1. Cela évite le conflit entre `pathLength` et un pointillé.
- Fenêtre de tracé de l'espace *k* (de 2 à 8), selon la position L de son extrémité gauche à l'écran, L = 72 + (k − 1) × 560 + 400 − T : de L = 1280 (l'espace entre à droite) à L = 520, avec `pathLength = (1280 − L) / 760` borné entre 0 et 1. Exceptions : espace 8, fenêtre de L = 1280 à L = 808 (pour être complet au dernier arrêt) ; espace 1, tracé par le temps : 0,9 s, retard 0,5 s, easing `[0.22, 1, 0.36, 1]`, déclenché quand la zone atteint le haut de l'écran.
- Cercle d'arrivée de chaque espace : échelle 0 → 1, 0,2 s, easing `[0.22, 1, 0.36, 1]`, quand `pathLength` atteint 1. Cercle de départ : visible avec la carte.
- Mouvement réduit : pas de dessin (le repli n'a pas de fil).

### 2.4 Tirages
- Dézoom de la photo dans son cadre (le cadre garde `overflow: hidden`) : échelle 1,08 → 1, avec décalage vertical −2 % → 0, quand le centre de la carte passe de x = 1200 à x = 720. Linéaire, lié au défilement (déjà lissé par le ressort de 2.1).
- Inclinaison : fixe, aucune animation. (Les rotations ne bougent pas : le mouvement porte une information, le fil et la piste ; les tirages restent posés.)
- Entrée du bloc titre/introduction (une fois, à l'arrivée) : y 20 → 0, opacité 0 → 1, 0,6 s, easing `[0.22, 1, 0.36, 1]`, décalage entre éléments 0,1 s.
- Cartes 01 et 02 chargées en priorité ; 03 à 09 en chargement différé. Photos exportées en 672 × 640 (2x) pour le cadre de 336 × 320.

### 2.5 Mobile
- Fil vertical : pas de lien avec le défilement. Dessin quand l'espace entre à 60 % de la hauteur d'écran, une seule fois : 0,8 s, `easeInOut`.
- Apparition des cartes : y 20 → 0, opacité 0 → 1, 0,6 s, une fois, marge de déclenchement −10 %.

### 2.6 Mouvement réduit et accessibilité
- `prefers-reduced-motion: reduce` : repli 1.9 sur tous les écrans ≥ 768 px, pile mobile sans animation (fils entièrement tracés, aucune apparition, aucun dézoom).
- Le dispositif complet n'est jamais la seule voie : lien « Voir les huit voies en liste » à tout moment.
- Clavier : l'ordre de tabulation suit l'ordre 01 → 09. Quand le lien d'une carte reçoit le focus et que la carte est hors écran, la page défile jusqu'à la position qui la centre (calcul inverse de 2.1). Les crans de la réglette sont des boutons.
- Lecteurs d'écran : liste ordonnée (`ol`), un `li` par carte ; fils, tirages décoratifs (alt vide si le texte voisin dit déjà tout, sinon alt court, ex. « Porte rouge à double battant, Paris »), réglette en `aria-hidden` sauf ses boutons. Pas de région `aria-live` (pas de bavardage).
- Tests à faire à la construction : défilement par molette, pavé tactile, touche Espace, touches Page bas/Fin, zoom du navigateur à 200 %.

## 3. Le reste de la page V1 améliorée : où s'insèrent séjour et processus

Ordre final (N = nouveau, M = modifié, = inchangé) :

1. En-tête (=) : ajouter « Titres de séjour » dans le menu, avant « Nationalité », même poids ; lien « Diagnostic gratuit » en bouton, téléphone visible.
2. Hero (M) : dézoom (section 4). Sous le nom, ajouter en 16/24 « Avocate en droit des étrangers » (consigne prestataire, absente de la capture). Ligne du haut : « Maître Moradéké Badirou · Avocate inscrite au Barreau de Paris ». Le reste (panneau vert, portrait, deux tuiles d'égal niveau, téléphone) ne change pas.
3. Confiance (M) : le premier élément devient « Barreau de Paris » / « Avocate inscrite au Barreau de Paris, Paris 17e » ; le quatrième « Prix annoncés » / « Convention d'honoraires avant toute diligence ». Apparition en cascade (section 4).
4. Deux parcours (M) : la carte séjour pointe vers l'ancre `#demarches` (le niveau 2 du séjour) au lieu de `#contact` ; la carte nationalité vers le diagnostic gratuit. Même poids, même hauteur.
5. **Huit voies (M)** : la séquence signature des sections 1 et 2.
6. Naturalisation 2026 (=) : bandeau vert, trois points. Seule modification : apparition en cascade.
7. **Choisissez votre démarche : titres de séjour (N, voir 3.1)**
8. **Méthode → « Comment se passe un dossier » en 4 étapes (M, voir 3.2)**
9. Honoraires (M mineure) : ajouter sous la liste « Titres de séjour : sur devis » le prix de la consultation [À CONFIRMER] ; le reste est déjà dans la capture.
10. Employeurs (=)
11. Autres domaines (M) : retirer la carte « Droit des étrangers » (devenue premier niveau avec la section 7) ; il reste trois colonnes (famille, commercial, travail).
12. FAQ (M) : ajouter deux questions séjour : « Mon titre de séjour expire bientôt. Quand dois-je agir ? » et « J'ai reçu une OQTF : que faire ? » [réponses à rédiger et à faire valider ; aucun délai chiffré tant que la cliente ne l'a pas confirmé].
13. Contact (=) : agenda inchangé ; le motif est présélectionné quand on arrive depuis une carte de la section 7.
14. Pied de page (=)

Pourquoi le séjour après « Naturalisation 2026 » et pas avant les huit voies : la signature « Devenez français » et la séquence animée restent la première chose forte après le hero ; le séjour a ensuite son bloc complet, avant les honoraires, qui couvrent les deux. Le séjour reste d'égal niveau dans l'en-tête, le hero, « Deux parcours » et le pied de page. Si l'utilisateur veut une symétrie stricte, l'alternative est de placer la section 7 juste avant la section 5 (voir questions ouvertes).

### 3.1 Section 7 : « Choisissez votre démarche » (titres de séjour)

- Ancre `#demarches`. Fond sable #E6DCCB, padding 96 px haut et bas, desktop.
- **Bandeau photo** en tête : une photo de séjour libre, `u17-coin-rue-terrasse.jpg` ou `u11-facade-balcons-2.jpg` (déjà prévues pour le séjour dans CREDITS.md), 1296 × 240, `cover`, sans texte dessus. Dézoom au défilement (section 4).
- Titre, Bodoni 400, 44/48, encre : « Titre de séjour : quelle est votre démarche ? » Introduction 18/28 : « Chaque situation a sa procédure. Choisissez la vôtre : Maître Badirou vous répond, au cabinet ou en visio, en français, anglais ou italien. »
- **Grille de 6 cartes**, 3 colonnes × 2 lignes, colonnes de 416 px, espace 24 px. Cartes : fond fiche #FBF8F2, filet 1 px #D9CFBD, filet haut rouge 3 px sur toute la largeur (pas de filet latéral), padding 28 px, hauteur 232 px. Pas d'icône. Contenu : titre Bodoni 26/30 ; phrase Atkinson 17/26 ; lien d'action 700 18 vert souligné, zone 52 px, en bas de carte.

| # | Titre | Phrase | Action et cible |
|---|---|---|---|
| 1 | Renouvellement de titre | Votre titre arrive à échéance ou a expiré : on vérifie votre dossier et ce qu'il faut déposer. | Parler de mon renouvellement → `#contact` (motif présélectionné) |
| 2 | Vie privée et familiale | Conjoint, parent ou enfant en France : demande ou renouvellement d'un titre fondé sur votre vie de famille. | Parler de ma situation → motif correspondant |
| 3 | Salarié | Autorisation de travail, changement de statut d'étudiant à salarié, vérification du contrat. | Parler de mon projet → motif correspondant |
| 4 | Étudiant | Première demande ou renouvellement d'un titre étudiant, et passage vers un titre salarié. | Parler de mon titre étudiant → motif correspondant |
| 5 | Carte de résident | Les conditions se vérifient avant le dépôt, pas après un refus. | Parler de ma carte de résident → motif correspondant |
| 6 | Refus de titre ou OQTF | Les délais de recours sont courts : appelez dès réception de la décision. | Appeler le 06 71 42 96 95 → `tel:+33671429695` |

- La carte 6 est distincte : fond vert #1F4A3A, texte pierre, filet haut rouge, lien pierre 700 18 souligné. Elle n'a pas de ton d'alarme (pas de rouge vif en aplat, pas de point d'exclamation).
- Pied de section, 17/26 : « Pour un titre de séjour, la première étape est une consultation (durée et prix : [À CONFIRMER]). Le montant de chaque mission est fixé par écrit, dans une convention d'honoraires, avant toute diligence. » Bouton plein vert : « Prendre une consultation → ». Pas de diagnostic gratuit ici : il couvre la nationalité.
- Mobile 390 : une colonne, cartes pleine largeur, espace 16 px, la carte OQTF en premier de liste (urgence), bandeau photo 350 × 160.

### 3.2 Section 8 : « Comment se passe un dossier » (remplace « Méthode » en cinq étapes)

- Le texte de la maquette avait cinq étapes ; on passe à quatre sans rien perdre : « constitution » et « décision ou recours » sont repliées dans l'étape 4. [À CONFIRMER avec la cliente.]
- Fond pierre, padding 96 px. Titre Bodoni 400, 44/48 : « Quatre étapes, du premier doute au dépôt. » Introduction 18/28 : « Vous savez à chaque étape ce qui se passe, ce que ça coûte et qui s'occupe de votre dossier : Maître Badirou elle-même. » (« interlocutrice unique » vient des consignes ; aucune durée n'est annoncée.)
- 4 colonnes de 306 px, espace 24 px. Une ligne pointillée rouge horizontale (même motif que le fil : point rond tous les 9 px, 2,5 px) relie 4 ronds rouges de 12 px posés au sommet de chaque colonne. Chiffre en Bodoni italique 400, 64/64, rouge, sous le rond. Titre Bodoni 26/30. Texte Atkinson 17/26.

| Étape | Titre | Texte |
|---|---|---|
| 1 | Diagnostic gratuit | 12 questions, 3 minutes, en ligne : vos pistes probables s'affichent. Ce n'est pas une consultation juridique. |
| 2 | Bilan nationalité, 150 € TTC | Une heure, au cabinet ou en visio : analyse de votre situation et de vos documents, choix de la voie. Déduit du forfait si vous me confiez le dossier. |
| 3 | Convention d'honoraires | Le montant de la mission est fixé par écrit, avant toute diligence. |
| 4 | Dépôt et suivi | Liste de pièces sur mesure, dépôt du dossier, préparation de l'entretien, réponses à l'administration, et recours si la décision est défavorable. |

- Sous les colonnes, deux actions d'égal niveau : « Faire mon diagnostic gratuit → » (bouton plein vert) et « Réserver un Bilan nationalité, 150 € TTC » (bouton contour). Puis 16/24 gris : « Titre de séjour : le parcours commence à la consultation, puis suit les étapes 3 et 4. » [À CONFIRMER]
- Fil : se dessine de gauche à droite avec le défilement, sans pin. `pathLength` 0 → 1 quand la section passe du bas de l'écran (offset `"start 85%"`) au centre (`"center 55%"`), lissé comme en 2.1. Chaque rond passe de l'échelle 0 à 1 (0,2 s) quand le tracé l'atteint. Mouvement réduit : tracé complet, immobile.
- Mobile 390 : étapes empilées, fil vertical pointillé à gauche (x 12, les ronds à x 12), texte décalé de 40 px, même dessin lié au défilement (même offset).

## 4. Dézoom et apparitions : sections et paramètres

| Où | Effet | Paramètres | Réduit |
|---|---|---|---|
| Hero, portrait (panneau droit) | Dézoom à l'arrivée sur la page, puis légère remontée au défilement | À l'affichage : échelle 1,06 → 1, 2,4 s, easing `[0.16, 1, 0.3, 1]`, origine 54 % 38 % (le visage reste cadré). Au défilement (0 → hauteur du hero) : décalage vertical 0 → +48 px. Le bandeau de légende ne bouge pas. | Aucun effet |
| Hero, texte | Rien (le titre porte le premier affichage ; pas d'attente) | | |
| Deux parcours, 2 photos | Dézoom au défilement | Échelle 1,05 → 1 et décalage −3 % → 0, du moment où la section entre (bas d'écran) à son centre ; lié au défilement, lissé. Les deux cartes apparaissent : y 20 → 0, opacité 0 → 1, 0,6 s, décalage 0,1 s. | Aucun |
| Huit voies | Sections 1 et 2 | Aucun | Repli |
| Naturalisation 2026 | Cascade | Titre puis trois points : y 24 → 0, opacité 0 → 1, 0,6 s, décalage 0,1 s | Aucun |
| Titres de séjour | Cascade + dézoom du bandeau photo | Bandeau : 1,05 → 1 comme ci-dessus. Cartes : y 20 → 0, opacité, 0,6 s, décalage 0,08 s (6 cartes, ordre de lecture) | Aucun |
| 4 étapes | Fil dessiné et ronds | Voir 3.2 | Tracé complet |
| Honoraires | Cascade des 4 lignes de prix | y 18 → 0, opacité, 0,6 s, décalage 0,08 s | Aucun |
| Confiance | Cascade des 4 éléments | y 18 → 0, opacité, 0,6 s, décalage 0,1 s | Aucun |
| Employeurs, Autres domaines, FAQ, Contact, Pied | Rien | La FAQ s'ouvre instantanément ; l'agenda de réservation ne bouge pas (parcours fonctionnel) | |

Règles communes : easing `[0.22, 1, 0.36, 1]` sauf le dézoom du hero ; déclenchement une seule fois (`once: true`), marge d'entrée −10 % ; jamais de mouvement sur du texte de plus de deux lignes sans qu'il soit lisible à l'arrivée (l'opacité de départ est de 0, pas de flou) ; aucun mouvement sur les éléments d'un formulaire ; aucune apparition au-dessus de 0,6 s sauf le dézoom du hero.

## 5. Éléments à confirmer ou à décider

[À CONFIRMER] par la cliente ou le développement :
1. `/diagnostic?voie=...` : que le parcours lise ce paramètre sans changer la notation, et noms des 8 identifiants.
2. Phrases d'appui raccourcies des 8 cartes (relecture juridique) ; formulation de la carte V (le lien avec le frère ou la sœur devenu français par naissance et résidence en France est dans la FAQ de la maquette, non repris sur la carte faute de place) ; et de la carte I (la mise en garde « plus de cinquante ans hors de France » de la maquette n'est volontairement pas sur la carte, elle reste dans le diagnostic et au rendez-vous).
3. Photos de portes : correspondance porte ↔ voie (relevée sur la capture), photographes Pexels à vérifier sur chaque page (CREDITS.md), photos provisoires jusqu'à la séance photo ; crédits à publier ou non.
4. Séjour : services réellement proposés (étudiant, carte de résident, vie privée et familiale), prix et durée de la consultation titre de séjour, valeur « sur devis », noms des motifs de contact.
5. OQTF : le délai légal de recours n'apparaît pas dans les sources ; il n'est donc pas écrit. À ajouter seulement si la cliente le valide.
6. Processus à 4 étapes : validation du regroupement (la maquette en avait cinq) ; place de la convention d'honoraires (la maquette dit : montant fixé dès le Bilan, convention signée avant toute diligence).
7. Formule « Maître Badirou suit votre dossier elle-même » (tirée de « interlocutrice unique jusqu'à la décision »).
8. Réponses des deux questions FAQ séjour.
9. Retrait de « Droit des étrangers » de « Autres domaines ».
10. Libellé « Avocate en droit des étrangers » sous le nom (consigne) : vérifier la présence dans le hero V1 actuel.

Décisions pour l'utilisateur :
- Placer la section séjour après « Naturalisation 2026 » (proposé) ou juste avant « Huit voies » (symétrie stricte, mais la séquence signature descend d'un cran).
- Numéros romains (I à VIII, identité Phase 3, repris de la capture) ou « 01 à 08 » comme la référence : proposé romains sur les cartes, chiffres arabes dans le compteur.
- Seuil du dispositif : écrans ≥ 800 px de haut. Les portables 1366 × 768 voient la grille de repli.
- Longueur de défilement de la séquence (≈ 4,2 hauteurs d'écran) ; réductible à ≈ 3 en resserrant l'espace entre cartes de 160 à 120 px (le fil perd de la place).

## 6. Résumé

1. La séquence reprend la technique de la référence (zone collée, piste horizontale, fil dessiné) mais le texte reste droit et seul le tirage photo est incliné : lisibilité d'abord.
2. Défilement 1:1 sans accroche : un geste prévisible pour un public peu à l'aise sur le web.
3. Réglette cliquable, compteur et lien « voir en liste » : on peut sortir du dispositif à tout moment, ce que la référence ne permet pas.
4. Le repli (grille 4 × 2 de la capture) sert pour le mouvement réduit et les petits écrans, avec un seul jeu de contenu dans le DOM : SEO et accessibilité préservés.
5. Les 8 cartes portent chacune article, question, phrase prudente et lien présélectionnant la voie ; la 9e carte met côte à côte diagnostic gratuit et Bilan 150 € TTC.
6. Le fil pointillé rouge (couleur devanture) est le motif unique de la page : il revient dans les 4 étapes, ce qui lie les deux moments de lecture.
7. Séjour : une section de 6 démarches, chacune avec son action, la carte OQTF menant à l'appel ; pas de promesse de délai.
8. « Méthode » devient 4 étapes nommées ; « Autres domaines » perd la carte séjour pour éviter le doublon.
9. Dézoom limité au hero et aux photos de section (1,05–1,08 → 1) ; apparitions de 18–24 px en 0,6 s ; tout disparaît en mouvement réduit.
10. Les points à confirmer sont marqués ci-dessus ; aucun chiffre, délai ni prix n'a été inventé.
