# Entraînement à la certification AMF

Site statique (HTML/CSS/JavaScript, sans backend) : examen blanc chronométré, entraînement par thème,
corrections détaillées et révision des erreurs. La progression est sauvegardée dans le navigateur.

## Lancer en local
```bash
python3 -m http.server 8000
```
Puis ouvrir http://localhost:8000. Ouvrir `index.html` directement (`file://`) ne fonctionne pas : le navigateur bloque la lecture de `questions.json`.

## Fichiers
- `config.json` : programme officiel (12 thèmes, 51 paragraphes, nombre de questions et catégorie A/C par paragraphe).
- `questions.json` : banque de questions.
- `tools/valider.py` : vérification du format, des doublons et des questions « à vérifier » (`python3 tools/valider.py`).
- `PROGRESS.md` : suivi du projet.
- `GUIDE.md` : lancement local, déploiement gratuit (GitHub Pages, Netlify, Vercel) et ajout de questions.
- `sources/` : documents officiels de l'AMF utilisés.
