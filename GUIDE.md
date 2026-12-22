# Guide : lancer, déployer, enrichir

## 1. Lancer en local
Il faut Python 3, préinstallé sur macOS et Linux ; sous Windows, l'installer depuis python.org.
```bash
cd amf-entrainement
python3 -m http.server 8000
```
Ouvrir ensuite http://localhost:8000. Le serveur s'arrête avec Ctrl+C.
Ouvrir `index.html` par double-clic ne fonctionne pas : le navigateur refuse de lire `questions.json` depuis `file://`.

La progression (scores, erreurs à revoir) est enregistrée dans le navigateur (localStorage). Elle est propre à chaque navigateur et à chaque appareil. On la remet à zéro depuis le site, ou en vidant les données du site.

## 2. Déployer gratuitement

### Option A : GitHub Pages (recommandée, le dépôt existe déjà)
1. Sur github.com, ouvrir le dépôt `amf-entrainement`, puis **Settings → Pages**.
2. Dans **Build and deployment**, choisir **Source : Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
3. Après une ou deux minutes, le site est en ligne à l'adresse `https://<votre-compte>.github.io/amf-entrainement/`.
4. Chaque `git push` sur `main` met le site à jour automatiquement.

Attention : un dépôt public rend la banque de questions lisible par tous. Sur un compte gratuit, GitHub Pages exige un dépôt public ; pour un site privé, préférer Netlify ou Vercel avec un dépôt privé.

### Option B : Netlify
1. Créer un compte sur netlify.com (connexion avec GitHub possible).
2. **Add new site → Import an existing project → GitHub**, puis choisir le dépôt.
3. Laisser **Build command** vide et mettre `.` comme **Publish directory**. Cliquer sur **Deploy**.
4. Sans compte, on peut aussi glisser-déposer le dossier du projet sur app.netlify.com/drop.

### Option C : Vercel
1. Créer un compte sur vercel.com, puis **Add New → Project**, et importer le dépôt GitHub.
2. Choisir **Framework preset : Other**, sans commande de build ni répertoire de sortie, puis **Deploy**.

Aucun de ces hébergements n'a besoin de serveur ni de base de données : le site est entièrement statique.

## 3. Ajouter ou corriger des questions
Les questions sont dans `questions.json`, tableau `questions`. Chaque question suit ce modèle :
```json
{
 "id": "T05-031",
 "theme": 5,
 "paragraphe": "5.1",
 "categorie": "A",
 "sous_theme": "Démarchage bancaire et financier",
 "type": "definition",
 "difficulte": 2,
 "enonce": "…",
 "propositions": ["…", "…", "…", "…"],
 "bonne_reponse": 0,
 "explication": "Pourquoi la bonne réponse est juste.",
 "pourquoi_faux": ["", "Pourquoi B est faux", "Pourquoi C est faux", "Pourquoi D est faux"],
 "rappel_cours": "Point de cours à retenir.",
 "source": "Texte officiel de référence",
 "a_verifier": false
}
```
Règles :
- `id` : `T` + numéro de thème sur 2 chiffres + `-` + numéro sur 3 chiffres, unique.
- `paragraphe` : un identifiant présent dans `config.json`. La `categorie` (A ou C) doit correspondre à celle du paragraphe.
- `type` : `definition`, `cas_pratique`, `calcul`, `mise_en_situation`, `piege` ou `chiffre`. `difficulte` : de 1 à 3.
- `bonne_reponse` : l'indice (0 à 3) de la bonne proposition. L'ordre des propositions est mélangé à l'affichage.
- `pourquoi_faux` : 4 entrées. Celle de la bonne réponse est vide (`""`).
- `a_verifier` : `true` si un point reste à confirmer sur un texte officiel ; la question s'affiche alors avec un avertissement.
- Bonne pratique : la bonne réponse ne doit être ni nettement la plus longue ni nettement la plus courte.

Ensuite :
```bash
python3 tools/valider.py
```
Le script contrôle les champs, les doublons (identifiants, énoncés proches, propositions répétées), la couverture du programme par paragraphe et le biais de longueur. Il liste aussi les questions « à vérifier ». Ne publier que s'il affiche `Résultat : OK`, puis :
```bash
git add questions.json && git commit -m "Ajout de questions" && git push
```

## 4. Mettre à jour le programme
Si l'AMF modifie le programme (nombre de questions par paragraphe, catégories), il faut modifier `config.json`. L'examen blanc tire ses questions selon ces nombres. Relancer ensuite `python3 tools/valider.py`.

## Section Cours

- Accès : menu **Cours**. La page liste un chapitre par thème. Chaque chapitre se lit paragraphe par paragraphe, dans l'ordre du programme AMF.
- Pour chaque paragraphe, le site affiche :
  - **L'essentiel** et **À retenir** : la synthèse rédigée, stockée dans `cours.json` ;
  - **Chiffres clés** : calculés automatiquement à partir des questions de type « chiffre » ;
  - **Fiches notions** : générées automatiquement à partir de toutes les questions du paragraphe, regroupées par sous-thème. Chaque fiche reprend le rappel de cours, les explications et les sources, avec un bouton pour s'entraîner sur cette notion.
- Une question ajoutée à `questions.json` apparaît automatiquement dans la fiche de son sous-thème : le cours couvre toujours toute la banque.
- Pour modifier une synthèse, éditez `cours.json`. La structure est `{"chapitres": {"7": {"intro": "..."}}, "paragraphes": {"7.1": {"essentiel": ["§1", "§2"], "a_retenir": ["...", "..."]}}}`. Pour mettre un passage en gras, entourez-le de `**double astérisque**`.
- `python3 tools/valider.py` vérifie que chaque paragraphe du programme a sa synthèse.
- Méthode conseillée :
  1. lire un paragraphe ;
  2. cliquer « S'entraîner sur ce paragraphe » ;
  3. revenir aux fiches marquées « à revoir » ;
  4. cocher « Paragraphe lu ».
