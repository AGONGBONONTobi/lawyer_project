# Refonte Visuelle Totale — 3 Directions Artistiques Divergentes
**Cabinet Maître Moradéké Badirou · Barreau de Paris (2 rue Mariotte, 75017 Paris)**
*Phase Créative — Zéro Code (`DESIGN.md` et `react-app/` non modifiés)*

---

## 0. Socle intangible & contrainte de rupture

- **Signature validée** : « Devenez français – ou vérifiez si vous l'êtes déjà. »
- **Deux axes au premier niveau** :
  1. **Nationalité française** : 8 voies du Code civil (Art. 18, 30-3, 21-14, 21-13, 24-1/24-2, 21-13-1, 21-13-2, 21-2, 21-12, 21-15 et s.), Diagnostic gratuit (12 questions · 3 min, sans engagement), Bilan nationalité (150 € TTC · 1 h, déduit du forfait), Forfait naturalisation (2 160 € TTC / 1 800 € HT en 3×), Recours (dès 1 800 € TTC / 1 500 € HT), Option francisation (+ 360 € TTC / 300 € HT).
  2. **Titres de séjour & OQTF** : première demande, renouvellement, refus de titre ou de visa, recours OQTF urgent (`06 71 42 96 95`).
- **Rupture actée avec `direction-v3.md`** : fin de la mise en page plate sans animation et fin du Hero 50/50 centré sur le portrait. **Le Hero ne dépend plus du portrait.** La photographie réelle de Maître Moradéké Badirou (`/assets/img/moradeke-badirou-portrait.jpg`) intervient plus bas, dans la section dédiée « Le cabinet ».
- **Déontologie RIN stricte** : aucune promesse de résultat, aucun faux avis ni chiffre inventé, pas de stock photo cliché (poignée de main, balance kitsch, marteau de juge, drapeau, Tour Eiffel), formulation déontologique sûre (« Avocate au Barreau de Paris · Droit des étrangers et de la nationalité »).
- **Coordonnées réelles** : 2 rue Mariotte, 75017 Paris · `06 71 42 96 95` · `moradeke.badirou@avocat.fr` · Lundi–vendredi 9 h – 19 h · Rendez-vous en Français, English, Italiano (cabinet ou visio).

---

## 1. Benchmarks réels (secteur juridique & éditorial parisien)

1. **Gide (`https://www.gide.com/fr`)** — refonte avec Lonsdale (`https://www.lonsdale.fr`)
   *Ce qu'on en retient* : une identité contemporaine ancrée dans l'architecture du siège parisien (typographie sculptée, monogramme épuré, maîtrise des contrastes et hiérarchie nette des expertises sans rigidité administrative).
2. **Bourse de Commerce — Pinault Collection (`https://www.pinaultcollection.com/fr/boursedecommerce`)** — direction éditoriale avec Les Graphiquants
   *Ce qu'on en retient* : le dialogue entre patrimoine architectural parisien et grille contemporaine très aérée, où les perspectives de pierre et de seuils portent l'émotion sans dépendre de portraits en ouverture.
3. **Darrois Villey Maillot Brochier (`https://www.darrois.com`)** — refonte avec Eliott & Markus
   *Ce qu'on en retient* : le pont assumé entre prestige du barreau parisien et motifs architecturaux, en réservant les portraits humains aux pages/sections dédiées au cabinet plutôt qu'en béquille d'écran d'accueil.
4. **PXR Law (`https://pxr.law`)** — Awwwards Site of the Day (Humans & Machines)
   *Ce qu'on en retient* : la démonstration qu'un cabinet d'avocats peut rompre avec le modèle « gris + colonnes » grâce à un Hero 100 % typographique, une modularité claire des domaines et des micro-interactions nettes sans sacrifier le sérieux.

---

## 2. Les 3 Directions Artistiques Divergentes

---

### DIRECTION 1 — « GALERIE HAUSSMANN » *(Architecture Monumentale & Lumière du 17e — Sûre & Haute Couture)*

**Concept fort**
Faire du site une galerie architecturale baignée de lumière naturelle parisienne, entre monographie d'architecture et grand cabinet de place. Zéro austérité administrative : de grandes perspectives de pierre blonde, un bleu outremer souverain très profond et des filets d'archive structurent l'espace avec calme et autorité.

**Palette précise (WCAG AA/AAA)**
| Rôle | Valeur Hex | Usage & Contraste |
|---|---|---|
| Fond principal (Calcaire Parisien) | `#FAF8F4` | Fond général lumineux |
| Bande secondaire (Pierre de Taille) | `#EFECE4` | Sections alternées (Confiance, Employeurs, Contact) |
| Encre principale (Ardoise Parisienne) | `#141820` | Textes, titres & section sombre 2026 (> 16:1 sur `#FAF8F4`) |
| Encre secondaire (Gris Plomb) | `#4B525E` | Sous-titres, métadonnées (> 7.5:1) |
| Couleur d'action (Outremer Souverain) | `#163A70` | Boutons pleins, liens actifs, repères (> 10:1 avec blanc) |
| Survol action | `#0E2852` | Survol et appui |
| Urgence OQTF uniquement (Carmin Procédural) | `#9E2A2B` | Encadré OQTF sur fond `#FDF2F2` (jamais sur boutons généraux) |
| Filets architecturaux | `#D6D0C4` | Traits structurants `1px` |

**Duo typographique (Google Fonts & Figma)**
- **Display (H1, H2, grands chiffres)** : `Cormorant Garamond` (500 & 600 — empattements sculptés, grandeur parisienne ; italique réservé à une nuance éditoriale *dans la même couleur d'encre `#141820`*).
- **Corps, H3 & UI** : `Plus Jakarta Sans` (400, 500, 600, 700 — lisibilité irréprochable sur formulaire, agenda et mobile).
- **Index & Articles du Code civil** : `IBM Plex Mono` (400, 500 — chiffres tabulaires `tabular-nums`).

**Architecture du Hero (Zéro portrait 50/50)**
- **Composition en « Frontispice Architectural » (`min-height: 92vh`)** :
  - En-tête sobre ancré : gauche `Moradéké Badirou · Barreau de Paris`, centre 4 liens, droite `06 71 42 96 95` + bouton `Consultation`.
  - Haut du Hero (8 colonnes sur 12) : H1 monumental en `Cormorant Garamond` (`clamp(2.9rem, 5.2vw, 4.75rem)`) : *« Devenez français – ou vérifiez si vous l'êtes déjà. »* + chapeau synthétique et horaires/langues (`FR · EN · IT · Paris 17e ou visio`).
  - Moitié basse du Hero : une **bande photographique architecturale panoramique (21:9)** montrant un jeu d'ombre et lumière sur la pierre calcaire et une porte cochère parisienne bleu outremer/bois (*sans visage*), chevauchée en bas par **deux dalles d'entrée égales** côte à côte :
    1. **Nationalité française** (*« 8 voies du Code civil · Diagnostic gratuit 12 questions (3 min) »*) → `#voies` / `/diagnostic`
    2. **Titres de séjour & OQTF** (*« Demande, renouvellement, refus, recours urgent »*) → `#sejour` / `#contact`
  - **Emplacement du portrait réel** : section 7 « Le cabinet — Maître Moradéké Badirou », dans un diptyque asymétrique papier `#EFECE4` avec biographie (serment 2024, CAPA 2022, Cergy, EMLYON).

**Rythme des sections clés**
- **Deux portes** : Diptyque 60/40 clair : à gauche les 4 cas de séjour + encadré d'urgence OQTF à filet carmin `#9E2A2B` (`tel:+33671429695`) ; à droite le bloc diagnostic 12 questions + lien Bilan 150 € TTC.
- **8 voies de la nationalité** : **Index interactif maître-détail (2 colonnes)** — colonne gauche = liste cliquable des 8 situations (`i` à `viii`), colonne droite *sticky* = fiche juridique détaillée (article exact du Code civil + explication claire + bouton `Vérifier cette piste → /diagnostic`). Sur mobile : accordéon fluide.
- **Naturalisation 2026** : Chapitre sombre `#141820` en split *sticky* : titre + CTA à gauche fixe au scroll, 3 blocs à droite séparés par filets fins (`01 Niveau B2 depuis le 1er janv. 2026`, `02 Critères d'insertion & ressources`, `03 Recours préalable ministre & TA`).
- **Honoraires** : Grille « Tableau de convention » à filets nets `1px` (150 € TTC Bilan, 2 160 € TTC Forfait en 3×, dès 1 800 € TTC Recours), complétée en pied par l'option francisation (+360 € TTC) et l'encart Employeurs (300 € HT / 1 500 € HT).
- **Consultation** : Split 5/7 — coordonnées du 2 rue Mariotte à gauche, `BookingCalendar` souverain pleine largeur utile à droite.

**Signature visuelle**
Le **double filet vertical d'archive** (inspiration reliure de dossier juridique) + cadrage photographique d'architecture parisienne sans visage.

**Chorégraphie motion (GSAP ScrollTrigger + Motion.dev)**
- *Hero* (`Motion.dev`) : révélation verticale par masque (`clip-path: inset(100% 0 0 0)` → `inset(0%)`, 650 ms `cubic-bezier(0.22, 1, 0.36, 1)`) sur le H1, suivie d'un glissement calme (14 px) des deux dalles d'entrée.
- *Scroll* (`GSAP ScrollTrigger`) : tracé progressif des filets horizontaux (`scaleX: 0 → 1`) et parallaxe douce (`yPercent: -6`) sur le panorama architectural du Hero.
- *In-app* (`Motion.dev`) : `layoutId` pour la surbrillance active dans l'index maître-détail des 8 voies et transition horizontale des étapes du diagnostic.
- *Fallback `prefers-reduced-motion: reduce`* : suppression des `clip-path`, parallaxes et translations ; rendu instantané à opacité 1.

**Pourquoi c'est anti-AI-slop**
Zéro carte flottante à coins arrondis et ombres colorées, zéro gradient SaaS, zéro icône-dans-un-cercle, et l'index maître-détail des 8 voies remplace la grille 3×3 générique.

**Prompt Nano Banana (Direction 1)**
> Architectural editorial photography of a bright contemporary Parisian Haussmann limestone courtyard entrance in the 17th arrondissement, warm morning sunlight casting crisp geometric shadows across pale stone (#FAF8F4, #EFECE4) and a tall deep sovereign navy wooden carriage door (#163A70). Wide 16:9 composition with generous clean light stone negative space on the upper-left two-thirds displaying sharp dark slate serif headline text: "Devenez français – ou vérifiez si vous l'êtes déjà." in #141820. Quiet high-end Parisian law firm atmosphere, Leica architectural lens sharpness, natural daylight. Do NOT include any people, faces, portraits, judges, gavels, scales of justice, flags, Eiffel Tower, neon glow, or glowing grids.

---

### DIRECTION 2 — « DOSSIER SOUVERAIN » *(Éditorial Suisse-Parisien à Contraste Typographique Radical — L'Ambitieuse)*

**Concept fort**
Concevoir le site comme une **revue juridique d'art et de droit public** (à la croisée de *Gallimard*, du *Conseil constitutionnel* et de *PXR Law*). Une mise en page à grille visible, papier blanc pur, encre noire franche, typographie display haute couture ultra-incisive et un bleu cobalt électrique statutaire pour diriger l'œil en moins de 3 secondes.

**Palette précise (WCAG AA/AAA)**
| Rôle | Valeur Hex | Usage & Contraste |
|---|---|---|
| Fond principal (Papier Vergé Pur) | `#FFFFFF` | Surface de lecture primaire |
| Surface alternée (Écume Minérale) | `#F3F2EE` | Blocs de contraste doux & agenda |
| Encre absolue (Noir d'Imprimerie) | `#111111` | Titres, filets maîtres, section 2026 inversée (18.8:1) |
| Encre secondaire | `#4A4A48` | Textes de précision (8.9:1) |
| Couleur d'action (Cobalt Barreau) | `#0044CC` | Portail Nationalité, CTA primaires, focus (7.5:1 avec blanc) |
| Survol action | `#003199` | Hover & état actif |
| Urgence OQTF uniquement (Vermillon) | `#C0291D` | Liseré et alerte OQTF uniquement (5.6:1 sur blanc) |
| Filets de grille | `#D8D6D0` / `#111111` | Grille éditoriale `1px` |

**Duo typographique (Google Fonts & Figma)**
- **Display (H1, H2, chiffres romains)** : `Instrument Serif` (400 normal & italic — silhouette élancée, tranchante, éditoriale contemporaine).
- **Corps, H3 & Boutons** : `DM Sans` (400, 500, 700 — neutralité suisse, clarté immédiate sur mobile).
- **Métadonnées & Code civil** : `JetBrains Mono` (400, 500 — `ART. 21-13`, `150 € TTC`).

**Architecture du Hero (Zéro portrait 50/50)**
- **Grille modulaire suisse « Sommaire Actif » (`min-height: 90vh`)** :
  - Filet maître supérieur : `MAÎTRE MORADÉKÉ BADIROU — BARREAU DE PARIS — 2 RUE MARIOTTE, 75017 PARIS`.
  - **Colonne gauche (7/12)** : H1 monumental en `Instrument Serif` (`clamp(3.2rem, 6.2vw, 5.75rem)`, interligne `0.98`) : *« Devenez français – ou vérifiez si vous l'êtes déjà. »* + chapeau court + téléphone direct `06 71 42 96 95`.
  - **Colonne droite (5/12) — Portail binaire immédiat sans photo de portrait** : deux grands tiroirs typographiques empilés à angle vif (`2px` max) :
    - Tiroir `01` plein Cobalt `#0044CC` (texte `#FFFFFF`) : **Nationalité française** — *« 8 voies · Diagnostic gratuit (12 questions · 3 min) → »*
    - Tiroir `02` Écume `#F3F2EE` encadré `#111111` avec repère Vermillon `#C0291D` : **Titres de séjour & OQTF** — *« Demande, renouvellement, refus, urgence → »*
  - **Emplacement du portrait réel** : section « Le cabinet » en format « double page monographique » — citation en `Instrument Serif` à gauche, portrait réel détouré en cadre net `0px` avec légende documentaire à droite.

**Rythme des sections clés**
- **Deux portes** : Tableau comparatif structuré juste sous la bande de confiance (`Parcours Séjour & OQTF` vs `Parcours Nationalité` : objet, urgence, premier geste recommandé).
- **8 voies de la nationalité** : **Ruban horizontal piloté au scroll sur desktop (« Horizontal Chapter Track »)** — 8 grands feuillets typographiques juxtaposés avec numéro romain géant `I → VIII` en filigrane léger, article du Code civil, question directe et action `Vérifier`, complétés par un compteur `01 / 08` fixe en haut de section. Sur mobile/tablette : pile de feuillets sans débordement horizontal.
- **Naturalisation 2026** : Bloc plein écran inversé (`#111111` fond noir d'encre, typographie blanche géante `2026`) découpé en **3 colonnes de journal** (`01 / Niveau B2`, `02 / Critères durcis`, `03 / Recours préalable`).
- **Honoraires** : Mise en page « Feuille de Convention » pleine largeur avec lignes séparées par `1px solid #111111` et montants tabulaires alignés à droite (`150 € TTC`, `2 160 € TTC`, `dès 1 800 € TTC`), suivis du bloc Employeurs (`300 € HT` / `1 500 € HT`).
- **Consultation** : Agenda souverain sur fond `#F3F2EE` avec sélecteur Cabinet / Visio et cases horaires nettes de `48px`.

**Signature visuelle**
Les **filets noirs éditoriaux `1px` façon édition critique** + les **chiffres romains monumentaux `I → VIII`** + le **contraste radical `#FFFFFF` / `#111111` / `#0044CC`** à angles vifs (`0–2px`, zéro ombre portée).

**Chorégraphie motion (GSAP ScrollTrigger + Motion.dev)**
- *Hero* (`Motion.dev`) : apparition séquentielle en 3 temps (`stagger: 0.07s`) des filets, du H1 et des deux tiroirs d'entrée (`ease: [0.16, 1, 0.3, 1]`).
- *Scroll* (`GSAP ScrollTrigger`) : translation horizontale fluide du ruban des **8 voies** sur desktop (`pin: true` sans écran vide initial) + compteur numérique `01 / 08` synchronisé.
- *In-app* (`Motion.dev`) : `AnimatePresence` sur les réponses FAQ et bascule d'état du sélecteur d'agenda.
- *Fallback `prefers-reduced-motion: reduce`* : le ruban horizontal devient instantanément une grille 2×4 verticale statique ; aucune translation.

**Pourquoi c'est anti-AI-slop**
Rupture totale avec la mollesse des blocs SaaS arrondis : pas de dégradés, pas de flous, pas de cartes répétitives, et une vraie narration éditoriale à deux vitesses (verticale + chapitre horizontal des 8 voies).

**Prompt Nano Banana (Direction 2)**
> High-contrast Swiss-Parisian editorial photography on crisp pure white paper (#FFFFFF) and stark architectural black ink (#111111): overhead minimalist composition of unbound French legal monograph sheets with sharp cobalt blue archival cloth spine (#0044CC) and one thin vermilion procedural bookmark ribbon (#C0291D) resting on matte stone stationery (#F3F2EE), razor-sharp geometric daylight shadows. Wide 16:9 aspect ratio. Clean bold tall editorial serif headline printed on the main white sheet: "Devenez français – ou vérifiez si vous l'êtes déjà." in #111111. Museum catalog lighting, tactile paper grain. Do NOT include any people, faces, portraits, handshakes, gavels, scales of justice, flags, neon lights, or rounded cards.

---

### DIRECTION 3 — « ATELIER MARIOTTE — CLAIR-OBSCUR » *(Écrin Basalte, Pierre & Terre Sienne — L'Inattendue)*

**Concept fort**
Créer une tension dramatique et chaleureuse entre **ombre architecturale nocturne (Basalte `#161412`)** et **clarté minérale (Pierre Calcaire `#F5F1E9`)**, relevée d'une **Terre Sienne parisienne (`#A8442A`)** directement inspirée des teintes réelles du cabinet et du portrait de Maître Badirou. Le Hero s'affranchit totalement du portrait et place le visiteur face à **deux vraies portes architecturales** entre lesquelles choisir dès la première seconde.

**Palette précise (WCAG AA/AAA)**
| Rôle | Valeur Hex | Usage & Contraste |
|---|---|---|
| Fond nocturne (Basalte Chaud) | `#161412` | Hero, jalons 2026 & pied de page (contraste 15.8:1 avec `#F5F1E9`) |
| Fond diurne (Pierre Calcaire) | `#F5F1E9` | Sections de lecture, Le cabinet, Contact |
| Pierre profonde | `#EAE3D5` | Grille 8 voies & fonds secondaires |
| Encre lumineuse sur sombre | `#F5F1E9` | Textes principaux sur `#161412` (15.8:1) |
| Encre secondaire sur clair | `#534C44` | Textes secondaires sur `#F5F1E9` (7.5:1) |
| Couleur d'action (Terre Sienne) | `#A8442A` | CTA sur clair avec texte `#FFFFFF` (5.48:1) / hover `#87341E` (7.6:1) |
| Accent Terre Sienne sur sombre | `#E68A6E` | Labels et repères sur `#161412` (6.8:1) |
| Sauge Minérale | `#2A3B36` | Surface de la 2e porte Hero (avec texte `#F5F1E9`, 11.4:1) |
| Urgence OQTF uniquement | `#9E1F1A` | Encart urgence OQTF sur fond blanc `#FFFFFF` (7.3:1) |

**Duo typographique (Google Fonts & Figma)**
- **Display (H1, H2, titres d'impact)** : `Bricolage Grotesque` (500, 600, 700 — dessin français contemporain plein de caractère, sculptural et non administratif).
- **Citations, mentions juridiques & articles** : `Newsreader` (400 & 400 italic — serif éditoriale de très grande tenue).
- **Index & tarifs** : `IBM Plex Mono` (400, 500).

**Architecture du Hero (Zéro portrait 50/50)**
- **Scène « Seuils de Paris » (`100vh`) sur fond Basalte `#161412`** :
  - Arrière-plan atmosphérique subtil : photographie d'une haute porte vitrée/verrière parisienne du 17e à la tombée du jour, traitée en clair-obscur sombre côté gauche pour garantir un contraste > 12:1 (*aucun visage*).
  - Haut/gauche : mention sobre *« Maître Moradéké Badirou · Barreau de Paris · 2 rue Mariotte »*, puis H1 massif en `Bricolage Grotesque` (`clamp(2.7rem, 5vw, 4.6rem)`, graisse 600) : *« Devenez français – ou vérifiez si vous l'êtes déjà. »*
  - Tiers bas du Hero — **Le Diptyque Tactile (deux seuils à fronton cintré subtil `border-radius: 16px 16px 4px 4px`)** :
    - **Seuil 01 — Nationalité française** (fond Pierre `#F5F1E9`, texte `#161412`) : *« 8 voies du Code civil · Faire le diagnostic gratuit (12 questions) »* + bouton Terre Sienne `#A8442A`.
    - **Seuil 02 — Titres de séjour & OQTF** (fond Sauge `#2A3B36`, texte `#F5F1E9`) : *« Demande, renouvellement, refus, urgence · 06 71 42 96 95 »*.
  - **Emplacement du portrait réel** : dans la section **« Le cabinet »** (sur fond Pierre `#F5F1E9`), où les vraies matières du portrait (chemise blanche, pantalon terre cuite, vase vert sauge) font soudain écho à toute la palette du site.

**Rythme des sections clés**
- **Deux portes** : Approfondies juste après la bande de confiance sur fond `#F5F1E9` : séparation nette entre l'urgence OQTF (carte blanche à filet rouge `#9E1F1A` avec appel direct) et l'orientation nationalité.
- **8 voies de la nationalité** : **Grille Bento asymétrique sur Pierre `#EAE3D5`** — 2 grandes tuiles vedettes (Filiation Art. 18/30-3 & Naturalisation Art. 21-15) + 6 tuiles intermédiaires + 9e bloc plein Basalte `#161412` dédié au Diagnostic 12 questions.
- **Naturalisation 2026** : Chapitre Basalte `#161412` en **chronologie verticale lumineuse à 3 jalons** (`01 · Niveau B2 depuis le 1er janv. 2026`, `02 · Critères renforcés`, `03 · Recours préalable obligatoire`).
- **Honoraires & Employeurs** : Sur fond clair `#FCFBF8` — **bascule à onglets (`Particuliers` | `Employeurs`)** permettant d'exposer clairement les 3 formules phares (`150 € TTC`, `2 160 € TTC`, `dès 1 800 € TTC` + francisation `+360 € TTC`) sans écraser la page, tout en donnant un vrai espace structuré aux forfaits Employeurs (`300 € HT` / `1 500 € HT`).
- **Consultation** : Agenda souverain (`BookingCalendar`) sur carte nette blanche au-dessus d'un fond `#F5F1E9`, face aux coordonnées et au choix visio/cabinet.

**Signature visuelle**
L'accord chromatique **Basalte `#161412` + Terre Sienne `#A8442A` + Sauge `#2A3B36` + Pierre `#F5F1E9`** (tissé à partir des vraies teintes du cabinet) et la **silhouette cintrée des deux seuils d'entrée**, utilisée avec parcimonie uniquement sur les portes majeures.

**Chorégraphie motion (GSAP ScrollTrigger + Motion.dev)**
- *Hero* (`Motion.dev`) : montée souple du H1 (`y: 20 → 0`, 550 ms) suivie d'une ouverture simultanée des deux seuils (`scale: 0.985 → 1`).
- *Scroll* (`GSAP ScrollTrigger`) : éclairage séquentiel au défilement des 3 jalons `Naturalisation 2026` et transition douce de luminosité entre chapitres Basalte et Pierre.
- *In-app* (`Motion.dev`) : `layoutId` animé sur l'onglet actif `Particuliers / Employeurs` dans les Honoraires et micro-réaction tactile sur les deux portes du Hero.
- *Fallback `prefers-reduced-motion: reduce`* : apparition instantanée sans translation, onglets sans animation de glissement.

**Pourquoi c'est anti-AI-slop**
Un thème sombre *chaleureux et non-tech* (zéro obsidienne bleutée, zéro néon, zéro grille laser au curseur), une police display française expressive rare dans le juridique (`Bricolage Grotesque`) et un lien organique entre le Hero sans portrait et la photo réelle plus bas dans la page.

**Prompt Nano Banana (Direction 3)**
> Moody architectural dusk photography inside a refined contemporary Parisian law studio vestibule in the 17th arrondissement, warm twilight streaming through a tall arched steel-and-glass doorway onto dark warm basalt plaster walls (#161412), pale limestone floor (#F5F1E9), deep sage architectural door frame (#2A3B36), and subtle burnt terracotta trim (#A8442A). Wide 16:9 composition, deep quiet shadow space on the left two-thirds displaying bold clean warm-cream French grotesque headline typography: "Devenez français – ou vérifiez si vous l'êtes déjà." in #F5F1E9. Tactile architectural magazine lighting. Do NOT include any people, faces, portraits, judges, gavels, scales of justice, flags, neon lights, sci-fi grids, or glowing orbs.

---

## 3. Recommandation du Directeur Artistique

**Choix recommandé en n° 1 : Direction 3 — « Atelier Mariotte — Clair-Obscur »** *(avec la Direction 2 « Dossier Souverain » comme alternative si la cliente souhaite un site 100 % papier blanc de haut en bas).*

**Pourquoi la Direction 3 emporte la décision :**
1. **Rupture visuelle maximale** : après le rejet de `direction-v3.md` jugée trop plate et timide, elle transforme immédiatement la perception du cabinet dès la première seconde tout en restant digne, sobre et conforme au RIN.
2. **Hero puissant sans portrait + cohérence totale plus bas** : le Hero sans visage repose sur deux vraies « portes » (Nationalité vs Séjour/OQTF), tandis que le portrait réel dans *Le cabinet* retrouve exactement les couleurs déjà installées dans tout le site (pierre claire, terre cuite, sauge).
3. **Ergonomie optimisée pour un public stressé ou mobile** : les zones critiques d'action et de lecture longue (Diagnostic, 8 voies, Honoraires, FAQ, Agenda) restent sur fond Pierre claire `#F5F1E9` / blanc `#FCFBF8` à fort contraste (> 7.5:1), tandis que le Basalte `#161412` porte le prestige du Hero et de la section *Naturalisation 2026*.
