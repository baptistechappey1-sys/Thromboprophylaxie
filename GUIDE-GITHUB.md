# Guide : mettre l'application en ligne sur GitHub (pas à pas)

Ce guide explique, **sans rien connaître à GitHub**, comment publier l'application pour qu'elle soit accessible depuis n'importe quel navigateur, à une adresse web. Deux méthodes :

- **Méthode A — tout dans le navigateur** (la plus simple, recommandée).
- **Méthode B — en ligne de commande** (pour celles et ceux qui connaissent Git).

Comptez environ 10 minutes.

---

## Avant de commencer

1. Créez un compte gratuit sur **https://github.com** (bouton *Sign up*).
2. Gardez à portée de main le dossier `thromboprophylaxie-gihp-2024/` contenant :
   - `index.html`
   - le dossier `data/` (avec `recommandations.js` à l'intérieur)
   - `README.md`, `GUIDE-GITHUB.md`, `LICENSE`, `.gitignore`

> Important : conservez le dossier `data/` tel quel. L'application a besoin de `data/recommandations.js` pour fonctionner.

---

## Méthode A — tout dans le navigateur (recommandée)

### 1. Créer le dépôt

1. Connecté à GitHub, cliquez sur le **+** en haut à droite → **New repository**.
2. **Repository name** : `thromboprophylaxie-gihp-2024` (ou le nom de votre choix).
3. Laissez **Public** (obligatoire pour la publication gratuite via GitHub Pages) *ou* choisissez **Private** si vous ne voulez pas diffuser le contenu (dans ce cas, Pages nécessite un compte payant).
4. Ne cochez **rien** d'autre. Cliquez sur **Create repository**.

### 2. Téléverser les fichiers

1. Sur la page du dépôt, cliquez sur **Add file → Upload files**.
2. **Glissez-déposez** le contenu du dossier (le fichier `index.html`, le dossier `data`, et les autres fichiers).
   - Astuce : sélectionnez l'ensemble des fichiers **à l'intérieur** du dossier, pas le dossier lui-même. GitHub conserve l'arborescence du dossier `data/`.
3. En bas, cliquez sur **Commit changes**.

### 3. Activer GitHub Pages

1. Dans le dépôt, ouvrez l'onglet **Settings** (la roue dentée).
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Sous **Branch**, choisissez **`main`** puis le dossier **`/ (root)`**.
4. Cliquez sur **Save**.

### 4. Ouvrir l'application

Patientez 30 à 60 secondes, puis rafraîchissez la page **Settings → Pages**. Une adresse apparaît :

```
https://VOTRE-IDENTIFIANT.github.io/thromboprophylaxie-gihp-2024/
```

Cliquez dessus : l'application est en ligne. Vous pouvez partager ce lien ou l'ajouter à l'écran d'accueil de votre téléphone.

---

## Méthode B — en ligne de commande (Git)

Si Git est installé sur votre ordinateur :

```bash
cd thromboprophylaxie-gihp-2024
git init
git add .
git commit -m "Application thromboprophylaxie GIHP 2024"
git branch -M main
# Remplacez l'URL par celle de votre dépôt créé sur github.com
git remote add origin https://github.com/VOTRE-IDENTIFIANT/thromboprophylaxie-gihp-2024.git
git push -u origin main
```

Puis activez **Settings → Pages → Branch: main / root**, comme à l'étape 3 de la méthode A.

---

## Mettre à jour l'application plus tard

- **Dans le navigateur** : ouvrez le fichier à modifier (par ex. `data/recommandations.js`), cliquez sur l'icône **crayon** ✏️, modifiez, puis **Commit changes**. Le site se met à jour automatiquement en ~1 minute.
- **En ligne de commande** : modifiez les fichiers, puis `git add .` → `git commit -m "mise à jour"` → `git push`.

---

## Problèmes fréquents

| Symptôme | Cause probable | Solution |
|---|---|---|
| Page blanche, recommandations absentes | Le dossier `data/` n'a pas été téléversé | Re-téléversez `data/recommandations.js` en respectant l'arborescence |
| Erreur 404 | Pages pas encore activée ou en cours de déploiement | Vérifiez **Settings → Pages**, patientez 1 à 2 minutes |
| Les polices semblent différentes | Pas de connexion aux polices Google | Sans incidence : des polices système de secours prennent le relais |
| « Pages » indisponible sur un dépôt privé | Pages gratuit nécessite un dépôt public | Passez le dépôt en public, ou utilisez un compte adapté |

---

## Rappel important

Avant de rendre le dépôt **public**, assurez-vous d'avoir le droit de diffuser le contenu des recommandations (rapprochez-vous du GIHP / de la SFAR). En cas de doute, gardez le dépôt **privé** et utilisez l'application en local ou en interne.
