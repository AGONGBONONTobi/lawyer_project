# Cabinet Maître Moradéké Badirou — consignes pour Claude

Site vitrine et outils (diagnostic nationalité, agenda, back-office) d'une avocate en droit de la nationalité française à Paris.

## Contexte du chantier
- **Refonte totale validée par la cliente.** Le style visuel est libre tant qu'il porte la nouvelle image : l'avocate en droit de la nationalité française et du séjour, signature « Devenez français – ou vérifiez si vous l'êtes déjà. » Ne jamais écrire « spécialiste » ni « spécialisée » sur le site : ces termes sont réservés aux titulaires d'un certificat de spécialisation (RIN art. 10.2).
- **Sources du fond (contenu et positionnement)** : `new_direction/Feuille-de-route-Nadia-Badirou.docx`, `new_direction/kit autonomie.zip` (dossier « 2 - Site » : consignes, maquette, diagnostic, aperçus), `new_direction/maquette-site-badirou.html`. Ordre des sections, textes, prix, SEO et voies juridiques viennent de là ; la forme visuelle est à réinventer.
- **Intangibles** : portrait réel de l'avocate, prix et articles du Code civil tels que validés, déontologie (RIN : pas de promesse de résultat, pas de faux avis ni de chiffres inventés, pas de domaine générique type « devenez-francais.fr »), parcours fonctionnels (diagnostic, agenda, back-office).
- **Rien ne va en production avant la fin du chantier.** Travail en local, push uniquement sur la branche de travail dédiée (`dev`).

## Stack
- `react-app/` — React 19, Vite, Tailwind 4, shadcn/Radix, `motion/react`, Supabase (`supabase/*.sql`, `functions/`)
- `fast_api/` — API Python
- `DESIGN.md` — spec visuelle : source de vérité pour l'implémentation (aucune improvisation dans le code). Elle peut être entièrement refondue en phase créative, avec validation de l'utilisateur.
- Tokens : `react-app/src/tokens.css`, `react-app/src/direction.css`

## Contrôles
- `cd react-app && npm run check` (secrets, tests, lint, build)
- `.github/skills/impeccable/scripts/impeccable detect <fichiers>` (anti-patterns UI)

## Orchestration
Équipe dans `.claude/agents/` : `ui-ux-designer`, `image-generator`, `frontend-engineer`, `qa-design-critic`, `security-auditor`, `devops-engineer`. Pipeline : skill `/web-team-orchestrator`. Passes UI ciblées : `/impeccable`.

**Mode Lean par défaut** : exécution directe sans sous-agent pour les ajustements ciblés. Sous-agents uniquement sur demande ou pour un travail multi-fichiers.

Images : `agy-image --out <fichier> [--model flash|pro] "<prompt>"` (Nano Banana via Antigravity, compte de l'utilisateur ; quota limité, une image par direction).

## Git
- `main` alimente le site en ligne (badirou-avocat.fr, IONOS Deploy Now) : ne jamais y pousser, fusionner ni ouvrir de PR vers `main` pendant le chantier.
- Travail sur `dev` (ou une branche `refonte/*` créée depuis `dev`), push uniquement vers ces branches, et seulement sur demande.
- Aucun déploiement, aucun SQL sur la base de production.
