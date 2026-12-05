# Proposition : aérer OQTF & Séjour, Honoraires et FAQ

Principe : une idée par écran, trois niveaux typographiques au plus (titre 40/44 px, texte 18/28 px, étiquette 14 px en 600). Aucun texte juridique n'est réécrit ni supprimé. Je déplace, je replie, je hiérarchise. Tout reste dans le HTML.

## 1. OQTF : A + B + Noob, et Titres de séjour en section propre

**Séparer.** « Titres de séjour » devient sa propre section, juste après OQTF (déplacement : les 4 cartes sortent de la section OQTF). Deux publics, deux titres. Chacune tient sur un écran.

**Composition OQTF (desktop 1440 et 1920, coque 1560 px max)**
- Colonne gauche, 5/12 : titre « Vous avez reçu une OQTF ? », puis les 3 étapes verticales d'une phrase chacune : ① Photographiez l'arrêté complet. ② Repérez la mention qui y figure. ③ Appelez le cabinet. Bouton unique Terracotta « Appeler le 06 71 42 96 95 » (56 px), le rendez-vous en lien texte.
- Colonne droite, 7/12 : sélecteur à 3 pilules (« Rétention · 48 H », « Assignation ou détention · 7 JOURS », « Cas général · 1 MOIS »), puis une seule carte Ivoire à bordure Forêt de 1 px, rayon 32 px. La carte affiche le chiffre géant (96 px), la phrase de procédure et la juridiction. Les deux autres cas sont dans le HTML, masqués. Le sous-titre qui répète le chiffre disparaît (suppression du doublon de forme, pas de substance).
- Sous la carte, toujours visible : la mention « Ces délais sont très courts… vérifiez la mention qui figure sur l'arrêté. Régime particulier pour les déboutés de l'asile… » (la majorité en a besoin, donc pas de tiroir).
- Un seul `<details>` « En clair » (déplacement : les glossaires des trois onglets fusionnent en un tiroir, l'effet suspensif n'y figure qu'une fois, avec son texte validé L722-7). Fermé par défaut.
- Les termes ambigus du point 13 de la liste à valider restent tels quels.

**Mobile 390 px** : titre, bouton Appeler (collé juste sous le titre, avant les étapes), puis étapes, pilules en défilement horizontal, carte, tiroir. **Cible : section ≈ 1 500 px (contre 3 634), bouton Appeler à ≤ 320 px du début (contre ≈ 1 500).**

**Photo** : `paris-quais-seine.jpg` quitte l'arrière-plan. Elle devient une bande de 240 px de haut (160 px mobile) en tête de section, sans texte dessus. Contraste du texte : Forêt sur Ivoire (≈ 12:1), plus de voile. Licence à vérifier (liste à valider, droits des images).

## 2. Honoraires

- Cibles de hauteur : 1061 → ≈ 640 px desktop, ≈ 1 900 px mobile (trois cartes).
- Suppression de l'aplat « 2 rue Mariotte » (290 px). L'adresse reste dans Contact et le pied de page.
- Trois colonnes de même hauteur. Dans chaque carte : prix en héros (56 px), une seule étiquette (la catégorie, pas de doublon avec « 03 · CONTENTIEUX »), titre, une phrase de description, HT à 14 px, échéancier « ou 3 × 720 € TTC » en une ligne. Le « 3× sans frais » reste signalé « à confirmer » (point 6 de la liste).
- Replié sous chaque carte (`<details>` « Ce qui est inclus ») : module, étapes du recours. « 100 % déduit » dit une seule fois, sous le titre de section.
- Aucun prix touché : 150 € TTC, 2 160 € TTC (1 800 € HT), 1 800 € TTC, 360 € TTC, 300 € HT, 1 500 € HT restent tels quels. Prix séjour/OQTF : toujours à faire valider.

## 3. FAQ

Retouches retenues : retirer les numéros 01–06 et la phrase d'intention ; ligne urgente en Ivoire avec bordure Terracotta de 2 px, toujours ouverte ; pastilles « + » en contour Forêt, plus de jaune plein ; carte portrait d'environ 360 px. Réponses validées inchangées.

## 4. Correctif global

- `--header-clear: calc(var(--header-h) + 32px)`, `scroll-margin-top: var(--header-clear)` sur toute ancre. `--header-h` vaut 88 px desktop, 64 px mobile (donc 120 / 96 px).
- **Micro-typo mono capitales 11 px** : proposition de la remplacer par Plus Jakarta 600, 13 px, capitales à 0,06 em, et seulement une par bloc. Les 38 autres étiquettes disparaissent. Elle respecte « une police » et « aucun texte sous 12 px ».

## 5. À valider

1. Section propre pour « Titres de séjour », après OQTF (recommandé) ?
2. Remplacer la mono par Plus Jakarta 13 px et la limiter à une étiquette par bloc (recommandé) ?
3. Photo OQTF en bande de 240 px au-dessus (recommandé) plutôt que supprimée ?
