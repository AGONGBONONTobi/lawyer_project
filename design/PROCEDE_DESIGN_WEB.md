# Méthode & Procédé de Direction Artistique Web — Refonte Cabinet Maître Moradéké Badirou

Ce document capture le **procédé exact** qui a permis de passer d'un rendu générique / rigide à une expérience web chaleureuse, cinématographique et cohérente de haut en bas.

---

## 1. Les 6 Principes Fondateurs (à retenir pour tout futur projet)

1. **Séparer strictement la Réflexion / Critique de l'Exécution (Zéro bricolage à l'aveugle)**
   - Ne jamais recoder une section « à l'instinct » après un retour négatif.
   - Faire d'abord intervenir un **Audit Critique sans complaisance (`qa-design-critic`)** + un **Benchmark de vrais sites existants (`ui-ux-designer`)** + un **Client Mystère humain (`visitor-empathy-critic`)**.

2. **S'inspirer de vrais sites primés, puis adapter l'âme au client (jamais de clone)**
   - **Structure & calme architectural** : inspiré de `kuemmerlein.de` (monogramme géométrique `MB•`, pilule de navigation flottante, grand format `1440px`, grands arrondis `28–32px`, beaucoup d'air).
   - **Température humaine & émotion** : au lieu du gris/jaune froid de la référence, bascule vers une palette chaleureuse (**Ivoire `#FAF8F4` · Vert Forêt apaisant `#1B312A` · Soleil doux `#F4E676` · Terracotta `#C95B34`**) et une **sans-serif géométrique humaine (`Plus Jakarta Sans`)**.
   - **Zéro PPRD (*Parler Pour ne Rien Dire*)** : 1 image forte + l'info clé retenue en 3 secondes (chiffre, prix, délai, article, action).

3. **Ancrer les visuels dans le réel (Vraies photos → Sublimation Nano Banana 2K)**
   - Partir de **vraies photos de lieux parisiens réels** (`Jardin du Luxembourg`, `Tuileries`, `Paris 17e`) ou de prompts 35mm Kodak Portra cohérents en lumière dorée, plutôt que des illustrations 3D abstraites ou des clichés juridiques (marteau/balance).
   - Toujours **inspecter visuellement** chaque photo avant intégration et **ne jamais mettre de voile sombre lourd sur les visages**, mais des dégradés ciblés qui protègent à la fois la beauté de la photo et la lisibilité WCAG AA du texte.

4. **Utiliser de vrais composants Motion Design & Bibliothèques UI modernes**
   - **Scroll-Linked Reveal (`motion/react` `useScroll` + `useTransform`)** : `ScrollStoryShowcase` fait passer les grandes scènes 2K de l'ombre/désaturation à la pleine lumière dorée avec recul cinéma (`scale: 1.1 → 1`) pendant que le texte émerge.
   - **React Bits (`AccordionGallery` avec GSAP)** : transforme une liste sèche de 8 éléments en **8 lames photographiques verticales** qui s'ouvrent en fluidité avec une barre éditoriale synchronisée.
   - **Cult UI (`ShiftCard`) & Spring `layoutId` / `AnimatePresence`** : interactions tactiles réelles (chaque clic sur `48H / 15 JOURS / 30 JOURS`, chaque filtre FAQ, chaque onglet Contact change réellement le contenu avec une physique fluide).

5. **Unifier 100 % de la page dans une seule grammaire visuelle**
   - Même largeur de coque (`1440px`), mêmes rayons (`24px–32px` cartes, `999px` pilules), même police (`Plus Jakarta Sans`) du Hero jusqu'au Footer — zéro rupture entre le haut et le bas.

6. **Se mettre dans la peau des vrais visiteurs (`visitor-empathy-critic`)**
   - Tester le site selon **2 profils émotionnels opposés** : la personne sereine qui prépare son projet (*Aminata*, nationalité) ET la personne en situation d'urgence sur mobile (*Karim*, OQTF 48h).
   - Vérifier à chaque étape : `npm run check` (sécurité source + tests unitaires + lint + build + sécurité dist).

---

## 2. Pipeline Reproductible (Étape par Étape)

```text
[1. Retour utilisateur / Critique]
        ↓
[2. Pause Code → Audit `qa-design-critic` + Benchmark `ui-ux-designer` (URLs réelles + composants React Bits / Cult UI / Aceternity)]
        ↓
[3. Validation utilisateur : choix du pattern + permission d'installer les composants + génération des visuels 2K sur Nano Banana]
        ↓
[4. Intégration propre (`frontend-engineer`) + Motion Design (GSAP + Motion.dev)]
        ↓
[5. Validation technique (`npm run check`) + Empathie Visiteur (`visitor-empathy-critic`) + Polissage lisibilité/contraste]
```
