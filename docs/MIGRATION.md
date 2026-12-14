# Migration de la V1

L'archive MaxiQuizz_Projet_Codex.zip contient le site d'origine et ses sept GIF. L'import des fichiers binaires doit être réalisé depuis un clone local avec Git ; le connecteur utilisé pour initialiser ce dépôt ne transfère pas directement l'archive locale.

Après téléchargement et décompression de l'archive, copier dans le clone les fichiers `index.html`, `app.js`, `style.css`, `content.js` et le dossier `assets/`. Conserver les README et AGENTS de ce dépôt, qui incorporent les consignes de collaboration. Ne pas copier le dossier `reference/` (captures tierces réservées à l'inspiration privée).

```sh
git add index.html app.js style.css content.js assets/
git commit -m "Import initial du plateau Maxi Quizz"
git push origin main
```

Le conducteur d'origine ne contient pas de réponses réelles ni de numéro de téléphone. Vérifier ce point avant tout import futur. Le projet V1 ne sait pas encore charger un fichier de questions privées.
