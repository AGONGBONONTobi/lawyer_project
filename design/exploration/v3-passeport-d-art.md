ok# Refonte v3 — Direction « Passeport d'art »

Branche `refonte-v3`. Aucune ligne de code touchée. Remplace `v3-direction-unique.md` (« Registre & Filigrane ») pour le hero et la structure de page. À valider avant tout verrouillage dans DESIGN.md.

**Benchmark** : inchangé, voir `/home/agongbonontobiprince/lawyer_project/design/exploration/v3-direction-unique.md` §1 (BGS, Wordstone, Bredin Prat, Fragomen, Kohen, Motivus, Fondation Cartier, Pentagram). Ce qu'on en garde ici : tableaux numérotés à filets (BGS), téléphone dans le menu (Wordstone), légendes de photos honnêtes (Cartier), rythme grand/petit (Pentagram). Ce qu'on ajoute : l'imprimerie de sécurité (billets, passeports, timbres-poste, chèques) comme source formelle, aucune autre référence juridique n'y touche.

## 0. Diagnostic de la v1 et ce qui change

| Défaut constaté sur `v3-registre-01-hero.png` | Remède dans cette version |
|---|---|
| Gabarit split texte / photo, 2 boutons, rangée 1-2-3 | Une seule composition en couches : titre pleine largeur, portrait pleine hauteur, 1 CTA, 1 numéro |
| Portrait en vignette « photo d'identité » | Portrait = une page de livret, 92 vh de haut, bord perforé, tranche de pages empilées |
| Titre 88 px, aucun contraste d'échelle | Titre ≥ 160 px (desktop) contre sous-titre italique 48 px et corps 19 px : rapport 3,5 à 8 |
| Filigrane invisible | Guillochis vectoriels visibles (alpha 0,55 hors zone de texte), irisés, qui réagissent au curseur |
| Premier écran administratif | 4 éléments seulement : titre, portrait, CTA, numéro OQTF. Le reste vit dans des pages qu'on tourne |

## 1. Idée

Le site est un **livret d'art imprimé comme un document de sécurité**. On ne « visite » pas un site, on **feuillette** un livret de 7 pages dont la page 0 est la couverture. Le geste central du métier est « vérifier » (« vérifiez si vous l'êtes déjà ») : on vérifie un document en l'inclinant pour voir l'encre changer de couleur. Le curseur joue l'inclinaison.

**Garde-fous déontologiques et d'imitation** (non négociables) : aucune mention « République française », aucun emblème, drapeau, Marianne ni tricolore, aucune zone MRZ (`P<FRA…`), jamais le mot « passeport » ni « visa » dans un titre visible ; numérotation décorative (`N° 000 417`) sans format réel ; aucune date de tampon inventée. Les pages « portent » les contenus, elles ne prétendent pas en être. Le mot « passeport » n'est ici qu'un nom de travail.

## 2. Système visuel

### 2.1 Palette (luminance relative WCAG)

| Rôle | Nom | Hex | L |
|---|---|---|---|
| Fond | Papier | `#F4EFE6` | 0,867 |
| Texte, pages sombres | Encre | `#16213A` | 0,016 |
| Page verso / sommaire | Registre | `#E8E0D2` | 0,751 |
| Texte secondaire, micro-texte | Plume | `#4A5468` | 0,088 |
| Urgence uniquement (OQTF, numéro) | Vermillon | `#C2391F` | 0,145 |
| Encre de sécurité, pôle froid | Vert de sécurité | `#1E7F74` | 0,167 |
| Encre de sécurité, pôle chaud | Or de sécurité | `#B9893B` | 0,286 |

**Encre de sécurité irisée** = dégradé angulaire Vert de sécurité → Or de sécurité, avec un reflet de 4 % de blanc au point de bascule. Pas de violet, pas de néon.
Règles d'usage : (1) jamais en couleur de texte ; (2) ne porte jamais seule une information (statut, erreur) ; (3) maximum 8 % de la surface visible ; (4) emplacements autorisés : guillochis du hero, filet de 1 px du portrait, tampon rond, pouce du toggle honoraires, souligné au survol du CTA ; (5) le Vermillon n'est utilisé que pour l'urgence : **le CTA principal est Encre plein**, pas Vermillon (changement par rapport à la v1, sinon deux appels rouges se disputent le regard de Karim).

Contrastes calculés :

| Combinaison | Ratio | Verdict |
|---|---|---|
| Encre sur Papier | 14,0 : 1 | AAA |
| Papier sur Encre (CTA) | 14,0 : 1 | AAA |
| Blanc sur Vermillon (onglet OQTF, 20 px gras) | 5,4 : 1 | AA |
| Plume sur Papier (légendes ≥ 16 px) | 6,6 : 1 | AA |
| Encre sur Papier à travers un trait de guilloche Vert à alpha 0,35 (pire cas, mélangé ≈ L 0,52) | ≈ 8,8 : 1 | AA, marge de 2 |
| Encre sur trait Or alpha 0,35 | > 10 : 1 | AA |

Donc **sous le titre et le corps, l'alpha des guillochis est plafonné à 0,35** (masque uniforme). Hors zone de texte il monte à 0,55.

### 2.2 Typographie

- **Bodoni Moda** (variable, axe optique `opsz` 96 en display, poids 400-500) : les déliés extrêmes sont faits pour les très grands corps ; la gravure fine rejoint les lettres de billets. Italique pour la fin de la signature. **Jamais sous 40 px.**
- **Atkinson Hyperlegible Next** (repli Atkinson Hyperlegible) pour tout texte courant : 19 px mobile, 20 px desktop, interligne 1,6, 62 caractères max.
- **Micro-texte** : Atkinson 8 px, capitales, interlettrage 0,22 em, Plume à 70 %. Décoratif, `aria-hidden="true"`. L'adresse et le Barreau y figurent mais sont toujours repris en texte lisible (≥ 16 px) dans le contact et le pied de page. C'est ce qui l'autorise à être petit.
- **Échelle display** (valeurs mesurables) : H1 ligne unique 160 à 230 px (≥ 1440 px), 2 lignes 174 px à 1024 px (17 vw), 72 px à 360 px (20 vw, 2 lignes) ; sous-titre italique 48 px desktop, 28 px mobile ; mots-titres de pages 140 px desktop, 56 px mobile ; chiffres des délais 240 px desktop, 120 px mobile.
- **Plus d'eyebrows en petites capitales.** Seuls éléments en capitales espacées : micro-texte décoratif et folio.

### 2.3 Matière

- **Grain papier** : tuile `papier-grain.webp` 256 × 256, opacité 4 %, `mix-blend-mode: multiply`, statique.
- **Perforation** : rangée de trous (ø 6 px, pas 22 px) sur le bord gauche des pages, par `mask: radial-gradient`. Compte comme élément structurel, pas décor flottant.
- **Tranche** : 2 feuilles décalées de 6 px et 12 px derrière le portrait (Registre et Papier, filet Encre 1 px).
- **Numérotation** : folio fixe en haut à droite `01 / 07`, Bodoni italique 22 px ; numéro de série vertical `N° 000 417` sur le portrait (micro-texte).
- **Tampon rond** : SVG, « CABINET BADIROU · PARIS 17e », filet Encre 1 px + anneau irisé ; seul tampon ; aucun texte daté.
- Pas d'ombre portée. Pas de coins arrondis (0 px) sauf champs de formulaire (2 px). La seule ombre est le dégradé de 0 à 18 % d'Encre sur la page qui se tourne, et uniquement pendant le geste.

### 2.4 Grille

12 colonnes, marges 4 vw (plein cadre), gouttière 24 px, 1440 px de référence mais **pas de conteneur max** sur les pages d'ouverture. Mobile 360 px : 4 colonnes, marges 16 px. Breakpoints 360 / 768 / 1024 / 1440. Mobile d'abord.

## 3. Hero (page 0 · couverture)

### 3.1 Composition desktop 1440 × 900

Couches, de bas en haut :
- **z0** canvas Three.js plein cadre (guillochis irisés).
- **z1** copie arrière du titre « Devenez français », corps ~165 px, une ligne, de x = 4 vw à x = 96 vw, ligne de base à y = 64 vh.
- **z2** portrait réel `moradeke-badirou-portrait.jpg` en page de livret : hauteur 92 vh (≈ 830 px), ratio 5:7 (≈ 590 px de large), bord droit à x = 90 vw, haut à y = 4 vh, bord gauche perforé, filet iridescent 1 px, tranche de pages à droite, numéro de série vertical.
- **z3** copie avant du titre, identique et superposée, découpée par `clip-path: inset(36% 0 0 0)` : le tiers supérieur des lettres (les hampes du « f », le haut de « d ») passe derrière le portrait, le reste passe devant. Le portrait masque donc au plus le haut de 3 ou 4 lettres, ligne de base devant le chemisier blanc (Encre sur blanc, 14 : 1). **Test de lisibilité imposé** : le mot reste lisible en capture à 50 % de zoom, sinon on remonte le clip à 50 %.
- **z4** interface : nom en haut à gauche, « Menu » en haut à droite, sous-titre, CTA, onglet OQTF.

Positions :
- Haut gauche (x 4 vw, y 40 px) : « Maître Moradéké Badirou » Bodoni 26 px, dessous « Avocate en droit des étrangers » Atkinson 15 px, Plume. Haut droit : « Menu » 20 px souligné + « FR EN IT » 16 px. Pas de barre de navigation, pas de cadre.
- Sous-titre (x 4 vw, y 71 vh, 6 colonnes) : « – ou vérifiez si vous l'êtes déjà. » Bodoni italique 48 px, 1 ligne puis retour de ligne à 6 colonnes.
- **CTA unique** (x 4 vw, y 84 vh) : aplat Encre, 72 px de haut, 0 radius, texte Papier 22 px « Faire le diagnostic gratuit », à droite dans le même bloc « 12 questions · 3 minutes » 16 px, flèche typographique « → ». Pas de second bouton. La porte « Bilan nationalité — 150 € TTC » apparaît dès la page 1 et dans le menu (question ouverte n° 1).
- **Onglet OQTF** fixe, bas droit, collé au bord, 64 px de haut : aplat Vermillon, bord gauche perforé, texte blanc 20 px gras « OQTF ? Appelez le 06 71 42 96 95 » (`tel:`). Visible sans scroll sur tous les écrans, sur toutes les pages. C'est l'élément le plus saturé de l'écran.
- **Bordure micro-texte** : bande de 14 px sur les 4 côtés, texte « BARREAU DE PARIS · 2 RUE MARIOTTE · 75017 · MAÎTRE MORADÉKÉ BADIROU · » répété, lignes verticales tournées de 90°.
- Folio `00 / 07` ; invite « Tournez la page » en 16 px, à gauche du folio, disparaît au premier scroll.

### 3.2 Mobile 360 × 740

Portrait pleine largeur moins 16 px, hauteur 62 vh, collé en haut, bord perforé en haut. Titre sur 2 lignes « Devenez / français » à 20 vw (72 px) : « Devenez » devant le portrait sur le bas, « français » en dessous, même principe de calques (haut des lettres derrière, clip 36 %). Sous-titre italique 28 px. CTA Encre pleine largeur 64 px. **Onglet OQTF** en bas, pleine largeur, 56 px, 20 px gras : visible sans scroll, un geste. Micro-texte seulement en haut et en bas.

### 3.3 Timeline d'entrée (GSAP, une seule `timeline`)

| t (ms) | Élément | Geste | Durée | Easing |
|---|---|---|---|---|
| 0 | Onglet OQTF, texte, nom | Présents au premier rendu, aucun délai | 0 | : |
| 0 | Papier + grain | fondu 0 → 1 | 400 | `power1.out` |
| 100 | Guillochis | `uProgress` 0 → 1 : les courbes se tissent du centre du portrait vers l'extérieur | 1600 | `expo.out` |
| 200 | Portrait | `clip-path: inset(100% 0 0 0)` → `inset(0)` de bas en haut | 900 | `power3.out` |
| 400 | Titre (copies z1 et z3) | masque ligne à ligne, glissement de 100 % → 0 | 1000 | `power4.out` |
| 1200 | Sous-titre | fondu + 12 px | 500 | `power2.out` |
| 1500 | CTA | aplat qui se déploie de gauche à droite (`scaleX` 0 → 1, origine gauche) | 500 | `power3.out` |

LCP = H1 (texte réel, pas image) : le texte est dans le DOM dès le départ, l'animation n'est qu'un masque. Repli `prefers-reduced-motion: reduce` : tout statique, guillochis rendus à `uProgress = 1`, 0 transition.

### 3.4 Réactions

- Curseur : le rosace se déforme localement (lentille), l'irisation tourne autour du point ; le portrait s'incline de ±2,5° (`rotateY`, `quickTo`, lerp 0,08). Désactivé au tactile et en reduced-motion.
- Scroll 0 → 100 vh : le rosace principal passe de 1 à 2,2 d'échelle et glisse vers le centre de l'écran (futur « dos de page » de la page 1) ; l'amplitude retombe à 40 %.

## 4. Geste Three.js : « l'encre de sécurité »

Un geste, un fichier, un canvas, uniquement sur le hero.

**Pourquoi il a un sens pour ce métier** : les guillochis et l'encre irisée sont les moyens qu'a l'État de garantir qu'un document est authentique ; incliner le document, c'est ce qu'on fait pour le vérifier. Le visiteur incline la page avec la souris : on lui fait faire, avec ses mains, le geste de « vérifier ». C'est la signature « vérifiez si vous l'êtes déjà » rendue physique. Les formes sont des courbes mathématiques, donc précises. Rien ne boucle : l'encre ne vit que quand on la touche.

**Technique**
- `three` pur, `import("three")` dynamique après le premier rendu (`requestIdleCallback`, repli `setTimeout` 200 ms). Caméra orthographique, **une** `LineSegments` indexée, un `ShaderMaterial`. Pas de post-traitement, pas de modèle.
- **Courbes paramétriques dans le vertex shader** : épitrochoïde `x = (R−r)cos t + d·cos(((R−r)/r)·t)`, `y = (R−r)sin t − d·sin(((R−r)/r)·t)`, 96 copies tournées de `i·δ`, 1 200 échantillons par courbe (≈ 115 k sommets, ≈ 230 k indices). Deux rosaces : une grande centrée sur le portrait (rayon ≈ 60 vh), une petite sous le titre.
- **Curseur** : `d` de chaque courbe reçoit un terme `k · exp(−dist²/σ²)` (σ = 18 % du petit côté) : les courbes se plient près du curseur. Position amortie lerp 0,08.
- **Iridescence** (fragment shader) : teinte = `fract(0,55·i/96 + 0,8·inclinaison + 0,3·dist(P, curseur))` appliquée à un dégradé Vert de sécurité → Or de sécurité ; inclinaison = angle (curseur, centre) ; reflet de 4 % de blanc au point de bascule.
- **Dessin progressif** : `discard` si `vT > uProgress`.
- **Masque de lisibilité** : uniform rectangle du titre et du sous-titre, alpha plafonné à 0,35 dedans (cf. §2.1).
- **Rendu à la demande** : on ne rend que si un uniform change (curseur, scroll, progress). Au repos, 0 image par seconde, 0 GPU.
- `dpr` ≤ 1,5 ; antialias natif activé ; pause par `IntersectionObserver` + `visibilitychange` ; `dispose()` géométrie, matériau au démontage ; chunk visé < 200 kB gzip (à mesurer, non vérifié ici).
- **Tactile** : un seul balayage automatique de 2,4 s au chargement (l'inclinaison passe de gauche à droite), puis le scroll pilote. Ni gyroscope ni permission.
- **Repli** : `prefers-reduced-motion` ou pas de WebGL ou échec d'import : `guilloche-hero.svg` statique (même courbe exportée, mêmes couleurs, dégradé linéaire en 3 stops), 0 erreur console.

Les autres pages utilisent des bandes de guillochis **statiques** en SVG (mêmes paramètres exportés), jamais un second canvas.

## 5. Séquence de pages (accueil)

Le folio fixe `0X / 07` change à chaque page. Les pages sont des sections normales qui défilent (pas de scroll piégé au-delà de 100 vh), sauf mention. Transition = « geste de page ». GSAP + ScrollTrigger pour les gestes liés au scroll ; Motion pour toggle, accordéons, hovers. Mobile : jamais de 3D, seulement `clip-path`.

### Page 1 · Deux dossiers (Nationalité · Séjour)

- **Composition** : double page ouverte, reliure au centre (filet Encre 1 px + perforation verticale). Page gauche Papier, page droite Registre, **même largeur, même corps**. Chaque page : un mot géant en Bodoni 140 px à cheval sur le bord (« Nationalité » commence à x = 4 vw ; « Séjour » est aligné à droite), une phrase de 20 px, un lien texte « Voir les 8 voies → » / « Voir les titres de séjour → ». Au pied de la reliure, deux liens texte sur une même ligne, soulignés d'un filet irisé : « Faire le diagnostic gratuit · 12 questions, 3 minutes » et « Réserver le Bilan nationalité — 150 € TTC ». Pas de bouton bordé.
- **Contenu** : Nationalité : « Huit voies prévues par le Code civil. Voyons laquelle est la vôtre. » Séjour : « Renouvellement, vie familiale, salarié et Passeport Talent, carte de résident 10 ans. »
- **Transition d'entrée** : la couverture se tourne autour de sa reliure gauche. `rotateY` 0 → −172°, `transform-origin: left center`, `perspective: 2400px`, ScrollTrigger `scrub: 0.6` sur 90 vh avec épinglage de 1 viewport, dégradé d'ombre 0 → 18 % pendant le geste, verso de la couverture = bande de guillochis SVG. `ease: none` (le scrub fait l'easing). Mobile : le portrait se retire vers le haut (`clip-path`), 600 ms. Repli reduced-motion : coupe franche, pas d'épinglage.

### Page 2 · Les 8 voies vers la nationalité

- **Composition** : un cadre photo « page de livret » collant (sticky) à droite, 5:7, perforé, tranche visible ; à gauche, 8 entrées en Bodoni 40 px sur filets, chacune précédée d'un numéro italique 01-08 de 96 px (Plume, passe à Encre quand actif), suivie de l'article du Code civil en Atkinson 18 px à droite de la ligne. Pas de carte, pas d'icône. Mention « Réforme 2026 » : une ligne de texte avec filet haut et bas, en pied de page.
- **Contenu exact** (ordre `VOIES` de `Nationalite.jsx` / `lib/nationalite.js`, articles non modifiés) :

| N° | Titre | Article | Photo |
|---|---|---|---|
| 01 | Un parent français (Filiation) | Art. 18 C. civ. | `voie-01-filiation.jpg` |
| 02 | Vous avez vécu comme Français (Possession d'état) | Art. 21-13 C. civ. | `voie-possession-rue-2k.jpg` |
| 03 | Une nationalité à retrouver (Réintégration) | Art. 24-1 · 24-2 C. civ. | `voie-reintegration-parc-2k.jpg` |
| 04 | Un enfant ou petit-enfant français (Ascendant) | Art. 21-13-1 C. civ. | `voie-04-ascendant.jpg` |
| 05 | Un frère ou une sœur français | Art. 21-13-2 C. civ. | `chapitre-sejour-cafe-2k.jpg` |
| 06 | Un mariage avec un Français | Art. 21-2 C. civ. | `voie-06-mariage.jpg` |
| 07 | Un enfant adopté ou recueilli | Art. 21-12 C. civ. | `droit-famille-paris-2k.jpg` |
| 08 | Une vie construite en France (Naturalisation par décret) | Art. 21-15 et s. C. civ. | `u10-facade-balcons.jpg` |

Chaque entrée active déploie 1 phrase (champ `short`) ; le texte long reste en accordéon. Légende de photo : « Photographie d'illustration, Paris ».
- **Transition d'entrée** : un tampon rond à 140 px passe de scale 1,4 / opacité 0 à 1 / 1 sur la page (260 ms, `power2.in`) au moment où la page atteint 30 % du viewport. **Changement de photo** : iris circulaire `clip-path: circle(0% at 50% 50%)` → `circle(75%)` 700 ms `power3.inOut`, déclenché quand la ligne passe au centre (IntersectionObserver −45 %) ou au clic/focus. Mobile : chaque entrée est un accordéon Radix, photo 16:9 en dessous, même iris. Reduced-motion : bascule instantanée.

### Page 3 · Titres de séjour (au même poids que la page 2)

- **Composition** : miroir exact de la page 2 (photo à gauche cette fois, entrées à droite) pour affirmer l'égalité de rang ; même grammaire, même taille, numéros 01-04. Colonne étroite en bas « Employeurs et DRH » sur filet : audit avant embauche 300 € HT, forfait changement de statut 1 500 € HT (montants déjà validés).
- **Contenu** (`SEJOUR_SITUATIONS`) : 01 Renouvellement (ANEF · Récépissé) ; 02 Vie familiale (Conjoint · Parent · Attaches) ; 03 Salarié & Statut (Étudiant → Salarié · Passeport Talent) ; 04 Carte de résident 10 ans (Résidence longue · B1 & Examen civique, dispense à partir de 65 ans). Glossaire « En clair » sous 01 : ANEF, Récépissé.
- **Transition** : la page 2 se tourne vers la gauche (même geste que page 1, 60 vh, sens inverse : charnière à droite, `rotateY` 0 → +172°). Mobile : `clip-path` du bas vers le haut.

### Page 4 · OQTF

- **Composition** : page Encre plein cadre, texte Papier. Titre Bodoni 96 px : « Vous avez reçu une OQTF : le délai court déjà. » Trois délais en grands chiffres 240 px (Papier, opacité 100 %), **à la verticale, sur des lignes à filets de pleine largeur, numéros de série à droite** (`N° 001`, `002`, `003` en micro-texte) : « 48 H » / « 7 JOURS » / « 1 MOIS ». Grand tampon Vermillon clair `#F08A6C` incliné de −6° « URGENT » ; pas d'autre usage du rouge. Dessous, trois réflexes en liste à cocher.
- **Contenu** (`OQTF_DELAIS`, texte juridique non retouché) : 48 H, Placement en rétention, « Recours devant le tribunal administratif dans les 48 heures en cas de placement en centre de rétention » ; 7 JOURS, Assignation ou détention, « Recours devant le tribunal administratif dans les 7 jours ; le juge unique statue dans un délai de 15 jours » ; 1 MOIS, Cas général, « Recours dans le mois suivant la notification dans le cas général ; jugement en formation collégiale sous 6 mois ». Réflexes (`OQTF_STEPS`) : photographiez l'arrêté complet, repérez le délai de recours, appelez le cabinet. Glossaire : Recours, Effet suspensif (à confirmer, question ouverte n° 4). Bouton géant Vermillon clair, texte Encre : « Appeler Maître Badirou : 06 71 42 96 95 ». Aucun « nous obtiendrons ».
- **Transition** : la page arrive comme un volet de couverture noire : `clip-path: inset(0 0 100% 0)` → `inset(0)` de haut en bas, 700 ms, `power4.inOut`, déclenché à 20 % de visibilité. Chaque chiffre se compose (compteur mécanique de 0 à sa valeur, 700 ms, stagger 120 ms). Coches : trait SVG qui se trace, 350 ms. Reduced-motion : tout affiché.

### Page 5 · Honoraires

- **Composition** : page Registre ; le prix en grand, 240 px, Bodoni ; titre au-dessus « Des prix annoncés, par écrit. » ; à droite un interrupteur plein texte (pas de pastille « premium ») ; ligne « − 150 € déduits du forfait » en filet barré. Perforation en bas (pied de page détachable, façon chèque). Les mentions RIN en 16 px, non repliées.
- **Contenu** : toggle `role="switch"` « Bilan de 150 € pas encore fait » / « Bilan de 150 € déjà effectué » : **2 160 € TTC** (1 800 € HT, 3 × 720 € sans frais) ↔ **2 010 € TTC** (3 × 670 € sans frais). Bilan nationalité 1 h : 150 € TTC (déduit du forfait). Option Francisation + 360 € TTC. Recours refus ou ajournement : dès 1 800 € TTC (1 500 € HT). Mentions : convention écrite préalable, hors débours et traductions, aucun résultat garanti.
- **Transition** : le chèque se détache : la page entre par un `translateY(40px)` + `rotate(−1°)` → 0, 600 ms `power3.out`. **Toggle** : chiffres défilants 600 ms `cubic-bezier(0.22,1,0.36,1)`, pouce irisé qui glisse 280 ms, ligne de déduction 300 ms ; `aria-live="polite"`. Reduced-motion : échange instantané.

### Page 6 · Accompagnement A à Z, puis contact

- **Composition** : dernière page du livret. Moitié haute : les 5 étapes sur une longue bande horizontale type timbre-poste dentelée (perforation haut et bas), numérotées 1 à 5, texte 19 px : Diagnostic, Bilan nationalité, Constitution, Dépôt et suivi, Décision et suites (textes de `ETAPES`). Moitié basse, fond Encre : tampon rond, « Maître Moradéké Badirou, avocate au Barreau de Paris. 2 rue Mariotte, 75017 Paris, ou en visioconférence », 06 71 42 96 95, moradeke.badirou@avocat.fr, agenda Calendly, formulaire EmailJS. Le même CTA Encre → inversé (Papier sur Encre).
- **Transition** : la bande de timbres se déroule (`scaleX` 0 → 1, origine gauche) 900 ms `power3.out` ; le tampon « frappe » (scale 1,3 → 1, opacité 0 → 1, 180 ms `power4.out`) quand le bloc contact entre, avec une vibration de 3 px (2 cycles) coupée en reduced-motion.
- Mention « entretien en français, anglais ou italien » conservée.

## 6. Menu

Bouton « Menu » (jamais icône seule). Panneau plein cadre qui se tourne depuis la droite (page tournée, 500 ms, `power3.inOut`) ; liens en Bodoni 72 px : Nationalité, Séjour, OQTF, Honoraires, Cabinet ; en dessous deux liens : « Diagnostic gratuit » et « Bilan nationalité — 150 € TTC » ; numéro OQTF. Focus visible 3 px Encre + 2 px de décalage Papier. Lien d'évitement « Passer au contenu principal » en tête.

## 7. Karim et Aminata

**Karim** (OQTF, mobile, 48 h) : l'onglet Vermillon « OQTF ? Appelez le 06 71 42 96 95 » est visible au chargement, sans scroll, 56 px de haut, présent sur toutes les pages. Test QA : sur 360 × 740, le numéro est visible sans scroll et appelable en un seul tap en moins de 3 s.

**Aminata** (50 ans, français parfois hésitant) : un seul CTA au premier écran, phrases courtes, corps 19-20 px, contrastes ≥ AA, pas de scroll piégé sauf 2 épinglages courts (pages 1 et 3), pas de carrousel, pas de texte animé sans repli. La page 1 dit en deux phrases qui fait quoi. Les 5 étapes de la page 6 répondent à « et après ? ». Les guillochis ne portent aucun texte.

## 8. Accessibilité et déontologie

- Tous les éléments décoratifs (guillochis, micro-texte, tampon, numéro de série) : `aria-hidden="true"`, contenu hors DOM accessible.
- `prefers-reduced-motion: reduce` : pas de page 3D, pas de scrub, pas d'épinglage, guillochis statiques ; tout l'information est présente.
- Les liens du folio et de l'onglet OQTF gardent un contraste ≥ AA.
- RIN : aucun « spécialiste » ni « spécialisée » ; aucun résultat promis ; aucun chiffre non validé (12 questions, 3 minutes, 150 € TTC, 2 160 €, 2 010 €, 300 € HT, 1 500 € HT, 360 € TTC, 1 800 € TTC) ; aucun faux avis ; aucun symbole d'État.

## 9. Assets

- Existant : `moradeke-badirou-portrait.jpg`, les 8 photos de voies, photos de la page séjour à choisir parmi `assets/img/` (hors vues générées déjà ignorées).
- À produire : `guilloche-hero.svg` (repli), `papier-grain.webp`, `tampon-cabinet.svg`, `bande-guilloche-{haut,bas}.svg`, verso de couverture.
- Dépendances à ajouter à l'implémentation : `gsap` (+ ScrollTrigger, gratuit), `three` ; `motion/react` déjà présent.

## 10. Points à trancher (utilisateur)

1. **Bilan 150 €** : le premier écran n'a qu'un seul CTA. La seconde porte apparaît à la page 1 et dans le menu. Accepté, ou veut-on aussi un lien texte discret sous le CTA ?
2. **Portrait en calques** : le haut des lettres passe derrière le visage et la chevelure ; la cliente peut-elle accepter que son portrait soit superposé au titre ? Sinon, le titre passe devant tout.
3. **Mot « passeport »** : la direction s'en inspire ; aucune mention visible. À confirmer que l'esthétique « document officiel » ne gêne pas (risque d'imitation écarté par les garde-fous du §1).
4. **Effet suspensif** : formulation à faire valider juridiquement.
5. **Horaires** pour une éventuelle pastille « répond maintenant » : à fournir, sinon retirée.
6. **GSAP** : accord pour ajouter la dépendance.
7. **Largeur de la ligne de titre** : à mesurer à l'intégration (cible 92 vw, 160 px min à 1440 px) ; si Bodoni Moda 500 est plus large que prévu, bascule en 2 lignes.

---

## 11. Prompts Nano Banana (16:9)

Les trois prompts sont aussi enregistrés seuls dans `/tmp/claude-1000/s/031699779167/scratchpad/pa1.txt`, `pa2.txt`, `pa3.txt`. Commandes : `agy-image --out <fichier> --model pro --ref /home/agongbonontobiprince/lawyer_project/react-app/public/assets/img/moradeke-badirou-portrait.jpg "$(cat <fichier prompt>)"`. Pour le prompt 2, ajouter `--ref` sur `voie-01-filiation.jpg`, `voie-06-mariage.jpg`, `voie-04-ascendant.jpg`.

### Prompt 1 : Hero desktop

```
Create a high-fidelity desktop website mockup of a homepage cover, 16:9, 2752x1536 pixels, flat UI screenshot, no browser chrome, no device frame. Art direction: a fine-art booklet printed like a security document, with banknote-style guilloche engraving, but with no official marks of any kind. Background: warm paper, color #F4EFE6, with a very subtle paper grain. Across the whole canvas, densely interlaced guilloche rosette lines, drawn as hairlines, forming a large circular rosette centered behind the portrait on the right and a smaller one under the headline. The lines shift smoothly from deep green (#1E7F74) to antique gold (#B9893B), with a faint iridescent sheen like optically variable security ink, clearly visible but never behind text at more than a third of full strength. No purple, no neon, no gradients on flat areas.

Full-bleed layout, no cards, no boxes:
Across the full width, in the lower middle of the frame, one single line of enormous high-contrast Didone serif type (Bodoni Moda style, about 165 px, ink color #16213A): "Devenez français". The line runs from the left margin almost to the right margin. The tall tops of its letters pass BEHIND the portrait, while the lower two thirds of the letters pass IN FRONT of the portrait, across the white blouse, so the word stays fully readable.
On the right, a tall portrait of the lawyer filling about 92 percent of the frame height, shaped like a page of a booklet: a thin 1 px iridescent green-gold border, a column of small round perforation holes along its left edge, two thin sheets of paper stacked behind it offset to the right like the thickness of a booklet, and a tiny vertical serial text along its edge "N° 000 417". The portrait is the supplied reference photograph, reproduced faithfully: the same woman, same face, same auburn shoulder-length hair, same white blouse. Do not invent or alter the face.
Top left, small: "Maître Moradéké Badirou" in a Didone serif at 26 px, and just below it in a humanist sans at 15 px, grey-blue: "Avocate en droit des étrangers". Top right, plain underlined text "Menu" and "FR EN IT". No navigation bar.
Under the huge headline, left aligned, in italic Didone serif at 48 px: "– ou vérifiez si vous l'êtes déjà."
Below it, left aligned, a single solid dark-ink (#16213A) rectangular button, 72 px tall, no rounded corners, paper-colored text in a humanist sans: "Faire le diagnostic gratuit →" and in the same block, to the right, smaller: "12 questions · 3 minutes". This is the only button on the screen.
At the very bottom right, glued to the edge of the screen, a vermilion (#C2391F) tab 64 px tall with a perforated left edge and white bold text: "OQTF ? Appelez le 06 71 42 96 95".
Around all four edges of the screen, a 14 px border of repeated tiny uppercase text, almost invisible, in grey-blue: "BARREAU DE PARIS · 2 RUE MARIOTTE · 75017 ·" (vertical on the sides). Bottom-left of the screen, small italic page counter "00 / 07".

Mood: refined, calm, tense scale contrast, editorial, like an art-edition booklet. Text must be sharp, spelled exactly as quoted, with correct French accents. No scales of justice, no gavel, no handshake, no flag, no coat of arms, no seal of any state, no machine-readable zone, no word "passeport". Do not render any annotation, zone label or letter in the margins.
```

### Prompt 2 : page intérieure, les 8 voies

```
Create a high-fidelity desktop website section mockup, 16:9, 2752x1536 pixels, flat UI, no browser chrome. Same visual system as the cover of a fine-art booklet printed like a security document: warm paper background (#F4EFE6) with subtle grain, ink text (#16213A), grey-blue secondary text (#4A5468), 1 px ink rules, no shadows, no rounded corners. Along the top edge and the bottom edge, a thin horizontal band of fine guilloche engraving lines in green (#1E7F74) fading to antique gold (#B9893B), clearly visible but only 40 px tall. A small page counter in italic serif at the top right: "02 / 07".

Layout, full-bleed with 4 percent margins:
On the left two thirds, a vertical list of eight entries separated by 1 px ink rules, each row about 100 px tall. In each row: a large italic Didone serif numeral (about 96 px, grey-blue, the active one in ink), then the route title in Didone serif at 40 px (Bodoni Moda style), then at the far right of the row the legal reference in a humanist sans at 18 px. Rows, exactly:
"01  Un parent français — Art. 18 C. civ."
"02  Vous avez vécu comme Français — Art. 21-13 C. civ."
"03  Une nationalité à retrouver — Art. 24-1 · 24-2 C. civ."
"04  Un enfant ou petit-enfant français — Art. 21-13-1 C. civ."
"05  Un frère ou une sœur français — Art. 21-13-2 C. civ."
"06  Un mariage avec un Français — Art. 21-2 C. civ."
"07  Un enfant adopté ou recueilli — Art. 21-12 C. civ."
"08  Une vie construite en France — Art. 21-15 et s. C. civ."
Row 06 is the active row: its numeral is ink, and directly below its title, one humanist-sans sentence at 20 px: "Votre vie commune peut ouvrir une voie par déclaration."
Top of the page, above the list, very large Didone serif title at 120 px: "Les 8 voies". Under it, a sans line at 20 px: "Le Code civil prévoit plusieurs chemins. Voyons lequel est le vôtre."
On the right third, a tall sticky photograph shaped like a booklet page, ratio 5:7, with a thin iridescent green-gold border, round perforation holes along its left edge, two thin paper sheets stacked behind it. The photograph shows a middle-aged couple walking arm in arm under a colonnade in Paris in soft daylight, documentary style, natural expressions, everyday clothing (wool coats, a trench coat, a scarf). Use the supplied reference photographs for the images and keep their look. A round stamp in thin ink and iridescent ring at the lower-left corner of the photo with the text "CABINET BADIROU · PARIS 17e". Under the photo, tiny caption: "Photographie d'illustration, Paris".
At the very bottom, above the lower guilloche band, a single line of text between two thin rules: "Réforme 2026 : niveau B2 de français et examen civique exigés pour les demandes de naturalisation." and at its right an underlined text link "Faire le diagnostic gratuit →".
At the bottom right, glued to the edge, a vermilion (#C2391F) tab with white bold text: "OQTF ? Appelez le 06 71 42 96 95".

Mood: editorial, quiet, high contrast, readable for older readers. Text must be sharp, spelled exactly as quoted, French accents correct. No icons, no cards, no three-column row, no purple, no neon, no flag, no coat of arms, no scales of justice. Do not render any annotation, zone label or letter in the margins.
```

### Prompt 3 : mobile, hero et OQTF côte à côte

```
Create a presentation board, 16:9, 2752x1536 pixels, light warm-grey backdrop (#DDD6C8), showing two modern smartphone screens side by side with equal spacing, each screen 360 px wide logical width, shown straight-on as flat screenshots with a thin bezel, no hands, no reflections. Visual system: a fine-art booklet printed like a security document. Paper screens (#F4EFE6) with subtle grain, ink (#16213A) text, thin hairline guilloche engraving lines shifting from deep green (#1E7F74) to antique gold (#B9893B) with a faint iridescent sheen, a vermilion (#C2391F) used only for the emergency call tab, Didone serif (Bodoni Moda style) for titles and numerals, humanist sans (Atkinson Hyperlegible style) for text at about 19 px.

Left phone, caption under it "Accueil, sans défiler": a tall portrait of the lawyer filling the top 62 percent of the screen, shaped like a booklet page with a row of small round perforation holes along its top edge and a thin iridescent border. The portrait is the supplied reference photograph reproduced faithfully: the same woman, the same face, the same auburn hair and white blouse. Do not invent or alter the face. Across the bottom of the portrait, huge Didone serif type in ink, two lines: "Devenez" and "français", about 72 px, whose upper part passes behind the portrait while the lower part stays in front on the white blouse and stays fully readable. Below, italic Didone serif at 28 px: "– ou vérifiez si vous l'êtes déjà." Then one full-width solid ink (#16213A) rectangular button, 64 px tall, paper-colored text: "Faire le diagnostic gratuit →" with a tiny line "12 questions · 3 minutes". At the very bottom, a full-width vermilion tab 56 px tall with white bold text: "OQTF ? Appelez le 06 71 42 96 95". Top left, small: "Maître Moradéké Badirou" in serif 20 px and "Avocate en droit des étrangers" in sans 15 px. Top right: "Menu". Tiny almost invisible uppercase text along the top and bottom edges: "BARREAU DE PARIS · 2 RUE MARIOTTE · 75017 ·".

Right phone, caption under it "OQTF": full ink background, paper-colored text, a thin guilloche band along the top edge. Title in serif 36 px: "Vous avez reçu une OQTF : le délai court déjà." Then three stacked rows separated by thin pale rules, each with a huge Didone numeral in paper color and a line of text in sans: "48 H  Placement en rétention", "7 JOURS  Assignation ou détention", "1 MOIS  Cas général". Then "Trois réflexes" with three checkbox lines, the first ticked: "Photographiez l'arrêté complet", "Repérez le délai de recours indiqué en bas", "Appelez le cabinet sans attendre". At the bottom, a large salmon (#F08A6C) button, ink text: "Appeler Maître Badirou : 06 71 42 96 95".

Mood: calm, clear, big tap targets, high contrast, refined. Text sharp, spelled exactly as quoted, with French accents. No icons in circles, no gradients on flat areas, no purple, no flag, no coat of arms, no scales of justice. Do not render any annotation, zone label or letter in the margins.
```
