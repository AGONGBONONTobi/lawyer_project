# Brief de Reprise — Refonte Finale (`refonte-v3`) · Cabinet Maître Moradéké Badirou

Ce document résume tout le contexte technique, créatif et fonctionnel pour reprendre immédiatement la refonte dans une nouvelle session ou avec un autre agent.

---

## 1. Contexte Projet & Branches Git

- **Workspace** : `/home/agongbonontobiprince/lawyer_project` (application React/Vite dans `react-app/`)
- **Stack installée** : React 19, Vite 8, Tailwind CSS 4, `three` (déjà installé), `motion` (`motion/react`), `gsap`, `lucide-react`, `@radix-ui/react-accordion`, `puppeteer-core`.
- **Règle Git absolue** : **NE JAMAIS pousser ni merger sur `main`**.
- **État des branches** :
  - `dev` (`bd375208`) : Refonte V1 validée (*Polène Paris × Norm Architects*, 100 % clair, 8/8 photos Voies, `npm run check` vert).
  - `refonte-v2` (`0bdccf1b`) : Refonte V2 validée (*IMK.ca × Maison Badirou*, plateaux pierre chaude + blanc, `npm run check` vert).
  - **`refonte-v3` (branche active)** : Dernière refonte demandée — en phase d’**exploration créative libre** avant implémentation finale de la direction choisie.

---

## 2. Ce que je demande (Objectif & Exigences Créatives)

1. **Vraie refonte « Page Blanche » (ne PAS construire par-dessus l’existant)** :
   - Oublier l’ancien squelette en 11 sections empilées et ne pas se contenter de surcharger les anciens CSS (`direction.css`, `maison-editorial.css`, `imk-refonte.css`).
   - Repenser entièrement la **structure des composants**, la **navigation**, le **rythme visuel** et l’**expérience utilisateur** section par section.
2. **Objectif final : un ensemble sobre, statutaire et cohérent (niveau Awwwards SOTD)** :
   - Ne pas s’enfermer dans le respect trop rigide d’une ancienne palette ou d’une règle figée si cela nuit à l’harmonie globale.
   - Viser une **sobriété architecturale mémorable** (zéro effet gadget, zéro néon sci-fi, zéro bloc cliché d’avocat, zéro texte « AI-slop »).
3. **Three.js + Motion Design + Composants 21st.dev** :
   - **Three.js est validé et apprécié** : l’utiliser comme signature vivante et sobre (shader organique, sculpture 3D ou architecture lumineuse synchronisée au scroll et au curseur).
   - **Garde-fous techniques obligatoires** : `three` pur (pas de surcouche lourde), import dynamique asynchrone (`import("three")`), `dpr <= 1.5`, auto-pause hors écran (`IntersectionObserver` + `visibilitychange`), fallback propre sous `prefers-reduced-motion: reduce`, 0 erreur console.
   - Intégrer des micro-interactions soignées (`Motion.dev`, `GSAP`, `NumberTicker`, toggle interactif d’honoraires `2 160 € ↔ 2 010 €`).
4. **Processus obligatoire** :
   - **Toujours explorer et proposer visuellement d’abord** (maquettes HD / directions artistiques distinctes) avant d’écrire le code final.

---

## 3. Les 3 Propositions d’Exploration Libre Déjà Générées

Trois pistes radicalement différentes (affranchies de l’ancienne palette) ont déjà été explorées et illustrées :

1. **Proposition 1 — *Maison Nocturne***
   - *Palette* : Noir Velours `#101113`, Pierre de Lune `#ECEAE4`, Or Pâle `#C9B182`.
   - *Three.js* : Vague fluide de soie obsidienne & filet or pâle réactive au curseur.
   - *UX* : Dock flottant en verre fumé en bas d’écran + alternance rythmique sombre / pierre claire.
   - *Visuel généré* : `/home/agongbonontobiprince/.gemini/antigravity/brain/7d350427-d7a5-4769-92af-0e3fd82886ab/exp_v3_prop1_nocturne_1796427791000.jpg`

2. **Proposition 2 — *Palais Bleu Nuit & Ivoire***
   - *Palette* : Bleu Nuit Diplomatique `#0F1B2B`, Ivoire Papier Vergé `#F7F4EE`, Laiton `#B89B67`.
   - *Three.js* : Sphère armillaire / méridienne en laiton brossé 3D tournant au scroll devant une arche parisienne.
   - *UX* : Header souverain + Hero split asymétrique + mise en page éditoriale *Journal du Palais*.
   - *Visuel généré* : `/home/agongbonontobiprince/.gemini/antigravity/brain/7d350427-d7a5-4769-92af-0e3fd82886ab/exp_v3_prop2_palais_bleu_1796427793117.jpg`

3. **Proposition 3 — *Atelier Minéral & Verre Fumé***
   - *Palette* : Pierre Galet `#EAE8E3`, Ardoise Profonde `#24302D`, Blanc Pur `#FFFFFF`, Encre `#141414` (zéro dorure excessive).
   - *Three.js* : 3 monolithes de verre fumé & travertin en apesanteur qui s’écartent au scroll.
   - *UX* : Minimalisme architectural contemporain (*Studio Ko / Aesop*), grands tableaux sans bordure.
   - *Visuel généré* : `/home/agongbonontobiprince/.gemini/antigravity/brain/7d350427-d7a5-4769-92af-0e3fd82886ab/exp_v3_prop3_mineral_1796427805469.jpg`

*(Vous pouvez soit choisir l’une de ces 3 pistes, soit demander au nouvel agent d’en proposer 3 nouvelles encore différentes avant de coder.)*

---

## 4. Contenu Métier & Contraintes Non-Négociables à Préserver

Quel que soit le design retenu, le site final doit impérativement conserver :

- **Identité & Déontologie (RIN art. 10.2)** : Maître Moradéké Badirou, Avocate au Barreau de Paris (`2 Rue Mariotte, 75017 Paris`, `06 71 42 96 95`, `moradeke.badirou@avocat.fr`, FR / EN / IT, cabinet ou visio). **Interdiction stricte** d’utiliser les mots *« spécialiste »* ou *« spécialisée »*.
- **Promesse humaine centrale** : Accompagnement personnel de **A à Z** directement avec Maître Badirou.
- **Les 8 Voies vers la Nationalité (Code civil Art. 18 à 24-2 + Réforme 2026 Niveau B2 & Examen civique)** : toutes les **8 photos 2K** sont déjà prêtes dans `react-app/public/assets/img/` (`voie-01-filiation.jpg`, `voie-possession-rue-2k.jpg`, `voie-reintegration-parc-2k.jpg`, `voie-04-ascendant.jpg`, `chapitre-sejour-cafe-2k.jpg`, `voie-06-mariage.jpg`, `droit-famille-paris-2k.jpg`, `u10-facade-balcons.jpg`).
- **Urgence OQTF (Loi 2024-42)** : 3 délais (`48H` rétention / `7 JOURS` assignation ou détention / `1 MOIS` cas général), 3 réflexes immédiats, glossaire *« En clair »* (Recours & Effet suspensif), appel direct.
- **Titres de séjour** : Renouvellement (ANEF / récépissé), Vie familiale, Salarié & Passeport Talent, Carte de résident 10 ans (B1 & examen civique).
- **Employeurs & DRH** : Audit avant embauche `300 € HT` (déduit) + Forfait changement de statut `1 500 € HT`.
- **Honoraires** :
  - Bilan nationalité 1h : `150 € TTC` (déduit du forfait).
  - Forfait naturalisation : `2 160 € TTC` (`1 800 € HT`, `3 × 720 €` sans frais) — avec toggle interactif **« Bilan 150 € déjà effectué ? »** recalculant `2 010 € TTC` (`3 × 670 €`) + option Francisation `+ 360 € TTC`.
  - Recours refus / ajournement : `Dès 1 800 € TTC` (`1 500 € HT`).
  - Mentions RIN obligatoires (convention écrite préalable, hors débours/traductions, aucun résultat garanti).
- **Fonctionnalités & Routes** :
  - Diagnostic gratuit 3 min (`/diagnostic`), page détaillée `/nationalite`, `/mentions-legales`, `/confidentialite`, back-office `/admin/*` (dont `DomainCards` lié à `/admin/domaines`).
  - Agenda **Calendly** (`CalendlyEmbed.jsx` via `VITE_CALENDLY_URL`) + formulaire **EmailJS**.
- **Validation technique obligatoire avant commit** :
  - Lancer `npm run check` dans `react-app/` (`security:source`, **17/17 tests**, `oxlint` 0 erreur, `vite build`, `security:dist`).
  - Vérification visuelle live sous Chrome (0 erreur console, rendu WebGL vérifié).

---

## 5. Prompt Prêt à Copier-Coller pour Continuer Ailleurs

```text
Lis le fichier /home/agongbonontobiprince/lawyer_project/HANDOFF_REFONTE_V3.md.
Nous sommes sur la branche git `refonte-v3` (ne jamais toucher `main`).
Je veux une vraie refonte « page blanche » (ne pas empiler par-dessus l'ancien layout) pour le site de Maître Moradéké Badirou, avec Three.js, Motion.dev et des composants soignés, dans un ensemble sobre, statutaire et cohérent (niveau Awwwards).
Avant d'écrire du code, présente-moi une exploration créative avec des propositions visuelles distinctes (ou pars de la Proposition [1 / 2 / 3] du handoff) et attends mon feu vert.
```
