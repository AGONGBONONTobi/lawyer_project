# Direction artistique v3 : page d'accueil, cabinet Maître Moradéké Badirou

Statut : proposition à valider. DESIGN.md et le code ne sont pas modifiés.
Remplace la maquette v2 (note 7/10, « fait par une IA »). Toutes les corrections de la critique sont appliquées (liste de contrôle en fin de fichier).

Sources de texte : `new_direction/maquette-site-badirou.html` (textes, prix, articles). Portrait : `/assets/img/moradeke-badirou-portrait.jpg` (900 × 1200, 3:4, vérifié à la lecture : visage centré à 61 % en x et 40 % en y).

Convention : `[prix à valider par la cliente]` est un marqueur de travail. Dans Figma, le dessiner en surligné jaune. Il ne doit jamais partir en ligne.

---

## 1. Tokens

### 1.1 Couleurs (rapports WCAG 2.2 calculés à partir de la luminance relative sRGB)

| Token | Valeur | Rôle |
|---|---|---|
| `paper` | #F7F6F3 | fond de page (gris neutre légèrement chaud, sans crème ni pierre) |
| `paper-2` | #ECEAE5 | fond de bande alternée (confiance, naturalisation 2026, cabinet, contact) |
| `white` | #FFFFFF | boîtes, tableau, champs |
| `ink` | #1C1B19 | texte principal, pied de page |
| `grey` | #4A453F | texte secondaire (minimum autorisé, rien de plus clair) |
| `cafe` | #1F4A3A | seule couleur d'action : boutons, liens, focus, panneau du hero |
| `cafe-dark` | #163A2D | survol et appui des boutons pleins |
| `cafe-tint` | #E8EEE9 | survol des boutons blancs sur panneau vert |
| `urgent` | #A3261A | uniquement OQTF et délais de recours. Jamais sur un bouton. |
| `line` | #CFCBC3 | filets décoratifs (aucune information portée) |
| `field` | #8A857C | bordure des champs et des choix (composant d'interface, 3:1 requis) |
| `ink-soft` | #D5D2CB | texte secondaire sur fond `ink` |

Rapports de contraste :

| Texte / fond | Rapport | Seuil | Verdict |
|---|---|---|---|
| ink sur paper | 15,9 : 1 | 4,5 | AAA |
| ink sur paper-2 | 14,3 : 1 | 4,5 | AAA |
| grey #4A453F sur paper | 8,8 : 1 | 4,5 | AAA |
| grey sur paper-2 | 7,9 : 1 | 4,5 | AAA |
| grey sur white | 9,5 : 1 | 4,5 | AAA |
| cafe (lien) sur paper | 9,3 : 1 | 4,5 | AAA |
| cafe sur paper-2 | 8,3 : 1 | 4,5 | AAA |
| white sur cafe (panneau et boutons pleins) | 10,0 : 1 | 4,5 | AAA |
| paper sur cafe | 9,3 : 1 | 4,5 | AAA |
| white sur cafe-dark (survol) | 12,5 : 1 | 4,5 | AAA |
| cafe sur white (boutons blancs du hero) | 10,0 : 1 | 4,5 | AAA |
| cafe sur cafe-tint (survol) | 8,5 : 1 | 4,5 | AAA |
| urgent sur paper | 6,8 : 1 | 4,5 | AA+ |
| urgent sur white | 7,4 : 1 | 4,5 | AAA |
| paper sur ink (pied de page) | 15,9 : 1 | 4,5 | AAA |
| ink-soft sur ink | 11,4 : 1 | 4,5 | AAA |
| field sur paper (bordure de champ) | 3,4 : 1 | 3 (1.4.11) | AA |
| field sur white | 3,7 : 1 | 3 | AA |

À recontrôler avec un outil (Stark, ou le contrôle de l'extension Figma) au moment du dessin ; les calculs ci-dessus sont faits à la main sur les valeurs hexadécimales exactes.

Règle : une seule couleur d'action (`cafe`). Le rouge `urgent` apparaît dans exactement deux endroits : le bloc OQTF (section 3) et le bloc « délai de recours » (section 5), plus le motif OQTF du formulaire (section 12). Tout autre usage est une erreur.

### 1.2 Polices (vérifiées présentes sur Google Fonts via l'API css2)

- Titres : **Source Serif 4**, graisse 600, axe optique `opsz` verrouillé à 20 (`font-variation-settings: "opsz" 20`). À cette valeur le contraste entre pleins et déliés reste modéré, les empattements sont épais. À ne pas laisser en `opsz auto` : au-dessus de 40 px il devient un didone-like à fort contraste, ce que la critique reproche.
- Texte : **Atkinson Hyperlegible Next**, graisses 400 et 700. Dessinée pour la lisibilité basse vision : les caractères ambigus (I, l, 1, O, 0) sont différenciés.
- Hébergement : fichiers woff2 en auto-hébergement (sous-ensemble latin + latin-étendu), pas d'appel à Google Fonts depuis le navigateur du visiteur (RGPD). `font-display: swap`.
- Repli : `Georgia, serif` pour les titres, `system-ui, sans-serif` pour le texte.
- Interdits : italique décoratif, petites capitales, `letter-spacing` positif, majuscules en étiquettes, changement de couleur ou de graisse au milieu d'un titre.

### 1.3 Échelle typographique

| Style | Bureau 1440 | Mobile 390 | Police | Graisse | Interligne |
|---|---|---|---|---|---|
| H1 | 52 px | 32 px | Source Serif 4 | 600 | 1,12 |
| H2 | 36 px | 28 px | Source Serif 4 | 600 | 1,2 |
| H3 | 26 px | 22 px | Source Serif 4 | 600 | 1,25 |
| Question (liste nationalité) | 28 px | 22 px | Source Serif 4 | 600 | 1,25 |
| Prix | 28 px | 26 px | Source Serif 4 | 600, chiffres tabulaires | 1,1 |
| Texte d'introduction | 20 px | 20 px | Atkinson | 400 | 1,55 |
| Texte courant | 18 px | 18 px | Atkinson | 400 | 1,6 |
| Texte courant gras | 18 px | 18 px | Atkinson | 700 | 1,6 |
| Petit texte (articles, légendes, pied de page) | 16 px | 16 px | Atkinson | 400 | 1,5 |
| Bouton | 18 px | 18 px | Atkinson | 700 | 1,2 |

Plancher absolu : 16 px. Aucun texte en dessous, nulle part, y compris le pied de page. Longueur de ligne maximale : 68 caractères (environ 680 px à 18 px). Alignement à gauche, jamais justifié. Pas de césure automatique.

### 1.4 Rayons, bordures, ombres

- Rayon unique : **3 px** (boutons, champs, boîtes, tableau). Images : 0 px. Aucun autre rayon, aucune pastille, aucun cercle.
- Bordures : 1 px `line` pour les filets, 1 px `field` pour les champs, 2 px `cafe` pour l'état sélectionné et le focus, 2 px `urgent` pour les blocs d'urgence.
- Ombres : aucune. Pas de flou d'arrière-plan. Pas de dégradé.
- Pas de filet latéral coloré (anti-motif « side-tab » détecté par impeccable).

### 1.5 Espacements (base 8)

4 · 8 · 16 · 24 · 32 · 48 · 64 · 96.
Marge de section : 96 px en haut et en bas au bureau, 64 px sur mobile. Écart titre → contenu : 32 px. Écart entre éléments liés : 16 px.

### 1.6 Grille et points de rupture

- Bureau 1440 : 12 colonnes, marges 120, gouttière 24, colonne 78. Conteneur utile 1200.
- Tablette 768 : 8 colonnes, marges 32, gouttière 24.
- Mobile 390 : 4 colonnes, marges 16, gouttière 16, colonne 77,5. Conception à partir de 360.
- Ruptures : 360 (plancher), 768, 1024, 1440. Entre 1024 et 1440 le conteneur reste à 1200 maximum, centré.
- Figma : deux cadres, « Accueil 1440 » (hauteur libre) et « Accueil 390 ».

### 1.7 Boutons, champs, focus

- **Bouton plein** : fond `cafe`, texte white 18/700, hauteur mini 52 px, remplissage horizontal 24 px, rayon 3 px, aucune bordure visible. Survol et appui : `cafe-dark`.
- **Bouton contour** : fond `paper` ou `white`, bordure 2 px `cafe`, texte `cafe` 18/700, hauteur mini 52 px. Survol : fond `cafe-tint`.
- **Bouton d'entrée du hero** (sur fond vert) : fond white, texte `cafe` 20/700, bordure 2 px white, hauteur mini 84 px. Survol : fond `cafe-tint`.
- **Lien texte** : `cafe`, souligné 2 px (décalage 4 px), 18/700, zone cliquable 52 px de haut. Jamais de lien sans soulignement.
- **Champs et choix** : hauteur mini 56 px, fond white, bordure 1 px `field`, rayon 3 px, texte 18 px. Étiquette au-dessus, 18/700, jamais en placeholder seul.
- **Focus clavier** : contour plein 3 px `cafe`, décalage 3 px. Sur fond vert : contour 3 px white. Jamais supprimé.
- Cibles tactiles : 52 × 52 px minimum (au-dessus des 44 px de RGAA/WCAG 2.5.8).
- Libellés : verbes d'action concrets (« Prendre une consultation », « Vérifier »). Pas de « En savoir plus », pas de « Cliquez ici ».

### 1.8 Mouvement

Aucune animation d'apparition au défilement. Aucun parallaxe. Seuls : changement de couleur de fond au survol et à l'appui (120 ms, `linear`), ouverture des questions de la FAQ (instantanée). Public anxieux et âgé : le mouvement ne porte aucune information. `prefers-reduced-motion: reduce` : les transitions de survol passent à 0 ms. Le défilement vers une ancre est instantané (pas de `scroll-behavior: smooth`).

---

## 2. En-tête et barre fixe

### Bureau 1440 (hauteur 88 px, fond `paper`, filet bas 1 px `line`, non flottant, non fixe : il défile)

- Gauche (aligné au conteneur, x = 120) : « Moradéké Badirou » en Source Serif 4 600 22 px, ink. Dessous : « Avocate en droit des étrangers » en Atkinson 400 16 px, `grey`. Le nom est au-dessus, la mention en petit, conformément à la feuille de route.
- Centre : liens texte 18/400, ink, espacés de 32 px : « Titres de séjour » · « Nationalité » · « Honoraires » · « Le cabinet » · « Questions ». Lien actif ou survolé : soulignement 2 px `cafe`.
- Droite : « 06 71 42 96 95 » en 20/700 `cafe` (lien `tel:+33671429695`), puis bouton plein « Consultation » (52 px de haut, 160 px de large).

### Mobile 390 (hauteur 72 px, fond `paper`, filet bas 1 px `line`, collant en haut)

- Gauche : « Moradéké Badirou » Source Serif 4 600 18 px, une ligne (environ 151 px). La mention « Avocate en droit des étrangers » ne tient pas dans l'en-tête à cette largeur : elle est reprise dans la légende du portrait (section 3).
- Droite : bouton plein « Appeler » (52 × 96 px, lien `tel:`), puis bouton contour « Menu » (52 × 84 px, texte, pas d'icône seule), écart 8 px. Largeur totale 151 + 96 + 84 + 16 = 347 px, pour 358 disponibles.
- « Menu » ouvre un panneau plein écran fond `paper` : sept liens en lignes de 64 px de haut (Titres de séjour, Nationalité, Honoraires, Le cabinet, Questions, Consultation, Appeler), 20 px, filets 1 px `line`, bouton « Fermer » 52 px en haut à droite.

### Barre fixe du bas (mobile uniquement, moins de 768 px)

- Hauteur 64 px + zone de sécurité, fond white, filet haut 1 px `line`, deux boutons égaux côte à côte (écart 8 px, marges 16) : « Appeler » (contour) | « Prendre rendez-vous » (plein, ancre `#contact`).
- Le contenu de page reçoit un `padding-bottom` de 80 px pour que la barre ne masque rien.
- La barre se masque quand la section Consultation est à l'écran (pas de doublon avec le formulaire). Sans JavaScript : elle reste affichée.

---

## 3. Hero

Fond de la section : deux panneaux côte à côte, pleine largeur d'écran.

### Bureau 1440 (hauteur : 100 % de la fenêtre moins l'en-tête, minimum 640 px ; à 1440 × 900, 812 px)

- **Panneau gauche, 720 px de large, fond `cafe`.** Marge intérieure : 120 px à gauche (aligné sur la grille), 64 px à droite, 64 px en haut. Largeur utile 536 px. Contenu dans l'ordre, tous textes en white :
  1. H1 Source Serif 4 600 52 px/1,12, un seul style, une seule couleur, sur 3 lignes environ : « Devenez français – ou vérifiez si vous l'êtes déjà. » Le tiret demi-cadratin fait partie de la signature validée ; il n'est ni décoré ni coloré.
  2. Écart 32 px. Deux boutons d'entrée **égaux**, empilés, 536 px de large, 84 px de haut minimum, écart 16 px, fond white, texte `cafe` 20/700, alignés à gauche, flèche « → » en fin de ligne :
     - « Mon titre de séjour (demande, renouvellement, refus, OQTF) » → `#contact` avec le motif « Titre de séjour » pré-sélectionné.
     - « Ma nationalité française » → `#nationalite`.
     Même taille, même couleur, même poids : aucun des deux n'est « principal ». Ils sont empilés et non côte à côte parce que le premier libellé fait 57 caractères.
  3. Écart 28 px. Ligne 20/700 : « Appelez-moi : 06 71 42 96 95 » (lien `tel:`, souligné, white), suivie en 18/400 de « · lundi au vendredi, 9 h – 19 h ».
  4. Ligne suivante, 18/400 : « Bilan nationalité : 150 € TTC · Consultation titre de séjour : [prix à valider par la cliente] ».
  5. Aucune phrase d'introduction, aucun sous-titre, aucune mention « diagnostic gratuit » ici (le diagnostic est en section 4).
  Hauteur cumulée à 1440 : 64 + 174 (H1) + 32 + 184 (boutons) + 28 + 60 (deux lignes) = 542 px dans le panneau, tout visible sans défilement, téléphone et prix compris.
- **Panneau droit, 720 px de large.** Portrait réel `/assets/img/moradeke-badirou-portrait.jpg`, pleine hauteur moins la légende, `object-fit: cover`, `object-position: 50% 30%`. La largeur du panneau reçoit tout le cadre 3:4, donc ni visage rogné ni effet étiré. Aucun cadre, aucune ombre, aucun filtre, rayon 0.
  - Légende : bandeau de 88 px au pied du panneau, fond `paper`, texte ink 18/400 sur deux lignes, marge 32 px : « Me Moradéké Badirou, avocate au Barreau de Paris, 2 rue Mariotte, Paris 17e ». Bandeau plein, jamais en surimpression de la photo (contraste garanti : 15,9 : 1).
  - Texte alternatif : « Maître Moradéké Badirou, avocate au Barreau de Paris, dans son cabinet ».
- Texte de la photo : 900 px de large à la source pour 720 px d'affichage, donc pas d'agrandissement au 1x. Pour les écrans 2x, ré-exporter dès la séance photo (cf. `design/brief-seance-photo.md`, prise 1).

### Mobile 390 (ordre : portrait, H1, deux boutons ; téléphone dans l'en-tête et la barre du bas)

- **Portrait en recadrage serré sur le visage**, pleine largeur (390 × 220 px, bord à bord, rayon 0). Découpe source dédiée, à exporter en `moradeke-badirou-portrait-recadre.jpg` : zone x 200 → 860, y 300 → 705 (660 × 405 px), qui contient le visage (centre à x 550, y 480 dans la source), les épaules et la boucle d'oreille, et écarte les miroirs et le vase. Ré-exporter à 716 px de large pour le 1x ; le 2x demandera la photo de la séance.
- Sous le portrait : légende sur fond `paper`, 16/400 ink, deux lignes (environ 56 px), marges 16 : « Me Moradéké Badirou, avocate au Barreau de Paris, 2 rue Mariotte, Paris 17e ». Puis en 16/400 `grey` : « Avocate en droit des étrangers ».
- Panneau `cafe`, marges 16, padding haut 20 px :
  1. H1 white, 32 px/1,15, quatre lignes environ, même texte.
  2. Écart 16 px. Deux boutons d'entrée égaux, empilés, 358 × 68 px minimum (la ligne de libellé passe à 2-3 lignes à 20/700), écart 10 px.
  3. Écart 14 px. « Bilan nationalité : 150 € TTC · Consultation titre de séjour : [prix à valider par la cliente] » en 18/400 white, trois lignes au plus.
- Position cumulée à 390 × 844, avec la barre du bas (64 px) : en-tête 72 + portrait 220 + légende 80 + panneau (20 + 147 + 16 + 146 + 14 + 52) = 767 px, inférieur à 780 px de zone visible : boutons, prix et téléphone (en-tête et barre) sont visibles sans défilement. À 360 × 740 le prix passe sous la ligne de flottaison ; le téléphone et les deux boutons restent visibles. Acceptable et à vérifier au prototype.

### À ne pas faire

- Pas de photo d'arrière-plan sous le texte, pas de dégradé de recouvrement, pas de motif.
- Pas de mise en valeur d'un mot du titre (couleur, italique, soulignement).
- Pas de bouton « principal » et de bouton « secondaire » : les deux portes pèsent autant.
- Pas de phrase d'accroche en plus du H1. Pas de promesse (« vous obtiendrez », « garanti »).
- Pas d'étiquette en petites capitales au-dessus du titre.

---

## 4. Bande de confiance

Fond `paper-2`, hauteur 112 px au bureau, sans titre. Quatre colonnes de 288 px (bureau), grille 2 × 2 sur mobile. Chaque élément : ligne 1 en 18/700 ink ; ligne 2 en 16/400 `grey`. Séparés par des filets verticaux de 1 px `line` au bureau, sans filet sur mobile (écart 24 px). Pas d'icône.

1. « Barreau de Paris » / « Avocate inscrite, Paris 17e »
2. « Français, anglais, italien » / « Rendez-vous dans ces trois langues »
3. « Cabinet ou visio » / « Partout en France et à l'étranger »
4. « Prix annoncés » / « Convention d'honoraires avant toute diligence »

Ne pas faire : chiffres de réussite, nombre de clients, étoiles, logos, « avis ». Rien qui ne soit vérifiable et validé.

---

## 5. Deux situations, deux portes

Cette section ne répète pas le gabarit « étiquette, titre, paragraphe, grille ». C'est deux colonnes de texte séparées par un filet vertical.

### Bureau 1440

H2 sur 12 colonnes : « Quelle est votre situation ? » (36 px). Écart 48 px. Deux colonnes de 6 colonnes chacune (588 px), séparées par un filet vertical 1 px `line`, sans fond, sans boîte, sans icône. Padding intérieur 0 en colonne gauche, 48 px à gauche dans la colonne droite.

**Colonne gauche : Titre de séjour**
- H3 : « Titre de séjour »
- Texte 18 px : « Demande ou renouvellement de titre de séjour, refus de titre ou de visa, recours contre une OQTF. Vous recevez dès le premier rendez-vous une réponse claire sur la marche à suivre. »
- Liste simple 18 px, quatre lignes, séparées par des filets `line`, sans puce : « Première demande » · « Renouvellement » · « Refus de titre ou de visa » · « Obligation de quitter le territoire (OQTF) ».
- Bloc d'urgence, boîte white, bordure 2 px `urgent`, rayon 3 px, padding 24 px : titre 20/700 `urgent` « Vous avez reçu une OQTF ? » ; texte 18 px ink « Les délais de recours sont courts. Appelez aujourd'hui, avec la décision en main. » [formulation des délais à faire valider par la cliente, sans durée chiffrée tant qu'elle n'est pas confirmée] ; lien `tel:` « Appeler le 06 71 42 96 95 » (bouton plein cafe, 52 px).
- Bouton plein : « Prendre une consultation » → `#contact`, motif « Titre de séjour ».

**Colonne droite : Nationalité française**
- H3 : « Nationalité française »
- Texte 18 px : « Naturalisation, certificat de nationalité, réintégration, déclaration par mariage, par un parent, un frère, une sœur ou un enfant français : il existe plus de chemins vers la nationalité française qu'on ne le croit. Je vous aide à trouver le vôtre et à préparer un dossier solide. »
- Bloc diagnostic : boîte white, bordure 1 px `field`, padding 24 px : titre 20/700 ink « Le diagnostic gratuit » ; texte 18 px « 12 questions, 3 minutes, sans engagement. Il indique les pistes à vérifier en priorité. Ce n'est pas une consultation juridique. » ; bouton plein « Faire mon diagnostic gratuit » → `/diagnostic`.
- Lien texte : « Réserver un Bilan nationalité, 150 € TTC » → `#contact`, motif « Nationalité ».

Les deux colonnes s'alignent par le haut ; leurs boutons sont alignés sur la même ligne de base (hauteur de colonne égalisée).

### Mobile 390

Une colonne, séjour d'abord, nationalité ensuite, séparées par un filet horizontal 1 px `line` et 48 px d'espace. Boutons pleine largeur (358 px).

### À ne pas faire

- Pas de photo de porte ici ni ailleurs dans cette version (voir « Images », section 14).
- Pas de carte à ombre, pas de pictogramme, pas de numérotation.
- Le rouge ne colore que le bloc OQTF.
- Pas de promesse : « réponse claire sur la marche à suivre » décrit le rendez-vous, pas son issue.

---

## 6. Nationalité : huit voies (liste de questions)

Ancre : `#nationalite`.

### Forme

Une liste de texte, pas de cartes, pas de numéros, pas d'icône, pas de photo. Chaque entrée est une ligne séparée par un filet 1 px `line`.

### Bureau 1440

- H2 sur 8 colonnes : « Vous êtes peut-être déjà français. » (36 px).
- Introduction sur 8 colonnes, 20 px : « Beaucoup de personnes demandent un titre de séjour ou une naturalisation alors qu'une autre voie, parfois plus simple, leur est ouverte. Voici les situations que je vérifie systématiquement. »
- Écart 48 px, puis 8 lignes. Chaque ligne, hauteur ≈ 140 px, padding vertical 32 px, deux zones :
  - Colonnes 1 à 6 (588 px) : la question en Source Serif 4 600 28 px, ink.
  - Colonnes 7 à 12 (588 px) : en haut l'article du Code civil en 16/400 `grey` ; dessous une phrase unique en 18/400 ink ; dessous le lien texte « Vérifier » (`cafe`, souligné, 18/700, zone 52 px) → `/diagnostic` avec la voie pré-sélectionnée si le parcours le permet (à confirmer avec le développement, sans toucher au parcours).
- Dernière ligne, après un filet 2 px `ink` : phrase « Vous ne savez pas où vous en êtes ? Répondez à 12 questions : le diagnostic vous indique les pistes à vérifier en priorité. » en 20 px, et bouton plein « Faire mon diagnostic gratuit ».

### Contenu exact

1. **Un de vos parents est français ?** Art. 18, 30-3 et 21-14 du Code civil. « Même né à l'étranger, vous pouvez être français dès la naissance ; la preuve passe par un certificat de nationalité française, et elle peut être refusée si votre famille vit hors de France depuis plus de cinquante ans, auquel cas une déclaration de rattrapage reste parfois possible. » → Vérifier
2. **Vous avez vécu comme un Français ?** Art. 21-13 du Code civil. « Si vous avez eu pendant dix ans une carte d'identité, un passeport ou une carte d'électeur, puis essuyé un refus de certificat de nationalité, la possession d'état de Français permet de réclamer la nationalité par déclaration. » → Vérifier
3. **Vous avez perdu la nationalité française ?** Art. 24-1 et 24-2 du Code civil. « Après un mariage avec un étranger ou l'acquisition d'une autre nationalité, la réintégration est possible, par déclaration ou par décret, si vous avez gardé des liens avec la France. » → Vérifier
4. **Votre enfant est français ?** Art. 21-13-1 du Code civil. « À 65 ans ou plus, après vingt-cinq ans de résidence régulière en France, avec un enfant français, une simple déclaration peut suffire, sans passer par la naturalisation. » → Vérifier
5. **Votre frère ou votre sœur est français ?** Art. 21-13-2 du Code civil. « Si vous vivez en France depuis l'âge de six ans, y avez fait votre scolarité et que votre frère ou votre sœur est devenu français par sa naissance et sa résidence en France, vous pouvez réclamer la nationalité à votre majorité. » → Vérifier
6. **Vous êtes marié à un Français ou à une Française ?** Art. 21-2 du Code civil. « La déclaration par mariage obéit à ses propres conditions de durée et de vie commune, et le niveau de langue B2 est désormais exigé. » → Vérifier
7. **Un enfant a été adopté ou recueilli ?** Art. 21-12 du Code civil. « Adopté en adoption simple par un Français, recueilli et élevé par un Français ou confié à l'aide sociale à l'enfance : l'enfant peut réclamer la nationalité par déclaration jusqu'à sa majorité. » → Vérifier
8. **Aucune de ces situations ?** Art. 21-15 et suivants du Code civil. « La naturalisation reste le chemin principal ; ses exigences se sont durcies en 2026, et il vaut mieux la préparer que la subir. » → Vérifier

Les phrases uniques de la ligne 1 et de la ligne 5 sont longues ; si le rendu dépasse quatre lignes à 18 px, couper après la première proposition et laisser le reste au diagnostic (décision de la cliente).

### Mobile 390

Une colonne par entrée : question 22 px (2 à 3 lignes), article 16 px, phrase 18 px, lien « Vérifier » 52 px de haut. Padding vertical 24 px, filet 1 px `line`. Aucune mise en retrait, aucune puce.

### À ne pas faire

- Ni photo, ni grille de cartes, ni numérotation, ni chiffres romains.
- Pas d'accordéon : le texte reste lisible d'emblée.
- Pas d'article de loi autre que ceux validés ci-dessus.
- Pas de « Vérifier » en bouton plein à répétition : lien texte uniquement, sinon huit boutons noient l'unique bouton de fin.

---

## 7. Naturalisation 2026

Fond `paper-2`. La forme diffère de la section précédente : un texte à gauche, deux faits à droite, puis un bloc d'urgence pleine largeur.

### Bureau 1440

- Colonnes 1 à 6 : H2 36 px « En 2026, un dossier de naturalisation ne s'improvise plus. » ; texte 20 px : « Les exigences ont été relevées. Un dossier incomplet ou mal présenté se traduit par un ajournement ou un refus, et plusieurs mois perdus. Je vous aide à vérifier votre éligibilité avant de déposer, puis à défendre votre dossier si la réponse est négative. » ; bouton plein « Vérifier mon éligibilité » → `/diagnostic`.
- Colonnes 8 à 12 : deux faits, chacun avec un intitulé en 20/700 ink et un texte 18 px, séparés par un filet 1 px `line`, sans chiffre ni puce :
  - « Le niveau B2 en français » : « Depuis le 1er janvier 2026, un niveau B2 attesté est exigé, y compris pour la déclaration par mariage. »
  - « Des critères appliqués plus strictement » : « Insertion professionnelle, stabilité des ressources, parcours administratif : chaque point est examiné de près. »
- Pleine largeur (12 colonnes), écart 48 px, **bloc de délai de recours** : boîte white, bordure 2 px `urgent`, padding 32 px. Titre 24 px Source Serif 4 600, ink : « Ajournement ou refus : il y a des recours. » ; texte 18 px : « Un recours préalable doit être formé auprès du ministre de l'Intérieur dans un délai strict, avant toute saisine du tribunal administratif. Contactez le cabinet rapidement, avec la décision reçue. » ; bouton plein « Appeler le 06 71 42 96 95 » et lien texte « Prendre une consultation ».

### Mobile 390

Une colonne : H2 28 px, texte, bouton, deux faits, bloc de recours (padding 24 px, boutons pleine largeur).

### À ne pas faire

- Pas de chiffres 01, 02, 03 en couleur, pas de filet latéral coloré.
- Pas de durée de délai chiffrée tant que la cliente ne l'a pas validée.
- Aucune promesse de réussite du recours.

---

## 8. Méthode : liste verticale, durée et livrable par étape

### Bureau 1440

- H2 sur 8 colonnes : « Comment se déroule l'accompagnement » (36 px). Pas d'introduction.
- Liste verticale sur 12 colonnes, cinq lignes séparées par des filets 1 px `line`, hauteur ≈ 112 px, sans numéro, sans pastille, sans frise horizontale. Trois colonnes par ligne :
  - Colonnes 1 à 4 : intitulé en Source Serif 4 600 26 px.
  - Colonnes 5 à 8 : « Durée » en 16/700 `grey`, valeur en 18/400 ink.
  - Colonnes 9 à 12 : « Vous recevez » en 16/700 `grey`, livrable en 18/400 ink.

| Étape | Durée | Vous recevez |
|---|---|---|
| Le diagnostic | 3 minutes, en ligne, gratuit | Les pistes à vérifier en priorité, affichées à l'écran |
| Le Bilan nationalité | 1 heure, au cabinet ou en visio | Une analyse de votre situation et de vos documents, et le choix de la voie [livrable écrit à valider par la cliente] |
| La constitution du dossier | [à valider par la cliente] | Une liste de pièces sur mesure, état civil et traductions vérifiés document par document |
| Le dépôt et le suivi | [à valider par la cliente] | Le dossier déposé, la préparation à l'entretien, les réponses à l'administration |
| La décision ou le recours | [à valider par la cliente] | La décision, et un recours si elle est défavorable |

Pied de liste, 18 px : « Pour un titre de séjour, l'accompagnement commence par la consultation puis suit les mêmes étapes de constitution, de dépôt et de suivi. » [à faire valider par la cliente avant publication]

### Mobile 390

Chaque étape devient un bloc : intitulé 22 px, puis deux lignes « Durée : … » et « Vous recevez : … » (étiquette en 16/700, valeur en 18 px). Filet 1 px entre les blocs, padding 24 px.

### À ne pas faire

- Pas de frise horizontale à cinq puces ni de ligne pointillée : le tableau vertical lit mieux en grossissant la police et en traduction automatique.
- Pas d'étiquette « Étape 1 » en petites capitales.
- Pas de durée inventée : tout ce qui n'est pas dans les sources reste en `[à valider par la cliente]`.

---

## 9. Honoraires : un vrai tableau de prix

Fond `paper`. Balise `<table>` sémantique (en-têtes `scope`), légende « Honoraires du cabinet ».

### Bureau 1440

- H2 : « Des prix annoncés, avant de commencer. » (36 px).
- Introduction 20 px, 8 colonnes : « Le montant de la mission est fixé dès le Bilan et repris dans une convention d'honoraires signée avant toute diligence. Pas de surprise en cours de route. »
- Tableau 1200 px, bordure externe 1 px `ink`, filets internes 1 px `line`, rayon 3 px, fond white. Colonnes : Prestation 300 · Ce qui est inclus 520 · Prix TTC 190 · Prix HT 190. Ligne d'en-tête 56 px, fond `paper-2`, 16/700 ink (casse normale). Lignes ≥ 88 px, padding 24/16. Prix en Source Serif 4 600 28 px, chiffres tabulaires, alignés à droite. Lignes de groupe (fond `paper-2`, 20/700 ink) : « Nationalité française », « Titres de séjour ».

| Prestation | Ce qui est inclus | Prix TTC | Prix HT |
|---|---|---|---|
| **Groupe : Nationalité française** | | | |
| Bilan nationalité | 1 heure, au cabinet ou en visio. Analyse de votre situation et de vos documents, choix de la voie. Déduit du forfait si vous me confiez le dossier. | 150 € | 125 € (calculé à 20 % de TVA, à faire confirmer) |
| Forfait naturalisation | Vérification complète de l'éligibilité, liste de pièces personnalisée et contrôle de chaque document, dépôt et suivi, préparation à l'entretien d'assimilation, une interlocutrice unique jusqu'à la décision. Payable en trois fois sans frais. | 2 160 € | 1 800 € |
| Recours (ajournement, irrecevabilité, refus) | Recours préalable auprès du ministre, recours contentieux si nécessaire. Montant fixé après étude du dossier. | dès 1 800 € | dès 1 500 € |
| Voies spécifiques (certificat de nationalité, réintégration, déclarations familiales) | Forfait sur devis après le Bilan. | sur devis | sur devis |
| Option francisation du nom ou du prénom | Avec votre dossier de naturalisation. | + 360 € | + 300 € |
| **Groupe : Titres de séjour** | | | |
| Consultation titre de séjour | [durée et contenu à valider par la cliente] | [prix à valider par la cliente] | [prix à valider par la cliente] |
| Demande ou renouvellement de titre de séjour | [à valider par la cliente] | [prix à valider par la cliente] | [prix à valider par la cliente] |
| Recours contre un refus de titre ou une OQTF | [à valider par la cliente] | [prix à valider par la cliente] | [prix à valider par la cliente] |

- Sous le tableau, 18 px : « Aide juridictionnelle : acceptée selon les conditions de ressources pour les procédures éligibles. »
- Paragraphe d'engagement, 18 px grey, 8 colonnes : « Une convention d'honoraires claire est systématiquement établie avant toute diligence. Le mode de facturation et les coûts prévisibles vous sont exposés dès le premier rendez-vous. Les montants indiqués s'entendent hors frais administratifs (timbres fiscaux, traductions assermentées). »
- Deux boutons côte à côte sous le texte, largeur 300 px chacun, hauteur 52 px : bouton plein « Réserver un Bilan nationalité » · bouton contour « Prendre une consultation (titre de séjour) ». Même poids : les deux portes.

### Mobile 390

Le tableau se transforme en blocs empilés (une ligne = un bloc, 358 px de large, bordure 1 px `ink`, padding 24 px, fond white) : nom de la prestation 22 px ; prix en 26 px (« 2 160 € TTC · 1 800 € HT ») ; texte inclus 18 px. Les lignes de groupe deviennent des intertitres H3 (24 px) au-dessus des blocs. Conserver `<table>` en HTML et appliquer une mise en page en blocs par CSS, avec les libellés « Prix TTC » et « Prix HT » répétés.

### À ne pas faire

- Pas de trois cartes côte à côte avec une carte « phare » mise en valeur, pas de fond sombre, pas d'étiquette « Le plus choisi ».
- Pas de prix de séjour inventé : le marqueur reste visible jusqu'à validation.
- Pas de pastille ou de coche décorative devant chaque ligne d'inclusion.

---

## 10. Employeurs

Une boîte sobre, d'un seul bloc, qui n'a pas la forme d'une section de page.

### Bureau 1440

Boîte white, bordure 1 px `ink`, rayon 3 px, padding 48 px, sur 12 colonnes. Deux zones :
- Colonnes 1 à 6 : H2 28 px « Vous voulez embaucher un jeune diplômé étranger ? » ; texte 18 px : « Passer du statut d'étudiant à celui de salarié obéit à un calendrier et à des règles précises. Je prends en charge le changement de statut, l'autorisation de travail et le contrat, pour anticiper les délais. » ; bouton contour « Parler de mon recrutement » → `#contact`, motif « Autre question ».
- Colonnes 8 à 12 : trois lignes séparées par un filet `line`, intitulé 18/700, texte 18/400 :
  - « Audit avant embauche : 300 € HT » / « Quel titre, quel calendrier, quels risques. Déduit du forfait. »
  - « Forfait changement de statut : 1 500 € HT » / « Autorisation de travail, titre de séjour, vérification du contrat de travail. »
  - « Contrats et contrôle des titres » / « Pour les entreprises qui emploient plusieurs salariés étrangers. »

### Mobile 390

Boîte en une colonne, padding 24 px, boutons pleine largeur.

Note : le texte d'origine disait « Je sécurise… » ; remplacé par « Je prends en charge… » pour la même raison que « sécuriser » dans l'accroche du hero (pas de garantie). À faire confirmer.

### À ne pas faire

- Pas de fond de couleur, pas d'icône d'entreprise, pas de photo de bureau ou de poignée de main.
- Pas d'étiquette « Pour les employeurs » en petites capitales.

---

## 11. Autres domaines

« Droit des étrangers » est retiré de cette liste : il est désormais au premier niveau (sections 3 et 5).

### Bureau 1440

- H2 28 px : « Le cabinet vous accompagne aussi sur… »
- Trois lignes de texte sur 12 colonnes, séparées par des filets 1 px `line`, sans cartes ni fond ni icône. Chaque ligne : colonnes 1 à 4 en H3 22 px (le domaine), colonnes 5 à 12 en 18 px (une phrase).
  - « Droit de la famille » : « Divorce amiable ou contentieux, résidence des enfants, pension alimentaire, protection face aux violences conjugales. »
  - « Droit commercial » : « Rédaction et négociation de contrats, recouvrement de créances, rupture abusive, contentieux. »
  - « Droit du travail » : « Contrats de travail, rupture, licenciement, contentieux prud'homal. »

### Mobile 390

Domaine en 22 px, phrase en 18 px dessous, filet entre chaque.

### À ne pas faire

- Pas de grille de quatre cartes. Pas d'étiquette secondaire (« Titres · OQTF · Visas ») : elle revenait à une seconde mention de séjour au mauvais niveau.

---

## 12. Cabinet et avocate

Fond `paper-2`. Aucune photo sur cette bande : le portrait est déjà dans le hero, le visage de l'avocate n'apparaît qu'une fois par écran défilé et aucune autre figure humaine n'est utilisée sur le site.

### Bureau 1440

Texte sur 8 colonnes (colonnes 1 à 8).
- H2 36 px : « Maître Moradéké Badirou »
- Sous-ligne 18/400 `grey` : « Avocate au Barreau de Paris · titres de séjour et nationalité française »
- Citation en 24 px Source Serif 4 600, roman (pas d'italique), sans filet latéral, sans guillemets décoratifs agrandis : « Défendre avec rigueur, conseiller avec clarté et agir avec détermination. »
- Paragraphe 1, 18 px : « Titulaire d'un Master 2 en Droit des Relations Internationales et Européennes (Université de Cergy-Pontoise) et d'un Mastère Spécialisé Juriste Manager International (EMLYON Business School), Maître Badirou a exercé au sein de directions juridiques de grandes entreprises avant de prêter serment au Barreau de Paris en 2024. »
- Paragraphe 2, 18 px : « Elle consacre son cabinet à deux domaines : les titres de séjour (demande, renouvellement, refus, OQTF) et la nationalité française (devenir français ou faire reconnaître une nationalité déjà acquise). Dès le premier rendez-vous, vous savez quelle voie elle recommande, ce qu'elle coûte et quelles pièces réunir. »
- Liste de faits, 18 px, lignes séparées par des filets, sans pastilles : « Serment au Barreau de Paris : 2024 » · « CAPA : 2022 » · « Mastère Spécialisé, EMLYON Business School » · « Langues : français, anglais, italien ».
- Colonnes 9 à 12 : bloc coordonnées (white, bordure 1 px `line`, padding 24 px) : « 2 rue Mariotte, 75017 Paris » · « 06 71 42 96 95 » · « moradeke.badirou@avocat.fr » · « Lundi au vendredi, 9 h – 19 h », chaque ligne en 18 px, étiquette 16/700 grey au-dessus.

### Mobile 390

Une colonne, coordonnées en dernier. Citation en 22 px.

### À ne pas faire

- Pas de second portrait, pas de photo de cabinet de stock, pas de mur de livres.
- Pas de formule sans contenu (« écoute attentive », « réactive », « à vos côtés ») : la phrase concrète du paragraphe 2 la remplace.
- Pas de pastilles-badges (CAPA, EMLYON) : liste de faits en texte.

---

## 13. Questions fréquentes

Fond `paper`. Pleine largeur : les questions occupent les 12 colonnes (1200 px), pas une colonne étroite à gauche.

### Bureau 1440

- H2 36 px : « Vos questions »
- Liste d'éléments `<details>` empilés, 1200 px de large, filet 1 px `line` en haut et entre chaque, aucune boîte. Résumé : Source Serif 4 600 22 px, hauteur 72 px, texte à gauche, indicateur à droite : texte « Ouvrir » / « Fermer » en 18/700 `cafe` (pas de « + » seul). Réponse : 18 px, largeur maximale 68 caractères, padding bas 32 px.
- Première question ouverte par défaut.
- Contenu (nationalité, repris de la maquette ; ajouts séjour entre crochets) :
  1. « Comment savoir si je suis déjà français ? » : « Vous pouvez être français sans le savoir, notamment si l'un de vos parents était français à votre naissance. La preuve se fait par un certificat de nationalité française, délivré par le tribunal judiciaire. Le diagnostic en ligne vous indique si cette piste mérite d'être vérifiée. »
  2. « Quel niveau de français faut-il pour être naturalisé ? » : « Depuis le 1er janvier 2026, un niveau B2 attesté par un diplôme ou une certification reconnue est exigé pour la naturalisation et pour la déclaration par mariage. Certaines voies par déclaration obéissent à d'autres règles : c'est l'un des points vérifiés pendant le Bilan. »
  3. « Ma demande a été ajournée ou refusée. Que faire ? » : « Une décision défavorable peut être contestée. Un recours préalable doit être adressé au ministre de l'Intérieur dans un délai strict, avant toute saisine du tribunal administratif. Contactez le cabinet rapidement avec la décision reçue. »
  4. « Mon frère est français, pas moi. Est-ce normal ? » : « Oui, c'est fréquent, et une voie spécifique existe : si vous vivez en France depuis l'âge de six ans, que vous y avez suivi votre scolarité obligatoire et que votre frère ou votre sœur est devenu français par sa naissance et sa résidence en France, vous pouvez réclamer la nationalité par déclaration à votre majorité. »
  5. « L'avocat est-il obligatoire ? » : « Non. Mais un dossier mal orienté ou incomplet coûte des mois, parfois des années. L'avocat choisit la bonne voie, prépare un dossier solide et vous défend si la réponse est négative. »
  6. « Combien coûte l'accompagnement ? » : « Le Bilan nationalité coûte 150 € TTC et est déduit du forfait si vous confiez le dossier au cabinet. Le forfait naturalisation est de 2 160 € TTC (1 800 € HT), payable en trois fois. Les autres missions font l'objet d'un devis après le Bilan, repris dans une convention d'honoraires. Pour les titres de séjour : [prix à valider par la cliente]. »
  7. « Peut-on travailler à distance ? » : « Oui. Les rendez-vous ont lieu au cabinet (Paris 17e) ou en visioconférence, en français, en anglais ou en italien, et les documents s'échangent de façon sécurisée. »
  8. [Ajout séjour] « Mon titre de séjour expire bientôt. Quand dois-je agir ? » : [réponse à rédiger et valider par la cliente, sans délai chiffré tant qu'il n'est pas confirmé] avec renvoi vers la consultation.
  9. [Ajout séjour] « J'ai reçu une OQTF. Que faire ? » : « Contactez le cabinet immédiatement, avec la décision en main : les délais de recours sont courts. Appelez le 06 71 42 96 95. » [formulation à valider par la cliente]

### Mobile 390

Même liste en une colonne, résumé 20 px sur deux lignes au plus, hauteur 72 px, indicateur « Ouvrir » sous le texte si nécessaire.

### À ne pas faire

- Pas de colonne étroite alignée à gauche avec du vide à droite.
- Pas de « + » qui tourne en « × » (animation décorative, et signe seul non explicite).
- Pas de FAQ rédigée au conditionnel de garantie (« vous obtiendrez »).

---

## 14. Consultation (contact et agenda)

Ancre : `#contact`. Fond `paper-2`. Renommage : « Bilan nationalité » seul disparaît du titre de la section ; la réservation s'appelle « Consultation » avec un choix de motif.

### Bureau 1440

- Colonnes 1 à 5 :
  - H2 36 px : « Prendre une consultation »
  - Texte 20 px : « Choisissez le motif, puis un créneau, au cabinet ou en visio. Vous pouvez aussi faire d'abord le diagnostic gratuit. »
  - Lien texte : « Faire mon diagnostic gratuit » → `/diagnostic`.
  - Coordonnées en 18 px, étiquette 16/700 `grey` au-dessus : « 2 rue Mariotte, 75017 Paris » · « 06 71 42 96 95 » · « moradeke.badirou@avocat.fr » · « Lundi au vendredi, 9 h – 19 h ».
- Colonnes 6 à 12 : boîte white, bordure 1 px `field`, rayon 3 px, padding 32 px.
  1. Légende 20/700 : « Pour quelle raison souhaitez-vous consulter ? » (`<fieldset>`/`<legend>`). Choix en boutons radio rectangulaires, hauteur 56 px, un par ligne, bordure 1 px `field`, sélection : bordure 2 px `cafe` et fond `paper`, point radio 24 px `cafe` :
     - « Titre de séjour : demande ou renouvellement »
     - « Refus de titre de séjour ou de visa »
     - « OQTF (urgent) »
     - « Nationalité française »
     - « Autre question »
  2. Zone de prix et de durée sous le choix (18 px, mise à jour selon le motif) : nationalité : « Bilan nationalité : 1 heure, 150 € TTC, déduit du forfait si vous me confiez le dossier. » Séjour, refus, autre : « Consultation : [prix à valider par la cliente]. »
  3. Motif « OQTF » : l'agenda est remplacé par un bloc white, bordure 2 px `urgent`, padding 24 px : « Appelez maintenant : les délais de recours sont courts. » et bouton plein « Appeler le 06 71 42 96 95 ». Le motif OQTF propose aussi l'agenda sous le bloc pour ceux qui préfèrent écrire. [comportement à valider avec la cliente]
  4. Agenda existant (composant `BookingCalendar`, parcours inchangé) : choix cabinet ou visio, créneaux, formulaire. Le motif choisi est transmis avec la réservation (le parcours d'écriture est du ressort du développement, pas de modification demandée ici).
  5. Champs : 56 px de haut, étiquettes au-dessus en 18/700, messages d'erreur en `urgent` 18/700 avec le texte de la correction, jamais seulement une bordure rouge.

### Mobile 390

Une colonne : titre, texte, bloc de réservation en pleine largeur (padding 16 px), coordonnées en dessous. Boutons radio de 56 px, 358 px de large. Le choix du motif précède toujours l'agenda.

### À ne pas faire

- Pas de zone de remplissage « MAQUETTE : intégrer ici le widget » visible.
- Pas de placeholder en guise d'étiquette. Pas de message de succès qui disparaît seul.
- Pas de rouge sur un bouton : l'action reste en `cafe`.

---

## 15. Pied de page

Fond `ink`, texte `paper` (15,9 : 1) et `ink-soft` (11,4 : 1). Padding 64 px en haut, 32 px en bas. Aucune étiquette en petites capitales : les en-têtes de colonne sont en 18/700 white.

### Bureau 1440

Quatre colonnes de 3 colonnes de grille :
1. « Moradéké Badirou » en Source Serif 4 600 24 px, white ; dessous en 16/400 `ink-soft` : « Avocate au Barreau de Paris. Titres de séjour, nationalité française, naturalisation. » ; « 2 rue Mariotte, 75017 Paris ».
2. « Titres de séjour » (en-tête 18/700) : « Mon titre de séjour » · « OQTF et refus » · « Prendre une consultation ».
3. « Nationalité » : « Les voies d'accès » · « Naturalisation 2026 » · « Diagnostic gratuit » · « Honoraires ».
4. « Contact » : « 06 71 42 96 95 » · « moradeke.badirou@avocat.fr » · TikTok (`https://www.tiktok.com/@maitre.badirou`) · LinkedIn (`https://www.linkedin.com/in/nadia-badirou/`). Instagram n'est pas affiché tant que le compte n'existe pas.

Liens en 16/400 `paper`, soulignés, espacés de 12 px (zone de clic 44 px). Filet 1 px `rgba(247,246,243,0.2)`.

Ligne du bas, 16/400 : « © 2026 Maître Moradéké Badirou, avocate au Barreau de Paris » · « Mentions légales » · « Politique de confidentialité » · phrase : « Les informations de ce site ne constituent pas une consultation juridique. »

### Mobile 390

Une colonne, coordonnées en premier, liens en lignes de 48 px de haut, plus 80 px de marge basse pour la barre fixe.

### À ne pas faire

- Pas de lien de réseau social « à créer ». Pas d'icônes de réseaux sans libellé.
- Pas de texte de pied de page sous 16 px.

---

## 16. Images

- Seul visage du site : le portrait réel de l'avocate (hero). Aucune autre personne, aucune figure de banque d'images, aucune illustration générée.
- **Photo de la terrasse de café (`u17-coin-rue-terrasse.jpg`) : retirée.** Elle ne servait aucune fonction et donnait l'effet banque d'images.
- **Photos de portes : zéro dans cette version.** Une seule image de porte reste permise à l'avenir, uniquement la porte réelle de l'immeuble du cabinet (prise de vue 6 de la séance photo), à placer dans la section Cabinet (section 12) sous les coordonnées. Les photos libres de `design/photos-libres/` ne sont pas utilisées sur l'accueil.
- Pas de logo, pas de monogramme « MB » : le nom écrit tient lieu de marque.

---

## 17. Contrôle des corrections de la critique

| Correction | Où elle est appliquée |
|---|---|
| 1. Palette, polices, tailles, gris, pas d'italique, pas de petites capitales | 1.1 à 1.4 ; sections 3 à 15 |
| 2. Forme dictée par le contenu | tableau des prix (9), liste verticale (8), liste de questions (6), FAQ pleine largeur (13), boîte sobre (10) |
| 3. Pas de terrasse, une porte au plus, un seul visage | 16 |
| 4. Séjour au premier niveau, deux boutons égaux, téléphone et prix visibles, « Consultation » avec motif, « Droit des étrangers » retiré, prix séjour en marqueur | 3, 5, 11, 14 |
| 5. Boutons rectangulaires 3 px, 52 px, 18 px, « Appeler » dans l'en-tête, barre du bas | 1.7, 2 |
| 6. Remplacements de formulation | 5 (« préparer un dossier solide »), 10 (« pour anticiper les délais ») |
| 7. Hero V1 | 3 |

## 18. Écarts et points à confirmer par la cliente

- Prix des prestations de séjour (consultation, dossier, recours OQTF) : à fournir.
- Durées et livrables des étapes 3 à 5 de la méthode, et variante « séjour » de la méthode.
- Phrases sur les délais de recours (OQTF, ajournement) : aucune durée chiffrée n'est écrite ici.
- Prix HT du Bilan (125 €) : calculé, non issu des sources.
- Réponses aux deux nouvelles questions de FAQ sur le séjour.
- Souhait d'une page dédiée « Titres de séjour » (aucune section de l'ordre imposé n'en traite le fond au-delà des sections 3, 5, 9 et 14) : à discuter.
- Portrait 2x : la séance photo reste nécessaire pour un recadrage serré net sur mobile.
