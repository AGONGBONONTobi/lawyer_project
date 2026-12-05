# Refonte v3 — Direction unique : « Registre & Filigrane »

Branche `refonte-v3`. Aucune ligne de code touchée. Proposition à valider par l'utilisateur avant tout verrouillage dans DESIGN.md.

---

## 1. Benchmark réel

Méthode : WebFetch sur chaque URL le 2026-12-05. L'outil renvoie le texte et la structure du HTML, pas le rendu : typographies et couleurs ne sont donc **pas** vérifiables sur la plupart des sites, et je ne les invente pas. Quand c'est le cas, c'est écrit. Les URL ci-dessous ont toutes répondu (sauf mention).

### Domaine juridique (6)

| # | Site | URL | Ce qui est bien fait (constaté) | Ce qu'on en retient |
|---|---|---|---|---|
| 1 | **Beker, Guiramand & Associates** (Genève), Awwwards Nominee juin 2026 | https://www.bgslaw.ch/ (fiche : https://www.awwwards.com/sites/beker-guiramand-associates) | Fiche Awwwards : mise en page menée par la typographie, GSAP discret, domaines de pratique en **tableau éditorial** (numéros + filets fins), formulaire de rendez-vous en 3 étapes avec barre de progression, **pastille verte « ouvert maintenant » calculée dans le navigateur** selon les horaires, bouton de consentement stylé aux couleurs de la marque. | Le tableau à numéros et filets (pas de cartes). La pastille « le cabinet répond maintenant » (utile à Karim). Formulaire en étapes. |
| 2 | **Wordstone Dispute Resolution** (Paris / Washington) | https://www.wordstone.com | Six entrées de menu seulement ; chaque déroulant a une image d'en-tête, une phrase de description par entrée et un bloc « Connect » avec téléphones. Titres larges, intros d'une phrase, titres séparés du texte par des filets. Ton sobre (« Artistry in reason »). Typo et couleurs non vérifiables. | Menu court. Le téléphone présent dans le menu lui-même. Une phrase d'explication sous chaque entrée. |
| 3 | **Bredin Prat** (Paris) | https://www.bredinprat.fr/ (redirige depuis .com) | Seule la structure est lisible : menu en 7 entrées en français (Présentation, International, Compétences, Avocats, Actualités…), alerte « fraude » dans les liens utilitaires, fonds de dotation art. Rendu visuel non vérifiable. | Le vocabulaire français et sobre du menu ; un lien utilitaire de confiance (ici l'alerte fraude, chez nous : « convention écrite avant tout engagement »). |
| 4 | **Fragomen** (immigration, international) | https://www.fragomen.com | Barre utilitaire fine (Contact, Client Portal, langues). **Deux portes d'entrée par public** sur l'accueil : « Employers » et « Individuals », chacune avec une phrase et un lien. CTA sous le titre du hero, répétés en en-tête et pied. Photos pleine largeur, carrousel (que je ne reprends pas). | Séparer les publics (particuliers / employeurs) dès l'accueil. CTA répétés au même endroit partout. |
| 5 | **Kohen Avocats** (Paris, pénal), Awwwards Nominee janvier 2026 | https://kohenavocats.com (fiche : https://www.awwwards.com/sites/kohen-avocats) | Fiche : « design moderne connecté aux bases juridiques officielles », contenus commentés, modèles d'actes gratuits, WordPress. Site d'un cabinet parisien qui assume la pédagogie. | La pédagogie comme argument de confiance (notre glossaire « En clair »). Preuve qu'un cabinet parisien peut être primé sans sortir du WordPress-lisible. |
| 6 | **Motivus Immigration Law** | https://motivus.law | Navigation par voie (visiteur, travail, famille, résidence) et par pays, étapes « Consultation, évaluation, dépôt, suivi ». **Contre-exemple** : ton très familier, emojis comme icônes. | À retenir : le parcours en 4 étapes visible. À éviter : emojis, familiarité (incompatible avec le registre d'une avocate parisienne). |

Écarté : ROEH (page non récupérée), Ario Law (contenu extrait sans rendu, ton « freaking awesome lawyers » hors sujet).

### Hors domaine (2)

| # | Site | URL | Ce qui est bien fait (constaté) | Ce qu'on en retient |
|---|---|---|---|---|
| 7 | **Fondation Cartier pour l'art contemporain** | https://www.fondationcartier.com | Lien d'évitement « Passer au contenu principal » en premier ; menu à 4 entrées, billetterie toujours visible, sélecteur de 9 langues ; cartes cliquables en bloc, toujours dans le même ordre (image, catégorie, titre, dates) ; **crédits photo en légende** ; image de couverture qui change au survol (verso). | Rigueur de répétition des modules. Légendes de photos soignées (nous : lieu + « photographie d'illustration »). Accessibilité visible (lien d'évitement). Seconde image au survol. |
| 8 | **Pentagram** | https://www.pentagram.com | Menu à 4 mots (Work, About, News, Contact) ; accueil en modules éditoriaux alternés (bloc vedette, grille irrégulière à 2 puis plusieurs colonnes, citation isolée) ; filtres par discipline et par secteur ; recadrages d'image par vignette, pas d'uniformité forcée. Rendu typographique non vérifiable. | Rythme alterné grand/petit, citation isolée comme respiration, recadrages différents selon l'image. |

Complément de principe (sans fetch de rendu) : DSFR / service-public.gouv.fr comme référence de ce que le public d'Aminata connaît déjà (titres explicites, étapes numérotées, lien d'évitement). Je m'en inspire pour la lisibilité, pas pour l'apparence : pas de bleu-blanc-rouge, pas de marque d'État (voir §2.8).

### Synthèse du benchmark

1. Les cabinets les plus soignés remplacent les cartes par des **tableaux à filets, numérotés** (BGS). On suit.
2. Menu court, téléphone dans le menu (Wordstone, Fragomen). On suit, en plus grand.
3. Séparer les publics dès l'accueil (Fragomen). On l'adapte : **Nationalité / Séjour** au même niveau, **Employeurs** en bande.
4. Rigueur de module et de légende venue de l'édition culturelle (Cartier, Pentagram).
5. Personne dans le domaine ne traite l'urgence et la pédagogie avec une vraie identité : c'est la place libre.

---

## 2. La direction : « Registre & Filigrane »

### 2.1 Nom et intention

**Registre & Filigrane.** Le site se lit comme un beau registre d'état civil contemporain : papier chaud, encre bleu-noir, filets fins, entrées numérotées. Le filigrane est le seul geste visible : on tient la page à contre-jour, et ce qui était déjà là apparaît.

Pourquoi ce n'est pas un gadget : « vérifiez si vous l'êtes déjà » est littéralement un geste de révélation. Le visiteur ne regarde pas un objet, il **examine une feuille**, comme un document qu'on vérifie. Le papier à filigrane est un objet réel du monde administratif et de la confiance (actes, chèques, passeports) ; il parle à Aminata sans mot. Aucune sphère, aucun monolithe, aucune soie.

### 2.2 En quoi c'est raffiné et mémorable, avec les valeurs

- **Raffiné** : un seul accent chromatique (vermillon, réservé à l'action et à l'urgence), filets de 1 px, 12 colonnes, marges de 8 % en desktop, corps à 19-20 px, aucune ombre portée (profondeur par filets et aplats), rayon de coin 0 sur les blocs, 2 px sur les champs de formulaire seulement.
- **Mémorable** : le numéro d'entrée en Bodoni italique (01 à 08) et les points de conduite (…………) des tables des matières de livres, repris pour toute la navigation de contenu ; un hero où la feuille réagit au curseur.
- **Pas de gadget** : 1 seule scène Three.js, dans le hero uniquement, 1 plan, 0 modèle 3D, 0 post-traitement.

### 2.3 Palette (contrastes WCAG calculés, formule de luminance relative)

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Fond | Papier | `#F4EFE6` | fond de page (L = 0,867) |
| Texte et sections sombres | Encre | `#16213A` | texte, bandeau OQTF, pied de page (L = 0,016) |
| Surface | Registre | `#E8E0D2` | tableaux, bandes (L = 0,751) |
| Texte secondaire | Plume | `#4A5468` | légendes, aides (L = 0,088) |
| Accent action / urgence | Vermillon | `#C2391F` | boutons principaux, point OQTF (L = 0,145) |
| Accent sur Encre | Vermillon clair | `#F08A6C` | liens et chiffres sur fond sombre (L = 0,378) |

| Combinaison | Ratio | Verdict |
|---|---|---|
| Encre sur Papier | 14,0 : 1 | AAA |
| Encre sur Registre | 12,2 : 1 | AAA |
| Plume sur Papier | 6,6 : 1 | AA (texte normal) |
| Papier sur Encre | 14,0 : 1 | AAA |
| Blanc `#FFFFFF` sur Vermillon (bouton) | 5,4 : 1 | AA |
| Vermillon sur Papier (texte, lien) | 4,7 : 1 | AA, limite : texte vermillon uniquement ≥ 18 px |
| Vermillon sur Registre | 4,1 : 1 | **échec AA texte normal** : interdit en petit texte sur Registre ; autorisé en ≥ 24 px (seuil 3 : 1) ou en aplat |
| Vermillon clair sur Encre | 6,5 : 1 | AA |

Marges de sécurité : le filigrane assombrit le papier de 7 % au maximum (Encre sur Papier filigrané ≥ 12 : 1). Focus clavier : contour 3 px Encre + 2 px Papier de décalage, visible sur tous les fonds.

Pas de rouge « alerte » généralisé : le vermillon n'occupe jamais plus de 6 % de la surface visible, sauf bouton.

### 2.4 Typographies

- **Display : Bodoni Moda** (Google Fonts, variable, axe optique). Conservée parce que la cliente l'avait aimée ; justification de forme : ses empattements fins évoquent les lettres gravées des registres, et elle porte bien la signature en capitale initiale + italique. **Règle de sécurité** : jamais sous 40 px (les déliés se perdent en petit, public âgé) ; titres 40-96 px, graisse 500, italique 400 pour la seconde moitié de la signature.
- **Texte : Atkinson Hyperlegible Next** (Google Fonts ; vérifier la disponibilité de la « Next » à l'intégration, repli : Atkinson Hyperlegible). Choisie pour la lisibilité (conçue pour la basse vision, caractères aux formes distinctes) : adaptée à des lecteurs âgés ou peu à l'aise en français. Corps 19 px / 1,6 en mobile, 20 px / 1,6 en desktop ; jamais sous 16 px (mentions légales incluses : 16 px).
- **Chiffres des prix** : Bodoni Moda (chiffres alignés), 96 px desktop, 64 px mobile.
- Largeur de lecture max 62 caractères. Anti-slop : ni Inter ni Roboto.

### 2.5 Structure de la page d'accueil (7 blocs + pied de page, au lieu de 11)

Grille : 12 colonnes desktop (1280 px max, marges 8 %, gouttière 24 px) ; 4 colonnes en 360 px, marges 20 px. Breakpoints 360 / 768 / 1200. Mobile d'abord.

**Navigation**
- Bandeau urgence (toutes pages, 44 px desktop, 52 px mobile, fond Papier, filet bas Encre) : pastille Vermillon « OQTF ? » + texte « Une décision d'éloignement vient de vous être notifiée ? » + bouton « Appeler le 06 71 42 96 95 » (lien `tel:`, 48 px de haut mini, texte blanc sur Vermillon).
- Barre principale : nom « Maître Moradéké Badirou » à gauche (Bodoni, 24 px) avec dessous, en petit (14 px, Plume, capitales espacées 0,06 em), « Avocate en droit des étrangers » ; entrées : **Nationalité · Séjour · OQTF · Honoraires · Cabinet** ; sélecteur FR / EN / IT ; bouton « Diagnostic gratuit ». Mobile : nom + bouton menu libellé « Menu » (jamais l'icône seule).
- Pastille « le cabinet répond maintenant » (inspirée de BGS) : calculée côté navigateur sur des horaires **à fournir par la cliente** (jamais inventés). Sans horaires validés, la pastille n'est pas affichée.

**Bloc 1 — Hero** (détail §2.7).

**Bloc 2 — Deux dossiers, une seule avocate** : nationalité et séjour au même niveau, en deux colonnes de largeur et poids identiques (6/6 en desktop, empilées à égalité en mobile avec même hauteur de titre). Chaque colonne : numéro romain Bodoni italique (I Nationalité, II Séjour), une phrase, puis une **table des matières à points de conduite** :
- I Nationalité : les 8 voies (Filiation, Possession d'état, Réintégration, Ascendant, Frère ou sœur, Mariage, Enfant adopté, Naturalisation), chaque ligne renvoie au bloc 4.
- II Séjour : Renouvellement (ANEF, récépissé), Vie familiale, Salarié et Passeport Talent, Carte de résident 10 ans, chaque ligne renvoie au bloc 5.
En pied de chaque colonne, le même bouton : « Faire le diagnostic ». Aucun des deux dossiers n'est « principal ».

**Bloc 3 — OQTF** (fond Encre, seul bloc sombre de la page, placé tôt pour Karim) : titre « Vous avez reçu une OQTF : le délai court déjà. » Trois délais en trois colonnes de chiffres Bodoni 120 px séparées par des filets (pas de cartes à icône) : **48 H** placement en rétention, **7 JOURS** assignation ou détention, **1 MOIS** cas général. Sous chaque chiffre, procédure et juridiction (textes déjà validés dans `Nationalite.jsx`). À droite : « Trois réflexes » en liste cochable (1 photographiez l'arrêté complet, recto verso et mention d'heure de remise ; 2 repérez le délai de recours indiqué en bas ; 3 appelez le cabinet). Bloc « En clair » (Recours, Effet suspensif). Bouton géant Vermillon clair → plein : « Appeler Maître Badirou : 06 71 42 96 95 ». Le texte juridique reste celui validé ; aucune promesse (« nous obtiendrons… » interdit).

**Bloc 4 — Les 8 voies vers la nationalité** : à gauche, liste numérotée 01-08 (Bodoni italique 56 px pour le numéro, nom en Atkinson 24 px, article du Code civil tel que validé dans le composant, à reprendre sans retoucher). À droite, **cadre photo collant (sticky) 4:5** qui affiche la photo de la voie active. Mobile : accordéon Radix, la photo s'ouvre en 16:9 sous la ligne. Mention Réforme 2026 (B2, examen civique) en encadré à filets en bas. Légende sous chaque photo : « Photographie d'illustration, Paris » (honnêteté, cf. Cartier). Photos : voir §2.9.

**Bloc 5 — Titres de séjour (et employeurs)** : tableau à filets de 4 lignes (même grammaire que le bloc 2 et BGS), chaque ligne s'ouvre en place (accordéon) avec détail et glossaire ANEF / récépissé. Colonne latérale étroite (4 colonnes) « Employeurs et DRH » : audit avant embauche 300 € HT (déduit), forfait changement de statut 1 500 € HT. Pas de carte à icône.

**Bloc 6 — Honoraires** : deux prix lisibles côte à côte, puis toggle (§2.6). Bilan nationalité 1 h : 150 € TTC (déduit du forfait). Forfait naturalisation : 2 160 € TTC (1 800 € HT, 3 × 720 € sans frais). Option Francisation + 360 € TTC. Recours refus ou ajournement : dès 1 800 € TTC (1 500 € HT). Mentions RIN en 16 px, **sous** les prix, non repliées : convention écrite préalable, hors débours et traductions, aucun résultat garanti.

**Bloc 7 — Votre avocate** : portrait réel 4:5 (colonnes 1-5), texte à la première personne **uniquement si la cliente le fournit** ; sinon troisième personne factuelle : « Maître Moradéké Badirou, avocate au Barreau de Paris. Cabinet 2 rue Mariotte, 75017 Paris, ou visioconférence. Entretien en français, anglais ou italien. Accompagnement personnel de A à Z. » Coordonnées, agenda Calendly intégré, formulaire EmailJS. Rappel diagnostic.

**Pied de page** : Encre, repris du menu, mentions légales, confidentialité, adresse, 06 71 42 96 95, moradeke.badirou@avocat.fr.

### Karim (OQTF, 48 h, mobile, paniqué) trouve l'appel en 3 secondes

1. Dès le chargement (avant tout scroll, 360 px) : bandeau urgence fixe en haut avec bouton Vermillon « Appeler le 06 71 42 96 95 », texte blanc, 52 px de haut, `tel:` direct, aucun menu à ouvrir.
2. Le bandeau reste visible au scroll sur mobile (position sticky, 52 px).
3. L'entrée « OQTF » est la 3e du menu et ouvre le bloc 3 par ancre (lien d'évitement inclus).
4. Dans le bloc 3, le numéro est répété en bouton de 64 px.
Test de réussite à demander à QA : sur un écran de 360 × 740, le bouton d'appel est visible sans scroll et cliquable en un seul geste.

### Aminata (50 ans, nationalité, français parfois hésitant) est rassurée

1. Titre-signature dans sa langue la plus simple, phrases courtes, aucun jargon sans « En clair ».
2. Sous le hero, les **3 étapes** numérotées : 1 Diagnostic gratuit (12 questions, 3 minutes) ; 2 Bilan nationalité d'une heure, 150 € TTC ; 3 Convention écrite avant tout engagement. Elle sait ce qui vient ensuite.
3. Sélecteur FR / EN / IT toujours visible ; mention « entretien en français, anglais ou italien ».
4. Photos de Parisiens ordinaires, âges variés, jamais de poignée de main ni de balance.
5. Prix affichés, non repliés. Pas de scroll piégé, pas de carrousel auto, boutons de 56 px, corps 19-20 px.
6. Portrait réel de l'avocate, visible dès le hero (pas de logo cabinet générique).

### 2.6 Micro-interactions (4)

| # | Élément | Déclencheur | Comportement | Durée / easing | Repli `prefers-reduced-motion` |
|---|---|---|---|---|---|
| 1 | **Toggle honoraires** `role="switch"`, libellés « Bilan de 150 € pas encore fait » / « Bilan de 150 € déjà effectué » | Clic, touche Espace/Entrée | Le prix en Bodoni 96 px passe de **2 160 €** à **2 010 €** par défilement de chiffres (NumberTicker) ; la ligne « 3 × 720 € » devient « 3 × 670 € » ; une ligne « − 150 € déduits du forfait » glisse de 8 px vers le haut et apparaît ; l'option Francisation (+ 360 € TTC) reste inchangée | 600 ms, `cubic-bezier(0.22, 1, 0.36, 1)` ; ligne de déduction 300 ms | Échange instantané, sans défilement ; annonce `aria-live="polite"` conservée |
| 2 | **Points de conduite** des tables (blocs 2 et 5) | Survol, focus clavier | Les points se remplissent d'un filet Encre de gauche à droite et la flèche glisse de 6 px | 280 ms, `ease-out` | Changement de couleur seul, 0 déplacement |
| 3 | **Cadre photo des 8 voies** (bloc 4) | Entrée de la ligne au centre du viewport (IntersectionObserver, marge −45 % haut/bas) ou survol/focus | Fondu enchaîné de la photo (opacité 0 → 1) avec zoom 1,04 → 1 ; numéro actif passe de Plume à Encre | fondu 450 ms ; zoom 900 ms ; `cubic-bezier(0.22, 1, 0.36, 1)` | Changement instantané, pas de zoom |
| 4 | **Trois réflexes OQTF** | Tap sur la case | Coche dessinée en SVG (trait qui se trace) et ligne en Plume ; état local, non persistant | 350 ms, `ease-out` | Coche affichée directement |

### 2.7 Hero : composition et copywriting

**Composition desktop (1440 × 900)** : fond = feuille filigranée (Three.js, voir §2.8). Colonnes 1-8 : en haut, nom « Maître Moradéké Badirou » (Bodoni 28 px) + « Avocate en droit des étrangers · Barreau de Paris » (14 px capitales espacées). Titre en Bodoni Moda 500, 88 px / 0,98, sur 3 lignes. Colonnes 9-12 : portrait réel 4:5 cadré aux épaules, filet Encre 1 px en retrait de 12 px (décalé, comme un tirage collé dans un registre), légende « Paris 17e ». Bas du hero : trois étapes numérotées sur filet horizontal.

**Titre (signature, inchangée)** :
« Devenez français – ou vérifiez si vous l'êtes déjà. »
Mise en forme : « Devenez français » en romain ; « – ou vérifiez si vous l'êtes déjà. » en italique. Pas de variante : la signature est un intangible.

**Sous-titre** (20 px, Encre, 2 phrases) :
« Nationalité française et titres de séjour : Maître Badirou, avocate au Barreau de Paris, vous accompagne personnellement de A à Z. Un entretien d'une heure, une convention écrite avant tout engagement. »

**CTA** (deux de même rang, 56 px de haut, côte à côte en desktop, empilés et pleine largeur en mobile) :
- Primaire, Vermillon : « Faire le diagnostic gratuit » avec en dessous, 16 px : « 12 questions, 3 minutes ».
- Secondaire, contour Encre 2 px : « Réserver le Bilan nationalité — 150 € TTC ».
- Lien discret sous les CTA : « Vous avez reçu une OQTF ? Appelez le 06 71 42 96 95 ».

Vérifications RIN : aucun « spécialiste/spécialisée » ; aucune promesse de résultat ; aucun chiffre non validé (uniquement 12 questions, 3 minutes, 150 € TTC, issus des consignes) ; aucun avis ni témoignage ; aucun symbole d'État.

### 2.8 Signature Three.js : « le filigrane »

**Un seul geste.** La feuille du hero est un papier à filigrane. À l'ouverture, le filigrane est presque invisible ; un faisceau doux (« contre-jour ») le révèle sous le curseur, puis le scroll le révèle en entier. Sens : vérifier un document ; ce qui était déjà là apparaît.

**Contenu du filigrane** : guillochis fin (rosace de sinusoïdes entrelacées) + texte en capitales « CABINET BADIROU · BARREAU DE PARIS · 75017 ». **Interdit** : « République française », Marianne, drapeau, tout signe d'autorité publique (risque d'imitation d'un document officiel, RIN).

**Technique** (conforme au handoff §2) :
- `three` pur, `import("three")` dynamique, déclenché après le premier rendu (`requestIdleCallback`, repli `setTimeout` 200 ms). Le LCP est le titre H1 et le portrait, jamais le canvas.
- Caméra orthographique, **un** `PlaneGeometry` plein cadre, **un** `ShaderMaterial`. Pas de modèle, pas de post-traitement.
- Fragment shader : fond Papier + bruit de fibres (±1,5 % de luminosité) ; filigrane lu dans une `CanvasTexture` 2048 × 1152 dessinée une fois au chargement ; révélation = `smoothstep` autour du curseur (rayon 22 % du plus petit côté, flou de bord 12 %) + plancher de 20 % ; assombrissement maximal du papier 7 %.
- Curseur : suivi amorti (lerp 0,08 par frame). Scroll : la révélation globale passe de 20 % à 100 % entre 0 et 60 % de la hauteur du hero. Au-delà, rendu figé puis pause.
- `dpr` ≤ 1,5. Pause : `IntersectionObserver` (hero hors écran) + `visibilitychange`. Libération : `dispose()` du géométrie, matériau, texture au démontage.
- **Tactile** (pas de curseur) : un balayage automatique unique gauche → droite de 2,4 s au chargement, puis le scroll pilote. Pas de gyroscope, pas de demande d'autorisation.
- Poids : viser un chunk Three inférieur à 200 kB gzip (à mesurer, non vérifié ici).

**Repli `prefers-reduced-motion: reduce`** : un seul rendu statique (révélation fixe à 55 %, aucune boucle, aucun écouteur de curseur ni de scroll). Sans WebGL ou si l'import échoue : image de fond `filigrane-papier.webp` (même rendu, exporté) ; 0 erreur console.

**Gestes interdits** : aucune animation derrière le texte du titre plus contrastée que 7 % ; aucun mouvement automatique en boucle.

### 2.9 Photos et assets à intégrer

Chemins de base : `/home/agongbonontobiprince/lawyer_project/react-app/public/assets/img/`
- Portrait : `moradeke-badirou-portrait.jpg`
- Les 8 voies (ordre du composant `Nationalite.jsx`, alt déjà rédigés) : `voie-01-filiation.jpg` (Filiation), `voie-possession-rue-2k.jpg` (Possession d'état), `voie-reintegration-parc-2k.jpg` (Réintégration), `voie-04-ascendant.jpg` (Ascendant), `chapitre-sejour-cafe-2k.jpg` (Frère ou sœur), `voie-06-mariage.jpg` (Mariage), `droit-famille-paris-2k.jpg` (Enfant adopté), `u10-facade-balcons.jpg` (Naturalisation).
- Traitement : recadrage 4:5 en sticky desktop, 16:9 en accordéon mobile ; pas de filtre, pas de teinte (les photos portent déjà la lumière) ; seul un voile Encre à 0 % (aucun). Version WebP 1600 déjà disponible pour certaines.
- Nouveau à produire : `filigrane-papier.webp` (repli statique du hero).

---

## 3. Points à trancher

1. **Horaires d'ouverture** de la cliente pour la pastille « répond maintenant » (sinon elle est retirée).
2. **Atkinson Hyperlegible Next** vs Atkinson Hyperlegible : à vérifier à l'intégration.
3. **Bodoni Moda** : gardée pour sa valeur d'héritage, mais interdite sous 40 px. Si la cliente trouve la signature trop « mode », alternative : Fraunces (plus chaleureuse, moins contrastée).
4. Bandeau urgence **permanent** : à valider (risque que ce soit trop anxiogène pour Aminata ; je l'ai rendu sobre, fond Papier, avec le seul bouton en Vermillon).
5. Texte « Votre avocate » : première personne ou troisième ? À fournir par la cliente.
6. Vérifier le texte validé de l'« effet suspensif » dans le glossaire avec la cliente (formulation à confirmer juridiquement, non modifiée ici).

---

## 4. Prompts images (Nano Banana, 16:9, 2752 × 1536)

Règles communes (à coller en tête de chaque prompt, ou à garder dans la commande) : photographies = images de référence (`--ref`), ne pas générer de nouveaux visages ; vêtements parisiens du quotidien décrits sans étiquette d'origine ; textes français exacts entre guillemets, rendus lisibles.

Fichiers `--ref` à fournir :
- `/home/agongbonontobiprince/lawyer_project/react-app/public/assets/img/moradeke-badirou-portrait.jpg` (emplacement du portrait de l'avocate : c'est la vraie photo, ne pas la redessiner)
- Pour le prompt 2 : `voie-01-filiation.jpg`, `voie-04-ascendant.jpg`, `voie-06-mariage.jpg` dans le même dossier.

### Prompt 1 — Hero desktop

```
Create a high-fidelity desktop website mockup, 16:9, 2752x1536 pixels, flat UI screenshot, no browser chrome, no device frame. Style: a refined contemporary French civil-registry look. Warm paper background (#F4EFE6) with an extremely faint printed watermark pattern visible across the right two thirds: fine interlaced guilloche rosette lines and tiny uppercase text "CABINET BADIROU · BARREAU DE PARIS · 75017" repeated, only 6 percent darker than the paper, brighter in a soft round area near the center-right as if the sheet were held against a light. No gradients elsewhere, no drop shadows, no rounded corners on blocks, 1px thin dark-ink lines (#16213A) as dividers. One single accent colour: vermilion #C2391F.

Layout zone by zone (12-column grid, 8 percent side margins):
ZONE A, top strip, full width, 44 px tall, paper background, 1px ink line under it. Left text in ink, 16px: "Une décision d'éloignement vient de vous être notifiée ?" Right: a vermilion rectangular button with white text "Appeler le 06 71 42 96 95".
ZONE B, header bar, 80 px tall, 1px ink line under it. Left: the name "Maître Moradéké Badirou" in a high-contrast Didone serif (Bodoni Moda style, 24px) and just below in very small spaced capitals grey-blue (#4A5468) "AVOCATE EN DROIT DES ÉTRANGERS". Center-right: five text links in a humanist sans (Atkinson Hyperlegible style, 17px): "Nationalité", "Séjour", "OQTF", "Honoraires", "Cabinet". Far right: "FR · EN · IT" and an outlined ink button "Diagnostic gratuit".
ZONE C, hero left (columns 1 to 8): a headline in huge Didone serif (Bodoni Moda, 88px, tight leading) on three lines: "Devenez français" in upright roman, then "– ou vérifiez si vous l'êtes déjà." in italic. Below it, a two-sentence paragraph in the humanist sans, 20px, ink colour: "Nationalité française et titres de séjour : Maître Badirou, avocate au Barreau de Paris, vous accompagne personnellement de A à Z. Un entretien d'une heure, une convention écrite avant tout engagement." Below: two buttons side by side, both 56 px tall: a solid vermilion button with white text "Faire le diagnostic gratuit" and a tiny line under it "12 questions, 3 minutes"; and an outlined 2px ink button "Réserver le Bilan nationalité — 150 € TTC". Under the buttons a small vermilion-underlined link: "Vous avez reçu une OQTF ? Appelez le 06 71 42 96 95".
ZONE D, hero right (columns 9 to 12): an empty rectangular 4:5 PLACEHOLDER reserved for the real portrait photograph of the lawyer (a woman lawyer, head-and-shoulders, dark blazer, neutral warm background). This must be filled using the supplied reference image (--ref moradeke-badirou-portrait.jpg): reproduce that photograph faithfully, do not invent a different face. A 1px ink outline frame offset 12 px behind the photo, like a print glued in a ledger. Under it a tiny caption: "Paris 17e".
ZONE E, bottom of the hero, full width above the fold edge: a thin 1px ink line, then three numbered steps in a row, each with a big italic serif numeral and a short sans line: "1  Diagnostic gratuit, 12 questions, 3 minutes", "2  Bilan nationalité d'une heure, 150 € TTC", "3  Convention écrite avant tout engagement".

Mood: calm, precise, trustworthy, warm. Text must be sharp and spelled exactly as quoted, French accents correct. No stock lawyer clichés, no scales of justice, no gavel, no handshake, no French flag, no purple, no neon, no 3D objects.
```

### Prompt 2 — Section clé : « Les 8 voies vers la nationalité »

```
Create a high-fidelity desktop website section mockup, 16:9, 2752x1536 pixels, flat UI, no browser chrome. Same visual system as a civil-registry editorial site: warm paper background (#F4EFE6), ink text (#16213A), grey-blue secondary text (#4A5468), thin 1px ink rules, no shadows, no rounded corners, accent vermilion #C2391F used only for a tiny active marker. Typography: a high-contrast Didone serif (Bodoni Moda style) for titles and numerals, a humanist highly legible sans (Atkinson Hyperlegible style) for text.

Layout zone by zone (12-column grid, 8 percent side margins):
ZONE A, top-left (columns 1 to 6): small label "NATIONALITÉ" in spaced capitals, then a section title in Didone serif 64px: "Les 8 voies vers la nationalité française" and a 20px sans sentence: "Le Code civil prévoit plusieurs chemins. Voyons lequel est le vôtre."
ZONE B, left list (columns 1 to 7), a table of contents like a book, eight rows separated by 1px ink rules, each row 88 px tall: a large italic serif numeral on the left (01 to 08), the route name in 24px sans, a dotted leader line, and a small right-aligned label "Code civil". Rows exactly: "01  Filiation", "02  Possession d'état", "03  Réintégration", "04  Ascendant", "05  Frère ou sœur", "06  Mariage", "07  Enfant adopté", "08  Naturalisation". Row 03 is the active row: its numeral is vermilion, its dotted leader is solid ink, and a small arrow sits at the far right.
ZONE C, right (columns 8 to 12): a tall 4:5 photograph in a thin ink frame, sticky beside the list, showing a real Paris street scene with ordinary adults and children walking by a garden pond in daylight, soft natural light, documentary photography style, no posing. Use the supplied reference images for the photographs (--ref voie-01-filiation.jpg, voie-04-ascendant.jpg, voie-06-mariage.jpg) and keep their look: everyday Paris clothing (wool coats, knit sweaters, scarves, trench coats, sneakers), natural expressions. Under the photo a tiny caption: "Photographie d'illustration, Paris".
ZONE D, bottom (full width, above a 1px rule): a framed note with thin ink border and a small label "RÉFORME 2026": "Niveau B2 de français et examen civique exigés pour les demandes de naturalisation." and to its right an outlined ink button "Faire le diagnostic gratuit".

Mood: editorial, quiet, legible for older readers, high contrast. Text sharp, French accents correct, spelled exactly as quoted. No icons in circles, no three-card row, no gradients, no purple, no gavel, no scales, no flag.
```

### Prompt 3 — Vue mobile : bandeau urgence, OQTF et honoraires (3 écrans sur un même plan)

```
Create a presentation board, 16:9, 2752x1536 pixels, light warm-grey backdrop (#DDD6C8), showing three modern smartphone screens side by side with equal spacing, each screen 360 px wide logical width, flat UI shown as straight-on screenshots with a thin bezel, no hands, no reflections. Visual system: warm paper (#F4EFE6) screens, ink (#16213A) text, vermilion (#C2391F) action buttons with white text, 1px ink rules, no shadows, no rounded blocks (buttons have 2px radius), Didone serif (Bodoni Moda style) for titles and prices, humanist sans (Atkinson Hyperlegible style) for text at 19px equivalent.

SCREEN 1 (left), titled below the phone "1. Accueil, sans défiler". Top: a sticky 52 px strip with a vermilion rectangular full-width-ish button, white text: "Appeler le 06 71 42 96 95", and a small ink text beside it: "OQTF ?". Under it the name "Maître Moradéké Badirou" in serif 22px and small caps "AVOCATE EN DROIT DES ÉTRANGERS". Then the headline in serif 44px: "Devenez français – ou vérifiez si vous l'êtes déjà." (second half italic). Then a vermilion full-width 56 px button "Faire le diagnostic gratuit" with "12 questions, 3 minutes" under it, and an outlined ink full-width button "Réserver le Bilan nationalité — 150 € TTC". A small square portrait placeholder at the bottom right: the real lawyer's portrait to be taken from the supplied reference photo (--ref moradeke-badirou-portrait.jpg), do not invent a face.

SCREEN 2 (center), titled "2. OQTF". Full ink-blue (#16213A) background, paper-coloured text. Title in serif 36px: "Vous avez reçu une OQTF : le délai court déjà." Then three stacked rows separated by thin pale rules, each with a huge serif numeral and a line: "48 H  Placement en rétention", "7 JOURS  Assignation ou détention", "1 MOIS  Cas général". Under them, "Trois réflexes" with three checkbox lines, the first one ticked: "Photographiez l'arrêté complet, recto verso", "Repérez le délai de recours indiqué en bas", "Appelez le cabinet sans attendre". At the bottom a large salmon (#F08A6C) button with ink text "Appeler Maître Badirou".

SCREEN 3 (right), titled "3. Honoraires". Paper background. Title in serif 36px: "Des prix annoncés, par écrit." Then a switch control with two labels, the right one active: "Bilan de 150 € pas encore fait" / "Bilan de 150 € déjà effectué". Under it the huge price in serif 64px: "2 010 €" with small "TTC", then "3 × 670 € sans frais" and a small ink line with a strike: "− 150 € déduits du forfait". Below, two plain lines with rules: "Bilan nationalité, 1 h : 150 € TTC" and "Recours refus ou ajournement : dès 1 800 € TTC". At the bottom in 16 px grey-blue: "Convention écrite préalable. Hors débours et traductions. Aucun résultat n'est garanti."

Mood: calm, clear, big tap targets, high contrast. Text sharp and spelled exactly as quoted with French accents. No people stock photos, no icons in circles, no gradients, no purple, no flag, no scales of justice.
```

---

## Sources

- https://www.awwwards.com/websites/law/
- https://www.awwwards.com/sites/beker-guiramand-associates
- https://www.awwwards.com/sites/kohen-avocats
- https://www.bgslaw.ch/ (cité via la fiche Awwwards)
- https://www.wordstone.com
- https://www.bredinprat.fr/
- https://www.fragomen.com
- https://motivus.law
- https://www.fondationcartier.com
- https://www.pentagram.com
