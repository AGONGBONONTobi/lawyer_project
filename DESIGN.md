# DESIGN.md — Cabinet Maître Moradéké Badirou · Direction « Ciel de Paris » (refonte-v3)

Source de vérité pour l'implémentation. Aucune improvisation dans le code : toute valeur absente d'ici se demande à la direction créative.
Statut : spec proposée, à valider par l'utilisateur avant verrouillage (voir § 16). Remplace entièrement la direction « Passeport d'art » (rejetée après essai réel).

---

## 0. Principe

**Référence unique, choisie par l'utilisateur : boundless.com** (cabinet d'immigration américain). On en reprend le niveau, la douceur et la grammaire, pas la marque : aucun logo, nom, texte, statistique, témoignage ni image de Boundless.

Ce qui est repris, ce qui est adapté :

| Grammaire Boundless | Adaptation Badirou |
|---|---|
| Hero : grande carte arrondie sur photo de ciel, titre serif blanc centré | Hero : carte arrondie sur **ciel de Paris vivant (Three.js)** au-dessus d'une ligne de toits en zinc, titre = signature du cabinet |
| Blanc dominant + bandes pleine largeur : bleu ciel pâle, vert profond à pointillés, jaune | Mêmes rôles de bandes, teintes propres : bleu ciel de Paris, vert profond, jaune soleil. Le motif de pointillés devient un **méandre de la Seine** en courbes de niveau |
| Serif display à approche serrée + sans-serif neutre | Fraunces (display) + Atkinson Hyperlegible Next (texte) |
| 3 cartes photo arrondies, texte posé sur l'image, étiquette cerclée | Nationalité / Titres de séjour / Urgence OQTF |
| Sections split photo / texte alternées | Portrait réel (accompagnement de A à Z), titres de séjour, employeurs |
| Bandes de titre : titre serif + trait + bouton contour | Voies, Honoraires, Contact |
| Rangée de chiffres séparés par des filets verticaux | Délais OQTF 48 h / 7 jours / 1 mois ; trois honoraires. Chiffres = ceux du cabinet, jamais des statistiques |
| FAQ en accordéon sur bleu pâle | Idem, contenu de `passeport/data/faq.js` |
| Footer encre foncée en colonnes | Idem |

Ce qui est **volontairement écarté** de la référence : bandeau de logos « presse / clients », compteur « 100 000+ personnes aidées », témoignages, « money back guarantee », « guaranteed success » (RIN art. 10 : promesse de résultat, publicité comparative, chiffres non vérifiables). Voir § 14.

Ton visuel en une phrase : **clair, calme, aéré ; le ciel est la seule chose qui bouge ; le jaune sert uniquement à l'action.**

---

## 1. Analyse de la référence (captures `design/exploration/references/boundless/`)

Mesures relevées sur les captures desktop 1440 × 900 (px CSS, ± 2) et mobile 390.

**Structure verticale observée** : bandeau d'annonce (bleu pâle, 36 px, rayon 8) → header blanc sticky (≈ 82 px) → hero en carte → 3 cartes photo → bande bleu pâle → split photo/texte → bande vert profond à pointillés → bande de titre bleu pâle (titre + trait + bouton) → split inversé → bande vert pâle → grosse « stat » serif centrée → bande jaune de titre → FAQ → ressources en carrousel de cartes photo → bande jaune → footer encre.

**Ce qui fait sa qualité** (en valeurs) :

1. **Un cadre, pas un plein écran.** Hero et cartes sont inscrits à **20 px** des bords, avec un rayon de **≈ 24 px** (hero) et **≈ 20 px** (cartes). Le blanc autour de la photo est ce qui donne la douceur.
2. **Serif display moyen (graisse ≈ 500), approche très serrée** (≈ − 0,03 à − 0,04 em), interligne ≈ 1,0 à 1,05. Hero ≈ 100 px, titres de section ≈ 56–64 px, titres de cartes ≈ 44 px, lecture « en une seule masse ». Aucun italique décoratif.
3. **Texte courant sans-serif neutre, 18–20 px**, interligne 1,5–1,6, encre vert-noir (≈ `#172421`) et non noir pur. Lignes de 55–65 caractères (colonne ≈ 540 px).
4. **Cartes photo** : 3 colonnes, ≈ 453 × 469 px, gouttière 20 px, texte en bas à gauche posé sur un dégradé sombre, **étiquette en capitales 12–13 px sur pastille translucide de rayon 6**, titre serif blanc, accroche 16–18 px blanche.
5. **Étiquette cerclée sur fond clair** : même capitales, mais contour 1 px encre vert, fond transparent, rayon 4–6, au-dessus des titres de split.
6. **Split** : photo ≈ 684 px de large collée au bord gauche (inset 20 px) avec rayon, texte à partir de la colonne 7, ≈ 540 px de large, beaucoup de blanc autour. Inversé en seconde occurrence (photo à droite, 658 px).
7. **Bande de titre** : bande pleine largeur (bleu pâle ou jaune), padding vertical ≈ 130 px, titre serif 64 px à gauche, **trait fin 1 px encre qui remplit l'espace restant**, bouton contour à droite. Un seul geste, très reconnaissable.
8. **Palette réduite à cinq rôles** : blanc, bleu ciel pâle (`≈ #E3EFF9`), vert profond (`≈ #11413C`) avec pointillés topographiques clairs à faible opacité, jaune CTA chaud (`≈ #FBB52B`), encre vert-noir. Les photos apportent la couleur.
9. **Boutons** : rectangle à coins doux (rayon ≈ 8), hauteur 52 px, texte 18 px graisse 600 ; jaune plein (principal) / contour fin (secondaire). Pas de pilule, pas d'ombre, pas de dégradé.
10. **FAQ** : conteneur 1040 px, rayon 20, fond bleu pâle, lignes ≈ 86 px séparées par un filet, icône « + » à droite, question 20 px.
11. **Aucune ombre portée** nulle part. Séparation par aplats de couleur et filets.
12. **Rythme** : alternance régulière blanc / bande colorée ; jamais deux bandes colorées de même teinte côte à côte ; sections ≈ 100–130 px de padding vertical en desktop.
13. **Header** : wordmark en capitales espacées à gauche, 4 menus déroulants, bouton recherche carré, « Log in » contour, CTA jaune. Fond blanc, hauteur ≈ 80 px. Mobile : wordmark + burger.

---

## 2. Tokens

Tous les tokens sont définis sous `.ciel` (racine de `CielHome`) dans `react-app/src/ciel/ciel.css`, **sans importer** `direction.css`, `maison-editorial.css` ni `imk-refonte.css` pour cette page. `tokens.css` global reste chargé mais n'est pas utilisé par `ciel/`.

### 2.1 Couleurs

| Token | Hex | Rôle |
|---|---|---|
| `--c-blanc` | `#FFFFFF` | Fond de page, cartes claires, texte sur fond sombre |
| `--c-encre` | `#0F1F1B` | Texte principal, bordures fortes, footer, texte sur jaune |
| `--c-encre-2` | `#3A4A45` | Texte secondaire (légendes, mentions) |
| `--c-trait` | `#6B7B76` | Contour de champs de formulaire et de bouton contour (3:1 requis) |
| `--c-filet` | `rgba(15,31,27,0.16)` | Filets décoratifs, séparateurs d'accordéon (non porteur d'information) |
| `--c-ciel-pale` | `#E4EFFA` | Bandes de titre, bloc FAQ, bandeau d'annonce, fond des champs |
| `--c-ciel` | `#BFD8F0` | Pastille de flèche active, états sélectionnés sur bleu pâle |
| `--c-menthe` | `#E8F1E6` | Bande de titre Honoraires |
| `--c-vert` | `#0F3F3A` | Bande OQTF (vert profond) |
| `--c-vert-texte` | `#C9DDD6` | Texte secondaire sur vert profond |
| `--c-jaune` | `#FFBE2E` | CTA principal, bande jaune de contact |
| `--c-jaune-hover` | `#F5A800` | Survol / appui du CTA |
| `--c-ciel-h1` | `#3E6DA8` | Shader : haut du ciel |
| `--c-ciel-h2` | `#5F8CC4` | Shader : milieu |
| `--c-ciel-h3` | `#A9C6E6` | Shader : horizon (valeur la plus claire autorisée) |
| `--c-nuage` | `#F4F8FD` | Shader : nuages |
| `--c-soleil` | `#F6E9D8` | Shader : halo diffus en haut à gauche |
| `--c-voile` | `rgba(8,18,16,0.78)` | Voile sombre sous le texte des cartes photo (plancher d'opacité, voir § 4.1) |
| `--c-focus-clair` | `#0F1F1B` | Anneau de focus sur fond clair |
| `--c-focus-sombre` | `#FFFFFF` | Anneau de focus sur photo, ciel, vert, encre |

Le rouge n'est pas dans la palette : l'urgence OQTF est portée par le vert profond, la typographie et le téléphone, pas par un rouge alarmiste (public déjà anxieux).

### 2.2 Contrastes calculés (WCAG 2.2, luminance relative, arrondis à 0,1)

| Paire | Ratio | Niveau |
|---|---|---|
| Encre `#0F1F1B` / blanc | 17,0 : 1 | AAA |
| Encre / bleu pâle `#E4EFFA` | 14,6 : 1 | AAA |
| Encre / menthe `#E8F1E6` | 14,7 : 1 | AAA |
| Encre / jaune `#FFBE2E` | 10,3 : 1 | AAA |
| Encre / jaune hover `#F5A800` | 8,8 : 1 | AAA |
| Encre-2 `#3A4A45` / blanc | 9,3 : 1 | AAA |
| Encre-2 / bleu pâle | 8,0 : 1 | AAA |
| Blanc / vert `#0F3F3A` | 11,7 : 1 | AAA |
| Vert-texte `#C9DDD6` / vert | 8,3 : 1 | AAA |
| Jaune / vert (bouton jaune sur bande verte, anneau de focus) | 7,1 : 1 | AAA |
| Footer : `#B7C7C1` / encre | 9,7 : 1 | AAA |
| Contour `--c-trait` `#6B7B76` / blanc (non-texte, WCAG 1.4.11) | 4,4 : 1 | ≥ 3 : 1 |
| Blanc / ciel `#5F8CC4` (titre hero ≥ 40 px gras = « grand texte ») | 3,5 : 1 | AA grand texte, voir règle ci-dessous |
| Blanc / ciel le plus clair `#A9C6E6` sous voile hero 0,55 | 5,3 : 1 | AA |
| Blanc / pastille d'étiquette hero `rgba(15,31,27,0.55)` sur ciel `#A9C6E6` | 5,7 : 1 | AA |
| Blanc / photo la plus claire (255) sous voile carte 0,72 | 8,7 : 1 | AAA |
| Blanc / étiquette `rgba(8,18,16,0.6)` sur photo la plus claire | 5,3 : 1 | AA |

**Règles dérivées**
- Le titre hero (≥ 40 px) et le sous-titre (20 px) reposent sur un **voile dégradé** (`linear-gradient(to top, rgba(12,38,72,0.55) 0%, rgba(12,38,72,0.55) 45%, rgba(12,38,72,0) 80%)`) et le shader est **plafonné** : luminance du ciel dans la zone texte ≤ celle de `--c-ciel-h3` après voile. Le sous-titre, les boutons et le téléphone sont dans la zone à voile plein (≥ 5 : 1).
- Jamais de texte courant blanc sur fond jaune ; jamais de texte jaune sur blanc.
- Jamais d'information portée par la couleur seule (état du toggle = libellé + position).
- Vérification obligatoire en recette : mesurer les ratios réels sur captures aux trois largeurs et avec le nuage le plus clair du shader.

### 2.3 Typographie

| Rôle | Police | Pourquoi |
|---|---|---|
| Display (titres, prix, chiffres de délais) | **Fraunces** variable (`@fontsource-variable/fraunces`, variante exposant l'axe `opsz` : `opsz.css` ou `full.css`, à vérifier dans `node_modules`), `opsz` 144, `SOFT` 0, `WONK` 0, graisse 500 | Contraste moyen-élevé et approche serrée tenable en gros corps, empattements francs qui lisent « maison de droit » sans être Bodoni ; support complet du français (É, œ, «, »). Si l'axe `opsz` n'est pas disponible dans le paquet : repli **Newsreader** variable, même réglage |
| Texte, UI, boutons | **Atkinson Hyperlegible Next** variable (`@fontsource-variable/atkinson-hyperlegible-next`, **déjà installé**) | Conçue pour la lisibilité (lettres non ambiguës : I/l/1, O/0), adaptée à un public âgé ou peu à l'aise en français. Remplace Inter demandé comme référence : même rôle neutre, meilleure différenciation des glyphes, aucune dépendance à ajouter |
| Chiffres (prix, délais) | Fraunces, `font-variant-numeric: lining-nums tabular-nums` | Colonnes de prix alignées |

Repli système : `Fraunces, "Iowan Old Style", Georgia, serif` ; `"Atkinson Hyperlegible Next", system-ui, sans-serif`. `font-display: swap`, précharge du sous-ensemble latin de Fraunces, métriques du repli ajustées (`size-adjust`) pour éviter le saut de mise en page. Interdit : Inter/Roboto seuls sans personnalité, trois familles ou plus.

**Échelle** (desktop ≥ 1280 / mobile 390) — le corps ne descend **jamais sous 18 px** ; l'UI secondaire jamais sous 14 px.

| Token | Desktop | Mobile | Chasse / interligne | Spécificités |
|---|---|---|---|---|
| `h1` (hero) | `clamp(40px, 3.2vw + 28px, 76px)` → 74 px à 1440 | 40 px | 1,02 · tracking −0,035 em | Fraunces 500, `text-wrap: balance`, une seule fois par page |
| `h2` (sections) | `clamp(34px, 2.6vw + 24px, 60px)` → 60 px | 34 px | 1,05 · −0,03 em | Fraunces 500 |
| `h3` (titre de carte) | `clamp(28px, 1.6vw + 18px, 40px)` | 28 px | 1,08 · −0,02 em | Fraunces 500 |
| `h4` (rubriques de liste) | 22 px | 22 px | 1,25 · 0 | Atkinson 700 |
| `chiffre-xl` (délais OQTF, prix forfait) | `clamp(72px, 6vw + 24px, 120px)` | 80 px | 0,95 · −0,03 em | Fraunces 500 tabulaire |
| `lead` | 20 px | 18 px | 1,6 | Atkinson 400, largeur max 38 rem |
| `corps` | 18 px | 18 px | 1,65 | Atkinson 400, largeur max 36 rem (≈ 60 caractères) |
| `ui` (boutons, menu) | 18 px | 18 px | 1,2 | Atkinson 600 |
| `etiquette` | 14 px | 14 px | 1,2 · +0,08 em | Atkinson 600, capitales |
| `mention` (RIN, légendes) | 16 px | 16 px | 1,55 | Atkinson 400, `--c-encre-2` |

Orthographe typographique : espace insécable avant `: ; ? ! » €` et après `«` ; tiret demi-cadratin « – » dans la signature ; « 2 160 € » avec espace insécable fine entre milliers (`&#8239;`) ; apostrophe typographique `’`.

### 2.4 Rayons

| Token | Valeur | Emploi |
|---|---|---|
| `--r-bouton` | 8 px | Boutons, champs, bandeau d'annonce |
| `--r-etiquette` | 6 px | Étiquettes |
| `--r-carte` | 20 px | Cartes photo, bloc FAQ, cartes Calendly / formulaire, photos de split |
| `--r-hero` | 24 px | Carte hero, portrait |
| `--r-rond` | 999 px | Pastilles de flèche, interrupteur |
| Bandes pleine largeur | 0 | Bleu pâle, menthe, vert, jaune, footer |

Anti-slop : pas de coins arrondis sur tout — les bandes pleine largeur, le header et le footer sont à angle droit.

### 2.5 Espacements et grille

Échelle (px) : 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64 · 96 · 128. Variables `--s-1…--s-10`.

| Mesure | Mobile 390 | Tablette 768 | Desktop 1440 |
|---|---|---|---|
| Inset des « cadres » (hero, cartes, photos de split) | 16 px | 20 px | 20 px |
| Padding horizontal du contenu (texte) | 20 px | 40 px | 40 px dans un conteneur `max-width: 1200px` centré |
| Padding vertical de section | 64 px | 80 px | 112 px |
| Padding vertical de bande de titre | 56 px | 72 px | 112 px |
| Gouttière de cartes | 16 px | 20 px | 20 px |
| Grille | 4 col, gouttière 16 | 8 col, gouttière 20 | 12 col, gouttière 20 |
| Hauteur header (sticky) | 68 px | 76 px | 80 px |
| Hauteur de cible tactile minimale | 48 px | 48 px | 44 px |

Breakpoints (Tailwind 4 par défaut) : `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. Conception **mobile 390 d'abord**, vérifications à 390, 768, 1440 (et 360, 1024, 1920 en recette).

Pas d'ombre portée (`box-shadow: none` sauf anneau de focus). Filets 1 px `--c-filet`.

### 2.6 Motif de bande verte (« méandre »)

`react-app/public/assets/img/motif-meandre.svg` (à créer par le designer graphique, tuile sans couture 640 × 420) : 7 à 9 courbes de niveau ondulées évoquant la boucle de la Seine, tracées en pointillés ronds (`stroke-linecap: round`, `stroke-dasharray: 1 11`, épaisseur 2,5 px), couleur `#C9DDD6` à **opacité ≤ 0,22**, fond transparent. Posé en `background-image` sur `--c-vert`, `background-size: 640px`, décoratif (`aria-hidden`). Le motif ne passe jamais sous un bloc de texte à moins de 0,22 d'opacité (contrastes § 2.2 inchangés).

---

## 3. Architecture

Nouveau dossier `react-app/src/ciel/` (page blanche : aucun import de `passeport/components`, `passeport/hero`, `passeport/lib`, ni des CSS précédents).

```
react-app/src/ciel/
  CielHome.jsx                 racine <div className="ciel">, <MotionConfig reducedMotion="user">, ordre des sections
  ciel.css                     tokens § 2, reset local, focus, utilitaires, motifs (importé par CielHome uniquement)
  lib/
    useSkyEligibility.js       décide animation ou image fixe (§ 7.3)
    photos.js                  mapping photo → carte (§ 8.2) ; réutilise VOIES_PHOTOS
    nav.js                     liens du menu et ancres
  components/
    AnnouncementBar.jsx        bandeau « Diagnostic gratuit »
    SiteHeader.jsx             header sticky + MobileMenu (Radix Dialog)
    MobileActionBar.jsx        barre d'actions fixe, mobile seulement
    Button.jsx                 variantes : jaune, contour, blanc-sur-photo, contour-clair
    Tag.jsx                    étiquette : pleine translucide (sur photo) / cerclée (sur clair)
    PhotoCard.jsx              carte photo arrondie, texte posé sur image
    TitleBand.jsx              bande de titre : titre + trait + bouton
    Split.jsx                  grille photo/texte, prop `reverse`
    DelaysRow.jsx              rangée de chiffres séparés par filets verticaux
    StepsList.jsx              liste numérotée A à Z
    PriceToggle.jsx            interrupteur Radix Switch + recalcul
    PriceFigure.jsx            chiffre serif animé
    FaqAccordion.jsx           Radix Accordion stylé
    ContactCalendly.jsx        enveloppe de CalendlyEmbed
    ContactForm.jsx            formulaire EmailJS
    SiteFooter.jsx
  hero/
    Hero.jsx                   carte hero, contenu, bascule animé / fixe
    SkyCanvas.jsx              cycle de vie Three (import dynamique)
    sky.js                     création de la scène (reçoit le module three)
    sky.glsl.js                chaînes GLSL vertex / fragment
  sections/
    SectionCards.jsx           3 cartes photo
    SectionAtoZ.jsx            split portrait
    SectionVoies.jsx           8 voies
    SectionSejour.jsx          titres de séjour
    SectionOqtf.jsx            bande vert profond
    SectionEmployeurs.jsx
    SectionHonoraires.jsx
    SectionFaq.jsx
    SectionContact.jsx
```

**Réutilisé tel quel** : `passeport/data/{voies,sejour,oqtf,honoraires,faq}.js` (contenus validés, ne pas les copier, ne pas les modifier ; `VOIES_PHOTOS`, `SEJOUR_SITUATIONS`, `EMPLOYEURS`, `OQTF_*`, `FORFAIT`, `FRANCISATION`, `BILAN`, `RECOURS`, `MENTIONS_RIN`, `FAQ_ITEMS`), `lib/nationalite.js` (`VOIES` : titres, articles du Code civil, `short` ; `ETAPES`), `lib/emailjs.js` (`envoyerAvecEmailJS({ nom, email, telephone, sujet, message })`), `components/CalendlyEmbed.jsx` (aucune modification de la logique ; si ses classes CSS entrent en conflit, l'envelopper dans `.ciel-calendly` et surcharger localement), `components/PageMeta.jsx`.

**Seul changement hors `ciel/`** : `pages/Home.jsx` remplace `<PasseportHome />` par `<CielHome />` ; `PageMeta` (titre et description SEO) **inchangé**. Le dossier `passeport/` n'est supprimé qu'après validation finale (pas avant).

**Ne change pas** : routes `/nationalite`, `/diagnostic`, `/mentions-legales`, `/confidentialite`, `/admin/*` (dont `/admin/domaines`), leurs composants, Supabase, EmailJS, Calendly, sitemap, SEO.

**Dépendances** : ajouter `@fontsource-variable/fraunces` uniquement. `three`, `motion`, `@radix-ui/react-accordion`, `lucide-react` existent. Ajouter `@radix-ui/react-switch` et `@radix-ui/react-dialog` seulement s'ils ne sont pas déjà présents. `gsap` non utilisé dans `ciel/`.

---

## 4. Boutons, étiquettes, états (composants atomiques)

| Composant | Spécification |
|---|---|
| **Bouton jaune** (principal) | Hauteur 52 px (min), padding 0 28 px, fond `--c-jaune`, texte `--c-encre` `ui`, rayon 8. Hover `--c-jaune-hover`, 150 ms ease-out. Actif : `scale(0.98)`, 80 ms. Focus : § 11. Une seule action jaune visible par écran sauf hero (voir § 7). |
| **Bouton contour** (secondaire sur clair) | Même gabarit, fond transparent, bordure 1,5 px `--c-trait`, texte encre. Hover : fond `--c-ciel-pale`. |
| **Bouton blanc** (secondaire sur ciel/photo) | Fond blanc, texte encre, aucune bordure. Hover : fond `--c-ciel-pale`. |
| **Bouton contour clair** (sur vert) | Bordure 1,5 px blanc, texte blanc. Hover : fond `rgba(255,255,255,0.12)`. |
| **Libellés** | Verbe à l'infinitif + objet concret : « Faire le diagnostic gratuit », « Réserver le Bilan nationalité · 150 € TTC », « Appeler le cabinet ». Pas de « En savoir plus » nu. |
| **Étiquette sur photo** | Capitales 14 px, texte blanc, fond `rgba(8,18,16,0.6)`, rayon 6, padding 6 × 10. |
| **Étiquette cerclée sur clair** | Même typographie, texte encre, bordure 1 px encre, fond transparent, rayon 6. |
| **Lien dans le texte** | Encre, soulignement 2 px `text-underline-offset: 0.25em`, survol : épaisseur 3 px. Jamais couleur seule. |
| **Pastille-flèche** (cartes) | Disque 44 px `--c-ciel-pale`, flèche encre 20 px ; sur survol de la carte : fond `--c-ciel`, flèche translatée de 4 px. |
| **Champs de formulaire** | Hauteur 52 px, fond blanc, bordure 1,5 px `--c-trait`, rayon 8, étiquette **visible** au-dessus (jamais seulement un placeholder), message d'erreur en texte encre précédé de « Erreur : », bordure 2 px encre en erreur. |

Tous les éléments interactifs : cible ≥ 48 px de haut en mobile, ≥ 44 px en desktop.

### 4.1 Carte photo (`PhotoCard`, base des sections 8.2 et voies)

- Conteneur `position: relative; border-radius: 20px; overflow: hidden; isolation: isolate`, `<img>` en `object-fit: cover`, `alt=""` (le texte de la carte porte le sens), `loading="lazy"` (sauf si dans le premier écran).
- Voile : `linear-gradient(to top, rgba(8,18,16,0.84) 0%, rgba(8,18,16,0.72) 50%, rgba(8,18,16,0) 88%)`. Le plancher 0,72 sous le texte garantit ≥ 8,7 : 1 même sur la photo la plus claire.
- Contenu en bas à gauche, padding 32 px (24 px mobile) : étiquette, titre `h3` blanc, accroche `corps` blanche (18 px).
- Lien : la carte entière est un `<a>` (zone cliquable = carte) avec nom accessible = titre ; pastille-flèche en haut à droite.
- Hover (pointeur fin) : image `scale(1.04)` en 600 ms `cubic-bezier(.22,1,.36,1)` ; reduced-motion : aucune échelle.

---

## 5. En-tête de page

### 5.1 Bandeau d'annonce (`AnnouncementBar`)
Hauteur 40 px (mobile : 48 px, texte sur 2 lignes si besoin), fond `--c-ciel-pale`, rayon 8, inset 20 px haut et côtés (16 px mobile), non sticky (disparaît au défilement), **non fermable** (pas d'état à mémoriser). Texte `ui` centré : « Diagnostic gratuit : 12 questions, 3 minutes » + flèche, lien vers `/diagnostic`, soulignement au survol.

### 5.2 Header (`SiteHeader`)
- Sticky, fond blanc, bordure basse 1 px `--c-filet` visible seulement après 8 px de défilement (fondu 200 ms).
- Gauche : **wordmark en texte**, deux lignes : « MORADÉKÉ BADIROU » (Atkinson 700, capitales, tracking +0,16 em, 17 px) ; dessous « Avocate en droit des étrangers » (16 px, `--c-encre-2`). Pas de logo image tant qu'un logo n'est pas validé. Lien vers `/`.
- Desktop ≥ 1024 : liens `ui` 17 px graisse 500 : **Nationalité · Titres de séjour · Urgence OQTF · Honoraires · Employeurs · FAQ** (ancres de la page, pas de menus déroulants : peu d'éléments, public peu à l'aise avec les menus survolés). Droite : bouton contour « Prendre rendez-vous » (ancre `#contact`) et bouton jaune « Faire le diagnostic gratuit » (`/diagnostic`).
- < 1024 : wordmark + bouton « Menu » (texte + icône, 48 px) qui ouvre `MobileMenu`.
- `MobileMenu` : Radix Dialog plein écran blanc, focus piégé, Échap ferme, focus rendu au bouton. Liens en `h3`-like 32 px Fraunces, pleine largeur, séparés par filets ; en bas : bouton jaune diagnostic, bouton contour « Appeler le 06 71 42 96 95 ». Entrée : opacité 0→1 et `translateY(12px)→0`, 240 ms ease-out.
- Lien d'évitement « Aller au contenu » en premier élément focusable.

### 5.3 Barre d'actions mobile (`MobileActionBar`)
Visible < 768 px, fixe en bas, hauteur 64 px + `env(safe-area-inset-bottom)`, fond blanc, filet haut. Deux boutons : jaune « Diagnostic gratuit » (flex 1) et contour « Appeler » (`tel:`). Apparaît après sortie du hero (IntersectionObserver), fondu 200 ms. `main` reçoit `padding-bottom: 64px` en mobile. Raison : public âgé, le téléphone et le diagnostic doivent rester à portée de pouce.

---

## 6. Hero « Ciel de Paris »

### 6.1 Composition
- **Carte** inscrite à 20 px (16 px mobile) sous le header, rayon 24, `overflow: hidden`, `position: relative`.
- Hauteur : mobile 390 → `min-height: 640px` (et ≤ 90 svh) ; tablette 768 → 720 px ; desktop 1440 → `min(88svh, 780px)`.
- **Pile de couches** (de bas en haut) :
  1. Image fixe `hero-ciel-toits-2k` (ciel + toits, voir 6.2) : toujours présente, c'est le LCP.
  2. `<canvas>` Three.js (ciel animé), `position: absolute; inset: 0`, opacité 0 puis 1 après le premier cadre rendu.
  3. Silhouette de toits `hero-toits-alpha.webp` (PNG/WebP alpha), alignée en bas, par-dessus le canvas ; 28 % de la hauteur de la carte en desktop, 22 % en mobile.
  4. Voile § 2.2 (dégradé bas → haut).
  5. Contenu.
- **Contenu** centré (desktop), `max-width: 1040px`, aligné vers le bas de la carte (padding bas 56 px) :
  1. Étiquette « MAÎTRE MORADÉKÉ BADIROU » (pastille `rgba(15,31,27,0.55)`, blanc, 14 px) — le nom est au-dessus ;
  2. ligne « Avocate en droit des étrangers » (16 px, blanc, sous l'étiquette) — en petit ;
  3. **H1** : « Devenez français – ou vérifiez si vous l’êtes déjà. » (insécable avant le tiret ; `text-wrap: balance`) ;
  4. sous-titre `lead` blanc, 20 px : « Nationalité française, titres de séjour, OQTF : Maître Badirou vous accompagne de A à Z, du premier diagnostic jusqu’à la décision. » ;
  5. deux actions côte à côte (empilées pleine largeur sous 640 px) : **jaune « Faire le diagnostic gratuit »** (`/diagnostic`) et **blanc « Réserver le Bilan nationalité · 150 € TTC »** (ancre `#honoraires`) ;
  6. ligne de 16 px blanche sous les actions : « 12 questions · 3 minutes · sans engagement » ;
  7. **téléphone d'urgence** : pastille blanche à 92 % d'opacité, texte encre 18 px : « Vous avez reçu une OQTF ? Appelez le 06 71 42 96 95 », `tel:+33671429695`, ancre complémentaire « Que faire ? » vers `#oqtf`. En desktop elle est ancrée en bas de la carte, centrée ; en mobile, pleine largeur sous les boutons.
- Hiérarchie : nom (petit) → H1 → sous-titre → deux portes → urgence. Le jaune est le seul élément saturé de l'écran.

### 6.2 Assets du hero
- **Plan A (recommandé, à valider § 16)** : une photographie générée par `image-generator` (`agy-image`), **sans personne ni texte** : « toits en zinc gris-bleu de Paris, lucarnes haussmanniennes, cheminées en terre cuite, ciel bleu pâle avec nuages doux, lumière de fin de matinée, 16:9, plan frontal légèrement plongeant ; le ciel occupe 65 % supérieur de l'image, uniforme et clair pour pouvoir être détouré ». Dérivés à produire : `hero-ciel-toits-2k.jpg` + WebP 1600 / 2400 (image fixe complète), `hero-ciel-toits-m.webp` (recadrage portrait 900 × 1200, mobile), `hero-toits-alpha.webp` (silhouette détourée du ciel, canal alpha).
- **Plan B (utilisable sans nouvelle image)** : ciel Three.js seul (comme la référence, qui n'a que des nuages), sans silhouette ; l'image fixe de repli est alors un dégradé CSS identique à `--c-ciel-h1 → h2 → h3` plus `public/assets/img/hero-jardin-luxembourg-2k.jpg` en `object-position: 78% 20%` limité à la bande basse (coupole du Panthéon + toits haussmanniens réels) — rendu acceptable mais moins propre.
- Aucune photo existante n'est un ciel de toits utilisable telle quelle : `hero-paris.jpg` (statue, ciel d'orage), `hero-chateau.jpg` (château de Chambord, hors Paris), `u10-facade-balcons.jpg` (format portrait, façade) ont été examinées et écartées pour le hero.

### 6.3 Spécification Three.js (ciel)

**Chargement** : `SkyCanvas` ne s'exécute que si `useSkyEligibility()` est vrai ; `const THREE = await import("three")` dans un `useEffect`, avec drapeau `cancelled` (StrictMode : double montage sans fuite). Aucun autre import de `three` dans le projet. Le chunk est mis à la charge après `requestIdleCallback` (repli `setTimeout 1200 ms`) pour ne pas pénaliser le LCP.

**Rendu**
- `WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "low-power" })`, `setPixelRatio(Math.min(window.devicePixelRatio, 1.5))` ; facteur d'échelle interne 0,7 si `largeur × hauteur × dpr² > 2,5 M px`.
- Scène : `OrthographicCamera(-1, 1, 1, -1, 0, 1)`, `PlaneGeometry(2, 2)`, `ShaderMaterial` (un seul passage plein cadre), aucun autre objet.
- **Uniforms** : `uTime`, `uRes`, `uPointer` (vec2, lissé `lerp 0,05`, amplitude ±0,02), `uScroll` (0–1 sur la hauteur du hero), `uTop/uMid/uLow` (= `--c-ciel-h1/h2/h3`), `uCloud`, `uSun`, `uCover` (0,46), `uSoft` (0,18).
- **Fragment** : dégradé vertical `uTop → uMid → uLow` (haut → horizon, l'horizon étant la ligne des toits) ; nuages par bruit fractal (5 octaves de bruit de valeur) sur deux couches (cumulus bas, cirrus étirés ×2,5 en x), seuil `smoothstep(uCover − uSoft, uCover + uSoft, n)` ; ombrage doux par échantillon décalé vers la source de lumière en haut à gauche ; halo diffus `uSun` (rayon 0,35, opacité 0,25) ; **atténuation 50 % de l'opacité des nuages dans l'ellipse du texte** (centre (0,5 ; 0,45), rayons (0,42 ; 0,28)) et couleur finale limitée à `uLow` en luminance ; micro-bruit de dithering ±1/255 contre le banding.
- **Mouvement** : dérive du vent `0,012 u/s` en x ; respiration de la couverture `uCover ± 0,02` sur 40 s ; parallaxe curseur `uPointer` ; parallaxe de défilement `uScroll × 0,06`. Pas de rotation, pas de flash, pas d'éclair. Vitesse maximale lisible : un nuage traverse la largeur en ≈ 80 s.
- **Cadence** : accumulation de delta, rendu plafonné à **30 images/s**.

**Garde-fous (tous obligatoires)**
1. `import("three")` dynamique uniquement ; pas de surcouche (`@react-three/fiber` interdit).
2. `dpr ≤ 1,5`.
3. **Pause** : `IntersectionObserver` (seuil 0,05) sur la carte hero et `document.visibilitychange` ; `cancelAnimationFrame` hors écran / onglet caché ; reprise sans saut (delta réinitialisé).
4. `ResizeObserver` pour le redimensionnement (pas d'écouteur `resize` global).
5. `webglcontextlost` : `preventDefault()`, retour immédiat à l'image fixe (canvas opacité 0) ; `webglcontextrestored` : réinitialisation.
6. Démontage : `geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, `renderer.forceContextLoss()`, retrait de tous les écouteurs.
7. Toute erreur (import, compilation du shader, contexte) est interceptée : image fixe affichée, **aucun message en console**.
8. Le canvas est `aria-hidden="true"`, `role="presentation"`, hors ordre de tabulation.

**Éligibilité (`useSkyEligibility`)** : animé si et seulement si largeur ≥ 768 px, `prefers-reduced-motion: no-preference`, `navigator.connection?.saveData` faux, WebGL2 disponible (test sur un canvas jetable), import réussi. **Sinon : image fixe** (`hero-ciel-toits-2k` ou `-m`), sans canvas ni chargement de `three`. Les trois cas de repli (mobile, reduced-motion, échec) donnent le **même rendu visuel** : l'identité est préservée.

**Timeline d'entrée du hero**

| Élément | Déclencheur | Durée | Délai | Easing | Mouvement | Repli reduced-motion |
|---|---|---|---|---|---|---|
| Image fixe | Immédiat | — | 0 | — | aucun | identique |
| Canvas | Premier cadre rendu | 800 ms | 0 | ease-out | opacité 0→1 | pas de canvas |
| Étiquette, ligne « Avocate… » | Montage + polices prêtes (ou 800 ms max) | 500 ms | 0 | `cubic-bezier(.22,1,.36,1)` | opacité 0→1, `translateY(12px)→0` | affichés d'emblée |
| H1 (par ligne via `text-wrap`, un seul bloc) | idem | 700 ms | 100 ms | idem | opacité, `translateY(16px)` | idem |
| Sous-titre | idem | 600 ms | 200 ms | idem | idem | idem |
| Actions | idem | 600 ms | 300 ms | idem | idem | idem |
| Téléphone OQTF | idem | 600 ms | 400 ms | idem | idem | idem |

Aucun flou animé, aucun effet de lettre par lettre.

---

## 7. Sections, dans l'ordre

Ordre de la page : bandeau → header → hero → cartes → A à Z → voies → titres de séjour → OQTF → employeurs → honoraires → FAQ → contact → footer. Ancres : `#nationalite` (cartes), `#accompagnement`, `#voies`, `#sejour`, `#oqtf`, `#employeurs`, `#honoraires`, `#faq`, `#contact`. `scroll-margin-top: 96px`. Un `<h2>` par section ; un seul `<h1>`.

Rythme des fonds : blanc (hero, cartes) → blanc (A à Z) → **bleu pâle** (titre Voies) + blanc → blanc (séjour) → **vert profond** (OQTF) → blanc (employeurs) → **menthe** (titre Honoraires) + blanc → blanc + bloc bleu pâle (FAQ) → **jaune** (titre Contact) + blanc → **encre** (footer). Deux bandes colorées de même teinte ne se touchent jamais.

### 7.1 Les trois cartes (`SectionCards`, `id="nationalite"`)
Immédiatement sous le hero, padding vertical haut 20 px (la carte hero et ces cartes sont dans le même cadre à 20 px), bas 96 px.

| | Étiquette | Titre `h3` | Accroche | Photo | Lien |
|---|---|---|---|---|---|
| 1 | NATIONALITÉ | Huit voies vers la nationalité | Filiation, mariage, naturalisation, réintégration : le cabinet vérifie laquelle correspond à votre histoire. | `honoraires-parc-paris-2k.jpg` (famille au bassin du Luxembourg, coupole du Panthéon), `object-position: 28% 60%` | `#voies` |
| 2 | TITRES DE SÉJOUR | Renouveler, changer de statut | Renouvellement sur l’ANEF, vie privée et familiale, salarié, carte de résident : le cabinet prépare et suit votre dossier. | `p05-porte-verte-paris.jpg` (porte verte, n° 12, hublot éclairé), `object-position: 50% 45%` | `#sejour` |
| 3 | URGENCE OQTF | Un délai court, un recours | 48 heures, 7 jours ou 1 mois selon votre situation. Photographiez l’arrêté et appelez le cabinet. | `oqtf-paris-crepuscule-2k.jpg` (café parisien au crépuscule, sans personne), `object-position: 38% 50%` | `#oqtf` |

Photos choisies après examen : aucune ne montre une personne en gros plan pouvant passer pour l'avocate (`chapitre-sejour-cafe-2k.jpg` et `employeurs-rh-paris-2k.jpg`, qui montrent des personnes plus visibles, sont réservées aux voies et aux employeurs).
Gabarits : desktop ≥ 1024 → 3 colonnes égales, ratio ≈ 453 × 469 (≈ 0,97) ; 768–1023 → 1 colonne, ratio 16/10, min-height 380 ; mobile 390 → 1 colonne, ratio 4/5, min-height 440. Gouttière 20 px (16 mobile).

### 7.2 Accompagnement de A à Z (`SectionAtoZ`, `id="accompagnement"`) — split avec le vrai portrait
- Desktop : grille 12 col ; **portrait** `/assets/img/moradeke-badirou-portrait.jpg` (900 × 1200, 3:4) colonnes 1–5 (≈ 560 × 747), rayon 24, bord gauche à 20 px ; texte colonnes 7–12 (≈ 540 px), centré verticalement. Tablette : portrait pleine largeur max 480 px au-dessus du texte. Mobile : portrait pleine largeur (350 px), ratio 4/5, `object-position: 50% 30%`.
- Légende sous le portrait (16 px, `--c-encre-2`) : « Maître Moradéké Badirou · Avocate au Barreau de Paris · Français, English, Italiano » (`lang` posés sur chaque langue). Pas de retouche du portrait, pas de recadrage qui coupe le visage ; `alt` : « Maître Moradéké Badirou, avocate au Barreau de Paris ».
- Texte : étiquette cerclée « ACCOMPAGNEMENT PERSONNEL » ; `h2` « De A à Z, avec Maître Badirou » ; `lead` : « Vous parlez directement à l’avocate qui suit votre dossier, du premier échange à la décision. Cabinet à Paris 17e ou visioconférence. » ;
- `StepsList` : les 5 étapes de `ETAPES` (nom en `h4`, phrase en `corps`), numérotées « 01 »–« 05 » en Fraunces 28 px, séparées par filets, sans icône ; numéro à gauche (colonne 56 px).
- Actions : jaune « Faire le diagnostic gratuit » + contour « Réserver le Bilan nationalité · 150 € TTC » (`#honoraires`).

### 7.3 Les huit voies (`SectionVoies`, `id="voies"`)
- **Bande de titre** (`TitleBand`, fond `--c-ciel-pale`) : `h2` « Huit voies vers la nationalité » à gauche, trait 1 px encre (flex 1, hauteur 1 px, aligné au centre de la ligne de titre), bouton contour « Faire le diagnostic gratuit » à droite. Mobile : titre, puis bouton pleine largeur ; trait masqué.
- Sous la bande, `lead` (largeur 38 rem) : « Selon votre histoire, plusieurs voies existent. Les conditions varient : le cabinet les vérifie avec vous. » + mention (`mention`) : « Depuis le 1er janvier 2026 : niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales). » (texte repris de `faq.js`, pas de modification).
- **Grille de 8 `PhotoCard`** : ≥ 1280 → 4 colonnes × 2, ratio 4/5 (≈ 335 × 420) ; 768–1279 → 2 colonnes, ratio 4/5 ; mobile < 768 → 1 colonne, ratio 4/3, min-height 300.
- Étiquette de carte = **article du Code civil** (`VOIES[i].article`, ex. « Art. 18 C. civ. »), titre = `VOIES[i].title`, accroche = `VOIES[i].short`, photo = `VOIES_PHOTOS[i]` (même ordre, 8 photos validées : `voie-01-filiation`, `voie-possession-rue-2k`, `voie-reintegration-parc-2k`, `voie-04-ascendant`, `chapitre-sejour-cafe-2k`, `voie-06-mariage`, `droit-famille-paris-2k`, `u10-facade-balcons`). Lien : `/nationalite#<VOIES[i].id>` (les ancres `id={voie.id}` existent déjà dans `pages/Nationalite.jsx`).
- Cadrage de `u10-facade-balcons.jpg` (portrait) : `object-position: 50% 20%` (toits en zinc et cheminées).
- Sous la grille : une ligne `mention` : « Ces descriptions sont des pistes à étudier, pas une liste exhaustive des conditions. Aucun résultat garanti. »

### 7.4 Titres de séjour (`SectionSejour`, `id="sejour"`) — split inversé
- Texte colonnes 1–6, photo colonnes 8–12 à droite (≈ 658 × 760), `p05-porte-verte-paris.jpg` (porte verte n° 12), rayon 20 ; la photo des cartes est la même image (cadrage différent, assumé : la porte est le motif « titre de séjour ») — à remplacer si l'utilisateur préfère deux images distinctes (§ 16).
- Étiquette cerclée « TITRES DE SÉJOUR » ; `h2` « Titres de séjour : renouveler, changer de statut, s’installer » ; `lead` : « Votre titre expire, la préfecture ne répond pas, ou votre situation change : le cabinet prépare le dossier et suit l’instruction. »
- Grille 2 × 2 (1 colonne en mobile) des 4 `SEJOUR_SITUATIONS` : `title` en `h4`, `article` en `etiquette` encre-2, `short` en `corps`. Séparées par filets, **sans icône ni carte** (anti-slop : pas de rangée de trois cartes à icône).
- Glossaire (`SEJOUR_GLOSSAIRE`) en `mention`, encadré par un filet haut. (Texte à valider par Maître Badirou, `SEJOUR_GLOSSAIRE_A_VALIDER = true` : ne pas retirer le drapeau.)
- Action : jaune « Prendre rendez-vous » (`#contact`).

### 7.5 Urgence OQTF (`SectionOqtf`, `id="oqtf"`) — bande vert profond
- Bande pleine largeur, fond `--c-vert` + motif `motif-meandre.svg` (§ 2.6), padding vertical 112 px (64 mobile). Texte blanc.
- Étiquette cerclée blanche « URGENCE OQTF » ; `h2` blanc « Vous avez reçu une OQTF ? Le délai court déjà. » ; `lead` `--c-vert-texte` : « Le délai de recours dépend de votre situation. Lisez la mention qui figure sur l’arrêté, puis appelez le cabinet sans attendre. »
- **`DelaysRow`** : 3 colonnes séparées par filets verticaux 1 px `rgba(255,255,255,0.3)` (mobile : lignes horizontales). Chaque colonne : chiffre `chiffre-xl` blanc (`48` / `7` / `1`), unité en Fraunces 36 px (`heures` / `jours` / `mois`) puis `titre` en `h4` blanc et `procedure` en `corps` `--c-vert-texte` (données `OQTF_DELAIS`). Ordre : 48 heures · 7 jours · 1 mois.
- **Trois réflexes** : `OQTF_REFLEXES` en liste numérotée « 1 », « 2 », « 3 » (Fraunces 32 px), texte `corps` blanc, 3 colonnes en desktop, 1 en mobile.
- **« En clair »** : deux termes de `OQTF_GLOSSAIRE` (« Recours », « Effet suspensif ») en `mention` blanche, derrière un filet haut. (Formulation « Effet suspensif » à valider : `OQTF_EFFET_SUSPENSIF_A_VALIDER`, ne pas modifier.)
- **Appel direct** : bouton jaune `tel:+33671429695` « Appeler le 06 71 42 96 95 » (jaune sur vert 7,1 : 1) + bouton contour clair « Écrire au cabinet » (`#contact`). Sous eux, `mention` : « Délais indicatifs, à vérifier sur l’arrêté. Aucun résultat garanti. »

### 7.6 Employeurs et DRH (`SectionEmployeurs`, `id="employeurs"`) — split
- Photo à gauche (colonnes 1–5) : `employeurs-rh-paris-2k.jpg` (deux personnes à une table dans un salon parisien, recadrage portrait `object-position: 38% 50%`, ratio 4/5), rayon 20. Texte colonnes 7–12.
- Étiquette cerclée « EMPLOYEURS ET DRH » ; `h2` « Recruter un diplômé étranger : sécuriser le changement de statut » ; `lead` : `EMPLOYEURS.text`.
- Deux lignes de prix séparées par filets : libellé `corps` à gauche, prix Fraunces 36 px à droite : « Audit avant embauche (déduit) » **300 € HT** · « Forfait changement de statut » **1 500 € HT**.
- Action : jaune « Planifier un audit RH » (`#contact`, sujet pré-rempli « Audit RH »).

### 7.7 Honoraires (`SectionHonoraires`, `id="honoraires"`)
- **Bande de titre menthe** : `h2` « Un prix annoncé avant de commencer », trait, bouton contour « Réserver le Bilan nationalité ».
- **`PriceToggle`** (Radix Switch, `role="switch"`) : libellé visible et cliquable « Bilan de 150 € déjà effectué ? » avec les deux états écrits « Non » / « Oui » de part et d'autre ; piste 56 × 32, pouce 24, rayon rond, piste encre quand actif / blanche bordée `--c-trait` sinon ; zone cliquable 48 px.
- **Rangée de 3 colonnes** séparées par filets verticaux (empilées en mobile) :
  1. **Bilan nationalité** : prix « 150 € TTC » (`chiffre-xl` réduit à 64 px) ; `BILAN.note` ; « Une heure, au cabinet ou en visioconférence » ; action jaune « Réserver le Bilan nationalité ».
  2. **Forfait naturalisation** : `PriceFigure` `chiffre-xl` : **2 160 €** (toggle off) ↔ **2 010 €** (on) avec « TTC » ; ligne détail : off → « 1 800 € HT · ou 3 × 720 € TTC sans frais » ; on → « 150 € de Bilan déjà déduits · ou 3 × 670 € TTC sans frais » ; en dessous, `FRANCISATION` « Option Francisation + 360 € TTC ». Zone `aria-live="polite"` énonçant `FORFAIT.<état>.annonce`.
  3. **Recours** (refus, ajournement) : « Dès 1 800 € TTC » (`RECOURS.prix`), « 1 500 € HT · sur devis après lecture de la décision » (`RECOURS.note`).
- Sous la rangée : `MENTIONS_RIN` en `mention` (16 px, contenu inchangé, mots exacts de `honoraires.js`), plus « Frais administratifs et traductions en sus. »
- Animation du prix : chiffre qui glisse verticalement (« roll ») sur 450 ms ease-out quand le toggle change ; reduced-motion : remplacement immédiat. Le montant ne dépend jamais d'un calcul côté client : lire `FORFAIT.on.prix` / `FORFAIT.off.prix`.

### 7.8 FAQ (`SectionFaq`, `id="faq"`)
- Section blanche ; titre : étiquette cerclée « QUESTIONS FRÉQUENTES » + `h2` « Vos questions, nos réponses » centrés, puis **bloc** `max-width: 1040px`, fond `--c-ciel-pale`, rayon 20, padding 8 px 0.
- Accordéon Radix (`type="single" collapsible`), les 12 `FAQ_ITEMS` : ligne repliée ≥ 80 px de haut, question 20 px Atkinson 500 encre ; icône « + » 24 px à droite qui tourne de 45° ouverte ; filet `--c-filet` entre lignes ; réponse `corps` 18 px, padding bas 24 px, largeur max 36 rem.
- Sous le bloc : jaune « Faire le diagnostic gratuit » + contour « Prendre rendez-vous » (comme dans la référence : deux actions).
- `<h3>` pour chaque question (le déclencheur Radix est dans le heading). `FAQPage` JSON-LD existant : ne pas toucher s'il est présent ailleurs.

### 7.9 Contact (`SectionContact`, `id="contact"`)
- **Bande de titre jaune** pleine largeur : `h2` « Parlons de votre situation », trait encre, bouton contour encre « Prendre rendez-vous » (ancre vers l'agenda ci-dessous). Texte encre sur jaune (10,3 : 1).
- Dessous, fond blanc, 2 colonnes (7/5) ≥ 1024, empilées en dessous :
  - **Agenda** : `CalendlyEmbed` dans une carte blanche, bordure 1 px `--c-filet`, rayon 20, padding 16 ; hauteur min 700 px ; titre d'iframe explicite si la prop existe ; `h3` « Choisissez un créneau » ; `mention` : « Rendez-vous au cabinet (2 rue Mariotte, 75017 Paris) ou en visioconférence, en français, anglais ou italien. »
  - **Formulaire** (`ContactForm` → `envoyerAvecEmailJS`) : champs nom, e-mail, téléphone, sujet (liste : Nationalité / Titre de séjour / OQTF / Employeur / Autre), message ; case de consentement RGPD avec lien `/confidentialite` ; bouton jaune « Envoyer ma demande » ; états : envoi (« Envoi en cours… », bouton désactivé), succès (bloc `--c-menthe`, « Message envoyé. Le cabinet vous répond sous… » **ne pas promettre de délai chiffré non validé** : « Le cabinet vous répondra par e-mail ou par téléphone. »), erreur (« Votre message n’a pas pu être envoyé. Écrivez à moradeke.badirou@avocat.fr ou appelez le 06 71 42 96 95. »), `aria-live="polite"`.
  - Coordonnées en dessous : adresse, téléphone `tel:`, e-mail `mailto:`.

### 7.10 Pied de page (`SiteFooter`)
Fond `--c-encre`, texte blanc / `#B7C7C1`, padding vertical 96 px (64 mobile), 4 colonnes ≥ 1024 (2 à 768, 1 en mobile), étiquettes de colonnes en capitales 14 px `#B7C7C1`, liens 18 px avec filet vertical de 1 px à gauche (grammaire de la référence).
- Colonne 1 « Cabinet » : wordmark blanc, « Avocate au Barreau de Paris », « 2 rue Mariotte, 75017 Paris », « 06 71 42 96 95 », « moradeke.badirou@avocat.fr », langues.
- Colonne 2 « Nationalité » : Les huit voies, Diagnostic gratuit (`/diagnostic`), Bilan nationalité, Page détaillée (`/nationalite`).
- Colonne 3 « Séjour et urgence » : Titres de séjour, Urgence OQTF, Employeurs et DRH.
- Colonne 4 « Informations » : Honoraires, FAQ, Mentions légales (`/mentions-legales`), Confidentialité (`/confidentialite`).
- Ligne finale : © année en cours · Maître Moradéké Badirou · conventions d'honoraires écrites (RIN) · aucune garantie de résultat. Aucun lien vers `/admin` (accessible par URL).

---

## 8. Responsive précis

| Zone | 390 (mobile) | 768 (tablette) | 1440 (desktop) |
|---|---|---|---|
| Header | 68 px, wordmark + « Menu » | 76 px, idem | 80 px, liens + 2 boutons |
| Hero | 640 px min, image fixe `-m`, contenu en bas, boutons empilés, téléphone pleine largeur | 720 px, image fixe 1600 (pas de Three < 768 ; **Three actif dès 768**) | 780 px max, Three actif |
| H1 | 40 px, 4 lignes max | 52 px | 74 px, 2 lignes |
| 3 cartes | 1 col, ratio 4/5 | 1 col, ratio 16/10 | 3 col, 453 × 469 |
| A à Z | portrait 350 px puis texte | portrait 480 px max puis texte | split 5/7 |
| Voies | 1 col, 8 cartes ratio 4/3 | 2 col | 4 col (≥ 1280), 2 col (1024–1279) |
| Séjour | photo puis texte, liste 1 col | idem, liste 2 col | split 6/5, liste 2 × 2 |
| OQTF | délais empilés avec filets horizontaux | 3 col si ≥ 720 de large utile, sinon empilés | 3 col, filets verticaux |
| Honoraires | 3 blocs empilés, toggle au-dessus | idem | 3 col |
| FAQ | bloc pleine largeur −32 px | 1040 max | 1040 |
| Contact | agenda puis formulaire | idem | 7/5 |
| Footer | 1 col | 2 col | 4 col |
| Barre d'actions | visible | masquée | masquée |

Interdit : défilement horizontal de la page, texte tronqué à 200 % de zoom, `vh` pur (utiliser `svh`).

---

## 9. Micro-interactions (Motion, `motion/react`)

Racine : `<MotionConfig reducedMotion="user">`. Tout `transform` / `opacity` uniquement (pas d'animation de `width`, `height`, `top`) sauf la hauteur d'accordéon (variable CSS Radix).

| Élément | Déclencheur | Effet | Durée / easing | Repli reduced-motion |
|---|---|---|---|---|
| Révélation de section (étiquette, titre, texte, actions) | Entrée dans la fenêtre (`once`, `amount 0.2`) | `opacity 0→1`, `translateY(24px→0)`, décalage 80 ms entre enfants (max 4) | 600 ms · `cubic-bezier(.22,1,.36,1)` | opacité seule, 0 ms |
| Carte photo | Survol (pointeur fin) | image `scale(1.04)` ; pastille-flèche → `--c-ciel`, flèche +4 px | 600 ms / 200 ms ease-out | aucune échelle, couleur de pastille seulement |
| Bouton jaune | Survol / appui | fond → `--c-jaune-hover` ; appui `scale(0.98)` | 150 ms / 80 ms | couleur seule |
| Accordéon FAQ | Clic, Entrée, Espace | hauteur 0→auto via `--radix-accordion-content-height` ; « + » tourne 45° | 280 ms ease-out / 200 ms | instantané |
| Toggle honoraires | Clic ou Espace | pouce glisse, prix « roll » vertical | 200 ms / 450 ms ease-out | instantané |
| Header | Défilement > 8 px | apparition du filet bas | 200 ms | instantané |
| Menu mobile | Ouverture | opacité + `translateY(12px)` | 240 ms ease-out | instantané |
| Barre d'actions mobile | Sortie du hero | opacité 0→1 | 200 ms | instantané |
| Ciel du hero | continu (§ 6.3) | dérive lente | voir § 6.3 | image fixe |

Aucun autre mouvement : pas de curseur personnalisé, pas de défilement lissé forcé, pas de parallaxe hors hero, pas de compteurs animés de « chiffres clés ».

---

## 10. Photographie

- Cartes et voies : photos réelles existantes de `react-app/public/assets/img/` (listées § 7). Servir les WebP 1600 / 2400 quand ils existent ; `sizes` pertinent ; `loading="lazy"` sauf hero et cartes du premier écran ; `width` / `height` renseignés (pas de décalage de mise en page).
- Règle absolue : **aucune image ne doit pouvoir passer pour l'avocate** (femme noire seule, cadrage portrait) ; le seul portrait de personne identifiable de l'avocate est `moradeke-badirou-portrait.jpg`, jamais détouré ni retouché au-delà d'un recadrage ≤ 5 %.
- Pas de photo de banque d'images de poignée de main, balance de la justice ou marteau.
- Traitement : aucun filtre CSS de couleur ; le voile sombre des cartes est le seul traitement.

---

## 11. Accessibilité (RGAA / WCAG 2.2 AA)

- Landmarks : `<header>`, `<nav aria-label="Principal">`, `<main id="contenu">`, `<footer>` ; sections avec `aria-labelledby` vers leur `h2`.
- Hiérarchie de titres : `h1` (hero) → `h2` (sections) → `h3` (cartes, questions) → `h4`.
- Focus visible : `outline: 3px solid var(--c-focus-clair); outline-offset: 3px` ; sur fonds sombres (hero, photo, vert, footer) `var(--c-focus-sombre)`. Ordre de tabulation = ordre visuel. Aucun `outline: none` sans remplaçant.
- Clavier : Radix assure accordéon, dialog, switch ; carte photo = lien unique (pas de lien imbriqué) ; Échap ferme le menu.
- Cibles ≥ 48 px mobile.
- Taille du texte : zoom 200 % sans perte ; interlettrage et interligne modifiables sans casse (WCAG 1.4.12).
- `lang="fr"` sur la page ; `lang="en"` / `lang="it"` sur les mentions « English » / « Italiano ».
- Images décoratives (`alt=""`) : cartes photo (texte adjacent) ; portrait avec `alt` descriptif ; canvas `aria-hidden`.
- Formulaires : `<label>` associé, `autocomplete` (`name`, `email`, `tel`), erreurs en texte et liées par `aria-describedby`, `aria-live` pour le statut d'envoi.
- Le toggle et le prix : changement annoncé (`aria-live="polite"`).
- Reduced-motion : § 6.3 et § 9 ; aucun contenu n'est accessible uniquement via animation.
- Liens `tel:` avec libellé complet « Appeler le 06 71 42 96 95 ».
- Recette : axe-core 0 violation critique/sérieuse, navigation clavier complète, lecteur d'écran (VoiceOver ou NVDA) sur hero, accordéon, toggle, formulaire.

---

## 12. Déontologie et contenu (RIN art. 10)

- **Jamais** « spécialiste » ni « spécialisée » (cabinet : « avocate en droit de la nationalité française et du séjour », « Avocate en droit des étrangers »). Recherche textuelle de ces deux mots dans `ciel/` avant chaque commit : 0 occurrence.
- Aucune promesse de résultat : pas de « garanti », « assuré », « sans refus », « succès ». Les formules possibles : « le cabinet vérifie », « prépare », « suit », « étudie ».
- Aucun chiffre inventé ni statistique de réussite ; aucun faux avis, aucun témoignage ; aucune mention de nombre de dossiers.
- Seuls chiffres autorisés : prix et délais validés (§ 7), articles du Code civil de `VOIES`, coordonnées du cabinet.
- Honoraires : convention écrite préalable, hors frais administratifs et traductions, `MENTIONS_RIN` reproduit sans modification.
- Pas de domaine générique type « devenez-francais.fr » ; pas de comparaison avec d'autres cabinets.
- Les textes marqués « à valider » (`*_A_VALIDER`) restent marqués.

---

## 13. Anti-slop (revue avant chaque PR)

- [ ] Pas d'Inter/Roboto seuls sans personnalité ; deux familles exactement (Fraunces + Atkinson).
- [ ] Aucun dégradé violet ; seuls dégradés : ciel du shader, voile sombre des photos, voile du hero.
- [ ] Hero : titre centré mais **deux portes + urgence**, pas un CTA unique.
- [ ] Aucune rangée de trois cartes à icône (les trois cartes sont des photos ; les listes sont à filets, sans icône).
- [ ] Aucune ombre portée ; rayons uniquement sur cartes, boutons, champs, photos.
- [ ] Pas de glassmorphism, pas de néon, pas d'effets de lettres.
- [ ] Jaune uniquement pour l'action ou la bande de contact ; jamais en texte.
- [ ] Pas de mot « premium », « moderne », « innovant » dans le texte du site.
- [ ] Passer `.github/skills/impeccable/scripts/impeccable detect` sur les fichiers de `ciel/`.

---

## 14. Ce qui n'est pas repris de la référence (et pourquoi)

| Élément Boundless | Décision | Raison |
|---|---|---|
| « 100,000+ people helped » | Écarté | Chiffre non vérifiable, interdit au titre du RIN |
| Bandeau de logos « presse / clients » | Écarté | Aucune référence validée ; pas de faux appui |
| Témoignage en grand serif | Écarté | Pas de faux avis ni de témoignage non vérifié |
| « Guaranteed success », « Money back guarantee » | Écarté | Promesse de résultat |
| Carrousel de ressources | Écarté pour l'instant | Pas de contenu éditorial validé |
| Menus déroulants | Remplacés par ancres | Public peu à l'aise avec le survol |
| Bouton recherche, connexion | Écartés | Hors périmètre (`/admin` reste par URL) |

---

## 15. Ordre de construction et critères de recette

1. **Socle** : `ciel.css` (tokens), polices, `Button`, `Tag`, `PhotoCard`, `TitleBand`, `Split`, `CielHome` branché sur `Home.jsx`.
2. **Haut de page statique** : `AnnouncementBar`, `SiteHeader`, `MobileMenu`, `Hero` avec image fixe (plan A ou B), `SectionCards`.
3. **Sections** dans l'ordre § 7 jusqu'au footer ; données importées, jamais recopiées.
4. **Three.js** (`SkyCanvas`) en dernier ; vérifier le repli avant l'effet.
5. **QA** : captures 390 / 768 / 1440 comparées à ce document ; contrastes mesurés (§ 2.2) ; axe ; clavier ; `prefers-reduced-motion` émulé ; throttling CPU ×4 (le ciel doit rester fluide ou se désactiver) ; console à 0 erreur ; `cd react-app && npm run check` vert ; recherche de « spécialiste/spécialisée » (0) ; vérification que `/diagnostic`, `/nationalite#<id>`, `/mentions-legales`, `/confidentialite`, `/admin/*` fonctionnent.

Critère d'acceptation visuel : aux trois largeurs, la page se lit comme la référence (cadre blanc autour de la photo, serif serré, bandes bleu / vert / jaune, accordéon bleu pâle) avec le contenu du cabinet et sans aucun élément de la liste § 14.

---

## 16. Décisions à valider par l'utilisateur (avant verrouillage)

1. **Image du hero** : autoriser la génération d'une photographie de toits de Paris sans personne (plan A, § 6.2) avec détourage de la silhouette ; sinon plan B (ciel seul + repli sur `hero-jardin-luxembourg-2k.jpg`). Aucune photo existante ne convient en l'état.
2. **Typographies** : Fraunces (nouvelle dépendance) pour les titres, **Atkinson Hyperlegible Next** (déjà installée) pour le texte à la place d'Inter, choisie pour la lisibilité d'un public âgé.
3. **Photo des cartes et du split séjour** : la porte verte (`p05-porte-verte-paris.jpg`) sert deux fois ; accepter, ou fournir une seconde image « séjour ».

Points assumés sans validation préalable (modifiables sur demande) : bandeau d'annonce = diagnostic gratuit, non fermable ; navigation par ancres sans menus déroulants ; barre d'actions fixe en mobile ; wordmark texte en l'absence de logo validé ; rouge absent de la palette.
