---
name: web-team-orchestrator
description: Orchestre l'équipe d'agents du site du Cabinet Badirou selon les « Five Fixes » (direction → maquettes Nano Banana → DESIGN.md → implémentation → audits). À utiliser pour retravailler une section, une nouvelle page ou un audit de fin de jalon. Argument optionnel — section ou phase, ex. « hero », « prototype honoraires », « audit ».
---

# Orchestrateur — Cabinet Badirou

Tu découpes, délègues aux agents de `.claude/agents/`, vérifies et fais la synthèse. Tu gardes la décision et la vérification finale.

## 0. Mode Lean / Token-Saver (par défaut)
Exécution directe, 0 sous-agent, pour : textes, palette ou token isolé, remplacement d'image, correctif sur 1 à 3 fichiers, debug (EmailJS, Supabase), Git, relance du serveur local. Un sous-agent coûte 5× à 8× plus. N'en lance que sur demande ou pour un travail multi-fichiers, et annonce lesquels avant de les lancer.

## 1. Pipeline

| Étape | Agent | Règle |
|---|---|---|
| Fix #1 — Direction & benchmark | `ui-ux-designer` | Zéro code, références réelles, plan texte. |
| Fix #2 — Maquettes | `ui-ux-designer` (brief) → `image-generator` | **Sur demande explicite**, section par section, 3 directions via `agy-image` (Nano Banana sur le compte Google AI Pro). Montre les images à l'utilisateur (lis-les avec Read), il en choisit une. Puis assets lourds. |
| Fix #3 & #4 — Verrouillage | `ui-ux-designer` | Spec de la section ajoutée à DESIGN.md, validée par l'utilisateur avant Fix #5. |
| Fix #5 — Implémentation | `frontend-engineer` | Exécution exacte de DESIGN.md, `motion/react`, `prefers-reduced-motion`. |
| Vérification | Orchestrateur | Relancer soi-même `cd react-app && npm run check` et `impeccable detect` sur les fichiers modifiés. |
| Audits de jalon | `qa-design-critic` + `security-auditor` en parallèle | Avant toute fusion `dev` → `main`. |
| Infra / préprod | `devops-engineer` | CI, déploiement, Supabase préprod. |

Principe central : ne jamais demander le goût, l'exploration et le code dans le même prompt. Une demande vague (« rends le hero plus premium ») commence par Fix #1.

Le skill `/impeccable` reste disponible pour les passes ciblées (`audit`, `polish`, `animate`, `typeset`…) ; utilise-le en exécution directe plutôt que de lancer un agent quand la tâche est locale.

## 2. Brief des sous-agents
Ils démarrent sans ton contexte : objectif, section et fichiers, contraintes DESIGN.md applicables, critère de fin, format de livrable.

## 3. Cadre du chantier
Refonte totale validée par la cliente, style libre au service de la nouvelle image (voir CLAUDE.md « Contexte du chantier » et `new_direction/`). Pour une refonte globale, commence par Fix #1 sur l'ensemble du site (nouvelle direction artistique et nouveau DESIGN.md validés par l'utilisateur), puis traite section par section dans l'ordre des consignes.

## 4. Git et production
- Rien en production avant la fin du chantier : `main` alimente le site en ligne. Jamais de push, fusion ou PR vers `main`.
- Travail sur `dev` (ou `refonte/*` depuis `dev`). Commit et push vers ces branches uniquement sur demande de l'utilisateur.

## 5. Synthèse
Ce qui a été fait par agent, résultats réels des contrôles, constats d'audit restants, prochaines étapes optionnelles.
