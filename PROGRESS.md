# PROGRESS — Site d'entraînement Certification AMF

## État
| Étape | Statut |
|---|---|
| 0. Recherche | ✅ Terminée et validée |
| 1. Site fonctionnel | ✅ Terminée (83 questions d'exemple), **en attente de relecture** |
| 2. Banque de questions (500) | ⏳ À faire |
| 3. Finitions | 🟡 Script de validation déjà créé (`tools/valider.py`) ; guides restants |

**Prochaine action :** attendre le retour de l'utilisateur sur le site. Ensuite, étape 2, lot 1 : **thème 6, Relations avec les clients** (thème le plus pondéré et à 16 questions A), environ 85 questions pour atteindre ≈ 95. Ensuite, dans l'ordre : T8 (finance durable en priorité), T7, T1, puis les petits thèmes.

**Règles de travail :** commit + push après chaque lot ; `python3 tools/valider.py` doit afficher « OK » avant chaque commit.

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
| T1 | 9 | exemples |
| T2 | 6 | exemples |
| T3 | 6 | exemples |
| T4 | 6 | exemples |
| T5 | 6 | exemples |
| T6 | 10 | exemples |
| T7 | 9 | exemples |
| T8 | 9 | exemples |
| T9 | 6 | exemples |
| T10 | 5 | exemples |
| T11 | 5 | exemples |
| T12 | 6 | exemples |
| **Total** | **83** (30 A, 53 C) | |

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
