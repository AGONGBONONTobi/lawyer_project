# Archive Versionnée — `ScrollStoryShowcase` v1 (« Cartes Sticky Empilées »)

- **Version** : `v1.0` (sauvegardée le 2026-11-26 sur branche `dev`, base commit `762b6e1c`)
- **Composant source** : `react-app/src/components/ScrollStoryShowcase.jsx` → archivé dans `ScrollStoryShowcase.v1.jsx`
- **Styles source** : `react-app/src/direction.css` (lignes 6780–7035) → archivés dans `story-v1.css`
- **Description** : 3 cartes plein écran (`100svh - 2 * var(--shell-gutter)`) en `position: sticky` empilées avec réduction d'échelle (`scale: 1 → 0.92`) et voile vert forêt (`shade: 0 → 0.35`) au scroll via `motion/react`, accompagnées d'une pilule d'index flottante (`01 / 02 / 03`) à droite.

## Restauration rapide

Pour restaurer intégralement la v1 :
1. Copier `ScrollStoryShowcase.v1.jsx` vers `react-app/src/components/ScrollStoryShowcase.jsx`.
2. Remplacer le bloc `/* ── Chapitres ... */` dans `react-app/src/direction.css` par le contenu de `story-v1.css`.
