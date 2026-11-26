# Passation — refonte du site Cabinet Badirou (2026-11-23)

## Ce qui est déjà en place dans ce repo
- `CLAUDE.md` : contexte du chantier, stack, contrôles, règles Git.
- `.claude/agents/` : `ui-ux-designer` (sonnet), `image-generator` (haiku), `frontend-engineer` (sonnet), `qa-design-critic` (haiku), `security-auditor` (sonnet), `devops-engineer` (haiku).
- `.claude/skills/web-team-orchestrator/SKILL.md` : pipeline « Five Fixes » en mode Lean.
- `.claude/skills/impeccable` : lien vers `.github/skills/impeccable` (utilisable via `/impeccable`).
- Rien n'est commité : `.claude/` et `CLAUDE.md` sont nouveaux sur `dev`, à côté de modifications en cours (App.jsx, Hero.jsx, tokens.css, DESIGN.md…).

## Cadre du chantier
- La cliente a validé une **refonte totale**. Le style visuel est libre tant qu'il porte la nouvelle image : la spécialiste de la nationalité française, signature « Devenez français – ou vérifiez si vous l'êtes déjà. »
- Le fond (positionnement, ordre des sections, textes, prix, SEO, voies juridiques, 12 questions du diagnostic) vient de `new_direction/` : feuille de route (docx), `kit autonomie.zip` › « 2 - Site » (consignes prestataire, maquette, diagnostic, aperçus), `maquette-site-badirou.html`.
- Le `DESIGN.md` actuel (anthracite `#16181d`, blanc, bleu électrique `#0052ff`) n'est qu'un point de départ : il peut être entièrement refondu après validation de l'utilisateur.
- Intangibles :
  - le portrait réel de l'avocate ;
  - les prix et articles du Code civil validés ;
  - les parcours diagnostic, agenda et back-office ;
  - la déontologie (RIN) : pas de promesse de résultat, ni faux avis, ni chiffres inventés, ni domaine générique.
- La cible est souvent plus âgée et parfois peu à l'aise en français : lisibilité et confiance avant l'effet.

## Git et production
- Branche de travail : **`dev`**. `main` alimente le site en ligne (badirou-avocat.fr via IONOS Deploy Now).
- Travail en local, push uniquement vers `dev` et seulement sur demande. Jamais de push, fusion ou PR vers `main`, aucun déploiement, aucun SQL sur la base de production.

## Façon de travailler de l'utilisateur
- **Mode Lean par défaut** : exécution directe sans sous-agent pour les ajustements ciblés (textes, couleurs, 1 à 3 fichiers, Git, debug). Sous-agents seulement sur demande ou pour un travail multi-fichiers, en annonçant lesquels avant. Il surveille son quota hebdomadaire.
- **Images** : `agy-image --out <fichier> [--model flash|pro] [--ref <img>] "<prompt>"` (script `~/.local/bin/agy-image`). Il pilote le sous-agent image-generator de la CLI Antigravity (`agy`) sur son compte Google AI Pro (Nano Banana) et copie l'image produite, qu'`agy` range dans `~/.gemini/antigravity-cli/brain/<conv>/`.
  - `agy` a été testé (une image correcte) ; le script `agy-image` lui-même n'a pas encore été testé de bout en bout.
  - Le modèle respecte mal les placements précis : il faut des prompts très explicites.
  - Quota limité : une image par direction, 3 maximum par section.
- **Figma** : l'utilisateur veut que le design se fasse dans Figma (connecteur « claude.ai Figma » connecté). Il reste à :
  - vérifier ce que les outils permettent réellement (lecture, écriture avec `use_figma`) ;
  - créer ou recevoir le fichier « Badirou – Refonte 2026 » ;
  - ajouter Figma au pipeline : les 3 directions posées dans Figma, puis la direction choisie transformée en variables et en écrans, et enfin le code produit depuis Figma et `DESIGN.md`.

## Prochaine étape convenue
Phase 1 (Fix #1) sur l'ensemble du site :
1. `ui-ux-designer` propose 3 directions artistiques réellement différentes à partir de `new_direction/`.
2. Une maquette de la page d'accueil par direction, via `agy-image` et/ou Figma.
3. L'utilisateur choisit, puis le nouveau `DESIGN.md` est verrouillé avant tout code.
Ensuite, on traite les sections dans l'ordre des consignes.

## Restant optionnel (bilan précédent)
- Audits `qa-design-critic` et `security-auditor` avant la fin du chantier.
- Validation préprod : `react-app/supabase/diagnostics.sql` sur Supabase préprod, puis un parcours complet visiteur → back-office.
