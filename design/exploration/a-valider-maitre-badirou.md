# À valider par Maître Badirou avant mise en ligne

Corrections juridiques et déontologiques appliquées en local (lot v17). Règles transmises par un vérificateur (Légifrance, 26/11/2026). Rien n'est en ligne. Chaque ligne indique l'ancien texte, le nouveau texte, la source et les fichiers touchés. Les chemins sont relatifs à `react-app/src/`.

Sources citées : voir la liste en fin de document (S1 à S14).

## A. Délais de recours contre l'OQTF (loi n° 2024-42, en vigueur depuis juillet 2024)

Les délais « 48 h / 15 jours / 30 jours » sont obsolètes. Droit appliqué : 1 mois dans le cas général (jugement en 6 mois, formation collégiale) ; 7 jours en cas d'assignation à résidence ou de détention (jugement en 15 jours, juge unique) ; 48 heures en cas de placement en rétention. Sources : S1, S2, S3, S4 (CESEDA L614-1, L614-2, L614-3, L921-1, L921-2, R921-2-1 ; CJA R911-1).

| Élément | Ancien texte | Nouveau texte | Fichiers |
|---|---|---|---|
| Onglets de la section OQTF | « 48H · OQTF sans délai / assignation », « 15 JOURS · Recours procédure accélérée », « 30 JOURS · Tribunal administratif » | « 48H · Placement en rétention », « 7 JOURS · Assignation ou détention », « 1 MOIS · Cas général » | `components/Nationalite.jsx` (`OQTF_DELAIS`) |
| Procédure 48 h | « Requête en annulation à effet suspensif jugée en urgence par un magistrat désigné dès la notification en main propre, en retenue ou au centre de rétention. » | « Recours devant le tribunal administratif dans les 48 heures en cas de placement en rétention. » | idem |
| Procédure 7 jours | « Recours contentieux en procédure accélérée contre l’OQTF (avec ou sans délai de départ volontaire selon le motif préfectoral). » | « Recours devant le tribunal administratif dans les 7 jours en cas d’assignation à résidence ou de détention ; le jugement intervient en 15 jours. » | idem |
| Procédure 1 mois | « Requête au fond visant l’annulation du refus de titre de séjour et de l’obligation de quitter le territoire… » | « Recours devant le tribunal administratif dans le mois dans le cas général ; le jugement intervient en 6 mois. » | idem |
| Juridiction | 48 h : « Juge unique statuant en urgence » ; 15 j : « Formation à juge unique (audiencement rapide) » ; 30 j : « Formation collégiale (instruction écrite puis audience) » | 48 h : « Tribunal administratif compétent » (aucune formation affirmée, la règle transmise n'en indique pas) ; 7 jours : « … · Juge unique » ; 1 mois : « … · Formation collégiale » | idem |
| Glose « En clair » | « Effet suspensif » limité à la procédure 48 h ; gloses « Procédure accélérée », « Audiencement rapide », « Délai de départ volontaire », « Requête au fond », « Instruction écrite », « Magistrat désigné » | Supprimées. « Effet suspensif : tant que le délai de recours court, puis tant que le tribunal saisi n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée. » (pour les 3 onglets ; CESEDA L722-7) | idem |
| Mention sous les onglets | (aucune) | « Ces délais sont très courts et dépendent de votre situation : vérifiez la mention qui figure sur l’arrêté. Régime particulier pour les personnes déboutées de l’asile : à vérifier au rendez-vous. » | `components/Nationalite.jsx`, `direction.css` |
| Action immédiate | « Photographiez l’arrêté complet… » (onglet 1) | Conservée telle quelle. Les actions des onglets 2 et 3 sont inchangées. | idem |
| Métrique carte 01 | « OQTF : 48H · 15 JOURS · 30 JOURS » | « OQTF : 48 H · 7 JOURS · 1 MOIS » | `components/ScrollStoryShowcase.jsx` |
| FAQ « Quel délai pour contester une OQTF ? » | « Trois délais existent : 48 heures (OQTF sans délai / assignation), 15 jours… ou 30 jours… » | « Trois cas existent : 48 heures en cas de placement en rétention ; 7 jours en cas d’assignation à résidence ou de détention (jugement en 15 jours, à juge unique) ; 1 mois dans le cas général (jugement en 6 mois, en formation collégiale). Ces délais sont très courts et dépendent de votre situation : vérifiez la mention qui figure sur l’arrêté. Régime particulier pour les personnes déboutées de l’asile : à vérifier au rendez-vous. Selon votre situation, le cabinet confirme au rendez-vous. » | `components/FAQ.jsx` (et JSON-LD généré) |
| FAQ « effet suspensif » | « Dans la procédure à 48 heures, la requête en annulation est à effet suspensif : tant que le juge n’a pas statué, vous ne pouvez pas être éloigné. » | « Effet suspensif : tant que le délai de recours court, puis tant que le tribunal saisi n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée. Selon votre situation… » | `components/FAQ.jsx` |

Le grep final ne renvoie plus « 15 jours » que dans le délai de **jugement** de 15 jours (règle S2/S3), jamais comme délai de recours.

## B. Autres inexactitudes

| # | Ancien texte | Nouveau texte | Source | Fichiers |
|---|---|---|---|---|
| B1 | « Passeport Talent » | « carte de séjour talent » (badge, détail de la carte 03, FAQ) | loi 2024-42 art. 30 (S3) | `components/Nationalite.jsx`, `components/FAQ.jsx` |
| B2 | « Uniquement la naturalisation et la réintégration par décret. Les déclarations familiales (mariage, ascendant, frère/sœur) en sont dispensées. » | « En matière de nationalité : la naturalisation et la réintégration par décret. Les déclarations familiales (mariage, ascendant, frère ou sœur) en sont dispensées. Depuis le 1er janvier 2026, un examen civique est aussi exigé pour une première carte de séjour pluriannuelle ou une carte de résident. » | S6, S7 | `components/FAQ.jsx` |
| B3 | « Accès à la carte de résident 10 ans, vérification des conditions de séjour régulier et d’intégration. » | + « Une première carte exige notamment le niveau B1 de français et l’examen civique (dispense à partir de 65 ans). » (carte 04 et FAQ) | S6, S7, S8 | `components/Nationalite.jsx`, `components/FAQ.jsx` |
| B4 | Frère ou sœur : « …être majeur, résider en France depuis l’âge de 6 ans et y avoir suivi sa scolarité obligatoire. » | « Possible par déclaration (Art. 21-13-2 C. civ.), sous conditions : être majeur, résider en France de façon habituelle et régulière depuis l’âge de 6 ans, y avoir suivi sa scolarité obligatoire, et avoir un frère ou une sœur né en France et devenu français (art. 21-7 ou 21-11). Selon votre situation, le cabinet confirme au rendez-vous. » (FAQ et fiche de la voie) | S9 (service-public F33800), S10 | `components/FAQ.jsx`, `lib/nationalite.js` |
| B5 | « Par filiation (parent français) ou possession d’état : le cabinet vérifie… » | « Par filiation (parent français) : le cabinet vérifie vos actes d’état civil pour demander un Certificat de Nationalité Française (CNF). Le certificat de nationalité française est délivré par le directeur des services de greffe judiciaires du tribunal judiciaire (art. 31 C. civ.). » | S11 | `components/FAQ.jsx` |
| B6 | « Art. 18 à 21-15 » | « Art. 18 à 24-2 » (Honoraires et métrique de la carte 03) | S12 | `components/Honoraires.jsx`, `components/ScrollStoryShowcase.jsx` |
| B7 | « Art. 21-15 C. civ. » (naturalisation) | « Art. 21-15 et s. C. civ. » | S12 | `lib/nationalite.js` |
| B8 | « Le délai court dès la notification (recours hiérarchique RAPO ou tribunal selon l’acte)… » | « Un recours administratif préalable obligatoire (RAPO) est à adresser au ministre dans les 2 mois suivant la notification. Transmettez la décision immédiatement au cabinet. » | S12 | `components/FAQ.jsx` |

## C. Déontologie

| # | Ancien texte | Nouveau texte | Source | Fichiers |
|---|---|---|---|---|
| C1 | « Dès la notification d’une OQTF ou d’un refus, Maître Badirou vous répond directement. » | « Dès la notification d’une OQTF ou d’un refus, le cabinet vous rappelle dans les meilleurs délais. » (risque de publicité trompeuse sur la disponibilité) | RIN art. 10 (S13) | `components/ScrollStoryShowcase.jsx` |
| C2 | Formulaire « Autre demande » sans mention RGPD | « Vos données servent uniquement à traiter votre demande et ne sont jamais cédées. Sans suite, elles sont supprimées dans un délai maximal de 3 ans. En savoir plus : politique de confidentialité. » Lien vers `/confidentialite`. La durée de 3 ans est reprise de `lib/pagesLegales.js` (section « Durée de conservation »), rien n'est inventé. | RGPD ; pagesLegales | `components/Contact.jsx` |
| C3 | « Maître Moradéké Badirou, avocate… exerçant à titre individuel » | « Maître Moradéké Badirou, EI (entrepreneur individuel), avocate… exerçant à titre individuel », car les données indiquent un exercice individuel. SIRET, TVA, toque et assureur restent des placeholders `[à compléter : …]` visibles, rappelés dans un TODO en tête du fichier. | art. R526-27 C. com. (S14) | `lib/pagesLegales.js` |
| C3b | Mot « spécialiste » / « spécialisée » | Aucune occurrence dans `src/` ni `index.html` (grep = 0). | RIN 10.2 / 10.5 | — |

Note : le texte des pages légales peut aussi être en base Supabase (éditable depuis le back office) ; seule la valeur par défaut du dépôt a été modifiée. La base n'a pas été touchée.

## Points ouverts

1. **Délais OQTF et régime des déboutés de l'asile** (décret 2026-455) : seule la mention « à vérifier au rendez-vous » figure, sans détail. À faire valider, y compris l'absence de formation de jugement affirmée pour l'onglet 48 h.
2. **Intitulé de l'activité déclaré à l'Ordre** (RIN 10.2 / 10.5) : le hero dit « Avocate en droit de la nationalité française et du séjour ». À confirmer par rapport à ce qui est déclaré.
3. **SIRET, TVA, toque, EI** : placeholders encore à renseigner ; confirmer la mention « EI ».
4. **Médiateur de la consommation** : coordonnées indiquées dans les mentions légales, avec un « à vérifier » déjà présent.
5. **Disponibilité réelle** : « Le cabinet vous rappelle dans les meilleurs délais » doit refléter la pratique. Vérifier aussi les textes « sans attendre » et « Appeler directement ».
6. **« 3× sans frais »** (forfait naturalisation) : reprise d'un texte antérieur, à confirmer.
7. **Voie ascendant (21-13-1)** : conditions (65 ans, 25 ans de résidence) non vérifiées dans ce lot.
8. **Durées de conservation RGPD** : la durée de 3 ans vient de la page de confidentialité actuelle ; à confirmer. La région d'hébergement Supabase reste à vérifier.
9. **Réponse concrète à « Mon titre expire et la préfecture ne répond pas : que faire ? »** : la source ne contient aucune marche à suivre, la réponse dit seulement que le cabinet traite ces cas. À compléter par l'avocate.
10. **Prix séjour et OQTF** : aucun prix validé. La question « Combien coûte un recours OQTF ? » reste en TODO dans `FAQ.jsx`.
11. **« Passeport » dans le hero** : déconseillé ; il n'y figure plus (« carte de séjour talent » dans les cartes séjour).
12. **Aplat « 48 h » du domaine Droit des étrangers** (Domaines) : repris d'une demande antérieure ; il évoque le seul délai de rétention, à reconsidérer.
13. **Termes non glosés** (ambigus, laissés tels quels) : rétention, assignation à résidence, détention, mise en demeure préfectorale, carte de séjour talent, autorisation de travail.

## Sources

- S1 https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772744/
- S2 https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000049975158/
- S3 https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054209800
- S4 https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775212
- S5 https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049040321
- S6 https://www.service-public.gouv.fr/particuliers/vosdroits/F39426
- S7 https://www.immigration.interieur.gouv.fr/documentation/guides-textes-et-brochures/lexamen-civique-pour-demande-de-carte-de-sejour-pluriannuelle-csp-ou-de-carte-de-resident-cr.html
- S8 https://www.service-public.gouv.fr/particuliers/vosdroits/F2208
- S9 https://www.service-public.gouv.fr/particuliers/vosdroits/F33800
- S10 https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039368351
- S11 https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006420130
- S12 https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000699753/LEGISCTA000006083937/
- S13 https://codedeonto.avocatparis.org/index.php?option=com_deonto&view=articles&layout=pdf&id=161
- S14 https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000047776450

Le rattachement précis de chaque source à chaque ligne (S1 à S5 pour les délais et l'effet suspensif, S6 à S8 pour l'examen civique et les cartes, etc.) suit les règles reçues du vérificateur ; il est à confirmer en relecture par l'avocate.

## Droits des images
- `paris-quais-seine.jpg` (fond de la section OQTF) ressemble à une photo Wikimedia Commons : vérifier la source, la licence et l'attribution à afficher avant mise en ligne. Même vérification pour toute photo réelle non produite par le cabinet.

## Réorganisation v18 (déplacements, sans changement de fond)

Aucun texte juridique n'a été réécrit ni supprimé : les textes ont été déplacés ou repliés (ils restent dans le HTML). Aucun prix n'a été modifié.

| # | Élément | Avant | Après | Fichiers |
|---|---|---|---|---|
| 1 | 4 cartes « Titres de séjour » (Renouvellement, Vie familiale, Salarié & Statut, Carte de résident) | À l'intérieur de la section OQTF | Section propre `#titres-sejour` juste après OQTF, titre « Titres de séjour : 4 situations fréquentes. » (mots de l'ancien eyebrow). Textes des cartes et gloses ANEF / récépissé inchangés. | `components/Nationalite.jsx` (`TitresSejour`), `pages/Home.jsx`, `components/ui/navigation-menu.tsx` |
| 2 | Action immédiate « Photographiez l’arrêté complet (recto/verso et mention d’heure de remise) et appelez le cabinet sans attendre. » | Carte de l'onglet 48 H | Découpée en étapes ① et ③ de la colonne gauche (texte identique) ; ② « Repérez la mention qui figure sur l’arrêté. » reprend la mention validée. | `components/Nationalite.jsx` |
| 3 | Actions des onglets 7 jours et 1 mois (« Transmettez immédiatement… », « Rassemblez récépissés… ») | Bloc « Action immédiate » | Dernière ligne de la carte de l'onglet concerné, texte identique. | idem |
| 4 | Procédure et juridiction des 3 cas | 3 onglets en cartes + 3 colonnes de détail | 3 pilules commandant une seule carte ; les 3 panneaux restent dans le DOM (`hidden`). | idem |
| 5 | Mention « Ces délais sont très courts… déboutés de l’asile… » | Sous les onglets | Sous la carte, toujours visible, texte identique. | idem |
| 6 | Glossaires « En clair » des 3 onglets | 3 listes | Un seul `<details>` « En clair », fermé ; « Effet suspensif » (L722-7) n'y figure qu'une fois avec son texte validé ; autres termes : recours, tribunal administratif, juge unique, formation collégiale, arrêté, justificatifs d'attaches, récépissé, mémoire. | idem |
| 7 | Sous-titre « Délai impératif · 48 heures » etc. | Sous chaque onglet | Supprimé (doublon du chiffre, pas de substance). | idem |
| 8 | Photo `paris-quais-seine.jpg` | Fond de la section OQTF | Bandeau 240 px (160 px mobile) au-dessus de la section, sans texte ni voile, alt descriptif. | idem |
| 9 | Honoraires : 100 % déduit | Répété (badge, ligne d'accroche) | Une seule fois sous le titre : « Le Bilan est déduit à 100 % du forfait. » | `components/Honoraires.jsx` |
| 10 | Honoraires : checklist Bilan, échéancier 3 × 720 €, étapes du recours | Visibles | Dans un `<details>` « Ce qui est inclus » par carte ; ligne « ou 3 × 720 € TTC, sans frais » ajoutée (mêmes montants) ; la mention « sans frais » reste à confirmer. | idem |
| 11 | Aplat « 2 rue Mariotte » (Honoraires) | Dans la carte Bilan | Supprimé (l'adresse reste dans Contact et le pied de page). | idem |
| 12 | FAQ : numéros 01–06 et phrase d'intention | Affichés | Supprimés. Question Urgence : bloc toujours ouvert (Ivoire, bordure Terracotta 2 px). Réponses inchangées. | `components/FAQ.jsx` |
| 13 | Micro-typo mono 11 px | IBM Plex Mono capitales | Plus Jakarta Sans 600, 13 px minimum, capitales à 0,06 em ; `--font-mono` pointe sur la police du corps ; Plex retirée d'`index.html`. | `tokens.css`, `index.css`, `direction.css`, `index.html` |
| 14 | Menu | « Titres de séjour » → `#sejour-oqtf` | « Titres de séjour » → `#titres-sejour` ; « OQTF » → `#sejour-oqtf` | `components/ui/navigation-menu.tsx` |

## Retouches v19 (changements de texte et éléments à fournir)

| # | Ancien texte | Nouveau texte | Fichier |
|---|---|---|---|
| 1 | Titre Honoraires : « 3 prix clairs. Zéro surprise. » (contredisait la note « Hors frais administratifs & traductions ») | « 3 prix clairs, annoncés à l’avance. » | `components/Honoraires.jsx` |
| 2 | « sans frais » (« ou 3 × 720 € TTC, sans frais » ; FAQ « payable en 3× sans frais ») | Conservé tel quel : il vient du contenu validé. Il figure dans le point ouvert n° 6 (« 3× sans frais ») et nulle part ailleurs dans les points ouverts. | `components/Honoraires.jsx`, `components/FAQ.jsx` |
| 3 | Mention sous la carte OQTF : texte entièrement en gras | Même texte, mis en bloc (fond clair, marge intérieure) avec seul le début « Ces délais sont très courts et dépendent de votre situation : » en gras. | `components/Nationalite.jsx` |
| 4 | Glose « Recours » : « vous demandez au tribunal d’annuler la décision » | « vous demandez au juge d’annuler la décision » (texte validé en v17) | `components/Nationalite.jsx` |
| 5 | Glose « Tribunal administratif » : « …décisions de l’administration. » | « …décisions de l’administration, ici celles de la préfecture. » (rétabli) | idem |
| 6 | FAQ « Visio ou cabinet ? » : l'ancienne réponse commençait par « Oui : rendez-vous au cabinet… » | « Les deux : rendez-vous au cabinet (2 Rue Mariotte, 75017 Paris) ou en visioconférence, en français, anglais ou italien. » (changement de consigne, pour que la réponse corresponde à la question) | `components/FAQ.jsx` |

Éléments à fournir par la cliente (aucun changement de code, rien n'a été ajouté au site) :

- **Quelle mention de l'arrêté correspond à chaque délai ?** Les visiteurs ne savent pas quoi chercher : à fournir par Maître Badirou, formulation à valider (par ex. quelle phrase figure sur l'arrêté pour la rétention, l'assignation ou détention, le cas général).
- **Consigne concrète pour « Mon titre expire et la préfecture ne répond pas : que faire ? »** : la question est publiée mais sa réponse se limite à dire que le cabinet traite ces cas. Une consigne concrète est à fournir.
- **Un repère de prix séjour / OQTF, ou la mention « devis écrit avant tout engagement »** : aucun prix séjour ou OQTF n'est validé. À arbitrer.

Autres retouches techniques sans changement de texte : tokens de police (`--font-mono` renommé `--font-label`, déclarations Fraunces et Public Sans retirées de `tokens.css` et `index.css`, `direction.css` portant déjà Plus Jakarta Sans), typo de la section OQTF ramenée à 3 niveaux, pilules empilées sur mobile, filtres FAQ sur plusieurs lignes, en-tête mobile défilé en barre pleine largeur, photo de la carte 01 en bandeau sur mobile, portrait FAQ en 16/9 sur mobile, `role="group"` sur les groupes Honoraires, suppression de 9 règles CSS mortes (classes `.pull-quote`, `.fee-3x-bars`, `.cabinet-authority-badge`, `.contact-pass-summary`).
