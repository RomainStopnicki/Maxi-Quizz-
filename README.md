# Le Maxi Quizz — Le Prime

Une expérience de jeu télévisé interactive à animer entre amis. Un plateau, quatre équipes, des manches, trois coupures publicitaires et un final au suspense intact. Le Maxi Kiff, avant tout.

## Démarrer

Le projet est complet : HTML, CSS, JavaScript et sept GIF animés originaux. Aucun paquet npm, serveur applicatif ni connexion Internet nécessaires pour jouer (les GIF de réaction externes ont un visuel de secours hors ligne).

```sh
git clone https://github.com/RomainStopnicki/Maxi-Quizz-.git
cd Maxi-Quizz-
python3 -m http.server 8000
```

Ouvrir http://localhost:8000 dans Chrome ou Safari. On peut aussi ouvrir directement `index.html`. Dans Codex, ouvrir le dossier cloné comme projet local.

## Régie

| Touche | Fonction |
| --- | --- |
| ← / → | Navigation / action suivante |
| Espace | Révélation ou écran suivant |
| R | Régie : conducteur, notes, points, gagnant SMS |
| F | Plein écran |
| S | Jingles synthétisés, désactivés par défaut |
| H | Masquer les commandes |

Points et gagnant SMS conservés localement dans le navigateur. Réinitialiser avant la soirée. La régie V1 partage l'écran du plateau : masquer la projection avant de l'ouvrir. SMS reçus et dépouillés manuellement, sans serveur.

## Architecture

- `content.js` : conducteur, équipes, modules, questions, notes et paramètres SMS.
- `app.js` : moteur de présentation, navigation, régie et finale.
- `style.css` : DA, mise en page 16:9 et animations.
- `index.html` : point d'entrée.
- `assets/` : sept GIF animés originaux (960 × 540, 24 images chacun).
- `AGENTS.md` : consignes permanentes pour Codex.
- `docs/` : documentation, conducteur et procédure de contribution.
- `scripts/make_assets.py` : générateur reproductible des GIF (optionnel).
- `.github/workflows/assets.yml` : génération automatisée des GIF.

## État du projet

Le conducteur initial compte 24 écrans. Trois gabarits de questions de géographie sont prêts ; les autres volumes, questions, lots et règles définitives restent à construire. Les trois publicités arrivent pendant les manches 1 et 4 puis avant la finale. Le résultat SMS précède le classement général.

La migration de la V1 est terminée : les quatre fichiers applicatifs et les sept GIF ont été vérifiés à l'identique par comparaison des empreintes Git de l'archive d'origine. Les références visuelles de tiers restent hors du dépôt.

## Travailler ensemble

Lire [AGENTS.md](AGENTS.md), puis [le conducteur](docs/CONDUCTEUR.md) et [le guide de contribution](docs/CONTRIBUTION.md). Romain et Antoine peuvent travailler sur des branches dédiées, avec une pull request par évolution. Aucun framework à introduire par défaut.

Le dépôt est public : ne pas y publier les réponses réelles, les numéros de téléphone, les prénoms des invités ou les références visuelles de tiers sans droits. Les contenus privés ne sont pas encore chargés par le moteur : créer et tester ce mécanisme avant d'ajouter les véritables questions.

Aucune licence de réutilisation n'est accordée à ce stade.

## GIF de réaction

La manche Pop Culture affiche le GIF Captain America « I understood that reference », référencé depuis [Tenor](https://tenor.com/view/captain-america-i-understood-that-reference-chris-evans-the-avengers-gif-9964680). Aucun fichier Marvel n'est redistribué dans le dépôt. Le moteur accepte un objet `media` sur chaque module dans `content.js` (`src`, `localSrc`, `alt`, `source`). Si le GIF n'est pas accessible, l'illustration originale s'affiche. Pour un usage hors ligne, placer une copie obtenue de manière autorisée dans `private/captain-america-reference.gif` (ignorée par Git).
