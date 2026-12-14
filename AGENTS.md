# Consignes projet — Maxi Quizz

Créer une expérience de prime TV pour Romain et Charlotte, pas une présentation corporate. Inspiration privée : prime de Noël, bleu nuit, neige, lettres dorées, polaroids inclinés, avec accents dopamine. Le fond bouge de manière mesurée, texte parfaitement lisible à distance. Préférer des compositions 16:9, animation de plateau et une identité graphique cohérente. Ne pas mettre de date à l'écran.

## Écriture

Ton de présentateur de divertissement, incarné, chaleureux, un peu grandiloquent et au second degré. Éviter la prose robotique, les slogans génériques, les explications redondantes. Distinguer textes projetés (courts) et notes à l'oral (plus vivantes). Ne pas expliciter ce que le public peut comprendre tacitement. Le Maxi Kiff est le cœur sincère de la soirée. Ne jamais inventer les questions, les lots, les règles définitives ou les effectifs sans validation.

## Conducteur à respecter

Générique, one-pager d'accroche (indispensable), programme avec volumes, contexte et objectif des hôtes (indispensable), équipes bleu/blanc/rouge/vert, règles, manche 1 géographie (3 questions), pop culture, science, business plan, surprises. PUB SMS exactement trois fois : à l'intérieur de la manche 1, à l'intérieur de la manche 4, puis avant la fin. Charlotte incarne Karima (« Et si vous, vous changiez de vie ? »). Annonce du gagnant SMS avant la conclusion. Le dernier écran est le calcul et la révélation des points des équipes.

## Technique

Garder l'application simple et offline-first. `content.js` est la source de vérité du conducteur ; `app.js` est le moteur ; `style.css` la DA. Ne pas mélanger contenu et mécanique inutilement. Préserver clavier, score local, plein écran et notes de régie. Tester au moins navigation et finale après chaque changement important. Ne pas remplacer les GIF/animations existants par des ressources réseau non garanties. Si ajout de dépendances, expliquer la raison dans le README. Les questions et les paramètres SMS actuellement nuls sont intentionnels.

## Dépôt public

Les questions/réponses réelles, noms des invités, numéros SMS et références tierces doivent rester locaux (hors Git). Ne pas mettre de secrets dans le code ou les commits. Avant d'implémenter des contenus privés, créer un mécanisme de chargement local testé ; ne pas supposer qu'il existe dans la V1.
