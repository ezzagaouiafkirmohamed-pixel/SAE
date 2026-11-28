# Manifestes Check

Outil web d'aide à la relecture anti-greenwashing pour une agence de communication française.

**L'outil conseille, la cheffe de projet décide.** Ce n'est pas un avis juridique.

## Utilisation

Ouvrir `index.html` dans un navigateur (aucune installation, aucune dépendance, tout est embarqué dans ce seul fichier) :

1. Coller les phrases à vérifier, **une par ligne** (ou cocher « Découper automatiquement » pour un texte en bloc).
2. Cliquer **Analyser**.
3. Lire le tableau : `phrase | verdict | règle | explication | reformulation | preuve à demander`.
4. Exporter en CSV (compatible Excel, séparateur `;`, BOM UTF-8) ou imprimer en PDF.

## Référentiel appliqué

| Règle | Intitulé | Verdict |
|-------|----------|---------|
| R1 | Allégation générique sans preuve | ROUGE |
| R2 | Neutralité carbone par compensation | ROUGE |
| R3 | Label non certifié par un tiers ni public | ROUGE |
| R4 | Allégation précise | ORANGE — preuve à demander |
| R5 | Engagement futur | ORANGE — plan vérifiable à demander |
| R6 | Obligation légale présentée comme un avantage | ROUGE |
| R7 | « Biodégradable » sur produit ou emballage | ROUGE |
| R8 | Allégation implicite ou floue | ORANGE |
| R9 | Aucune allégation environnementale | VERT |

Ordre d'évaluation : R7 → R2 → R6 → R3 → R1 → R5 → R4 → R8 → R9 (première règle déclenchée gagne). En cas de doute, le moteur oriente vers ORANGE.

## Garde-fous intégrés

- Aucun label ni chiffre inventé : les reformulations contiennent `[label à préciser]`, `[chiffre à fournir]`, `[méthode à préciser]`, etc.
- Chaque verdict affiche l'élément déclencheur détecté (« Détecté : « … » »).
- Bandeau d'avertissement : analyse par mots-clés, validation humaine obligatoire.

## Tests

```
node test_moteur.js
```

12 cas de classification (les phrases d'exemple du référentiel) + découpage en phrases + retrait des guillemets.
