# Phase 1 (Fix #1) — Trois directions artistiques pour la refonte

Cabinet Maître Moradéké Badirou, avocate à Paris 17e. Document de travail : rien n'est verrouillé, `DESIGN.md` et le code ne sont pas modifiés. L'utilisateur choisit, puis `DESIGN.md` est réécrit avant tout code.

---

## 0. Ce qui a été lu, ce qui ne l'a pas été

Lus : `CLAUDE.md`, `DESIGN.md` actuel, `.claude/HANDOFF-refonte.md`, `new_direction/maquette-site-badirou.html` (texte intégral, 13 sections), le portrait réel `/assets/img/moradeke-badirou-portrait.jpg` (900 x 1200 px, format 3:4).

Non lus : `Feuille-de-route-Nadia-Badirou.docx` et `kit autonomie.zip`. Cet agent n'a pas d'accès shell (ni `unzip`, ni lecteur docx), donc l'extraction vers le scratchpad `.../scratchpad/kit` n'a pas pu se faire. Les textes ci-dessous viennent de la maquette HTML, qui est elle-même le livrable du dossier « 2 - Site ». À vérifier avant verrouillage : que les consignes prestataire ne contredisent pas la maquette (ordre des sections, libellés, prix). Si l'utilisateur dézippe le kit, cette vérification prend 10 minutes.

Ce que dit le portrait, et qui sert de base à la direction A : pièce blanche à moulures, deux miroirs à liseré doré, chemise blanche, pantalon brun-terre cuite, vase vert sauge avec herbes sèches, parquet. La femme est à droite du cadre (visage vers x = 61 %, y = 39 %), le fond est clair et calme. Une photo claire, chaude, domestique : elle va mal avec un site noir et or ou bleu nuit, bien avec une palette crème / terre cuite / sauge.

### Contenu commun aux trois directions (non négociable, repris de la maquette)

| Élément | Texte |
| :--- | :--- |
| Nom (au-dessus) | Maître Moradéké Badirou |
| Mention en petit | Avocate en droit des étrangers |
| Repère | Avocate au Barreau de Paris – Paris 17e |
| H1 | Devenez français – ou vérifiez si vous l'êtes déjà. |
| Chapeau | Naturalisation, certificat de nationalité, réintégration, déclaration par un frère, une sœur ou un enfant français : il existe plus de chemins vers la nationalité française qu'on ne le croit. Je vous aide à trouver le vôtre, et à le sécuriser. |
| CTA 1 | Faire mon diagnostic gratuit → |
| CTA 2 | Réserver un Bilan nationalité (150 € TTC) |
| Sous-CTA | 3 minutes, 12 questions, sans engagement. Le diagnostic n'est pas une consultation juridique. |
| Bandeau confiance (4) | Barreau de Paris / FR · EN · IT / Cabinet ou visio / Prix annoncés |
| Voies (8 + 1) | Parent français (art. 18, 30-3, 21-14) ; possession d'état (21-13) ; perte de la nationalité (24-1, 24-2) ; enfant français, 65 ans et 25 ans de résidence (21-13-1) ; frère ou sœur (21-13-2) ; mariage (21-2) ; enfant adopté ou recueilli (21-12) ; naturalisation (21-15 et s.) ; + carte « Vous ne savez pas où vous en êtes ? » |
| Prix | Bilan nationalité 150 € TTC (1 h, déduit du forfait) ; forfait naturalisation 2 160 € TTC (1 800 € HT, en trois fois) ; recours dès 1 800 € TTC (1 500 € HT) ; option francisation + 360 € TTC (300 € HT) ; employeurs : audit 300 € HT, changement de statut 1 500 € HT |
| Ordre de la page | En-tête, Hero, Confiance, Voies, Naturalisation 2026 (3 points), Méthode (5 étapes), Honoraires, Employeurs, Autres domaines (4), Le cabinet, FAQ (7 questions), Contact + agenda, Pied de page |

### Règles communes aux trois directions

- Corps de texte 19 px minimum sur bureau, 18 px sur mobile, interligne 1,6. Seule exception : la mention « Avocate en droit des étrangers » et les références d'articles, plancher 16 px, graisse 600, contraste au moins 7:1.
- Cibles tactiles 48 x 48 px minimum (44 px est le seuil WCAG 2.2, on prend plus large pour un public âgé).
- Liens dans les paragraphes toujours soulignés (2 px, offset 3 px). Jamais d'information portée par la seule couleur.
- Focus clavier visible : contour 3 px, offset 3 px, couleur définie par direction (rapport au moins 3:1 sur le fond).
- Barre d'action fixe sur mobile (64 px de haut) avec les deux portes : « Diagnostic gratuit » et « Bilan 150 € ». Les deux portes sont aussi visibles dans l'en-tête bureau, dans le hero, après les voies, dans les honoraires et dans le contact.
- Numéro de téléphone 06 71 42 96 95 cliquable dans l'en-tête bureau et le pied de page (le public préfère souvent téléphoner).
- Aucun chiffre, avis, note ou compteur non fourni par la cliente. Aucune balance, Marianne, colonne antique, or, bleu nuit.
- Mouvement : jamais bloquant, joué une seule fois, durée 150 à 600 ms. Sous `prefers-reduced-motion: reduce`, tout apparaît immédiatement, sans translation ni échelle ; seules les transitions de couleur de 100 ms sur survol/focus restent.
- Rayons : définis par direction (jamais de coins arrondis généralisés). Ombres : aucune par défaut.

### Questions qui concernent les trois directions

1. Titre « spécialiste ». La consigne parle de « spécialiste de la nationalité française ». En droit français, « avocat spécialiste » est un titre protégé (certificat de spécialisation du CNB, 4 ans d'exercice minimum ; serment prêté en 2024 d'après la maquette). Le design n'emploie donc que « Avocate en droit des étrangers » et « se consacre à la nationalité », comme la maquette. À confirmer avec la cliente avant tout texte « spécialiste ».
2. Langues. La maquette annonce des rendez-vous FR / EN / IT. Pour un public parfois peu à l'aise en français, faut-il des pages d'accueil courtes en anglais et en italien ? Aucune direction ne l'inclut tant que ce n'est pas décidé.
3. La maquette prévoit Calendly ; le projet a un agenda souverain (`BookingCalendar`). Les trois directions dessinent l'agenda propre, pas Calendly.

---

## Direction A — « Le Salon » (cabinet en plein jour)

**Intention.** Un cabinet qui se présente comme il est : une pièce claire du 17e, une avocate debout dans son cadre, des teintes prises dans sa propre photo. On rassure par la chaleur et la lisibilité avant l'autorité.

**Pourquoi ce public.** Le public vient souvent avec des documents, de l'inquiétude, parfois la honte d'un refus. Un visage entier, net, sur fond clair, plus un texte serif de grande taille sur crème (contraste 15,6:1), ressemblent à une lettre d'un cabinet de confiance, pas à une plateforme. Aucun élément ne ressemble à une publicité.

### Palette (rapports calculés WCAG 2.1, luminance relative)

| Rôle | Hex | Usage | Rapport vérifié |
| :--- | :--- | :--- | :--- |
| Fond principal | `#FAF6EF` | Pages, hero | Référence (L = 0,925) |
| Fond bande | `#F1E9DC` | Honoraires, FAQ, pied de section | Référence (L = 0,821) |
| Encre | `#231C16` | Titres, texte | 15,6:1 sur `#FAF6EF` ; 13,9:1 sur `#F1E9DC` |
| Texte secondaire | `#5A4C41` | Chapeaux, légendes, sous-CTA | 7,7:1 sur `#FAF6EF` ; 6,9:1 sur `#F1E9DC` |
| Terre cuite (action) | `#9A4524` | Bouton principal, liens, chiffres romains | 6,0:1 sur `#FAF6EF` ; 5,4:1 sur `#F1E9DC` ; texte crème sur ce fond : 6,0:1 |
| Terre cuite foncée (survol) | `#7C3519` | Survol et appui du bouton | Texte blanc dessus : 8,8:1 |
| Sauge profond | `#2F5446` | Bande Naturalisation 2026, pied de page, focus | Texte `#FAF6EF` dessus : 7,9:1 ; sur `#FAF6EF` comme focus : 7,9:1 |
| Sauge pâle | `#DCE5DD` | Bandeau de confiance, option sélectionnée | Encre dessus : 13,0:1 ; texte `#DCE5DD` sur sauge profond : 6,6:1 |
| Bordure de champ | `#7A6A5B` | Champs agenda et diagnostic (1.4.11) | 4,8:1 sur `#FAF6EF` |
| Filet décoratif | `#D9CDBB` | Séparateurs 1 px | Décoratif, non porteur de sens |
| Erreur | `#A12622` | Messages (toujours icône + texte « Erreur : ») | 6,9:1 sur `#FAF6EF` |

Règle : sur fond sauge profond, le bouton est crème (`#FAF6EF`) avec texte encre (15,6:1), jamais terre cuite.

### Typographie (Google Fonts)

- Titres : **Fraunces** (axe optique `opsz` 9–144, axe `SOFT` à 50 pour des empattements un peu adoucis, `WONK` 0). Poids 400, italique 400 pour la deuxième moitié du H1, même couleur d'encre.
- Texte et interface : **Source Sans 3**, 400 / 600 / 700. Chiffres tabulaires pour les prix et l'agenda.
- Échelle bureau / mobile : H1 76 / 42 px (interligne 1,04) ; H2 48 / 32 px (1,1) ; H3 28 / 24 px ; corps 20 / 18 px (1,6) ; chapeau 22 / 20 px ; bouton 19 / 18 px, 600 ; mention en petit 16 px, 600, lettrage +0,06 em.
- Longueur de ligne : 62 caractères maximum (`max-width: 62ch`).

### Grille, composition, composant signature, mouvement

- Bureau 1440 : 12 colonnes, marges 80 px, gouttière 24 px, zone utile 1280 px. Tablette 768 : 8 colonnes, marges 40. Mobile 390 : 4 colonnes, marges 20, gouttière 16. Section : 120 px de padding vertical (bureau), 72 px (mobile).
- Rayons : 4 px sur boutons et champs, 0 ailleurs. Aucune ombre. Séparation par filets 1 px et changements de fond.
- Composant signature 1, « le portrait sans cadre » : la photo touche le bord droit et le haut de la fenêtre, sans passe-partout, sans ombre, sans trait décoratif, coins droits. La couleur du mur de la photo (crème) fond avec le fond de page.
- Composant signature 2, « le registre des prix » : les honoraires s'écrivent comme une carte de restaurant, libellé ........ prix, filets pointillés, pas de cartes.
- Composant signature 3, « le fil sauge » : un trait vertical 3 px `#2F5446` relie les 5 étapes de la méthode.
- Mouvement : (1) hero, texte puis portrait, opacité 0 → 1 et translation Y 12 px → 0, 400 ms, `cubic-bezier(.2,.7,.2,1)`, décalage 80 ms entre blocs, au chargement ; (2) sections suivantes, même apparition, une fois, quand 20 % entrent dans le viewport ; (3) fil sauge, `scaleY` 0 → 1 sur 800 ms, ease-out, au passage dans la fenêtre ; (4) survol bouton, fond 120 ms. Repli reduced-motion : tout affiché d'emblée, fil sauge déjà tracé.

### Page d'accueil, de haut en bas

**1. En-tête (80 px de haut, fond `#FAF6EF`, filet bas 1 px).** Bureau : à gauche « Moradéké Badirou » (Fraunces 26 px) ; au centre six liens 18 px (Les voies, Naturalisation 2026, Méthode, Honoraires, Le cabinet, FAQ) ; à droite le téléphone 06 71 42 96 95 (18 px, 600) et le bouton « Diagnostic gratuit » (hauteur 52, terre cuite). Mobile : wordmark à gauche, bouton « Menu » 48 px de haut avec libellé visible (pas seulement une icône à trois barres). Pas de barre flottante arrondie ni de flou.

**2. Hero (fond `#FAF6EF`, hauteur 720 px sous l'en-tête).** Bureau : texte en colonnes 1–7 (x 80 → 800), portrait en colonnes 9–12 étendues jusqu'au bord droit : rectangle x 900 → 1440, y 80 → 800, soit 540 x 720 (3:4), image non recadrée. Dans le texte, de haut en bas : repère « Avocate au Barreau de Paris – Paris 17e » (16 px, texte secondaire) ; nom « Maître Moradéké Badirou » (Fraunces 30 px, encre) ; « Avocate en droit des étrangers » (16 px, 600) ; espace 32 ; H1 en trois lignes (« Devenez français – » / « ou vérifiez si » / « vous l'êtes déjà. ») à 76 px, la deuxième partie en italique ; espace 24 ; chapeau 22 px, 6 lignes max ; espace 36 ; deux boutons côte à côte, hauteur 64, largeur 330 et 400 : « Faire mon diagnostic gratuit → » (plein terre cuite, texte crème) et « Réserver un Bilan nationalité – 150 € TTC » (contour 2 px encre, fond transparent) ; sous-CTA 18 px en texte secondaire. Mobile 390 : le portrait vient d'abord, pleine largeur 390 x 400 (recadrage 1:1 environ, centre du visage à 61 % x, 39 % y, `object-position: 61% 35%`) ; puis nom, mention, H1 42 px (4 lignes), chapeau 20 px, deux boutons pleine largeur empilés (hauteur 60, espace 12), sous-CTA.

**3. Confiance (bande `#DCE5DD`, hauteur 112).** Bureau : 4 colonnes égales (320 px), séparées par des filets 1 px `#2F5446` à 30 % ; chaque colonne : titre Fraunces 22 px (« Barreau de Paris », « FR · EN · IT », « Cabinet ou visio », « Prix annoncés »), sous-ligne 18 px. Mobile : 4 lignes empilées, 72 px chacune, titre à gauche et sous-ligne dessous.

**4. Voies (fond `#FAF6EF`).** Colonne titre : eyebrow « Nationalité française » (Source Sans 3, 16 px, 700, majuscules, terre cuite), H2 « Vous êtes peut-être déjà français. » 48 px, chapeau 22 px, tous en colonnes 1–7. Puis registre de 8 rangées séparées par un filet 1 px, chaque rangée 3 zones : colonnes 1–2 chiffre romain (i. à viii.) en Fraunces italique 56 px terre cuite ; colonnes 3–6 titre Fraunces 30 px (« Un de vos parents est français ») ; colonnes 7–12 paragraphe 20 px et, dessous, référence d'article en 16 px 600 (« Art. 21-13-2 du Code civil »). Aucun texte replié : tout est lisible sans clic. Rangée finale : bande `#F1E9DC`, « Vous ne savez pas où vous en êtes ? », « Répondez à 12 questions : le diagnostic vous indique les pistes à vérifier en priorité. », bouton « Faire mon diagnostic → ». Mobile : rangées empilées, chiffre romain 40 px au-dessus du titre.

**5. Naturalisation 2026 (fond sauge profond `#2F5446`, texte `#FAF6EF`).** Colonnes 1–5 : eyebrow « Naturalisation – ce qui change », H2 « En 2026, un dossier de naturalisation ne s'improvise plus. » (48 px), paragraphe, bouton crème « Vérifier mon éligibilité » ; cette colonne est collante (`position: sticky; top: 112px`) sur bureau. Colonnes 7–12 : trois points séparés par des filets, grand chiffre 01 / 02 / 03 en Fraunces 64 px `#DCE5DD`, titre 26 px, texte 20 px (« Le niveau B2 en français », « Des critères appliqués plus strictement », « Ajournement ou refus : il y a des recours »). Mobile : tout empilé, pas de collant.

**6. Méthode (fond `#FAF6EF`).** H2 « Une méthode en cinq étapes, du premier doute à la décision. » en colonnes 1–8. Fil sauge vertical à x = 120 (bureau), cinq stations : rond 20 px plein `#2F5446` ; à droite du fil, colonnes 3–9 : « Étape 1 » (16 px, 700, terre cuite), titre 30 px (« Le diagnostic »), texte 20 px ; espacement 56 px entre étapes. Colonnes 10–12 libres, pour respirer. Mobile : fil à x = 10, mêmes rangées.

**7. Honoraires (fond `#F1E9DC`).** H2 « Des prix annoncés, avant de commencer. » ; chapeau (convention d'honoraires signée avant toute diligence). Registre, colonnes 1–12, rangées de 112 px : « Bilan nationalité (1 heure, cabinet ou visio, déduit du forfait) ........ 150 € TTC » ; « Forfait naturalisation (soit 1 800 € HT, payable en trois fois sans frais) ........ 2 160 € TTC » en Fraunces 56 px pour le prix, rangée « phare » avec fond `#FAF6EF` et contour 2 px encre, et la liste des 5 prestations dessous en 2 colonnes ; « Recours (ajournement, irrecevabilité, refus) ........ dès 1 800 € TTC (1 500 € HT) ». Dessous, 3 lignes simples (Voies spécifiques, Option francisation + 360 € TTC, Aide juridictionnelle) en 3 colonnes de 4 sur bureau. Deux boutons : « Réserver mon Bilan » (terre cuite) et « Faire mon diagnostic gratuit » (contour). Engagement de la convention en 18 px. Mobile : chaque rangée du registre devient libellé au-dessus, prix en dessous, sans pointillés.

**8. Employeurs (fond `#FAF6EF`, filet haut).** Une bande pleine largeur sobre, colonnes 1–6 : eyebrow, H2 34 px « Vous voulez embaucher un jeune diplômé étranger ? », paragraphe, bouton contour « Parler de mon recrutement » ; colonnes 7–12 : trois lignes séparées par des filets (« Audit avant embauche – 300 € HT », « Forfait changement de statut – 1 500 € HT », « Contrats et contrôle des titres »). Cette bande est visuellement plus calme que la section Voies : le sujet est secondaire.

**9. Autres domaines (fond `#F1E9DC`).** H2 « Le cabinet vous accompagne aussi sur… » ; 4 domaines en grille 2 x 2 de listes à filet (pas de cartes, pas d'icônes) : Droit des étrangers, Droit de la famille, Droit commercial, Droit du travail, chacun avec son titre 28 px et sa phrase 20 px. Mobile : 1 colonne.

**10. Le cabinet (fond `#FAF6EF`).** Colonnes 1–4 : recadrage serré du même portrait (visage et épaules, 4:5, 400 x 500), sans cadre. Colonnes 6–12 : H2 « Maître Moradéké Badirou », mention en petit, citation « Défendre avec rigueur, conseiller avec clarté et agir avec détermination. » en Fraunces italique 28 px (sans trait latéral), deux paragraphes 20 px, puis liste simple des parcours en texte (CAPA 2022, EMLYON Business School, Français, English, Italiano) en lignes séparées par des points médians, pas en badges.

**11. FAQ (fond `#FAF6EF`).** H2 « Nationalité française : vos questions. » colonnes 1–4 (collant) ; accordéon colonnes 5–12, 7 questions, zone cliquable 72 px, question Fraunces 24 px, signe + / − de 28 px à droite avec libellé accessible, première question ouverte, réponse 20 px.

**12. Contact et agenda (fond `#F1E9DC`).** Colonnes 1–5 : eyebrow « Prendre rendez-vous », H2 « Réservez votre Bilan nationalité. », phrase, bouton contour « Faire mon diagnostic gratuit », coordonnées en liste (adresse 2 rue Mariotte 75017 Paris ; téléphone ; e-mail ; horaires lundi – vendredi, 9 h – 19 h). Colonnes 6–12 : l'agenda sur panneau `#FAF6EF`, contour 1 px `#7A6A5B`, titre « Bilan nationalité – 1 h – 150 € TTC », jours et créneaux en cases 56 x 56 px. Mobile : agenda sous les coordonnées, pleine largeur.

**13. Pied de page (fond `#2F5446`, texte `#FAF6EF`).** 4 colonnes (marque + phrase, Nationalité, Suivre le cabinet, Coordonnées) ; liens 18 px soulignés ; ligne basse mentions légales, politique de confidentialité, © 2026. Mobile : empilé.

### Prompt image (Nano Banana, à utiliser avec `--ref` sur le portrait)

> Desktop website mockup, 1440 by 900 pixels, flat UI screenshot, no browser chrome, no device frame. Background warm cream #FAF6EF. Top bar 80 px tall: left the wordmark "Moradéké Badirou" in a soft serif, center six small text links, right a phone number "06 71 42 96 95" and a terracotta #9A4524 button "Diagnostic gratuit". Below, a hero split in two: on the RIGHT, flush against the top-right and right edges of the screen, occupying x 900 to 1440, the reference photograph of the woman lawyer standing in a white Parisian room with two gold-rimmed mirrors, unframed, no border, no shadow, square corners. On the LEFT, text column 720 px wide, left-aligned, from top: a small line "Avocate au Barreau de Paris – Paris 17e", then "Maître Moradéké Badirou" in dark serif 30 px, then below it "Avocate en droit des étrangers" in small letters, then the huge headline in a dark brown #231C16 soft serif on three lines: "Devenez français –" / "ou vérifiez si" / "vous l'êtes déjà." with the last two lines in italic, then two paragraph lines of small text, then two rectangular buttons side by side with 4 px corners: a solid terracotta #9A4524 button with cream text "Faire mon diagnostic gratuit →" and an outlined 2 px dark button "Réserver un Bilan nationalité – 150 € TTC". Under the buttons one small grey line "3 minutes, 12 questions, sans engagement." Below the hero, a pale sage #DCE5DD strip with four columns separated by thin vertical lines: "Barreau de Paris", "FR · EN · IT", "Cabinet ou visio", "Prix annoncés". No icons, no gradients, no drop shadows, no cards, no rounded containers, no gold, no navy, no scales of justice. All text in French, spelled exactly as given.

### Risques et limites

- Le crème et la terre cuite se rapprochent d'un style « café / artisan » si la typographie est trop douce : le réglage `SOFT` de Fraunces doit rester autour de 50, pas 100.
- Le portrait occupe la moitié droite en bureau : si la cliente préfère une photo plus professionnelle (veste, cadre neutre), le fond de la section perd sa cohérence. La photo actuelle est domestique (salon), c'est à la fois sa force (chaleur) et sa limite (moins « barreau »).
- La terre cuite `#9A4524` et le rouge d'erreur `#A12622` sont proches : les erreurs sont toujours doublées d'une icône et du mot « Erreur ».
- Texte long : les voies ne sont pas repliées, la page est longue ; c'est voulu pour l'accessibilité mais cela demande de bons repères visuels (chiffres romains, filets).

---

## Direction B — « Le Parcours » (signalétique)

**Intention.** Le site fonctionne comme un fléchage de gare parisienne : une question, une flèche, la prochaine étape. Les deux portes d'entrée (diagnostic, Bilan) sont les deux panneaux de départ, la méthode est une ligne de métro à cinq stations, les huit voies sont des lignes numérotées.

**Pourquoi ce public.** Le public peu à l'aise sur le web connaît déjà ce langage : numéros dans des ronds, flèches, bandeau jaune pour l'essentiel. La typographie Atkinson Hyperlegible a été dessinée par le Braille Institute pour distinguer chaque lettre, ce qui aide les lecteurs fatigués, âgés ou lisant en langue seconde. Rien à décoder : le chemin est affiché.

### Palette

| Rôle | Hex | Usage | Rapport vérifié |
| :--- | :--- | :--- | :--- |
| Fond | `#FFFFFF` | Pages | Référence |
| Fond bande | `#F2F4F3` | Alternance de sections (L = 0,90) | Référence |
| Encre | `#111418` | Titres, texte, bandes sombres | 18,5:1 sur `#FFFFFF` |
| Texte secondaire | `#4A5159` | Chapeaux, légendes | 8,0:1 sur `#FFFFFF` ; 7,3:1 sur `#F2F4F3` |
| Vert signal | `#0B6B4B` | Ligne de méthode, ronds des voies, boutons secondaires, liens | 6,5:1 sur `#FFFFFF` ; 5,9:1 sur `#F2F4F3` ; texte blanc sur ce fond : 6,5:1 |
| Jaune signal | `#FFD23F` | Bouton « Diagnostic gratuit », rangée « phare », bandeau d'appel | Encre dessus : 12,8:1 |
| Jaune sur sombre | `#FFD23F` | Chiffres et filets sur bande encre | 12,8:1 sur `#111418` |
| Bordure de champ | `#6B737B` | Champs formulaire | 4,9:1 sur `#FFFFFF` (estimation arrondie vers le bas : à recalculer au verrouillage) |
| Erreur | `#B3261E` | Erreurs (toujours icône + mot) | 6,5:1 sur `#FFFFFF` (valeur du DESIGN.md actuel) |

Le jaune n'est jamais utilisé comme couleur de texte sur blanc (rapport insuffisant) : toujours comme fond, encre dessus.

### Typographie

- Titres et texte : **Atkinson Hyperlegible Next** (Google Fonts ; si la famille « Next » n'est pas disponible au moment de l'intégration, repli sur **Atkinson Hyperlegible**, 400 / 700). Poids 700 pour H1 et H2, 600 pour H3, 400 pour le corps. Pas de deuxième famille, pas de serif.
- Numéros des lignes : même famille, 700, chiffres tabulaires.
- Échelle bureau / mobile : H1 84 / 42 px (interligne 1,02, graisse 700, jamais en majuscules) ; H2 52 / 32 px ; H3 30 / 24 px ; corps 20 / 18 px (1,6) ; bouton 20 / 18 px, 700 ; mention en petit 16 px, 600.
- Longueur de ligne 60 caractères maximum.

### Grille, composition, composant signature, mouvement

- Bureau 1440 : 12 colonnes, marges 96 px, gouttière 32 px, zone utile 1248 px. Mobile 390 : 4 colonnes, marges 20, gouttière 16. Padding vertical de section 112 / 64 px.
- Rayons : 6 px sur boutons, champs et étiquettes d'articles ; 50 % sur les ronds numérotés ; 0 ailleurs. Aucune ombre.
- Composant signature 1, « le rond-ligne » : disque de 56 px (40 px mobile), fond `#0B6B4B`, numéro blanc 28 px 700, utilisé pour les 8 voies, avec la même forme réutilisée dans le diagnostic (numéro de question).
- Composant signature 2, « la ligne de méthode » : trait 6 px `#0B6B4B` horizontal avec 5 stations (cercles 28 px, fond blanc, contour 5 px encre) ; verticale sur mobile.
- Composant signature 3, « les deux portes » : deux grands panneaux contigus, hauteur 168 px chacun, hero et fin de page : jaune plein (diagnostic) et blanc à contour 3 px encre (Bilan).
- Mouvement : la ligne de méthode se trace de gauche à droite en 900 ms (`ease-in-out`), les stations apparaissent par échelle 0,8 → 1 en 150 ms avec décalage de 120 ms, quand 30 % de la section est visible ; survol d'une rangée de voie : fond `#F2F4F3`, 120 ms ; hero : apparition d'opacité 300 ms, sans translation. Repli reduced-motion : ligne déjà tracée, stations déjà visibles, pas de transition d'échelle.

### Page d'accueil, de haut en bas

**1. En-tête (88 px, fond blanc, filet bas 3 px encre).** Bureau : « Moradéké Badirou » à gauche (700, 26 px) avec une barre verticale 3 px, suivie de « Avocate en droit des étrangers » (16 px) ; liens à droite en 18 px ; bouton jaune « Diagnostic gratuit » 52 px de haut ; téléphone cliquable. Mobile : wordmark seul, bouton « Menu » avec libellé ; barre d'action fixe en bas : deux moitiés, jaune « Diagnostic gratuit » (gauche) et blanche à filet haut 3 px « Bilan 150 € » (droite).

**2. Hero (fond blanc, hauteur 800 px).** Bureau, de haut en bas : ligne repère « Avocate au Barreau de Paris – Paris 17e » ; nom « Maître Moradéké Badirou » (700, 30 px) suivi de « Avocate en droit des étrangers » en 16 px ; H1 sur deux lignes en colonnes 1–11 à 84 px (« Devenez français – » / « ou vérifiez si vous l'êtes déjà. »), ce qui tient dans 1200 px ; espace 40. Sous le H1, trois zones : portrait en colonnes 1–4 (x 96 → 480, rectangle 384 x 512, 3:4, coins 0, liseré 3 px encre, légende sous la photo « Moradéké Badirou – Paris 17e » en 16 px) ; texte d'introduction en colonnes 5–8 (chapeau 22 px, puis sous-CTA 18 px) ; « les deux portes » en colonnes 9–12 : deux panneaux de 384 x 168, empilés, le premier jaune avec « Faire mon diagnostic gratuit → » (28 px, 700) et la ligne « 12 questions · 3 min », le second à contour avec « Réserver un Bilan nationalité » et « 1 h · 150 € TTC ». Mobile : nom + H1 42 px, portrait 390 x 360 pleine largeur (`object-position: 61% 30%`), chapeau, puis les deux panneaux pleine largeur, 120 px de haut chacun, empilés ; sous-CTA.

**3. Confiance (fond `#F2F4F3`, hauteur 120, filets haut et bas 3 px encre).** 4 colonnes de 312 px, un rond-ligne évitant les icônes : un petit carré de 12 px `#0B6B4B` comme puce, titre 24 px 700, sous-ligne 18 px. Mobile : liste verticale, titre et sous-ligne, filet entre chaque.

**4. Voies (fond blanc).** En-tête de section en colonnes 1–8 : eyebrow « Nationalité française » (16 px, 700, vert), H2 « Vous êtes peut-être déjà français. » 52 px, chapeau 22 px. Liste de 8 « lignes », hauteur de rangée variable (~180 px), filet 1 px `#111418` entre rangées : rond-ligne 56 px (colonne 1), titre 30 px 700 (colonnes 2–5), paragraphe 20 px (colonnes 6–11), étiquette d'article à droite sous le paragraphe : rectangle fond `#111418`, texte blanc 16 px 600, coins 6 px (« Art. 21-13-2 du Code civil »). La neuvième ligne est une bande jaune pleine largeur : rond jaune foncé contour 3 px avec « ? », « Vous ne savez pas où vous en êtes ? », texte, bouton encre « Faire mon diagnostic → ». Mobile : rond 40 px à gauche, titre et texte à droite (colonne de 300 px), étiquette sous le texte.

**5. Naturalisation 2026 (fond `#111418`, texte blanc).** En-tête en colonnes 1–7 : eyebrow jaune, H2 « En 2026, un dossier de naturalisation ne s'improvise plus. » 52 px, paragraphe 20 px, bouton jaune « Vérifier mon éligibilité » sous le texte. Dessous, 3 rangées pleine largeur séparées par des filets 1 px blancs à 40 % : grand numéro « 01 » à « 03 » en 120 px 700 jaune (colonnes 1–3), titre 30 px (colonnes 4–7), texte 20 px (colonnes 8–12). Mobile : numéro 64 px au-dessus du titre.

**6. Méthode (fond blanc).** H2 « Une méthode en cinq étapes, du premier doute à la décision. » colonnes 1–9. Ligne horizontale verte à y = 40 sous le titre, cinq stations aux positions de colonnes (x 96, 349, 602, 855, 1108), libellé « Étape 1 » 16 px 700 vert, titre 28 px 700, texte 20 px, largeur de colonne 232 px. Mobile : ligne verticale à x = 32, stations 24 px, textes empilés.

**7. Honoraires (fond `#F2F4F3`).** H2 « Des prix annoncés, avant de commencer. ». Tableau sémantique `<table>` à 3 lignes, colonnes 1–12 : « Forfait naturalisation » (ligne « phare » fond jaune `#FFD23F`, prix 64 px 700 « 2 160 € TTC », en dessous « soit 1 800 € HT · payable en trois fois sans frais », 5 prestations en liste 2 colonnes), « Bilan nationalité » (150 € TTC, 1 h, cabinet ou visio, déduit du forfait), « Recours » (dès 1 800 € TTC, soit 1 500 € HT). Chaque ligne : colonne libellé (1–4), prix (5–8), détail (9–12) et bouton. Sous le tableau : trois lignes (voies spécifiques, option francisation + 360 € TTC, aide juridictionnelle), puis l'engagement de la convention. Mobile : le tableau devient liste de blocs avec libellé, prix, détail, bouton (jamais de défilement horizontal).

**8. Employeurs (fond blanc).** Bloc en 2 colonnes (1–6 / 7–12) sous filet 3 px : à gauche eyebrow, H2 34 px, paragraphe, bouton contour vert ; à droite 3 lignes à filet (audit 300 € HT, forfait 1 500 € HT, contrats et titres). Le bloc est plus petit que les autres : seulement du texte.

**9. Autres domaines (fond `#F2F4F3`).** Titre « Le cabinet vous accompagne aussi sur… ». Quatre lignes pleine largeur (pas de grille) : mot-clé 16 px 700 vert, titre 30 px, phrase 20 px en 2 colonnes. Mobile : empilé.

**10. Le cabinet (fond blanc).** Portrait recadré serré en colonnes 8–12 (4:5, 480 x 600), à droite ; texte en colonnes 1–7 : H2, mention, citation 26 px 600 entre deux filets 3 px encre (haut et bas), deux paragraphes, puis langues et diplômes en liste à puces vertes. Mobile : portrait 390 x 390 en premier.

**11. FAQ (fond blanc).** Questions en liste pleine largeur colonnes 2–11, chaque question 24 px 700, bouton à droite « + » dans un rond 48 px contour 3 px, réponse 20 px. Première ouverte.

**12. Contact et agenda (fond `#F2F4F3`).** « Les deux portes » reviennent en haut de section (deux panneaux côte à côte, 616 x 140). En dessous, agenda en colonnes 1–7 (cases de jours 56 px, créneaux 56 px de haut, contour 3 px encre pour la sélection plus coche, en plus de la couleur) ; coordonnées en colonnes 9–12. Mobile : agenda pleine largeur, coordonnées dessous.

**13. Pied de page (fond `#111418`).** 4 colonnes ; liens blancs 18 px soulignés ; rond-ligne de 56 px avec « MB » en blanc comme marque.

### Prompt image (Nano Banana)

> Desktop website mockup, 1440 by 900 pixels, flat UI, no browser frame. White background, near-black ink #111418, signal green #0B6B4B and signal yellow #FFD23F, wayfinding signage style inspired by Paris metro and railway signs, one humanist sans-serif font (Atkinson Hyperlegible style), bold. Header 88 px tall with a thick 3 px black line under it: left "Moradéké Badirou", right a few text links and a yellow rectangular button "Diagnostic gratuit". Hero, top to bottom, all left-aligned: a small line "Avocate au Barreau de Paris – Paris 17e", then the name "Maître Moradéké Badirou" in bold with "Avocate en droit des étrangers" in small letters next to it, then a very large bold headline on two lines, spanning most of the width: "Devenez français –" and "ou vérifiez si vous l'êtes déjà." Under the headline, three zones in a row: on the LEFT (x 96 to 480) the reference photograph of the woman lawyer in a white room, 3:4 rectangle, square corners, thin black frame, small caption "Moradéké Badirou – Paris 17e" below; in the MIDDLE two or three lines of introduction text; on the RIGHT (x 1056 to 1344) two big stacked rectangular signs 384 by 168 px with 6 px corners: the top one solid yellow with black bold text "Faire mon diagnostic gratuit →" and a small line "12 questions · 3 min"; the bottom one white with a 3 px black outline and text "Réserver un Bilan nationalité" and a small line "1 h · 150 € TTC". Below the hero, a light grey strip with four short items separated by thin lines: "Barreau de Paris", "FR · EN · IT", "Cabinet ou visio", "Prix annoncés". No gradients, no shadows, no icons other than numbered green circles, no gold, no navy, no scales of justice. All text in French, exactly as given.

### Risques et limites

- Le jaune plein + noir évoque le chantier ou le signalement d'alerte : à tester pour que le public ne le lise pas comme un avertissement ; limité à deux usages (bouton diagnostic, ligne phare).
- Le risque principal est celui du ton : une métaphore de métro est moins « cabinet d'avocat » ; le portrait cadré liseré noir, sans effet, doit compenser. Pour une clientèle qui compare avec Gide ou Darrois, cette direction sera la moins institutionnelle.
- Le design est très efficace en lecture mais peu chaleureux : pas de texture, pas de photo de décor.
- Atkinson Hyperlegible Next : disponibilité à vérifier sur Google Fonts au moment de l'intégration (repli prévu).

---

## Direction C — « L'Article » (typographie éditoriale)

**Intention.** Le droit de la nationalité est écrit : le site met la lettre en scène. Un seul titre énorme, des filets de 2 px, des chiffres romains géants pour les voies, et un seul rouge, celui d'un tampon.

**Pourquoi ce public.** Les personnes qui ont déjà des refus ou des dossiers en main sont habituées aux documents administratifs : lettres, arrêtés, cerfa. La page ressemble à un document net, imprimable, sans décor. Le contraste noir sur blanc (19,3:1) est le plus élevé des trois directions et l'échelle typographique très marquée guide l'œil sans aucune icône.

### Palette

| Rôle | Hex | Usage | Rapport vérifié |
| :--- | :--- | :--- | :--- |
| Fond | `#FFFFFF` | Pages | Référence |
| Fond bande | `#EFEDE6` | Alternance (L = 0,85) | Référence |
| Encre | `#0E0E0E` | Titres, texte, filets, bandes sombres | 19,3:1 sur `#FFFFFF` ; 16,5:1 sur `#EFEDE6` |
| Texte secondaire | `#55524C` | Chapeaux, légendes | 7,8:1 sur `#FFFFFF` ; 6,7:1 sur `#EFEDE6` |
| Vermillon (action) | `#C1321F` | Bouton principal, chiffres romains, liens | 5,6:1 sur `#FFFFFF` ; 4,8:1 sur `#EFEDE6` (texte courant autorisé seulement à 19 px et plus, 600) ; texte blanc dessus : 5,6:1 |
| Vermillon clair | `#FF7A5C` | Prix et chiffres sur bande encre | 7,5:1 sur `#0E0E0E` |
| Bordure de champ | `#6B6862` | Champs | 5,3:1 sur `#FFFFFF` (estimation à recalculer au verrouillage) |
| Erreur | `#8A1C1C` plus icône | Erreurs (différent du vermillon de l'action) | 9,3:1 sur `#FFFFFF` (estimation à recalculer au verrouillage) |

### Typographie

- Titres : **Newsreader** (Google Fonts, axe optique `opsz` 6–72), 500 pour H1 à H3, italique 400 pour les chiffres romains et la citation. H1 en graisse 500, interlettrage −0,02 em.
- Texte et interface : **Archivo** (300–800), corps 400, boutons et étiquettes 700. Chiffres tabulaires.
- Échelle bureau / mobile : H1 104 / 46 px (interligne 0,98) ; H2 60 / 34 px ; H3 34 / 26 px ; chiffres romains 88 / 56 px ; corps 20 / 18 px (1,6) ; bouton 19 / 18 px 700 ; mention en petit 16 px 700.
- Longueur de ligne : 60 caractères maximum.

### Grille, composition, composant signature, mouvement

- Bureau 1440 : 12 colonnes, marges 64 px, gouttière 24 px, zone utile 1312 px. Mobile 390 : 4 colonnes, marges 20, gouttière 16. Padding vertical de section 104 / 64 px.
- Rayons : 0 partout, y compris boutons et champs. Aucune ombre. Hiérarchie par taille, filets 2 px encre (haut de chaque section) et filets 1 px.
- Composant signature 1, « le titre pleine largeur » : le H1 occupe la largeur utile sur deux lignes et sert d'image principale.
- Composant signature 2, « l'index des voies » : chiffres romains géants en vermillon italique.
- Composant signature 3, « le tampon » : un petit libellé rectangulaire contour 2 px vermillon, texte vermillon 16 px 700, sert aux références d'articles et à « Gratuit » ; pas de rotation, pas de texture, pas d'effet encre.
- Mouvement : H1, chaque ligne apparaît par masque (translation Y 100 % → 0 dans un conteneur `overflow: hidden`), 600 ms, `cubic-bezier(.2,.7,.2,1)`, décalage 100 ms ; filets de section, `scaleX` 0 → 1, 500 ms, origine à gauche, à l'entrée dans le viewport ; boutons, fond 120 ms. Repli reduced-motion : lignes et filets affichés immédiatement.

### Page d'accueil, de haut en bas

**1. En-tête (72 px, fond blanc, filet bas 2 px encre).** Bureau : « Moradéké Badirou » (Newsreader 500, 26 px) puis « Avocate en droit des étrangers » (16 px 700) alignés à gauche ; liens 18 px au centre ; à droite, bouton vermillon « Diagnostic gratuit » (rectangle, 52 px de haut). Mobile : wordmark, « Menu » avec libellé, barre d'action fixe en bas (vermillon « Diagnostic gratuit » / contour encre « Bilan 150 € »).

**2. Hero (fond blanc, hauteur 900 px).** Ligne 1 : « Avocate au Barreau de Paris – Paris 17e » (16 px 700) ; nom « Maître Moradéké Badirou » (Newsreader 500, 32 px) avec « Avocate en droit des étrangers » dessous ; H1 sur deux lignes à 104 px sur toute la largeur (« Devenez français – » / « ou vérifiez si vous l'êtes déjà. »), la seconde ligne en italique ; filet 2 px encre à y = 420. Sous le filet, deux colonnes : colonnes 1–5, chapeau 22 px puis deux boutons empilés pleine largeur de colonne (rectangles de 5 colonnes de large, 64 px de haut) : « Faire mon diagnostic gratuit → » (plein vermillon, texte blanc) et « Réserver un Bilan nationalité – 150 € TTC » (contour 2 px encre), puis sous-CTA 18 px ; colonnes 7–12, portrait recadré en paysage 16:10 (x 640 → 1376, 736 x 460, recadrage de y = 27 % à 77 % de la photo originale, visage à 61 % x), sans contour, légende dessous 16 px « Moradéké Badirou – Paris 17e ». Mobile : nom, H1 46 px (5 lignes), portrait 350 x 438 (4:5, `object-position: 61% 35%`), chapeau, deux boutons empilés pleine largeur, sous-CTA.

**3. Confiance (fond `#EFEDE6`, hauteur 104).** 4 colonnes séparées par filets verticaux 1 px encre ; titre Newsreader 500 24 px, sous-ligne Archivo 18 px. Mobile : 2 x 2 impossible à 18 px : empilé en 4 lignes de 64 px.

**4. Voies (fond blanc).** Filet 2 px encre en haut. Eyebrow « Nationalité française », H2 « Vous êtes peut-être déjà français. » 60 px en colonnes 1–9, chapeau 22 px. Grille 2 colonnes (colonnes 1–6 et 7–12), 4 rangées de 2 voies, chaque bloc commence par un filet 2 px encre : chiffre romain vermillon italique 88 px (i., ii., ... viii.), titre Newsreader 34 px, paragraphe 20 px, tampon d'article en vermillon (« Art. 21-13-2 du Code civil »). Pas de fond de carte, pas d'icône. Neuvième bloc : bande sombre `#0E0E0E` pleine largeur, texte blanc « Vous ne savez pas où vous en êtes ? », phrase, bouton blanc « Faire mon diagnostic → ». Mobile : 1 colonne, chiffre 56 px.

**5. Naturalisation 2026 (fond `#0E0E0E`, texte blanc).** Colonnes 1–6 : eyebrow, H2 « En 2026, un dossier de naturalisation ne s'improvise plus. » 60 px, paragraphe 20 px, bouton blanc « Vérifier mon éligibilité » (texte encre). Colonnes 8–12 : trois blocs à filet 1 px blanc, chiffre 01 / 02 / 03 en Newsreader italique 72 px vermillon clair, titre 28 px, texte 20 px. Mobile : empilé.

**6. Méthode (fond blanc).** H2 « Une méthode en cinq étapes, du premier doute à la décision. » 60 px en colonnes 1–10. Cinq rangées pleine largeur sous filet 2 px : chiffre 1 à 5 en Newsreader italique vermillon 120 px (colonnes 1–2), titre 34 px (colonnes 3–6), texte 20 px (colonnes 7–12). Chaque rangée fait 160 px. Mobile : chiffre 64 px au-dessus du titre.

**7. Honoraires (fond `#0E0E0E`, texte blanc).** H2 « Des prix annoncés, avant de commencer. » 60 px ; chapeau. Rangée 1 : « Forfait naturalisation » à gauche, « 2 160 € TTC » à droite en Newsreader 120 px vermillon clair, sous-ligne « soit 1 800 € HT · payable en trois fois sans frais », liste des 5 prestations en 2 colonnes, bouton blanc « Réserver mon Bilan ». Rangée 2 : « Bilan nationalité », 150 € TTC (72 px), détails. Rangée 3 : « Recours », dès 1 800 € TTC (72 px), détails. Rangées séparées par filets 1 px blancs. Trois lignes (voies spécifiques, option francisation + 360 € TTC, aide juridictionnelle), puis engagement 18 px. Mobile : prix 56 px en dessous du libellé.

**8. Employeurs (fond blanc).** Filet 2 px ; deux colonnes 1–6 / 8–12 : titre 34 px, paragraphe, bouton contour ; trois lignes à filet. Pas de fond de couleur, c'est une note de bas de page.

**9. Autres domaines (fond `#EFEDE6`).** Quatre colonnes de 312 px séparées par filets verticaux 1 px : mot-clé (16 px 700 vermillon), titre Newsreader 30 px, phrase 19 px. Mobile : empilé.

**10. Le cabinet (fond blanc).** Colonnes 1–5 : H2 « Maître Moradéké Badirou » 60 px, mention, citation en Newsreader italique 32 px sans trait latéral, deux paragraphes ; colonnes 7–12 : portrait en 4:5 serré (x 656 → 1376, 720 x 900 réduit à 560 x 700), recadrage visage et épaules, légende dessous. Diplômes en liste à tirets. Mobile : portrait avant le texte.

**11. FAQ (fond blanc).** Filet 2 px ; H2 « Nationalité française : vos questions. » ; liste pleine largeur colonnes 3–12, chaque question Newsreader 500 30 px, signe + dans un carré 48 px contour 2 px à droite, réponse 20 px, première ouverte.

**12. Contact et agenda (fond `#EFEDE6`).** Colonnes 1–4 : H2 « Réservez votre Bilan nationalité. », phrase, bouton contour « Faire mon diagnostic gratuit », coordonnées listées avec filets ; colonnes 5–12 : agenda sur panneau blanc, contour 2 px encre, cases 56 px, jour sélectionné en fond encre et texte blanc plus coche. Mobile : agenda en pleine largeur sous le texte.

**13. Pied de page (fond `#0E0E0E`).** Wordmark Newsreader 28 px, 4 colonnes, liens blancs 18 px soulignés.

### Prompt image (Nano Banana)

> Desktop website mockup, 1440 by 900 pixels, flat editorial design, no browser frame. Pure white background, black ink #0E0E0E, a single vermilion red accent #C1321F, newspaper-style typography with a high-contrast serif for headings (Newsreader style) and a neutral grotesque sans (Archivo style) for text, zero rounded corners, no shadows, no gradients. Top bar 72 px tall with a 2 px black line under it: left "Moradéké Badirou" in serif with "Avocate en droit des étrangers" in tiny bold sans next to it, center a few text links, right a rectangular vermilion button "Diagnostic gratuit". Hero, at the top, full width of the page: a small line "Avocate au Barreau de Paris – Paris 17e", then "Maître Moradéké Badirou" in serif 32 px, then an enormous headline filling the entire width on two lines, serif, black: "Devenez français –" and below it in italics "ou vérifiez si vous l'êtes déjà." Under it, a 2 px black horizontal rule across the page. Below the rule, two areas: on the LEFT (about 40 % of the width) a short intro paragraph and two stacked rectangular buttons spanning the column width, the first solid vermilion with white bold text "Faire mon diagnostic gratuit →", the second with a 2 px black outline and black text "Réserver un Bilan nationalité – 150 € TTC", then a small grey line "3 minutes, 12 questions, sans engagement."; on the RIGHT (about 55 % of the width) the reference photograph of the woman lawyer cropped in landscape ratio 16:10, head and torso, no border, with a small caption under it "Moradéké Badirou – Paris 17e". No icons, no cards, no gold, no navy, no scales of justice. All text in French, exactly as given.

### Risques et limites

- Le plus beau en capture, le plus exigeant à tenir : H1 à 104 px sur une ligne de 31 caractères est étroit à 1440 px et déborde vite si Newsreader est remplacée par une police de repli plus large. À tester avec le repli `Georgia`.
- Les chiffres romains géants et les références d'articles parlent aux juristes, moins à un lecteur qui ne connaît pas le Code civil : les titres restent le premier niveau de lecture, l'article n'est qu'un repère.
- Le vermillon évoque le tampon, mais aussi l'erreur ; d'où l'erreur en bordeaux avec icône et mot.
- Deux bandes noires pleines (Naturalisation, Honoraires) : lisibles (19,3:1) mais plus fatigantes à lire de longs passages pour certains lecteurs âgés. Option de repli : bandes `#EFEDE6` au lieu du noir.
- Moins chaleureux que A, plus froid que la photo (salon clair) : l'écart photo / site est le plus grand ici.

---

## Comparaison

| Critère | A — Le Salon | B — Le Parcours | C — L'Article |
| :--- | :--- | :--- | :--- |
| Registre | Chaleur, confiance, cabinet humain | Clarté d'usage, guichet | Autorité, document, lettre |
| Fonds | Crème `#FAF6EF`, sauge `#2F5446` | Blanc, encre, vert signal | Blanc, noir, bandes noires |
| Accent | Terre cuite `#9A4524` (6,0:1) | Vert `#0B6B4B` (6,5:1) + jaune (12,8:1 avec encre) | Vermillon `#C1321F` (5,6:1) |
| Typographie | Fraunces + Source Sans 3 | Atkinson Hyperlegible (une seule famille) | Newsreader + Archivo |
| Taille de corps | 20 / 18 px | 20 / 18 px | 20 / 18 px |
| Contraste texte courant | 15,6:1 | 18,5:1 | 19,3:1 |
| Portrait | Pleine hauteur à droite, sans cadre | Rectangle 3:4 à gauche, liseré encre | Paysage 16:10 sous le titre |
| Voies | Registre à chiffres romains | Lignes numérotées, ronds | Grille 2 colonnes, chiffres géants |
| Méthode | Fil vertical sauge | Ligne horizontale à stations | Rangées à grands chiffres |
| Honoraires | Registre à points de conduite | Tableau, ligne jaune | Rangées sur noir, prix 120 px |
| Cohérence avec la photo | Forte (palette extraite de la photo) | Moyenne | Faible |
| Proximité avec les cabinets parisiens | Moyenne (plus chaleureux) | Faible | Forte |
| Facilité pour public peu à l'aise sur le web | Bonne | Très bonne | Bonne |
| Singularité (risque de ressembler à un autre cabinet) | Haute | Très haute | Moyenne |
| Risque principal | Image « artisan » si le serif est trop doux ; photo domestique | Ton « métro », moins institutionnel | Froid ; chiffres d'articles parlent peu au grand public |
| Effort de mise en œuvre | Moyen (portrait bleed, fil sauge) | Moyen (table sémantique, ligne animée) | Moyen (masque de titre, dimensionnement du H1) |

## Recommandation

**Direction A, « Le Salon ».** C'est la seule qui part de la photo réelle de l'avocate au lieu de la subir : le crème est le mur de la photo, la terre cuite est son pantalon, la sauge est son vase. Elle remplace le gris et bleu actuel, qui ressemble à un site de cabinet générique, par une identité que ni Gide ni les plateformes juridiques n'ont. Elle tient les exigences de lecture (corps 20 px, 15,6:1) sans l'esthétique de signalétique de B ni la dureté de C.

Deux emprunts à B à intégrer dans A, sans changer sa nature : (1) la barre d'action mobile fixe à deux portes, et (2) la ligne « phare » forfait naturalisation en pleine couleur dans le registre des prix. À arbitrer par l'utilisateur : si la priorité absolue est l'usage par un public très âgé ou en difficulté avec le web, B est un meilleur point de départ de lisibilité.

## Questions ouvertes pour l'utilisateur

1. A, B, C, ou A avec les emprunts à B ? Ou souhaitez-vous qu'une direction soit approfondie avant de choisir ?
2. Le mot « spécialiste » : voir question 1 en tête de document. Conserve-t-on seulement « Avocate en droit des étrangers » ?
3. Pages en anglais et en italien : oui ou non à ce stade ?
4. Le portrait actuel (salon, chemise blanche, pantalon terre cuite) est-il la photo définitive, ou une séance photo est-elle prévue (ce qui changerait la direction A) ?
5. Peut-on extraire `kit autonomie.zip` et fournir le docx en texte, pour que je vérifie les consignes contre la maquette ? (Je n'ai pas pu les ouvrir : aucun accès shell.)
6. Les valeurs marquées « estimation à recalculer au verrouillage » (bordures de champ B et C, rouge d'erreur C) seront recalculées dans `DESIGN.md` ; les autres rapports ont été calculés à la main avec la formule WCAG 2.1.
