# DESIGN.md — Cabinet Maître Moradéké Badirou (Direction Artistique & Système de Design)

> **Statut** : Spécification UI/UX verrouillée (Phase Créative — Zéro Code).
> **Périmètre** : `react-app/` — Vitrine éditoriale (`/`), détail des voies (`/nationalite`), Diagnostic 12 questions (`/diagnostic` avec transmission vers `/admin/*`) et Agenda souverain de Bilan 1h (`#contact` / `BookingCalendar`).
> **Contrainte absolue** : La palette stricte (**Gris anthracite `#16181d` / `#4c535d`**, **Blanc `#ffffff` / `#f4f6f8`**, **Bleu électrique `#0052ff` / `#003ecb` / `#609bff`**), le portrait de Maître Moradéké Badirou (`/assets/img/moradeke-badirou-portrait.jpg`), ainsi que tous les parcours fonctionnels existants sont **intangibles**.

---

## 1. Brief Créatif & Benchmarks d'Autorité Parisienne

### 1.1 Intention & Tension Visuelle
- **Voix de marque** : Autorité juridique parisienne contemporaine — sobre, directe, humaine et procédurale. L'utilisateur étranger ou binational arrivant sur le site doit comprendre en **moins de 5 secondes** :
  1. **Qui** : Maître Moradéké Badirou, Avocate au Barreau de Paris (17e), spécialiste en droit de la nationalité française.
  2. **Quoi** : Vérifier s'il est déjà français ou engager la bonne procédure de naturalisation/déclaration.
  3. **Comment agir tout de suite** : Faire le diagnostic gratuit (12 questions · 3 min) ou réserver directement un Bilan nationalité (1h, sans intermédiaire Calendly/Stripe).
- **Ce que le design EST** : Une composition éditoriale suisse-parisienne fondée sur le contraste net **Blanc / Anthracite profond**, rythmé par des filets architecturaux (`1px solid #d4d8de`) et une utilisation chirurgicale du **Bleu électrique** (`#0052ff`) réservée exclusivement à l'action, au repérage procédural et à la disponibilité agenda.
- **Ce que le design N'EST PAS (Contraintes Négatives Anti-AI-Slop)** :
  - **Pas** de carte SaaS générique à coins ronds `16px+` flottant partout avec ombres diffuses multicolores.
  - **Pas** de barre latérale décorative / *side-tab stripe* accolée aux photos ou aux cartes (`.hero-photo-accent` est supprimée).
  - **Pas** de mot/phrase en italique bleu électrique utilisé comme gadget décoratif dans les titres `<h1>` et `<h2>` : l'italique éditorial sert la nuance typographique en **anthracite pur** (`#16181d` sur clair, `#ffffff` sur sombre), afin que `#0052ff` reste un signal univoque d'interactivité et de repère juridique (conforme RGAA).
  - **Pas** de grilles de fond `64px`, de halos radiaux au curseur, de pastilles lumineuses, de compteurs fictifs ni de méta-annotations type `FIG.01` ou `01 //`.
  - **Pas** d'animations de scroll bloquantes (`pin`/hijack) laissant des écrans vides.

### 1.2 Benchmarks Réels Analysés
1. **Gide (`https://www.gide.com/fr`)** — Architecture digitale des grands cabinets parisiens : grilles aérées, respiration généreuse autour des titres éditoriaux, contraste fort entre serif statutaire et sans-serif fonctionnelle, sobriété chromique.
2. **Bredin Prat (`https://www.bredinprat.fr`) & Darrois Villey (`https://www.darrois.com`)** — Excellence éditoriale de place parisienne : mise en scène sobre du portrait d'avocat (cadre net, zéro ornement parasite), hiérarchie claire entre exposé juridique et prise de contact directe.
3. **Système de Design de l'État — DSFR (`https://www.systeme-de-design.gouv.fr`)** — Standard institutionnel français d'accessibilité : rigueur RGAA / WCAG 2.1 AA (`>= 4.5:1` systématique), indicateurs de focus hautement visibles (`outline` + `offset`), questionnaires par étapes sans ambiguïté, états de sélection de calendrier lisibles sans dépendre uniquement de la couleur.

### 1.3 Trois Innovations Créatives Ciblées
1. **Cadre Galerie Architectural pour le Portrait Hero (`Hero.jsx`)** : Suppression de l'ombre portée plate décalée (`12px 16px 0`) et du trait latéral (`.hero-photo-accent`) au profit d'un passe-partout blanc mat (`10px`), d'un filet hairline `#d4d8de`, d'un léger rayon unifié (`6px`) et d'une ombre ambiante maîtrisée (`0 20px 48px -16px rgba(22, 24, 29, 0.14)`), ancrant le portrait comme une véritable photographie de presse/cabinet.
2. **Filet Procédural Animé sur la Méthode & Section Sombre Sticky (`Nationalite.jsx`)** : Dans la section sombre `Naturalisation · 2026` (`#16181d`), la colonne éditoriale gauche reste fixe au scroll desktop (`position: sticky; top: 108px`), face aux 3 points statutaires (`B2`, `01`, `02`). Dans `La méthode`, les 5 étapes passent d'un filet supérieur uniformément bleu à un trait fin gris `#d4d8de` dynamisé par une barre supérieure `#0052ff` qui se trace séquentiellement à l'entrée dans le viewport.
3. **Dossier d'Orientation Tactile (`Diagnostic.jsx` & `BookingCalendar.jsx`)** : Transformation du questionnaire en un instrument juridique fluide (indicateur de phase + barre de progression animée + transition horizontale douce `AnimatePresence` + cartes d'options à anneau radio sur mesure), couplé à un agenda souverain dont chaque case jour/créneau atteint au minimum `44px × 44px` avec micro-retour tactile `Motion`.

---

## 2. Système de Design & Tokens (Source Unique de Vérité)

> Tous les composants (`Home`, `Nationalite`, `Diagnostic`, `Reservation`/`BookingCalendar`) consomment exclusivement les variables CSS définies dans [`tokens.css`](react-app/src/tokens.css) et complétées ci-dessous.

### 2.1 Palette & Matrice de Contraste WCAG 2.1 AA / RGAA (`>= 4.5:1`)

| Token CSS | Valeur Hex | Rôle sémantique | Surface cible & Ratio vérifié |
| :--- | :--- | :--- | :--- |
| `--slate-50` / `--parchment` | `#ffffff` | Fond principal pur (Hero, Méthode, Diagnostic, Agenda) | Fond de référence |
| `--slate-100` / `--parchment-warm` | `#f4f6f8` | Blanc perle / Anthracite très clair (Bandes alternées : TrustBand, Employeurs, FAQ, Footer haut) | Séparation architecturale sans ombre |
| `--slate-200` / `--parchment-deep` | `#e8ecf0` | Gris anthracite clair (pistes de progression, états secondaires neutres) | Surface inactive / piste |
| `--navy-ink` / `--blue-800` | `#16181d` | Gris anthracite profond — Encre principale & fond des sections sombres (`Naturalisation`, `Footer bottom`) | **17.5:1** sur `#ffffff` · **16.2:1** sur `#f4f6f8` (AAA) |
| `--slate-muted` / `--muted-ink` | `#4c535d` | Gris acier — Textes secondaires, légendes, labels mono | **7.7:1** sur `#ffffff` · **7.1:1** sur `#f4f6f8` (AAA) |
| `--muted-disabled` *(nouveau)* | `#5c6470` | Jours passés/indisponibles du calendrier sur `#ffffff` (remplace `#596872` légèrement verdâtre) | **5.9:1** sur `#ffffff` (AA+) |
| `--ribbon` / `--blue-700` | `#0052ff` | Bleu électrique principal (CTA primaires, filets actifs, numéros repères, jour sélectionné, anneau actif) | **5.24:1** sur `#ffffff` (AA texte · AAA large/UI) |
| `--ribbon-dark` / `--slate-400` | `#003ecb` | Bleu électrique soutenu au survol/actif des boutons et liens | **7.7:1** sur `#ffffff` (AAA) |
| `--patina-ink` | `#0042cc` | Bleu électrique profond pour petits textes (`< 18px`), dates disponibles et liens sur surfaces teintées (`#f4f6f8`, `#eef3ff`) | **7.6:1** sur `#eef3ff` · **6.95:1** sur `#f4f6f8` (AAA) |
| `--patina-pale` | `#eef3ff` | Voile bleu très pâle (créneaux/jours disponibles, option sélectionnée, encadré confirmation) | `#16181d` sur `#eef3ff` = **16.1:1** (AAA) |
| `--ribbon-on-dark` | `#609bff` | Bleu électrique lumineux sur fond anthracite sombre (`#16181d`) | **6.5:1** sur `#16181d` (AA+) |
| `--muted-on-dark` | `#b8c0cc` | Encre secondaire sur fond anthracite sombre (`#16181d`) | **9.8:1** sur `#16181d` (AAA) |
| `--line` | `#d4d8de` | Filet architectural (bordures de grille, séparateurs `1px`) | Rapport subtil structurel |
| `--field-line` | `#626b75` | Bordure des champs de formulaire (exigence WCAG 1.4.11 contraste graphique `>= 3:1`) | **5.3:1** sur `#ffffff` (AA UI) |
| `--line-on-dark` | `#343942` | Filets structurels dans `.naturalisation` (`#16181d`) | Séparation nette sur sombre |
| `--error-ink` / `--error-bg` | `#b3261e` / `#fdeeed` | Erreur formulaire | **5.6:1** sur `#fdeeed` (AA) |
| `--success-ink` / `--success-bg` | `#136c45` / `#e6f4ea` | Succès transmission / confirmation | **5.9:1** sur `#e6f4ea` (AA) |

> **Règle de contraste sur `#f4f6f8` et `#eef3ff`** : tout texte courant ou lien de taille `< 18px` posé sur `--slate-100` (`#f4f6f8`) ou `--patina-pale` (`#eef3ff`) doit utiliser `--patina-ink` (`#0042cc`, >= 6.9:1) ou `--navy-ink` (`#16181d`), plutôt que `#0052ff` (`4.84:1` sur `#f4f6f8` — conforme mais proche du seuil).

### 2.2 Typographie & Grammaire des Titres
- **Familles conservées** (`index.css`) :
  - `--font-display`: `"Fraunces", Georgia, serif` — Réglage optique recommandé sur les titres (`h1, h2, h3`) : `font-variation-settings: "SOFT" 0, "WONK" 0;` pour des empattements nets et architecturaux (sans rondeur molle).
  - `--font-body`: `"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` — Corps, boutons, libellés de formulaire, navigation.
  - `--font-mono`: `"IBM Plex Mono", ui-monospace, monospace` — Sur-titres `.eyebrow`, index tabulaires (`01`–`08`), légendes techniques, en-têtes jours agenda.
- **Échelle Typographique (`clamp()`)** :
  - **Hero H1** (`.hero-title`) : `clamp(2.5rem, 4.2vw, 4.25rem)`, `line-height: 1.07`, `letter-spacing: -0.032em`, `font-weight: 400`, `text-wrap: balance`.
  - **Section H2** (`.section-head h2`, `.naturalisation h2`, `.employers h2`) : `clamp(2rem, 3.4vw, 3.15rem)`, `line-height: 1.1`, `letter-spacing: -0.025em`, `font-weight: 400`.
  - **Card / Step H3** : `clamp(1.2rem, 1.5vw, 1.4rem)`, `line-height: 1.24`, `font-weight: 500`.
  - **Eyebrow unifié** (`.eyebrow`) : `font-family: var(--font-mono)`, `font-size: 0.72rem`, `letter-spacing: 0.11em`, `text-transform: uppercase`, `font-weight: 500`, couleur `--patina-ink` (`#0042cc`) sur clair / `--ribbon-on-dark` (`#609bff`) sur sombre.
  - **Chiffres** (`.path-number`, `.nationality-price`, calendrier, progression) : `font-variant-numeric: tabular-nums lining-nums`.
- **Grammaire Unifiée des En-têtes de Section (`.section-head`)** :
  Chaque section majeure suit exactement le même triptyque :
  1. `.eyebrow` mono uppercase (`#0042cc` ou `#609bff` sur sombre) — *catégorie juridique*
  2. `<h2>` Fraunces `400`, couleur d'encre neutre (`#16181d` ou `#ffffff`), avec `<em>` **strictement de la même couleur d'encre** (variation typographique pure par l'italique Fraunces, jamais de coloration bleu/orange AI-slop)
  3. `.section-intro` (`max-width: 54ch`, `1rem`, `line-height: 1.65`, `--muted-ink`).

### 2.3 Échelle d'Espacement, Rayons & Élévations (Homogénéité Stricte)
- **Grille d'espacement** : Multiple de `4px` (`8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px`).
  - Rythme vertical de section desktop : `padding-block: 88px` (`64px` sous `700px`).
  - Conteneur max : `1200px` (aligné standard DSFR XL), gouttières horizontales `clamp(20px, 4vw, 40px)`.
- **Rayons unifiés** (ajouter ces tokens dans `tokens.css` et supprimer les valeurs éparses `5px` / `12px` / `0px`) :
  - `--radius-xs: 4px` : cellules de calendrier, créneaux horaires, skip-link, petits badges.
  - `--radius-sm: 6px` : tous les boutons (`.btn`), champs texte (`input`/`select`/`textarea`), cartes d'options `.diagnostic-option`, encarts `.booking-confirmation`.
  - `--radius-md: 8px` : tous les blocs structurels encadrés (`.hero-photo-frame`, `.path-invitation`, `.nationality-fee-grid`, `.fiche`, `.booking-calendar`, `#contact .section-panel`, `.diagnostic-result`).
  - `--radius-pill: 9999px` : **uniquement** pour la barre de navigation flottante (`.floating-nav`) et son bouton pillule (`.nav-diagnostic`).
- **Ombres** :
  - Cartes éditoriales & grilles : `box-shadow: none` — la séparation repose sur `1px solid var(--line)` et l'alternance `#ffffff` / `#f4f6f8`.
  - Portrait Hero : `0 20px 48px -16px rgba(22, 24, 29, 0.14)` (subtile gravité sans décalage dur).
  - Panneau sur photographie (`#contact .section-panel`) : `0 24px 64px rgba(22, 24, 29, 0.22)`.
  - Navigation flottante (`.floating-nav`) : `0 8px 28px -6px rgba(22, 24, 29, 0.10)`.

### 2.4 États Interactifs & Focus Accessible (WCAG 2.1 AA / RGAA)
- **Focus clavier universel** :
  ```css
  :is(a, button, input, select, textarea, summary, [tabindex="0"]):focus-visible {
    outline: 2.5px solid var(--accent-ink);
    outline-offset: 3px;
    box-shadow: 0 0 0 1px var(--paper-fixed);
  }
  ```
  Sur fond sombre (`.naturalisation`, `.footer-bottom`), redéfinir `outline-color: var(--ribbon-on-dark)` (`#609bff`) et `box-shadow: 0 0 0 1px var(--navy-ink)`.
- **Boutons (`.btn`, `min-height: 48px`, `border-radius: var(--radius-sm)`, `font-weight: 500`)** :
  - `.btn-primary` : fond `#0052ff`, texte `#ffffff`, bordure `1px solid #0052ff`. Hover : fond `#003ecb`, bordure `#003ecb`. Active : `scale(0.985)`. Disabled : `opacity: 0.45`, `cursor: not-allowed`.
  - `.btn-outline` : fond `transparent`, texte `#16181d`, bordure `1px solid #626b75` (contraste bordure >= 3:1). Hover : fond `#eef3ff`, bordure `#0052ff`, texte `#0042cc`.
- **Cibles tactiles** : Aucun lien ou bouton interactif sous `44px × 44px` sur mobile et calendrier.

---

## 3. Spécification Section par Section

### 3.0 Navigation Flottante ([`navigation-menu.tsx`](react-app/src/components/ui/navigation-menu.tsx))
- **Surface** : `rgba(255, 255, 255, 0.94)` avec `backdrop-filter: blur(12px)`, bordure `1px solid rgba(22, 24, 29, 0.12)`, `--radius-pill`.
- **Contenu** : Monogramme (`40×40px` min-touch `44px`), max 5 liens texte (`#4c535d`, hover `#16181d`), état actif `[aria-current]` en `#0042cc` avec soulignement `2px` (`text-underline-offset: 6px`), CTA unique `.nav-diagnostic` en capsule `#0052ff` (hover `#003ecb`).
- **Interdit** : Jamais de lien `/admin` dans la barre publique.

### 3.1 `Hero` ([`Hero.jsx`](react-app/src/components/Hero.jsx))
- **Fond** : `#ffffff` pur (`padding: 136px 0 88px` desktop ; `108px 0 56px` mobile).
- **Grille** : `1.28fr 0.72fr`, `gap: 56px`, `align-items: center`.
- **Colonne gauche** :
  - `.eyebrow` : `Maître Moradéké Badirou · Barreau de Paris` (`#0042cc`, `IBM Plex Mono`).
  - `h1.hero-title` : `Devenez français.` / `<em>Ou vérifiez si vous l’êtes déjà.</em>` — **Correction majeure** : `.hero-title em` passe de `color: var(--accent-ink)` à `color: var(--text)` (`#16181d`), en italique Fraunces pur (`font-style: italic; font-weight: 400`). L'autorité du titre vient du contraste roman/italique en anthracite profond.
  - `.hero-specialty` : `#4c535d`, `0.88rem`, soulignée par un court filet gauche ou simple séparation nette (`margin-bottom: 24px`).
  - `.hero-lead` : `1.04rem`, `line-height: 1.65`, `#16181d` (ou `#2b303a`), `max-width: 48ch`.
  - `.hero-actions` : `display: flex; flex-wrap: wrap; gap: 12px;` — CTA primaire `"Faire mon diagnostic gratuit ↗"` (`.btn-primary`) + CTA secondaire `"Réserver un Bilan nationalité"` (`.btn-outline`).
  - `.hero-note` : `IBM Plex Mono`, `0.74rem`, `#4c535d` (`12 questions · Environ 3 minutes · Sans engagement`).
- **Colonne droite (Portrait conservé)** :
  - Image **obligatoire** : `/assets/img/moradeke-badirou-portrait.jpg` (`fetchPriority="high"`, `width="640"`, `height="853"`).
  - `.hero-photo-frame` : retirer `<span className="hero-photo-accent" />` (zéro side-tab stripe). Appliquer `background: #ffffff; border: 1px solid #d4d8de; padding: 10px; border-radius: var(--radius-md); box-shadow: 0 20px 48px -16px rgba(22, 24, 29, 0.14);`. Image interne avec `border-radius: 3px`.
  - `figcaption` : `IBM Plex Mono`, `0.7rem`, uppercase, `letter-spacing: 0.08em`, `#4c535d`, `margin-top: 12px`.

### 3.2 `Home` — Alternance Rythmique & `Nationalite` ([`Home.jsx`](react-app/src/pages/Home.jsx), [`Nationalite.jsx`](react-app/src/components/Nationalite.jsx))

Flux séquentiel conservé avec alternance nette **Blanc (`#ffffff`) / Blanc perle (`#f4f6f8`) / Anthracite sombre (`#16181d`)** :

1. **`TrustBand`** (passage de `#ffffff` vers **`#f4f6f8`**) :
   - Fond `--slate-100` (`#f4f6f8`), `border-block: 1px solid var(--line)`. Crée immédiatement un socle architectural distinct sous le Hero blanc.
   - Grille `repeat(4, 1fr)` (`2×2` sous `900px`) ; chaque item séparé par `1px solid var(--line)` : titre `strong` en `#16181d` (`0.85rem`, `font-weight: 600`), sous-titre `span` en `#4c535d` (`0.78rem`).
2. **`NationalityPaths` (`#nationalite`)** (Fond `#ffffff`) :
   - `.path-grid` (`repeat(3, 1fr)`, `column-gap: 36px`) : les 8 voies juridiques conservent leurs filets supérieurs (`1px solid #d4d8de`), numéro `01`–`08` en `#0052ff` (`Fraunces`, `1.45rem`, `tabular-nums`), titre `h3` (`#16181d`). Au survol/focus-within d'un `.path-item`, le filet supérieur passe à `border-top-color: #0052ff` (`transition: border-color 0.2s ease`) et la flèche `↗` glisse de `(3px, -3px)`.
   - 9e cellule `.path-invitation` : bloc d'aboutissement ancré (`background: #f4f6f8; border: 1px solid #d4d8de; border-top: 2.5px solid #0052ff; border-radius: var(--radius-md); padding: 28px;`) avec CTA `.btn-primary` vers `/diagnostic`.
3. **`Naturalisation` (`#naturalisation`)** (Fond **`#16181d`** Anthracite profond) :
   - Variables locales : `--text: #ffffff`, `--muted-ink: #b8c0cc`, `--accent-ink: #609bff`, `--line: #343942`.
   - `h2 em` : passe de `#609bff` à **`#ffffff`** (italique éditorial blanc pur) ; seul `.eyebrow` (`Naturalisation · 2026`), les repères (`B2`, `01`, `02`) et le soulignement du lien utilisent `#609bff` (contraste `6.5:1`).
   - **Desktop (`> 900px`)** : colonne gauche (`Naturalisation · 2026` + titre + intro + lien `#contact`) en `position: sticky; top: 108px; align-self: start;`.
   - `.source-note a` : couleur `#609bff` soulignée, hover `#ffffff`.
4. **`Method` (`#methode`)** (Fond `#ffffff`) :
   - Grille `repeat(5, 1fr)` (`3 cols` <= `1000px`, `1 col` <= `700px`).
   - Remplacer `border-top: 1px solid var(--ribbon)` (trop uniformément bleu) par `border-top: 1px solid #d4d8de` muni d'un pseudo-élément ou trait supérieur progressif `#0052ff` de `2px` (`scaleX(0 -> 1)` à l'apparition). Numéro `01`–`05` en `IBM Plex Mono` (`#0042cc`, `font-weight: 600`).
5. **`Honoraires` (`#honoraires`)** (Fond **`#f4f6f8`**) :
   - `.nationality-fee-grid` encapsulée dans `border-radius: var(--radius-md)` (`8px`), `overflow: hidden`, `border: 1px solid var(--line)`, fond des cellules `#ffffff`.
   - Premier palier ou palier d'entrée (`Bilan nationalité`) distingué sobrement par un léger bandeau supérieur interne `border-top: 3px solid #0052ff` (sans badge tape-à-l'œil). Prix en `Fraunces` (`tabular-nums`, `#16181d`).
6. **`Employers` (`#employeurs`)** (Fond `#ffffff` ou `#f4f6f8` — pour éviter deux `#f4f6f8` consécutifs si `Honoraires` est sur `#f4f6f8` : placer **`Honoraires` sur `#ffffff`**, **`Employers` sur `#f4f6f8`**, **`Competences` sur `#ffffff`**, **`Presentation` sur `#ffffff` ou `#f4f6f8`**, **`FAQ` sur `#f4f6f8`**, **`Contact` sur photo + panneau blanc**).
   - Vérification de l'alternance parfaite sur `Home` :
     - `Hero` (`#ffffff`) -> `TrustBand` (`#f4f6f8`) -> `NationalityPaths` (`#ffffff`) -> `Naturalisation` (`#16181d`) -> `Method` (`#ffffff`) -> `Honoraires` (`#ffffff` séparé par filet ou `#f4f6f8` — si `Honoraires` = `#f4f6f8`, alors `Employers` = `#ffffff`, `Competences` = `#f4f6f8`, `Presentation` = `#ffffff`, `FAQ` = `#f4f6f8`, `Contact` = Photo sombre + panneau blanc, `Footer` = `#f4f6f8` + `#16181d`). **Aucune section claire adjacente ne partage la même surface !**
   - Dans `Employers`, `h2 em` en `#16181d` italique, lien `.text-link` en `#0052ff` (sur `#ffffff`), tableaux `.employer-prices` avec prix en `tabular-nums`.
7. **`Presentation` (`#presentation`)** (Fond `#ffffff`) :
   - `.pull-quote` : `border-left: 2.5px solid #0052ff;` et texte de citation en **`#16181d`** (meilleure lisibilité éditoriale qu'un bloc entier en bleu).
   - `.fiche` : `background: #f4f6f8; border: 1px solid #d4d8de; border-radius: var(--radius-md);` ; `.fiche-label` et puces en `#0042cc` (`--patina-ink`).
8. **`FAQ` (`#faq`)** (Fond `#f4f6f8`) :
   - Questions dans un conteneur blanc `#ffffff` bordé `1px solid #d4d8de` (`border-radius: var(--radius-md)`) ou séparées par des filets nets `#d4d8de`, boutons `min-height: 56px`, chevrons/icônes `#0042cc`.
9. **`Footer`** :
   - Corps supérieur sur `#f4f6f8` (`border-top: 1px solid #d4d8de`), `.fiche-label` en `#0042cc`.
   - Bandeau bas `.footer-bottom` sur `#16181d`, textes `#e8ecf0`, liens légaux contrastés `>= 14:1`.

### 3.3 Page `/nationalite` ([`Nationalite.jsx`](react-app/src/pages/Nationalite.jsx))
- En-tête éditorial sobre sur `#ffffff` (fil d'Ariane vers `/` en `#0042cc`, titre `Fraunces` `#16181d`).
- Fiches détaillées `.nationality-detail` (`scroll-margin-top: 100px` pour éviter le chevauchement avec `.floating-nav`), séparées par `1px solid #d4d8de`, index `01`–`08` en `#0052ff`, chaque fiche incluant un lien clair vers `/diagnostic` ou `#contact`.

### 3.4 Page `/diagnostic` ([`Diagnostic.jsx`](react-app/src/pages/Diagnostic.jsx))
- **Gabarit** : Colonne centrée `max-width: 720px`, fond `#ffffff`, respirations généreuses (`padding-block: 132px 88px`).
- **Avertissement déontologique** (`.diagnostic-disclaimer`) : `background: #f4f6f8; border-left: 3px solid #0052ff; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; padding: 16px 20px;`.
- **En-tête de progression** (`.diagnostic-progress`) :
  - Indicateur `IBM Plex Mono` (`Question 01 / 12`, `tabular-nums`, `#4c535d`).
  - Barre visuelle custom (`height: 4px; background: #e8ecf0; border-radius: 9999px; overflow: hidden`) avec remplissage `#0052ff` animé (conserver l'attribut `aria-valuenow` / `<progress>` accessible pour lecteurs d'écran).
- **Carte de question** (`fieldset`) :
  - `legend` en `Fraunces` (`clamp(1.45rem, 2.5vw, 1.85rem)`, `line-height: 1.25`, `#16181d`).
  - `.diagnostic-option` : `min-height: 58px`, `padding: 16px 20px`, `border: 1px solid #d4d8de`, `border-radius: var(--radius-sm)` (`6px`), fond `#ffffff`.
    - Hover : `border-color: #0052ff`, `background: #f4f6f8`.
    - Sélectionnée (`.is-selected`) : `border: 1.5px solid #0052ff`, `background: #eef3ff`, texte `#16181d`, radio `accent-color: #0052ff`.
- **Actions** (`.diagnostic-actions`) : Bouton `Précédent` (`.btn-outline`) à gauche, `Suivant` / `Voir mon orientation` (`.btn-primary`) à droite.
- **Écran Résultats & Transmission Admin** :
  - Chaque `.diagnostic-result` en carte structurée (`border: 1px solid #d4d8de; border-radius: var(--radius-md); padding: 24px 28px; background: #ffffff;`).
  - Voie prioritaire/urgente (`.is-urgent`) : `background: #f4f6f8; border-color: #d4d8de; border-left: 3.5px solid #0052ff;`.
  - Formulaire de transmission au cabinet (`/admin/diagnostics`) : champs avec bordures `#626b75` (`border-radius: var(--radius-sm)`), message de confirmation dans un bandeau `#e6f4ea` / `#136c45` (`border: 1px solid #a8dab5`).

### 3.5 Section `#contact` — `Reservation` & `BookingCalendar` ([`Contact.jsx`](react-app/src/components/Contact.jsx), [`Reservation.jsx`](react-app/src/components/Reservation.jsx), [`BookingCalendar.jsx`](react-app/src/components/BookingCalendar.jsx))
- **Toile de fond** : `.section-photo-shared` avec voile anthracite progressif `linear-gradient(180deg, rgba(22, 24, 29, 0.52), rgba(22, 24, 29, 0.44) 50%, rgba(22, 24, 29, 0.64))`.
- **Panneau principal** (`#contact .section-panel`) : `background: rgba(255, 255, 255, 0.97)`, `border: 1px solid rgba(212, 216, 222, 0.9)`, `border-radius: var(--radius-md)` (`8px`), `box-shadow: 0 24px 64px rgba(22, 24, 29, 0.22)`.
- **Colonne informations cabinet** :
  - Médaillons `.icon-wrapper` : fond `#eef3ff`, bordure `1px solid #d4d8de`, icône `#0042cc`, `border-radius: var(--radius-sm)` (`6px`) ; hover `#0052ff` + icône `#ffffff`.
- **Calendrier Souverain (`.booking-calendar`)** :
  - Conteneur : `background: #ffffff; border: 1px solid #d4d8de; border-radius: var(--radius-md); padding: clamp(16px, 3vw, 24px);`.
  - En-tête mois : `Fraunces` `1.35rem` (`#16181d`), boutons flèches `40px × 40px`, fond `#f4f6f8`, `border-radius: var(--radius-xs)` (`4px`), hover bordure `#0052ff` + icône `#0042cc`.
  - En-têtes jours (`Lun`–`Dim`) : `IBM Plex Mono`, `0.72rem`, uppercase, `#4c535d`.
  - Cellules jours (`.calendar-days button`) : **`min-height: 44px`** (passage de `39px` à `44px`), `border-radius: var(--radius-xs)` (`4px`), `tabular-nums`.
    - **Indisponible (`:disabled`)** : fond `transparent`, texte `#5c6470` (`5.9:1`), pas de point indicateur.
    - **Disponible (`:not(:disabled)`)** : fond `#eef3ff`, texte `#0042cc` (`7.6:1`, `font-weight: 700`), point inférieur `4px` `#0052ff`.
    - **Sélectionné (`[aria-pressed="true"]`)** : fond `#0052ff`, texte `#ffffff` (`5.24:1`), ombre subtile `0 2px 8px rgba(0, 82, 255, 0.28)`.
  - Créneaux horaires (`.calendar-times`) :
    - Chips `min-height: 44px`, `padding: 8px 16px`, `border-radius: var(--radius-xs)` (`4px`), `border: 1px solid #0042cc`, fond `#ffffff`, texte `#0042cc`, `tabular-nums`.
    - Créneau coché (`input:checked + span`) : fond `#0052ff`, bordure `#0052ff`, texte `#ffffff`, `font-weight: 600`.
  - Bandeau de confirmation (`.booking-confirmation`) : `background: #eef3ff; border: 1px solid #0052ff; border-left-width: 3.5px; border-radius: var(--radius-sm); padding: 16px 18px; color: #16181d;` (titre en `#0042cc`).

---

## 4. Chorégraphie Motion (`motion/react` & `Reveal.jsx`)

> Standardiser sur `motion/react` (déjà installé via `"motion": "^12.42.2"` dans `package.json`). Envelopper la racine applicative dans `<MotionConfig reducedMotion="user">` et respecter `prefers-reduced-motion: reduce`.

| Élément / Séquence | Mécanisme & Déclencheur | Paramètres exacts (Durée, Courbe / Spring, Stagger) | Repli `prefers-reduced-motion` |
| :--- | :--- | :--- | :--- |
| **Hero au montage** (`Hero.jsx`) | Animation immédiate au mount (jamais bloquée par scroll observer) | Texte : `y: 12 -> 0`, `opacity: 0 -> 1`, `duration: 0.46s`, ease `[0.22, 1, 0.36, 1]`, stagger `0.06s` (eyebrow → h1 → spécialité → actions). Portrait : `scale: 0.985 -> 1`, `opacity: 0 -> 1`, `duration: 0.52s`, `delay: 0.12s`. | Apparition instantanée (`opacity: 1`, `y: 0`, `scale: 1`). |
| **Révélations au scroll** (`Reveal.jsx`) | `IntersectionObserver` (`threshold: 0.12`, `rootMargin: "0px 0px -40px 0px"`, `once: true`) | `opacity: 0 -> 1`, `translateY(14px -> 0)`, `duration: 0.44s`, `cubic-bezier(0.22, 1, 0.36, 1)`, paliers `delay`: `"1"`=`70ms`, `"2"`=`140ms`, `"3"`=`210ms`. | Classe `.is-visible` posée d'emblée ; aucune translation. |
| **Filet Méthode** (`Method` dans `Nationalite.jsx`) | `whileInView` (`viewport={{ once: true, amount: 0.25 }}`) sur la barre supérieure bleue des 5 étapes | `scaleX: 0 -> 1` (`transformOrigin: "left"`), `duration: 0.4s`, ease `[0.22, 1, 0.36, 1]`, `delay: i * 0.07s`. | Barre pleine affichée directement (`scaleX: 1`). |
| **Navigation Flottante** (`navigation-menu.tsx`) | `useScroll` + `useMotionValueEvent` | Collapse/expand spring existant (`stiffness: 340, damping: 30`), indicateur lien actif `layoutId="nav-active-underline"` (`stiffness: 420, damping: 34`). | Transitions coupées à `duration: 0`. |
| **Stepper Diagnostic** (`pages/Diagnostic.jsx`) | `AnimatePresence mode="wait"` au changement de question (`key={currentStep}`) | Entrée : `opacity: 0, x: 14 -> 0`. Sortie : `opacity: 1 -> 0, x: -14`. `duration: 0.22s`, ease `[0.22, 1, 0.36, 1]`. Barre de progression : `scaleX` / `width` `0.3s ease-out`. | Changement de question instantané sans translation `x`. |
| **Agenda & Créneaux** (`BookingCalendar.jsx`) | `AnimatePresence mode="wait"` sur la grille du mois + `motion.label` sur créneaux | Mois : `opacity: 0, y: 6 -> 0` (`0.18s`). Clic jour/créneau : `whileTap={{ scale: 0.96 }}` (`stiffness: 500, damping: 30`). Apparition créneaux & confirmation : `opacity: 0, y: 8 -> 0` (`0.22s`). | Aucune échelle ni translation ; affichage net immédiat. |
| **Accordéons FAQ** (`FAQ.jsx`) | `AnimatePresence` / `motion.div` sur l'ouverture des réponses | `height: 0 -> "auto"`, `opacity: 0 -> 1`, `duration: 0.24s`, ease `[0.22, 1, 0.36, 1]`, rotation icône `0 -> 180deg`. | Ouverture/fermeture instantanée. |

---

## 5. Checklist Concrète pour `frontend-engineer` (Zéro Ambiguïté)

1. **`react-app/src/tokens.css`** :
   - Ajouter les tokens de rayon unifiés : `--radius-xs: 4px; --radius-sm: 6px; --radius-md: 8px; --radius-pill: 9999px;`.
   - Ajouter les tokens sémantiques contrastés : `--muted-disabled: #5c6470;`, `--muted-on-dark: #b8c0cc;`, `--line-on-dark: #343942;`.
2. **`react-app/src/direction.css`** :
   - Typographie `Fraunces` : ajouter `font-variation-settings: "SOFT" 0, "WONK" 0;` sur `h1, h2, h3, .hero-title, .nationality-price, .diagnostic-form legend`.
   - **Neutraliser les `<em>` colorés AI-slop** : remplacer `color: var(--accent-ink)` sur `.hero-title em`, `.naturalisation h2 em` et `.employers h2 em` par `color: inherit` (garder uniquement `font-style: italic; font-weight: 400;`).
   - **Hero portrait** : supprimer la règle `.hero-photo-accent` (et retirer `<span className="hero-photo-accent" />` dans `Hero.jsx`). Sur `.hero-photo-frame`, appliquer `padding: 10px; border-radius: var(--radius-md); border: 1px solid var(--line); box-shadow: 0 20px 48px -16px rgba(22, 24, 29, 0.14);`.
   - **Alternance des surfaces** :
     - `.trust-band` : passer `background: var(--slate-100);` (`#f4f6f8`).
     - `.path-invitation` : `background: var(--slate-100); border: 1px solid var(--line); border-top: 2.5px solid var(--ribbon); border-radius: var(--radius-md); padding: 28px;`.
     - `.naturalisation` : `position: sticky; top: 108px; align-self: start;` sur le premier enfant direct au-dessus de `900px`, et `color: var(--muted-on-dark)` / `border-color: var(--line-on-dark)`.
     - `.nationality-fees` / `#honoraires` : fond `var(--slate-100)` (`#f4f6f8`), `.nationality-fee-grid` avec `border-radius: var(--radius-md); overflow: hidden;`, premier `.nationality-fee` souligné en haut (`border-top: 3px solid var(--ribbon)`).
     - `.employers` : fond `var(--parchment)` (`#ffffff`) afin d'éviter deux sections `#f4f6f8` consécutives après `#honoraires`.
     - `#presentation .pull-quote` : `border-color: var(--ribbon);` et `#presentation .pull-quote p { color: var(--text); }`.
     - `#presentation .fiche` : `background: var(--slate-100); border: 1px solid var(--line); border-radius: var(--radius-md);`.
   - **Homogénéité des rayons & focus sombre** :
     - Appliquer `border-radius: var(--radius-sm)` (`6px`) sur `.btn`, `.diagnostic-option`, `.booking-confirmation`, champs formulaires.
     - Appliquer `border-radius: var(--radius-md)` (`8px`) sur `.booking-calendar`, `#contact .section-panel`, `.diagnostic-result`.
     - Appliquer `border-radius: var(--radius-xs)` (`4px`) sur `.calendar-days button`, `.calendar-heading button`, `.calendar-times span`, `.skip-link`.
     - Ajouter la règle focus-visible sur fond sombre (`.naturalisation :focus-visible, .footer-bottom :focus-visible { outline-color: var(--ribbon-on-dark); box-shadow: 0 0 0 1px var(--navy-ink); }`).
   - **Agenda (`BookingCalendar`)** :
     - Monter `.calendar-days button` de `min-height: 39px` à `min-height: 44px`, et `.calendar-heading button` à `40px × 40px` (`background: var(--slate-100)`).
     - Remplacer `color: #596872` sur `.booking-calendar button:disabled` par `color: var(--muted-disabled)` (`#5c6470`).
     - Dans `.calendar-times input:checked + span`, passer de `var(--patina-ink)` à `background: var(--ribbon); border-color: var(--ribbon); color: white;` pour harmoniser l'état actif avec les jours sélectionnés.
   - **Diagnostic (`Diagnostic.jsx` + `direction.css`)** :
     - Envelopper le contenu dans `max-width: 720px; margin-inline: auto;` ; estiliser `.diagnostic-disclaimer` avec fond `#f4f6f8` et bordure gauche `3px solid #0052ff` ; ajouter état hover/selected net (`border: 1.5px solid #0052ff; background: var(--patina-pale)`).
3. **Composants React (`App.jsx` / `Hero.jsx` / `Nationalite.jsx` / `Reveal.jsx` / `Diagnostic.jsx` / `BookingCalendar.jsx`)** :
   - Envelopper l'application avec `<MotionConfig reducedMotion="user">` depuis `"motion/react"`.
   - Dans `Hero.jsx` : supprimer `<span className="hero-photo-accent" aria-hidden="true" />` ; remplacer les reveals scroll du hero par un montage `motion.div` immédiat respectant `prefers-reduced-motion`.
   - Dans `Nationalite.jsx` (`Method`) : ajouter un trait supérieur `#0052ff` animé (`scaleX: 0 -> 1` via `motion.span`) sur chaque `<li>`.
   - Dans `pages/Diagnostic.jsx` et `components/BookingCalendar.jsx` : intégrer les transitions `AnimatePresence mode="wait"` et `whileTap` spécifiées en Section 4.
   - Vérifier en fin de build : `npm run check` (`security:source`, `test`, `lint`, `build`, `security:dist`) passe sans régression.
