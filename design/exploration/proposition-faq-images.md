# Proposition : FAQ et cohérence des images

## 1. FAQ : direction « la question telle qu'on la pose », avec la ligne de réponse de l'avocate

**Combinaison retenue** : B (3 thèmes, sans tags, titre dynamique) + C (colonne de lecture large, formulations prudentes) + le top 3 du Noob (ligne Urgence, grandes questions, carte Bilan). La piste A (deux colonnes Forêt/Ivoire) est écartée : sur mobile elle redouble la hauteur, et elle sépare Karim d'Aminata alors que le cabinet traite les deux.

**Coque** : 1560 px, comme le hero. Rayon 32 px, une seule police (Plus Jakarta Sans).

**Desktop (≥1024 px)**
- En-tête : titre dynamique en 44/48 px 700 Forêt (« 9 questions sur le séjour, la nationalité et le coût », le nombre suit le filtre). L'eyebrow décoratif disparaît.
- Filtres : trois onglets de 56 px de haut avec le nombre, « Séjour & OQTF (5) · Nationalité (4) · Coût (3) », plus « Toutes ». Chacun a une ligne d'intention de 16 px dessous (inspiré Wise).
- Colonne gauche, 8/12 : l'accordéon. Questions Plus Jakarta 600 à 22/28 px, numéro « 01 » à 14 px en Terracotta (#C95B34 sur Ivoire : 4,0:1, donc réservé aux grands corps, jamais en petit), pastille Soleil « + » de 48 px. Réponses 18/28 px en Forêt (≈12:1), largeur maximale 68 ch, séparateurs fins de 1 px.
- Colonne droite, 4/12 : carte Bilan sticky (`top: 96px`) avec une vraie photo (portrait de l'avocate, `moradeke-badirou-portrait.jpg`), fond Forêt, rayon 32 px, hauteur égale à celle de l'accordéon, un seul CTA « Bilan 150 € TTC » (le 06 71 42 96 95 reste en lien texte). Le pitch n'apparaît qu'ici, plus de répétition.
- Contenu : une seule question ouverte à la fois (Radix `type="single" collapsible`, motion sur `--radix-accordion-content-height`, 240 ms, cubic-bezier(0.22,1,0.36,1)).

**Mobile (360–390 px)**
- Filtres : une rangée de 48 px qui défile horizontalement avec le nombre.
- Questions 19/26 px, zone tactile de 56 px, réponses 17/27 px.
- La carte Bilan passe sous l'accordéon, pleine largeur, hauteur libre.
- **Ligne Urgence** (première ligne, ouverte par défaut) : fond Terracotta pâle #F6DDD2 avec bordure Terracotta de 2 px, texte Forêt. Question : « J'ai reçu une OQTF : que faire maintenant ? ». Réponse reprise de `Nationalite.jsx` (OQTF_DELAIS) : « Photographiez l'arrêté complet (recto/verso et mention d'heure de remise) et appelez le cabinet sans attendre. » Bouton « Appeler le 06 71 42 96 95 » de 56 px dedans.
- Reduced-motion : ouverture instantanée. Les réponses restent dans le HTML. Balisage JSON-LD FAQPage.

**Questions (9)** : sources existantes uniquement.
- Séjour & OQTF (5) :
  1. « J'ai reçu une OQTF : que faire maintenant ? » (OQTF_DELAIS, action).
  2. « Quel délai pour contester une OQTF ? » : « 48 heures, 15 jours ou 30 jours selon la procédure indiquée dans l'arrêté » (délais de `Nationalite.jsx`, gloss « juge unique : un seul juge examine votre dossier » repris tel quel).
  3. « Que veut dire effet suspensif ? » (glossaire existant : « tant que le juge n'a pas statué, vous ne pouvez pas être éloigné »).
  4. « Je suis étudiant et j'ai un contrat : quel titre ? » : texte de la carte « Étudiant → Salarié · Passeport Talent ».
  5. « Comment accéder à la carte de résident 10 ans ? » : texte de la carte existante.
  Dernière phrase de chaque réponse : « selon votre situation, le cabinet confirme au rendez-vous » (RIN).
- Nationalité (4) : « Suis-je déjà français ? », « Quel niveau de français en 2026 ? », « Qui passe l'examen civique ? », « Frère ou sœur français » (réponses de FAQ.jsx conservées).
- Coût (3) : « Comment fonctionnent les 150 € TTC déduits ? », « Demande ajournée ou refusée : quel délai ? » (déplacée en Nationalité, elle n'est pas un tarif), « Visio ou cabinet ? » (existantes).

Aucune nouvelle question sans source. **« Combien coûte un recours OQTF ? » : réponse à faire valider par la cliente** (aucun prix OQTF dans `new_direction/`).

## 2. Images, par priorité

**P1, RIN (immédiat)**
- `cabinet-paris17-salon.jpg` (Honoraires, Contact) : retirer du site. En attendant une vraie photo du cabinet, on utilise le portrait réel sur Contact et un aplat Forêt typographique (adresse, 2 rue Mariotte) sur Honoraires. Aucun alt ne dit « le cabinet ».
- `tribunal-administratif.jpg` : retirer, remplacer par un aplat Forêt avec le numéro « 48 h » en grand. Pas de fausse plaque.

**P2, contresens**
- OQTF fond : `paris-quais-seine.jpg` (quai de Seine).
- Frère ou sœur : génération A (frère et sœur adultes sur un banc de square), photo existante en attendant à recadrer sans le graffiti.
- Enfant adopté : génération B (mère et fils sur un quai de Seine), plus tard.
- Réintégration : `People_relaxing_in_Parisian_park_68c06a87_2K.jpg`. Possession d'état : `People_on_Parisian_street_4ded5e5d_2K.jpg`.

**P3**
- `p05-porte-verte` : recadrer sous le numéro et l'enseigne.
- `employeurs-rh` : génération C optionnelle ; à défaut, aplat typographique.
- `droit-commerce` : retirer (hors positionnement).
- Alts : à réécrire descriptifs, sans lieu ni « cabinet » non vérifiés.

**Demander à la cliente** : 2 photos réelles (le cabinet, sa porte au 2 rue Mariotte), à la place des générées.

## 3. À valider

1. Retire-t-on tout de suite les deux images RIN, avec le portrait et les aplats en attendant (recommandé) ?
2. Ouvre-t-on la FAQ sur la ligne Urgence Terracotta, ouverte par défaut (recommandé) ?
3. La carte Bilan de la FAQ porte-t-elle le portrait réel de l'avocate (recommandé) plutôt qu'une photo d'ambiance ?
