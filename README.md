# Thromboprophylaxie veineuse péri-opératoire — RFE GIHP 2024

Application web (aide-mémoire clinique interactif) basée sur les **Recommandations Formalisées d'Experts du Groupe d'Intérêt en Hémostase Péri-opératoire (GIHP), 2024** : *Prévention de la maladie thromboembolique veineuse péri-opératoire* — en collaboration avec la SFAR, la SFTH et la SFMV.

L'outil regroupe **75 recommandations** réparties en **21 situations cliniques** (7 thèmes), avec recherche, filtres par thème, badges GRADE et un évaluateur des facteurs de risque liés au patient.

> ⚠️ **Aide à la décision, non prescriptive.** Cet outil reformule les recommandations à des fins de consultation rapide. Il ne remplace ni le texte officiel, ni le jugement clinique, ni la balance bénéfice/risque propre à chaque patient.

---

## Fonctionnalités

- **Recherche instantanée** dans tout le contenu (PTH, HBPM, obésité, filtre cave…) avec surlignage.
- **Filtres par thème** : principes généraux, orthopédie, abdomino-pelvienne, vasculaire, modalités, populations particulières, surveillance.
- **Badges GRADE** : la teinte code la direction (vert = pour, rouge = contre), le remplissage code la force (plein = grade 1 fort, clair = grade 2 optionnel).
- **Évaluateur de facteurs de risque patient** : cochez les facteurs majeurs / mineurs pour estimer l'indication d'une thromboprophylaxie après chirurgie à faible risque.
- **100 % statique et hors-ligne** : aucun serveur, aucune donnée envoyée. Fonctionne par simple ouverture du fichier ou via GitHub Pages.
- **Responsive** (mobile et bureau) et accessible (focus clavier, mouvement réduit respecté).

## Structure du projet

```
thromboprophylaxie-gihp-2024/
├── index.html                  ← l'application (à ouvrir dans un navigateur)
├── data/
│   └── recommandations.js      ← les recommandations structurées (modifiable)
├── README.md                   ← ce fichier
├── GUIDE-GITHUB.md             ← mise en ligne pas-à-pas (débutants)
├── LICENSE                     ← licence du code
└── .gitignore
```

## Utilisation locale

Double-cliquez sur `index.html` pour l'ouvrir dans votre navigateur. Aucune installation n'est nécessaire.

## Mettre en ligne sur GitHub Pages (résumé)

1. Créez un dépôt GitHub et téléversez tous les fichiers de ce dossier.
2. Dans **Settings → Pages**, choisissez la branche `main` et le dossier `/ (root)`.
3. Patientez ~1 minute : l'application est publiée à l'adresse
   `https://VOTRE-IDENTIFIANT.github.io/thromboprophylaxie-gihp-2024/`

👉 Étapes détaillées avec captures et alternatives (glisser-déposer dans le navigateur) : voir **[GUIDE-GITHUB.md](GUIDE-GITHUB.md)**.

## Mettre à jour le contenu

Toutes les recommandations sont dans `data/recommandations.js`. Chaque recommandation suit ce format :

```js
{ t: "Texte de la recommandation…", g: "1+", a: "Fort" }
```

- `t` : texte ; `g` : grade (`1+`, `1-`, `2+`, `2-`, `AE` pour avis d'experts) ; `a` : niveau d'accord.

## Source et droits

Contenu adapté des **Recommandations Formalisées d'Experts du GIHP, 2024**. Les droits sur le texte des recommandations appartiennent à leurs auteurs et aux sociétés savantes (GIHP, SFAR, SFTH, SFMV…). Ce dépôt est un outil pédagogique **non officiel**.

**Avant toute publication publique**, assurez-vous d'avoir le droit de diffuser ce contenu (par ex. en vous rapprochant du GIHP/de la SFAR), ou conservez le dépôt **privé**. Le code, lui, est distribué sous licence MIT (voir `LICENSE`).

## Licence

- **Code** : MIT (voir `LICENSE`).
- **Contenu des recommandations** : propriété de leurs auteurs / sociétés savantes — usage soumis à leur autorisation.
