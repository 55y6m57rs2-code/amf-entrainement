# PROGRESS — Site d'entraînement Certification AMF

## État
| Étape | Statut |
|---|---|
| 0. Recherche | ✅ Terminée et validée |
| 1. Site fonctionnel | ✅ Terminée et validée |
| 2. Banque de questions (500) | ✅ 500/500 (lots 1 à 9), toutes relues à l'aveugle |
| 2 bis. Extension à 1 000 questions | ✅ 1000/1000 (lots 10 à 18), toutes relues à l'aveugle |
| 4. Section Cours (demande du 22/12/2026) | ✅ 12 chapitres, 54/54 paragraphes rédigés, 738 fiches notions couvrant les 1 000 questions |
| 5. Extension à 1 500 questions (demande du 22/12/2026) | fait : 500/500 (lots 19-32), banque de 1 500 questions ; relecture à l'aveugle des lots 19-32 : 500/500 |
| 3. Finitions | ✅ `tools/valider.py` + `GUIDE.md` (local, GitHub Pages / Netlify / Vercel, ajout de questions) |

**Prochaine action :** aucune ; extension à 1 500 questions terminée. Points à vérifier avant l'examen : questions marquées « a_verifier ».

**Règles de travail :** consigne de l'utilisateur du 16/12/2026 : enchaîner tous les lots **sans attendre de relecture** ; commit + push après chaque lot ; `python3 tools/valider.py` doit afficher « OK » avant chaque commit.

**Dépôt :** https://github.com/55y6m57rs2-code/amf-entrainement (commit + push après chaque lot)

---

## Étape 0 : synthèse des sources

### Sources consultées (copies dans `sources/`)
1. **AMF, Instruction DOC-2010-09**, modifiée le 14/09/2026 et **applicable au 1er janvier 2027**, annexe 1 (programme officiel). → `sources/AMF_DOC-2010-09_v2026-09-14_applicable_2027.pdf`
2. AMF, Instruction DOC-2010-09, version du 05/07/2022 (en vigueur jusqu'au 31/12/2026). → `sources/AMF_DOC-2010-09_v2022-07-05.pdf`
3. **AMF, Position DOC-2009-29 (Q&R)**, modifiée le 16/06/2025, en vigueur au 01/01/2026. → `sources/AMF_DOC-2009-29_QR_v2025-06-16.pdf`
4. Page AMF « Certification professionnelle » et sa fiche PDF.
5. Lefebvre Dalloz, programme « Certification AMF pour les particuliers » (02/2024). C'est le PDF que tu as fourni ; il est identique à celui de l'URL.

### Format de l'examen (source AMF)
- **120 QCM**, 4 propositions, 1 seule bonne réponse.
- **Durée maximale : 2 heures**, en une seule séance. Aucune réussite par bloc.
- **Seuil : 80 % en catégorie A ET 80 % en catégorie C**. Les deux catégories ne se compensent pas.
- **33 questions A** (connaissances indispensables) → au moins **27/33** (81,8 %).
- **87 questions C** (culture financière) → au moins **70/87** (80,5 %).
- La catégorie A ou C d'une question dépend uniquement du paragraphe du programme dont elle relève. Elle ne reflète pas sa difficulté.
- Le programme compte 12 thèmes et 51 paragraphes.
- Textes de référence du RG AMF : articles 312-3 à 312-5, 312-21, 314-9, 314-10, 318-7 à 318-9, 321-37 à 321-39, 325-26.

### Répartition officielle (annexe 1, version applicable en 2027)
| # | Thème | Nb | A | C |
|---|---|---|---|---|
| 1 | Cadre institutionnel et réglementaire français, européen et international | 14 | 0 | 14 |
| 2 | Déontologie, conformité et organisation déontologique des établissements | 6 | 6 | 0 |
| 3 | Sécurité financière : LCB-FT, corruption, embargos | 3 | 3 | 0 |
| 4 | Réglementation « Abus de marché » | 2 | 2 | 0 |
| 5 | Commercialisation d'instruments financiers, démarchage, vente à distance, conseil | 6 | 4 | 2 |
| 6 | Relations avec les clients | 25 | 16 | 9 |
| 7 | Instruments financiers, crypto-actifs et leurs risques | 21 | 0 | 21 |
| 8 | Gestion collective / gestion pour compte de tiers (dont **finance durable : 15**) | 25 | 0 | 25 |
| 9 | Fonctionnement et organisation des marchés | 7 | 2 | 5 |
| 10 | Post-marché et infrastructures de marché | 3 | 0 | 3 |
| 11 | Émissions et opérations sur titres | 2 | 0 | 2 |
| 12 | Bases comptables et financières (dont fiscalité) | 6 | 0 | 6 |
| | **Total** | **120** | **33** | **87** |

### Sous-thèmes (paragraphe | nb de questions | catégorie)
- **T1** : 1.1 Cadre de tutelle français, AMF/ACPR, HCSF (2 C) · 1.2.1 Processus législatif européen, ESMA/EBA/EIOPA, union bancaire, passeport (2 C) · 1.2.2 Tutelle internationale : FSB, Bâle, OICV (1 C) · 1.3 Acteurs de l'intermédiation : PSI, EC, SGP, CIF, ORIAS (3 C) · 1.5.1 Politique économique et monétaire, indicateurs, BCE (2 C) · 1.5.2 Marchés internationaux de capitaux et risques (2 C) · 1.8 Cadre juridique des instruments et services d'investissement (2 C)
- **T2** : 2.1 Fondements des règles de bonne conduite et déontologie, conflits d'intérêts (2 A) · 2.2 Gouvernance, rémunération, bonne conduite des émetteurs (2 A) · 2.3 Traitement des réclamations (2 A)
- **T3** : 3 Blanchiment, financement du terrorisme, corruption, embargos (3 A)
- **T4** : 4 Règlement Abus de marché (MAR) : opérations d'initiés, manipulation, information privilégiée (2 A)
- **T5** : 5.1 Gouvernance des produits MIF 2, démarchage, vente à distance (4 A) · 5.2 Prospectus, DICI, DIC PRIIPs (2 C)
- **T6** : 6.1.1 Connaissance et évaluation du client : adéquation, caractère approprié (5 A) · 6.1.2 Obligations des établissements (2 C) · 6.2 Information des clients, nature du conseil (5 A) · 6.3 Agir au mieux des intérêts du client (3 A) · 6.4 Meilleure exécution (3 A) · 6.5 Frais et commissions (2 C) · 6.6 Contrat de services, capacité à contracter (1 C) · 6.7 Insolvabilité du client particulier (1 C) · 6.8 Protection des clients : FGDR, garanties (2 C) · 6.9 Protection renforcée des clients (1 C)
- **T7** : 7.1 Couple risque/rendement (3 C) · 7.2 Actions (3 C) · 7.3 Obligations (3 C) · 7.4 TCN (2 C) · 7.5 Titres de créance structurés et produits structurés (2 C) · 7.6 Autres instruments : assurance-vie, compte à terme… (2 C) · 7.7 Dérivés (1 C) · 7.8 OPC : valorisation, souscription et rachat (2 C) · 7.9 Biens divers (1 C) · 7.10 Crypto-actifs : EMT, ART, MiCA (2 C)
- **T8** : 8.1 Acteurs de la gestion d'actifs (1 C) · 8.2.1 Fondamentaux de la gestion (1 C) · 8.2.2 Mesures de performance et de risque (2 C) · 8.4 Cadre réglementaire de la gestion (2 C) · 8.5 Instruments et typologie des OPC (3 C) · 8.6 Types de gestion (1 C) · **8.7 Finance durable : ISR, ESG, SFDR, taxonomie, labels (15 C)**
- **T9** : 9.1 Lieux et modes d'exécution (2 C) · 9.2 Typologie des ordres (2 A) · 9.3 Transparence pré et post-négociation (1 C) · 9.4 Participants (1 C) · 9.5 Données de marché (1 C)
- **T10** : 10.1 Acteurs du post-marché (2 C) · 10.2 Organisation du post-marché (1 C)
- **T11** : 11.1 Marchés primaires (1 C) · 11.2 Introductions en bourse, offres au public, placements privés (1 C)
- **T12** : 12.1 Bilan et compte de résultat (2 C) · 12.2 Information financière des sociétés cotées (1 C) · 12.3 Fiscalité des particuliers (2 C) · 12.4 Fiscalité des sociétés (1 C)

### Écarts entre les sources
- **Lefebvre (02/2024) et AMF** : mêmes totaux par thème. Lefebvre n'indique pas le seuil par catégorie ; l'AMF fixe 80 % en A et 80 % en C, sans compensation. **L'AMF fait foi.**
- **Version 2022 et version 2027 de l'AMF** : seuls deux paragraphes changent. Le 7.5 passe de 1 à 2 questions (« titres hybrides/composés » devient « titres de créance structurés ») et le 7.9 (biens divers) passe de 2 à 1. Le total du thème 7 reste à 21. **Je retiens la version applicable au 01/01/2027.**
- Les chiffres de certains sites de préparation (par ex. « 75 % en C », « 100 questions en 3 h ») sont **obsolètes**.

### Conséquences pour le projet
- Examen blanc : 120 questions tirées selon la table ci-dessus (par paragraphe si la banque le permet, sinon par thème), chronomètre de 2 h, réussite si A ≥ 27/33 **et** C ≥ 70/87.
- Chaque question portera `categorie` (A/C) et `paragraphe` (ex. « 6.1.1 »).
- Pondération de la banque de 500 questions, proportionnelle à l'examen avec un minimum par thème : T1 ≈ 55, T2 ≈ 30, T3 ≈ 20, T4 ≈ 15, T5 ≈ 30, T6 ≈ 95, T7 ≈ 80, T8 ≈ 95 (dont ≈ 55 en finance durable), T9 ≈ 30, T10 ≈ 15, T11 ≈ 10, T12 ≈ 25.

---

## Étape 1 : site (réalisé)
- Fichiers : `index.html`, `css/style.css`, `js/app.js`, `config.json` (programme officiel), `questions.json`, `tools/valider.py`, `README.md`.
- Format d'une question : `id` (T06-001), `theme`, `paragraphe`, `categorie` (A/C), `sous_theme`, `type` (definition, cas_pratique, calcul, mise_en_situation, piege, chiffre), `difficulte` (1 à 3), `enonce`, `propositions` (4), `bonne_reponse` (index 0 à 3), `explication`, `pourquoi_faux` (4 entrées, "" pour la bonne réponse), `rappel_cours`, `source`, `a_verifier`.
- Examen blanc : tirage par paragraphe selon la répartition officielle, complété dans le même thème et la même catégorie si besoin ; 2 h ; réussite si A ≥ 80 % et C ≥ 80 % ; sauvegarde en cours d'examen (un rechargement ne la perd pas) ; questions marquées. Si la banque compte moins de 120 questions, la taille de l'examen et sa durée sont réduites au prorata.
- Entraînement : choix des thèmes, du nombre de questions, du filtre (jamais vues / ratées) et de la difficulté ; correction immédiate.
- Correction : score global, A/C, par thème ; détail de chaque question ; filtres (erreurs, bonnes réponses, marquées, à vérifier).
- Erreurs : une question sort de la liste après 2 bonnes réponses consécutives. Export, import et réinitialisation des données.
- Tests faits : parcours complet dans Chromium (entraînement, examen, rechargement en cours d'examen, correction, erreurs, affichage mobile), sans erreur JavaScript.

## Banque de questions
| Thème | Questions | Lots |
|---|---|---|
| T1 | 110 | exemples (durcis) + lot 4 + lot 15 |
| T2 | 60 | exemples (durcis) + lot 5 + lot 10 |
| T3 | 40 | exemples (durcis) + lot 5 + lot 10 |
| T4 | 30 | exemples (durcis) + lot 5 + lot 10 |
| T5 | 60 | exemples (durcis) + lot 6 + lot 11 |
| T6 | 190 | exemples + lot 1 + lot 12 |
| T7 | 160 | exemples (durcis) + lot 3 + lot 13 |
| T8 | 190 | exemples (durcis) + lot 2 + lot 14 |
| T9 | 60 | exemples (durcis) + lot 7 + lots 16-18 |
| T10 | 30 | exemples (durcis) + lot 9 + lots 16-18 |
| T11 | 20 | exemples (durcis) + lot 9 + lots 16-18 |
| T12 | 50 | exemples (durcis) + lot 8 + lots 16-18 |
| **Total** | **1000** (310 A, 690 C) | |

## Objectifs par thème (banque de 500)
T1 55 · T2 30 · T3 20 · T4 15 · T5 30 · T6 95 · T7 80 · T8 95 (dont ≈ 55 finance durable) · T9 30 · T10 15 · T11 10 · T12 25.

## Lot 3 : thème 7 « Instruments financiers » (71 questions, T07-010 à T07-080)
- Total par paragraphe après le lot : 7.1 = 11 · 7.2 = 11 · 7.3 = 11 · 7.4 = 8 · 7.5 = 8 · 7.6 = 8 · 7.7 = 5 · 7.8 = 6 · 7.9 = 4 · 7.10 = 8.
- Contenu :
  - risques (liquidité, crédit, change, contrepartie, levier) et rendement réel ;
  - actions : rendement, PER, capitalisation, DPS calculé, vote double, actions de préférence, BSA, rachat d'actions ;
  - obligations : coupon couru, zéro-coupon, notation, convertible, taux variable, rang de remboursement, taux actuariel, duration, AT1 ;
  - TCN : NEU CP et NEU MTN, BTF, montant minimal de 150 000 €, €STR ;
  - produits structurés : autocall, barrière, risque émetteur, capital garanti ou protégé, turbo, EMTN ;
  - assurance vie (fonds en euros et FGAP, clause bénéficiaire, avance, UC), compte à terme, plafonds des livrets, PEL ;
  - dérivés : marges, valeur temps, vendeur de call, swap ;
  - calculs sur les OPC : frais d'entrée et de sortie, parts C et D ;
  - biens divers ;
  - MiCA : EMT, ART, interdiction des intérêts, PSCA, livre blanc, fin de la période transitoire PSAN le 01/07/2026.
- Les 9 exemples T7 ont été durcis.
- Sources : MiCA 2023/1114, téléchargé sur EUR-Lex (application, interdiction des intérêts sur les EMT). Les autres points relèvent de connaissances de place.
- Contrôles :
  - la bonne réponse est la plus longue dans 27 questions sur 80 ;
  - positions 20 / 20 / 20 / 20 ;
  - relecture à l'aveugle : **80/80**.
- Points à vérifier : T07-053 (référence de la doctrine AMF sur les produits complexes), T07-058 (plafonds des livrets, Légifrance), T07-009 (exemple).

## Lot 4 : thème 1 « Cadre institutionnel et réglementaire » (46 questions, T01-010 à T01-055)
- Total par paragraphe : 1.1 = 8 · 1.2.1 = 8 · 1.2.2 = 4 · 1.3 = 12 · 1.5.1 = 8 · 1.5.2 = 8 · 1.8 = 7.
- Contenu :
  - AMF : missions, statut, Collège et Commission des sanctions, recours devant le Conseil d'État ou la cour d'appel de Paris ;
  - ACPR ; HCSF (35 % et 25 ans) ;
  - règlement et directive ; ESMA ; SESF ; procédure législative ordinaire ; MRU ;
  - OICV, FSB, Bâle III (CET1 de 4,5 %) ;
  - PSI ; services d'investissement et services connexes ; agent lié ; CIF ; agrément ACPR et AMF ; passeport ; PSFP ; conseil et recommandation générale ; ORIAS ;
  - économie : PIB, IPCH, taux directeurs, politique budgétaire, QE, courbe inversée ;
  - marchés internationaux : change, euro-obligations, risque souverain, interbancaire, risque systémique, subprimes ;
  - instruments financiers : titres, contrats, dématérialisation, nominatif et porteur, jetons.
- Les 9 exemples T1 ont été durcis.
- Contrôles :
  - la bonne réponse est la plus longue dans 15 questions sur 55 ;
  - relecture à l'aveugle : **55/55**.
  - Correction après la relecture : T01-024 (les SGP sont une catégorie de PSI distincte des entreprises d'investissement). Formulation précisée : T01-007, T01-027.
- À vérifier : T01-015 (décision HCSF, référence exacte), T01-034 (périmètre de l'ORIAS), avec Légifrance inaccessible.

## Lot 5 : thèmes 2, 3 et 4 (47 nouvelles questions)
- T2 : 6 → 30 (déontologie, conflits d'intérêts, cadeaux, réclamations DOC-2012-07) ; T3 : 6 → 20 (LCB-FT, gel des avoirs, Sapin 2) ; T4 : 6 → 15 (abus de marché, MAR, sanctions AMF).
- Exemples T2–T4 durcis (distracteurs plausibles). Biais de longueur corrigé : la bonne réponse n'est la plus longue que dans 0 à 5 % des cas, et la plus courte dans 7 % au plus.
- Instruction AMF DOC-2012-07 (2023) vérifiée : accusé de réception sous 10 jours ouvrables au plus, réponse sous 2 mois au plus, traitement gratuit, saisine du médiateur. Le marqueur « à vérifier » est retiré sur T02-002, T02-004 et T04-005.
- Relecture à l'aveugle : 65/65. Corrections après relecture :
  - T04-014 : énoncé précisé, avec le plafond de 15 M€ pour les personnes physiques placées sous l'autorité d'un professionnel ; la question reste « à vérifier », Légifrance étant inaccessible.
  - T02-012 : bonne réponse reformulée en « refuser, ou à défaut signaler à la conformité ».
  - T03-006 : explication complétée par le critère des groupes.
- Incertitudes : T02-017 et T04-014 restent « à vérifier ».

## Lot 6 : thème 5 (24 nouvelles questions) et lot 7 : thème 9 (24 nouvelles questions)
- T5 : 6 → 30.
  - 5.1 (catégorie A, 20 questions) : gouvernance des produits (marché cible positif et négatif, 5 critères ESMA, vente hors marché cible, remontées d'information, réexamen) ; démarchage (définition, exclusions, personnes habilitées, informations, fonds, produits interdits, rétractation, délai de réflexion de 48 h) ; vente à distance.
  - 5.2 (catégorie C, 10 questions) : DIC PRIIPs (rédaction, rubriques, fin du DICI en 2023, 4 scénarios) ; Prospectus (dispenses, seuil de 150 personnes, supplément, validité de 12 mois).
  - Le marqueur « à vérifier » est retiré sur T05-003 et T05-004.
  - Relecture à l'aveugle : 30/30. Retouches : T05-001 (accord grammatical), T05-016 (le distracteur « aucun délai » est remplacé, pour éviter l'ambiguïté), T05-026 (énoncé simplifié).
  - Restent « à vérifier » : T05-014 (seuils des personnes morales, D. 341-1), T05-016 (délai de réflexion de 48 h) et T05-018 (interdiction de recevoir des espèces), Légifrance étant inaccessible.
- T9 : 6 → 30. Plateformes (OTF, internalisateur systématique), meilleure exécution, cotation Euronext (pré-ouverture, réservation), ordres (au marché, limité, stop, plage, meilleure limite), validité (« exécuter et annuler »), transparence pré- et post-négociation, dérogations, APA, participants (membres, trading à haute fréquence, contrat de liquidité), données (ISIN, LEI, reporting MiFIR, différé de 15 minutes).
  - Relecture à l'aveugle : 30/30. Retouche : T09-013 (portée de la priorité précisée). Reste « à vérifier » : T09-018 (validité maximale d'un an de l'ordre à révocation).
- Biais de longueur : T5 à 0 % pour la bonne réponse la plus longue et 13 % pour la plus courte ; T9 à 0 % / 0 %.

## Lot 8 : thème 12 (19 nouvelles questions) et lot 9 : thèmes 10 et 11 (15 nouvelles questions)
- T12 : 6 → 25.
  - Bilan, EBE, ROE, rendement, dette nette, amortissements.
  - Rapport financier semestriel (3 mois), information privilégiée (dès que possible), franchissements de seuils (4 jours de négociation), IFRS.
  - Option pour le barème (abattement de 40 %), PEA (retrait avant 5 ans), moins-values (report sur 10 ans), IFI, assurance vie de plus de 8 ans, PEA-PME (225 000 €).
  - IS : taux réduit PME, régime mère-fille, plus-values sur titres de participation.
  - Le marqueur « à vérifier » est retiré sur T12-004 (plafond du PEA de 150 000 €).
  - T12-005 reste « à vérifier » : la LFSS 2026 a relevé les prélèvements sociaux sur certains revenus du capital (environ 18,6 %, soit un PFU d'environ 31,4 %).
  - T12-006 : ajout d'une mention de la contribution exceptionnelle des grandes entreprises.
  - Relecture à l'aveugle : 25/25.
- T10 : 5 → 15. Novation, marges et fonds de défaillance, compensation EMIR, dépositaire central, nominatif pur, administré et porteur, dépositaire d'OPCVM, ségrégation et garantie des titres, compensation multilatérale, livraison contre paiement, pénalités CSDR.
  - Le marqueur « à vérifier » est retiré sur T10-003 : T+2 fin 2026, passage à T+1 le 11/10/2027 (**question à mettre à jour fin 2027**).
  - Reste « à vérifier » : T10-012 (plafond de 70 000 € de la garantie des titres).
- T11 : 5 → 10. Cours ex-droit, rôle du DPS, prise ferme, option de surallocation, lock-up.
  - T11-006 réécrit (calcul du cours ex-droit) pour qu'il ne double pas T11-002.
- Relecture à l'aveugle T10 + T11 : 25/25. Biais de longueur : T10 à 0 %/0 %, T11 à 0 %/0 %, T12 à 8 %/12 %.
- **Banque complète : 500 questions.**

## Étape 3 : finitions
- `GUIDE.md` : lancement local, déploiement gratuit (GitHub Pages, Netlify, Vercel), modèle de question et procédure d'ajout, mise à jour du programme.
- `tools/valider.py` : champs, doublons, couverture, biais de longueur, liste des questions « à vérifier ».

## Extension, lot 10 : T2 +30, T3 +20, T4 +15 (T02-031 à 060, T03-021 à 040, T04-016 à 030)
- T2 :
  - 2.1 : rétrocessions en conseil indépendant ou non, avantages mineurs, barattage, ordres groupés, transactions personnelles exemptées, recherche, information annuelle, conflits en dernier recours, secret professionnel.
  - 2.2 : enregistrements (5 à 7 ans), externalisation, rapport de conformité, indépendance, trois lignes de défense, PCA et DORA, approbation des produits, gestion des risques, certification acquise (confirmée par la position Q&R DOC-2009-29), loi Waserman.
  - 2.3 : réclamation orale, point de départ des délais, procédure, point d'entrée unique, saisine du médiateur sous 1 an, avis en 90 jours, suspension de la prescription, compétence, information, causes récurrentes.
- T3 : COSI, interdiction de divulgation, immunité du déclarant, infractions sous-jacentes, peines, tiers introducteur, vigilance constante, PPE (1 an, autorisation), RBE, gel, déclarant et correspondant TRACFIN, cartographie, espèces, clients occasionnels, financement du terrorisme, travel rule, Sapin 2, trafic d'influence, sanction.
- T4 : spoofing, marking the close, wash trades, recommandations, peines, aiguillage, liste d'initiés, différé, étapes intermédiaires, rachat d'actions (25 %), ventes à découvert (0,1 % et 0,5 %), STOR, Commission des sanctions, composition administrative, indices.
- Relecture à l'aveugle : 65/65. Retouches : T02-052 (précision « selon la doctrine de l'AMF »), T03-040 (la Commission des sanctions est désignée comme l'organe qui sanctionne).
- À vérifier : T02-037 (assouplissements sur la recherche), T03-021 (seuil COSI), T03-034 (plafonds en espèces), T03-035 (seuil du change manuel).

## Extension, lot 11 : T5 +30 (T05-031 à 060)
- 5.1 (20 questions) :
  - gouvernance : producteur hors MIF 2, quick fix, durabilité dans le marché cible, champ, ventes hors cible, stratégie de distribution ;
  - publicité : exigences générales, performances passées sur 5 ans, équilibre entre avantages et risques, interdiction électronique (Sapin 2) ;
  - démarchage : responsabilité du mandant, point de départ de la rétractation, recueil d'informations, RTO et délai de réflexion de 48 h, SGP, clients existants ;
  - vente à distance : 14 jours, paiement au prorata, bouton de rétractation (directive 2023/2673), exclusions.
- 5.2 (10 questions) : champ PRIIPs, réexamen annuel, SRI (MRM + CRM), avertissement de compréhension, responsabilité de l'initiateur, résumé de 7 pages, prospectus en anglais, passeport, DEU, portée de l'approbation.
- Relecture à l'aveugle : 30/30. Retouches : T05-050 (l'interdiction est attribuée à la loi Sapin 2 et non à l'AMF), T05-059 et T05-060 (réponses précisées).
- À vérifier : T05-038, T05-041, T05-043, T05-046, T05-056.

## Extension, lot 12 (T6 +95) : sous-lot A (27 questions, T06-096 à 122) et sous-lot B (29 questions, T06-123 à 151)
- A (6.1.1 et 6.1.2) : client représenté, auto-évaluation, tolérance au risque et capacité de perte, préférences de durabilité, adéquation sous mandat, exécution simple (crédit, actions non cotées), contreparties éligibles, procédure d'option, protection plus élevée, robo-advisor, absence de produit adapté, inapproprié avec insistance du client, diversification, conseil non suivi, objectifs, catégorisation, profil périmé, secret non opposable, RGPD (base légale, droit d'accès, minimisation), conservation 5 ans, collectivités locales.
  - Relecture à l'aveugle : 27/27. Retouche : T06-102 (« nouveau crédit »).
- B (6.2 et 6.3) : définition du conseil, recommandation diffusée au public, conseil indépendant (gamme, séparation, honoraires), CIF (statut, DER, lettre de mission), rapport d'adéquation, information sur le PSI, compte global, format électronique par défaut, allègement des coûts pour les professionnels, information ex post, produits composés, compréhensibilité, rémunération des vendeurs, produits équivalents, mise en garde, obligation de moyens, clients vulnérables, agent lié, objectifs commerciaux, rétrocessions et biais.
  - Relecture à l'aveugle en cours. 6.3 compte 10 questions sur 11 : la question manquante est reportée au sous-lot C.
- Correction du script de fusion : seules les nouvelles questions sont mélangées, les autres gardent leur ordre.

## Extension, lot 12 C : T6 +39 (T06-152 à 190), thème 6 complet (190 questions)
- 6.3 : frais non prévus.
- 6.4 :
  - politique d'exécution : contenu, modifications, surveillance ;
  - rapport RTS 28 supprimé ; interdiction du PFOF ;
  - ordres limités rendus publics ; front running ;
  - meilleure exécution pour les clients professionnels ; lieu d'exécution unique ; prix équitable de gré à gré ; instructions spécifiques.
- 6.5 : calculs (frais de gestion, de sortie, effet cumulé, courtage minimum), frais d'entrée maximum, transfert de PEA, commission de mouvement, coûts liés aux produits.
- 6.6 : curatelle, mineurs, sauvegarde de justice, mandat de protection future.
- 6.7 : rétablissement personnel, FICP, redressement et liquidation, déclaration de créances.
- 6.8 : dépôts exceptionnels (500 000 €), indemnisation sous 7 jours, livrets A, LDDS et LEP garantis séparément, FGAP (70 000 €), prêt des titres des clients, fonds des clients, limites de la garantie des titres.
- 6.9 : intervention sur les produits, CFD (levier 2:1 sur crypto-actifs, solde négatif, avertissement).
- Relecture à l'aveugle : 39/39. Retouches :
  - sous-lot B : T06-124, T06-137, T06-144 ;
  - sous-lot C : T06-166 (distracteur trop proche de la bonne réponse), T06-169 (« titres cotés »), T06-157 (date du 30/06/2026), T06-161.
- À vérifier : T06-146, T06-169, T06-180, T06-182.

## Extension, lot 13 : T7 +80 (T07-081 à 160), thème 7 complet (160 questions)
- A (7.1 à 7.3) :
  - volatilité, Sharpe, corrélation, bêta, −50 % puis +50 %, intérêts composés, risque de réinvestissement, drawdown, VaR, rendement pondéré, concentration ;
  - actions : détachement du dividende, majorité et quorum de l'AGE, split, PBR, rendement total, flottant, responsabilité limitée aux apports, nominatif pur, dividende majoré, autodétention de 10 % au plus ;
  - obligations : coupon couru, sensibilité, callable, spread, high yield, in fine ou amortissable, masse des obligataires, AFT, covered bonds, convexité, taux variable.
- B (7.4 à 7.6) :
  - monétaire : calcul en base 360, €STR et Euribor, notation court terme, repo, dématérialisation, rendement d'un titre précompté, STEP, risque de crédit ;
  - structurés : participation, effet mémoire, indices à décrément, dividendes non perçus, reverse convertible, warrant, tracker, barrières ;
  - épargne : LDDS, LEP, articles 990 I et 757 B, PER (déduction, déblocage), contrat de capitalisation, compte à terme.
- C (7.7 à 7.10) :
  - dérivés : put, valeur intrinsèque, future ou forward, couverture, options européennes ou américaines ;
  - OPC : valeur liquidative, cours inconnu, gates, swing pricing, écart de suivi des ETF, FCP ou SICAV ;
  - biens divers : enregistrement, champ, listes noires, signaux d'alerte ;
  - crypto-actifs : jeton utilitaire, NFT, livre blanc notifié, passeport PSCA, conservation, abus de marché, seuil fiscal de 305 €, ART importants.
- Relecture à l'aveugle : 33/33, 24/24 et 23/23. Retouches : T07-106, T07-119, T07-142, T07-147 (réécrit, car il doublait T08-085), T07-152.
- À vérifier : T07-130, T07-159.

## Extension, lot 14 : T8 +95 (T08-096 à 190), thème 8 complet (190 questions)
- A (8.1 à 8.6, +44) :
  - acteurs : capital de 125 000 €, valorisateur, restitution par le dépositaire, RCCI, rétrocessions, AFG ;
  - fondamentaux : risque systématique, rééquilibrage, cœur-satellite, portefeuille dominé, gestion pilotée, profil ;
  - mesures : ratios d'information, de Treynor et de Sortino, alpha, volatilité √12, performance annualisée, SRI, délai de recouvrement ;
  - cadre : rapports en 4 mois et 2 mois, rémunération différée, 4 scénarios et réexamen annuel du DIC, fonds professionnels (100 000 €), ELTIF, délégation, agrément ;
  - OPC : emprunt de 10 %, OPCI (60 %), FCPR (50 %), FIP (70 %), nourricier (85 %), parts de capitalisation et de distribution, FCPE, compartiments, fonds daté, ETF synthétique ;
  - styles : mandat ou conseil, growth, bottom-up, gestion quantitative, flexible, smart beta.
- B et C (8.7, +51) :
  - cadres : accord de Paris, CSRD et double matérialité, CSDDD, devoir de vigilance, ISSB, TCFD, TNFD, COP15 ;
  - risques et climat : risque de responsabilité, actifs échoués, scopes, émissions financées, intensité, température, indices CTB et PAB, SEQE, MACF ;
  - approches : greenwashing, engagement (SRD II, collaboratif, conseillers en vote, say on climate), exclusion sectorielle, thématique, intégration ESG, désinvestissement ;
  - instruments : Green Bond Principles, social bonds, obligations de transition, OAT verte, ESUS, fonds de partage ;
  - réglementation : SFDR entité, risque de durabilité, révision de SFDR, notations ESG, taxonomie sociale ;
  - gouvernance : loi Copé-Zimmermann, index d'égalité.
- Relecture à l'aveugle : 44/44, 26/26, 25/25. Retouches : T08-129 (réécrit, car il doublait T07-067), T08-172.
- À vérifier : T08-096, T08-120, T08-125, T08-141, T08-154, T08-167, T08-179, T08-180, T08-188.

## Extension, lots 15 à 18 : T1 +55, T9 +30, T12 +25, T10 +15, T11 +10 (banque complète : 1 000 questions)
- T1 (T01-056 à 110) :
  - AMF : président, plafond de 100 M€, médiateur, composition administrative, RG homologué, financement, CCSF, pratiques commerciales contrôlées par l'ACPR ;
  - Europe : sièges de l'ESMA et de l'EIOPA, CERS, initiative de la Commission, niveaux 2 et 3, supervision directe, UEI ;
  - international : LCR, ratio de levier, BRI, MMoU de l'OICV ;
  - intermédiaires : CIF (RC pro, fonds des clients, compétence), démarchage, conseil indépendant, agent lié, succursale, IOBSP, courtier, établissement de paiement, agrément des EI, SGP ;
  - économie : récession, taux réel, Maastricht, inflation sous-jacente, PMI, chômage BIT, BCE, déflation ;
  - marchés : change, Forex, carry trade, spread OAT-Bund, fuite vers la qualité, primaire et secondaire, MES, couverture ;
  - juridique : catégories de titres, parts de SARL, RTO, prise ferme, SMN, DEEP, compte propre.
- T9 (T09-031 à 060) :
  - Euronext : horaires, priorité prix-temps, trading at last, gré à gré, dark pools, SMN, suspension, tick size ;
  - ordres : jour, date déterminée, FAK, iceberg, SRD et prorogation, ordre limité partiel, seuil d'achat, gap sur un stop ;
  - transparence : publication dans la minute, publication différée, APA, consolidated tape, volume cap ;
  - participants : algorithmes, arbitrage, broker et dealer, accord de tenue de marché ;
  - données : CFI, MIC, ticker, BMR.
- T12 (T12-026 à 050) :
  - comptabilité : BFR, CAF, soldes intermédiaires, gearing, provisions, amortissement, goodwill, marge nette ;
  - information : trimestriel facultatif, déclaration d'intention, offre obligatoire à 30 %, deux CAC, transactions des dirigeants ;
  - fiscalité des particuliers : abattement de 40 %, option globale, PEA après 5 ans, résidence principale, donation de 100 000 €, micro-foncier, article 669, CSG déductible ;
  - IS : déficits, intégration fiscale à 95 %, acomptes, titres de placement.
- T10 (T10-016 à 030) : LCH et Euronext Clearing, référentiels centraux, membres compensateurs, marges, ICSD, CSDR, TPI, OST, monnaie de banque centrale, cascade de défaillance, chaîne de traitement, dématérialisation de 1984, T+2, FOP, compensation nette.
- T11 (T11-011 à 020) : incorporation de réserves, prime d'émission, délai de 5 jours de bourse, ABB, délai de priorité, validité du prospectus (12 mois), délai d'approbation (10 jours ouvrables), stabilisation (30 jours), OPO, supplément au prospectus.
- Relecture à l'aveugle : 32/32, 23/23, 30/30, 25/25 et 25/25 (T10-T11). Retouches : T01-057, T01-070, T01-088, T09-052, T12-034 (réécrit, car il doublait T12-013), T12-046, T10-030, T10-028.
- À vérifier : T11-013 (délai DPS), T10-016 (Euronext Clearing).
- Contrôle Playwright : 1 000 questions chargées ; l'examen blanc affiche « Question 1/120 » et 2:00:00 ; aucune erreur JavaScript.

## Lot 2 : thème 8 « Gestion collective » (86 questions, T08-010 à T08-095)
- Total par paragraphe après le lot : 8.1 = 6 · 8.2.1 = 6 · 8.2.2 = 8 · 8.4 = 8 · 8.5 = 10 · 8.6 = 6 · **8.7 Finance durable = 51**.
- Contenu du 8.7 :
  - SFDR : définitions, articles 4, 6, 8 et 9, indicateurs PAI, révision en cours ;
  - Taxonomie : 4 conditions, 6 objectifs, activités habilitantes et transitoires, DNSH, garanties minimales, gaz et nucléaire, indicateurs CA/CapEx/OpEx, article 7 ;
  - préférences de durabilité MIF 2 ;
  - doctrine AMF DOC-2020-03 (communication centrale, réduite ou limitée ; seuils de 20 % et 90 % ; exclusions du calcul) ;
  - orientations ESMA sur les noms de fonds (80 %, exclusions PAB ou CTB) ;
  - indices CTB et PAB (30 % / 50 %, puis 7 % par an) ;
  - labels ISR 2024 (sélectivité de 30 %, exclusions fossiles), Greenfin et Finansol, fonds 90/10, loi PACTE ;
  - article 29 de la loi Énergie-Climat ;
  - approches ISR et engagement ;
  - investissement à impact ;
  - obligations EuGB (85 %) et sustainability-linked bonds ;
  - scopes 1, 2 et 3 ; risques physiques et de transition.
- Les 9 exemples T8 ont été durcis. T08-062 a été remplacée par une question sur la frontière efficiente, car elle faisait doublon avec T07-001 (diversification).
- Sources téléchargées : SFDR 2019/2088, Taxonomie 2020/852, règlement délégué 2022/1288, directives 2009/65 et 2011/61 (EUR-Lex), DOC-2020-03 version du 30/12/2024 (amf-france.org). Recherches web : accord provisoire sur la révision de SFDR du 19/11/2026, référentiel du label ISR 2024.
- Contrôles :
  - la bonne réponse est la plus longue dans 34 questions sur 95 ; indicateur « > 30 % » : 1 % ;
  - positions A 24 · B 24 · C 24 · D 23 ;
  - relecture à l'aveugle par un relecteur indépendant : 95/95 en accord, après correction d'un décalage d'une ligne dans ses réponses T08-073 à T08-083.
- Corrections après la relecture : T08-034 précise la version de la doctrine (décembre 2024) ; T08-036 a été reformulée (sélectivité de 10 %) pour lever l'ambiguïté entre communication centrale et réduite.
- `valider.py` : la détection des propositions en double conserve désormais les signes (−1 / +1, −4 % / +4 %).
- Points à vérifier :
  - **T08-020** : la révision de SFDR n'est pas encore publiée au JOUE. Mettre à jour la question dès la publication ; les autres questions SFDR deviendront obsolètes à l'application du nouveau texte.
  - **T08-048** : obligations de la loi PACTE en assurance vie (L. 131-1-2 C. assur., Légifrance inaccessible).
  - **T08-083** : quota FCPI de 70 % (L. 214-30 CMF).
  - T08-004 reste marquée depuis les exemples.

## Lot 1 : thème 6 « Relations avec les clients » (85 questions, T06-011 à T06-095)
- Répartition par sous-thème, total après le lot (cible proportionnelle à l'examen) : 6.1.1 = 20 · 6.1.2 = 7 · 6.2 = 19 · 6.3 = 11 · 6.4 = 11 · 6.5 = 8 · 6.6 = 4 · 6.7 = 4 · 6.8 = 7 · 6.9 = 4.
- Types : définitions, cas pratiques, calculs (frais, courtage, alertes de 10 %, FGDR), mises en situation, pièges.
- Sources téléchargées dans `sources/textes/` : directive MIF 2, règlement délégué 2017/565 et directive déléguée 2017/593 (EUR-Lex, version d'origine, non consolidée).
- Vérification :
  1. Réponse à l'aveugle (relecture des énoncés et propositions sans la réponse) : 85/85 conformes, aucun écart.
  2. Chiffres vérifiés sur le texte officiel : avis d'exécution J+1 ouvré (2017/565 art. 59) ; relevé de gestion trimestriel, mensuel avec levier (art. 60) ; alertes de baisse de 10 % (art. 62) ; relevé des avoirs trimestriel (art. 63) ; OPC programmés, semestriel (art. 59 § 3) ; réexamen annuel de la politique d'exécution (art. 66) et de la politique de sélection (art. 65) ; adéquation (art. 54 § 3, 6, 9, 11, 12, 13) ; performances passées sur 5 ans (art. 44) ; enregistrements 5 à 7 ans (MIF 2 art. 16 § 7) ; offres groupées (art. 24 § 11) ; consentement exprès hors plate-forme (art. 27 § 5) ; seuils des professionnels par nature (annexe II) ; contreparties éligibles (art. 30) ; avantages mineurs (2017/593 art. 12) ; information annuelle sur les rétrocessions (2017/593 art. 11) ; certification AMF dans les 6 mois (DOC-2009-29).
  3. Vérifiés par recherche sur le site de l'AMF : interdiction des options binaires (décision AMF du 2 juillet 2019), restrictions sur les CFD (décision du 1er août 2019), interdiction de la publicité électronique (CFD, options binaires, forex) ; supervision de 4 ans au maximum (orientations ESMA).
- Corrigé :
  - T06-004 (exemple) rattachée au § 6.1.1 (A) au lieu du § 6.1.2 (C), car le programme officiel place la catégorisation au § 6.1.1 ;
  - positions des bonnes réponses rééquilibrées : la réponse B était correcte dans 72 % des cas ; répartition désormais d'environ 25 % par lettre.
- Reste incertain (`a_verifier: true`) :
  - T06-042 : caractéristiques des AMC (pas de texte AMF consulté) ;
  - T06-052 : revue annuelle des compétences (orientations ESMA non téléchargées) ;
  - T06-077 : périmètre des « frais courants » ;
  - T06-078 : exclusions du droit de rétractation (art. L. 341-16 du CMF ; Légifrance refuse les accès automatiques, erreur 403) ;
  - T06-083 : effets de la recevabilité d'un dossier de surendettement ;
  - T06-087 : répartition d'un compte joint pour la garantie FGDR.
- Limite constatée au premier passage : la bonne réponse était souvent la plus longue et certains distracteurs étaient peu plausibles. Corrigé par le durcissement ci-dessous.

### Durcissement du lot 1 (décembre 2026)
- Les 95 questions T6 (exemples T06-001 à T06-010 inclus) ont été reprises. Les distracteurs sont désormais des erreurs plausibles : plafonds inversés (FGDR 100 000 / 70 000 €), délais voisins (J+1 / J+2, 3 / 6 mois, 45 jours), mauvais point de départ d'un délai, régimes inversés (compte joint / compte indivis, usufruit / nue-propriété), conditions du conseil non indépendant appliquées à la gestion ou au conseil indépendant, effets de levier CFD voisins (20:1, 10:1), piège de calcul 10 000 / 1,03 = 9 708,74 €.
- T06-012 a été réécrite en cas pratique chiffré (2 critères de taille sur 3). T06-069 précise maintenant « sauf demande contraire ». Faute corrigée : « créanciers chirographaires ».
- Les longueurs sont équilibrées : la bonne réponse est la plus longue dans 32 questions sur 95 (34 %, contre environ 25 % au hasard). Avant le durcissement, l'écart était très net. `valider.py` affiche désormais cet indicateur par thème et signale tout thème au-dessus de 25 % selon le critère « plus de 30 % plus longue que la suivante » (T6 : 0 %).
- Position des bonnes réponses : A 24, B 24, C 24, D 23.
- Nouvelle relecture à l'aveugle par un relecteur indépendant : 94/95 en accord. Le seul écart, sur T06-087, est une erreur du relecteur, qui a choisi 200 000 € pour un solde de 160 000 €. La question est confirmée.
- Points signalés comme serrés, mais justes : T06-050 (semestre ou trimestre, art. 59 §4 du règlement 2017/565), T06-054 (point de départ du délai de 6 mois), T06-081 (art. 1844 C. civ. depuis 2019).
- Les thèmes d'exemple T2, T3, T4, T5, T7, T9, T10 et T11 sont signalés par l'indicateur. Ils seront durcis lors de leur propre lot.
- Accès aux sources : EUR-Lex et amf-france.org fonctionnent ; Légifrance renvoie une erreur 403 aux téléchargements automatiques.

## Corrections / incertitudes
### Lot d'exemples (étape 1)
- Corrigé : T04-002 et T04-004 avaient une explication des mauvaises réponses mal alignée sur les propositions (détecté par `valider.py`).
- Marquées « à vérifier », à confirmer sur les sources officielles avant l'étape 2 :
  - T02-002 : numéro d'article du RG AMF sur les barrières à l'information ;
  - T02-004 : délais de 10 jours ouvrables et de 2 mois (instruction DOC-2012-07) ;
  - T04-005 : seuil de déclaration des dirigeants (20 000 €, réforme Listing Act) ;
  - T05-003 : délai de rétractation de 14 jours et ses exceptions ;
  - T05-004 : liste des produits exclus du démarchage ;
  - T07-009 : références du RG AMF sur la souscription à cours inconnu ;
  - T08-004 : révision en cours de SFDR ;
  - T10-003 : date de passage à T+1 (11/10/2027) ;
  - T12-004 : plafonds du PEA et du PEA-PME ;
  - T12-005 : taux des prélèvements sociaux en 2026 (hausse prévue par la LFSS 2026).
- Les questions d'exemple n'ont pas encore suivi le protocole complet de vérification (réponse à l'aveugle, puis contrôle sur sources). Il sera appliqué dès le lot 1.

## Étape 4 : section Cours (demande du 22/12/2026)
- Route `#/cours` (liste des chapitres, progression « paragraphes lus ») et `#/cours/<thème>/<paragraphe>`.
- Un chapitre par thème. Pour chaque paragraphe du programme :
  - « L'essentiel » et « À retenir », rédigés dans `cours.json` ;
  - « Chiffres clés », extraits automatiquement des questions de type chiffre ;
  - « Fiches notions » générées automatiquement à partir de **toutes** les questions du paragraphe, regroupées par sous-thème (rappel de cours, explications, sources, bouton « S'entraîner sur cette notion »). La couverture de toutes les thématiques des questions est donc garantie, y compris pour les questions ajoutées plus tard.
- Case « Paragraphe lu » (stockée dans localStorage, clé `lus`).
- Lien « Revoir le cours » dans chaque correction.
- `cours.json` : 54/54 paragraphes rédigés (« L'essentiel » + « À retenir »), intro de chaque chapitre.
- Contrôle Playwright : 12 chapitres affichés, 738 fiches notions, 1 000 questions rattachées à une fiche, aucune erreur JavaScript.
- `tools/valider.py` vérifie que chaque paragraphe a sa synthèse. GUIDE.md documente la section.

## Étape 5 : extension à 1 500 questions (demande du 22/12/2026)

- Objectif : au moins 20 questions par paragraphe ; au-delà, environ 12 questions par question d'examen (`nb` de config.json). Le § 8.7 (déjà 102 questions) n'est pas renforcé.
- Répartition des 500 nouvelles questions par thème : T1 +66, T2 +12, T5 +12, T6 +130, T7 +105, T8 +55, T9 +48, T10 +14, T11 +20, T12 +38 (T3 et T4 inchangés).
- Par paragraphe : 1.1 +8, 1.2.1 +8, 1.2.2 +12, 1.3 +12, 1.5.1 +8, 1.5.2 +8, 1.8 +10, 2.1 +4, 2.2 +4, 2.3 +4, 5.1 +8, 5.2 +4, 6.1.1 +19, 6.1.2 +10, 6.2 +21, 6.3 +13, 6.4 +13, 6.5 +8, 6.6 +12, 6.7 +12, 6.8 +10, 6.9 +12, 7.1 +13, 7.2 +13, 7.3 +13, 7.4 +8, 7.5 +8, 7.6 +8, 7.7 +10, 7.8 +12, 7.9 +12, 7.10 +8, 8.1 +8, 8.2.1 +8, 8.2.2 +8, 8.4 +8, 8.5 +15, 8.6 +8, 9.1 +8, 9.2 +6, 9.3 +10, 9.4 +12, 9.5 +12, 10.1 +4, 10.2 +10, 11.1 +10, 11.2 +10, 12.1 +8, 12.2 +10, 12.3 +8, 12.4 +12.
- Même méthode qu'aux étapes 2 et 2 bis : rédaction par lot, `fusion.py` (bonne réponse répartie), correction du biais de longueur, relecture à l'aveugle, validateur, commit + push.
- Lots 19 à 22 (T6 +130, T06-191 à 320) : relecture à l'aveugle 130/130. Précisions d'énoncé : T06-226 (« sans effet de levier »), T06-242 (« au titre de la vérification des connaissances minimales »). À vérifier : T06-267 (plafond des frais du PEA), T06-290 (délai de 3 mois de la commission de surendettement).
- Lot 23 (T7 +39, T07-161 à 199) : T07-192 réécrit (aplatissement de la courbe), car il doublait T01-041.
- Lots 24-25 (T7 +65) : relecture à l'aveugle des lots 23-25 : 104/104. Retouches : T07-246 (distracteur « biens divers » remplacé), T07-211 (mécanisme de la barrière explicité), T07-245 (« sauf dérogation »), T07-176 (« acheter (négocier) »). À vérifier : T07-217 (LEP 10 000 €), T07-218 (livret jeune 1 600 €), T07-250 (comptes certifiés en biens divers).
- Lot 26 : T07-265 (MiCA, communications) + T8 § 8.1, 8.2.1, 8.2.2 (T08-191 à 214). À vérifier : T08-193 (carte professionnelle du RCCI).
- Lot 27 (T8 § 8.4 à 8.6, T08-215 à 245) : relecture à l'aveugle des lots 26-27 : 56/56. Retouche : T08-237 (distracteur remplacé).
- Lot 28 (T9, T09-061 à 107, 47 questions ; il manque 1 question § 9.4). À vérifier : T09-072 (couverture du SRD).
- Lots 29-30 (T1 +66, T9 § 9.4 +1) : relecture à l'aveugle des lots 28-30 : 115/115 ; retouches de formulation (T01-114, 116, 160, 174).
- Lot 31 (T2 +12, T5 +12, T10 +14, T11 +20) ; 3 quasi-doublons remplacés (T05-069, T10-037, T11-027). À vérifier : T10-035 (J+1 au 11/10/2027).
- Lot 32 (T12 +37, T12-051 à 087). À vérifier : T12-076 (plafond de 42 500 € du taux réduit d'IS). Test Playwright : 1 500 questions chargées, cours 1 207 notions couvrant les 1 500 questions, 0 erreur console.
- Relecture à l'aveugle des lots 31-32 : 95/95 ; retouches : T05-063 (réécrite), T05-064, T02-064, T12-080.
