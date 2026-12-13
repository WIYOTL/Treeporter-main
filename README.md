<p align="center">
  <strong>Français</strong>
  ·
  <a href="README_EN.md"><strong>English</strong></a>
</p>

<p align="center">
  <img width="192" height="192" alt="Logo Treeporter" src="https://github.com/user-attachments/assets/ea745944-d66c-4704-87ea-ded9fbe4d2a0" />
</p>

<h1 align="center">Treeporter</h1>

<p align="center">
  <strong>Simple. Rapide. Treeporter.</strong>
  <br />
  Envoyez des fichiers, des dossiers et des archives ZIP vers GitHub depuis n’importe quel appareil. Sans terminal ni commandes Git.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.1.3-blue" alt="Version 2.1.3" />
  <img src="https://img.shields.io/badge/platform-Web%20%7C%20PWA%20%7C%20macOS-lightgrey" alt="Plateformes : Web, PWA, macOS" />
  <img src="https://img.shields.io/badge/language-FR%20%7C%20EN-green" alt="Langues : français et anglais" />
  <img src="https://img.shields.io/badge/PWA-Available-purple" alt="PWA disponible" />
  <img src="https://img.shields.io/github/stars/WIYOTL/Treeporter-main?style=social" alt="GitHub Stars" />
</p>

<p align="center">
  <a href="https://wiyotl.github.io/Treeporter-main/"><strong>🚀 Essayer Treeporter</strong></a>
  ·
  <a href="https://github.com/WIYOTL/Treeporter-main/releases"><strong>📥 Versions et téléchargements</strong></a>
  ·
  <a href="https://github.com/WIYOTL/Treeporter-main/issues"><strong>🐛 Signaler un problème</strong></a>
</p>

---

## 📚 Sommaire

- [Présentation](#-présentation)
- [Découvrir Treeporter](#-découvrir-treeporter)
- [Fonctionnalités](#-fonctionnalités)
- [Plateformes et accès](#-plateformes-et-accès)
- [Installation et utilisation](#-installation-et-utilisation)
- [Mode démo](#-mode-démo)
- [Connexion GitHub](#-connexion-github)
- [Sécurité](#-sécurité)
- [Captures d'écran](#-captures-décran)
- [Roadmap](#-roadmap)
- [Développement](#-développement)
- [Historique des versions](#-historique-des-versions)
- [Diagnostic GitHub](#-diagnostic-github)
- [Communauté et retours](#-communauté-et-retours)
- [Licence et marques](#-licence-et-marques)

---

## 🌳 Présentation

**Treeporter** est une application développée par **Wiyotl** qui simplifie le transfert de fichiers vers GitHub.

Son objectif est de rendre les opérations courantes de transfert accessibles sans avoir à utiliser Git en ligne de commande ni à manipuler directement un terminal.

Depuis son interface, tu peux sélectionner des fichiers, choisir un dépôt GitHub et envoyer ton contenu vers la branche souhaitée.

Que tu sois développeur débutant ou utilisateur expérimenté, Treeporter permet de simplifier certaines opérations de ton workflow GitHub.

### Pourquoi utiliser Treeporter ?

- 📁 Envoyer des fichiers individuels ou des dossiers complets.
- 🗜️ Importer des archives ZIP.
- 🌳 Conserver l'organisation et l'arborescence des fichiers.
- 🔀 Gérer les conflits avec les fichiers déjà présents.
- 📊 Suivre la progression des transferts.
- 🔁 Réessayer les transferts en échec.
- 📱 Utiliser une interface adaptée aux différentes tailles d'écran.
- 🌍 Profiter d'une interface disponible en français et en anglais.

Treeporter est proposé gratuitement et son code source est disponible sur GitHub.

<p align="center">
  <a href="https://wiyotl.github.io/Treeporter-main/">
    <img src="https://img.shields.io/badge/ESSAYER%20TREEPORTER-Ouvrir%20l'application-3ee8b0?style=for-the-badge" alt="Essayer Treeporter" />
  </a>
</p>

---

## 🚀 Découvrir Treeporter

Tu souhaites découvrir Treeporter avant de connecter ton compte GitHub ?

<p align="center">
  <img
    src="Treeporter.gif"
    alt="Démonstration animée de Treeporter V2.1.2"
    width="800"
  />
</p>

Le **mode démo** te permet de tester l'interface et de simuler un transfert sans envoyer de fichiers sur GitHub.

**[Ouvrir Treeporter](https://wiyotl.github.io/Treeporter-main/)**

Pour effectuer de véritables transferts, connecte ton compte GitHub à l'aide d'un Personal Access Token (PAT). Les permissions nécessaires sont détaillées dans la section [Connexion GitHub](#-connexion-github).


---

## ✨ Fonctionnalités

### 📁 Gestion des fichiers

- Importation de fichiers individuels.
- Importation de dossiers complets.
- Importation d'archives ZIP.
- Conservation de l'arborescence des dossiers.
- Glisser-déposer de fichiers, dossiers et archives ZIP.
- Aperçu du contenu sélectionné avant le transfert.

Les archives ZIP sont limitées à 250 Mio compressés, 128 Mio décompressés et 10 000 entrées.

### 🔀 Gestion des conflits

Avant le transfert, Treeporter peut vérifier si des fichiers existent déjà au même emplacement dans le dépôt et la branche de destination.

Plusieurs actions sont proposées :

- **Remplacer** : remplacer le fichier déjà présent.
- **Ignorer** : conserver le fichier existant et ne pas envoyer le nouveau fichier à cet emplacement.
- **Renommer** : envoyer le nouveau fichier sous un autre nom.

### 📊 Suivi des transferts

- Suivi de la progression.
- Indication du nombre de fichiers et de la taille totale.
- Progression détaillée pour les fichiers volumineux.
- Possibilité de réessayer après un échec.
- Gestion des transferts fractionnés en plusieurs commits lorsque les limites applicables l'exigent.

### 🧪 Mode démo

Découverte de l'interface sans connexion GitHub et simulation des principales étapes d'un transfert.

### 🌍 Internationalisation

- Interface en français.
- Interface en anglais.
- Sélecteur de langue intégré.

### 📱 Interface responsive et PWA

Treeporter adapte son interface aux différentes tailles d'écran, notamment sur ordinateur, tablette et mobile. L'application peut également être installée comme PWA depuis un navigateur compatible.

---

## 📥 Plateformes et accès

Treeporter est principalement accessible depuis son application Web. Selon le navigateur et l'appareil utilisés, il est également possible de l'installer comme application Web progressive (PWA).

### Version Web

<details>
<summary><strong>🌐 Accéder à la version Web</strong></summary>

Aucune installation obligatoire.

**[Ouvrir Treeporter](https://wiyotl.github.io/Treeporter-main/)**

</details>

### macOS

<details>
<summary><strong>🍎 Installer Treeporter sur macOS</strong></summary>

Sur macOS, Treeporter peut être ajouté au Dock depuis Safari sous forme d'application Web.

1. Ouvre [Treeporter](https://wiyotl.github.io/Treeporter-main/) dans Safari.
2. Ouvre le menu **Fichier**.
3. Sélectionne **Ajouter au Dock**.
4. Treeporter apparaît dans le Dock et peut être lancé séparément du navigateur.

La disponibilité de cette option dépend de la version de macOS et de Safari.

</details>

### Windows et autres appareils

Treeporter peut être utilisé depuis un navigateur compatible. Les possibilités d'installation PWA dépendent du navigateur et du système utilisés.

Consulte la page des versions GitHub pour vérifier si un paquet autonome est effectivement disponible :

**[Consulter GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)**

### Code source

Le code source du projet est disponible sur GitHub :

**[WIYOTL / Treeporter-main](https://github.com/WIYOTL/Treeporter-main)**

---

## 🧭 Installation et utilisation

### 1. Ouvrir Treeporter

Accède à l'application :

**https://wiyotl.github.io/Treeporter-main/**

### 2. Choisir les fichiers à envoyer

Tu peux ajouter :

- Des fichiers individuels.
- Des dossiers complets.
- Des archives ZIP.

L'interface affiche les éléments sélectionnés avant le transfert.

### 3. Sélectionner la destination

Après avoir connecté ton compte GitHub :

1. Sélectionne le dépôt de destination.
2. Choisis une branche existante ou crée une nouvelle branche.
3. Vérifie le contenu et le chemin de destination.
4. Configure ton message de commit.

### 4. Vérifier les fichiers

Avant de lancer le transfert, vérifie les fichiers sélectionnés et les éventuels conflits.

### 5. Lancer le transfert

Lance l'envoi et suis sa progression directement dans Treeporter.

Si certains fichiers échouent, tu peux utiliser la fonction de nouvelle tentative.

---

## 🧪 Mode démo

Le mode démo permet de découvrir Treeporter sans connecter de compte GitHub.

Tu peux notamment :

- Ajouter des fichiers et des dossiers.
- Choisir un dépôt fictif.
- Sélectionner une branche fictive.
- Examiner le contenu sélectionné.
- Simuler un transfert.
- Observer la progression.
- Tester la fonction « Réessayer ».

### Simulation des erreurs

La démo simule volontairement l'échec d'environ un fichier sur six lors du premier essai afin de permettre de tester la fonction de nouvelle tentative.

> **Important :** le mode démo simule les opérations. Les fichiers sélectionnés ne sont pas envoyés vers GitHub et ne sont pas transmis à un serveur par le processus de simulation.

---

## 🔐 Connexion GitHub

Treeporter prend en charge deux types de Personal Access Tokens (PAT) :

- **Personal access token (classic)**
- **Fine-grained personal access token**

Le type de token est reconnu à partir de son format afin d'afficher un badge et d'améliorer certains diagnostics. Cette détection ne bloque pas un token dont le format n'est pas reconnu.

GitHub recommande les tokens Fine-grained lorsqu'ils conviennent à l'utilisation souhaitée, car ils permettent de limiter plus précisément les dépôts et les permissions concernés.

### 1. Créer un token GitHub

Sur GitHub :

1. Ouvre **Settings**.
2. Accède à **Developer settings**.
3. Ouvre **Personal access tokens**.
4. Choisis le type de token souhaité.
5. Configure ses permissions et, si nécessaire, sa durée de validité.

Documentation officielle :

[Managing your personal access tokens — GitHub Docs](https://docs.github.com/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

### 2. Permissions pour un token Classic

Pour un token Classic :

- `repo` permet l'accès aux dépôts privés et publics selon les droits du compte.
- `public_repo` limite l'accès aux dépôts publics.

Accorde uniquement les permissions nécessaires à ton utilisation.

### 3. Permissions pour un token Fine-grained

Choisis le propriétaire et les dépôts concernés, puis configure les permissions nécessaires.

| Permission | Utilisation |
|---|---|
| Metadata: read | Charger les métadonnées et la liste des dépôts accessibles |
| Contents: read | Lire le contenu, charger les branches et vérifier les fichiers existants |
| Contents: write | Transférer des fichiers et créer ou mettre à jour le contenu d'une branche |
| Pull requests: write | Créer une pull request depuis Treeporter, lorsque cette fonctionnalité est utilisée |
| Workflows: write | Peut être nécessaire pour modifier des fichiers de workflow dans `.github/workflows` |

Les droits nécessaires dépendent également de l'accès du compte, des dépôts sélectionnés et des règles appliquées par l'organisation. Une organisation peut notamment imposer une approbation des tokens ou des règles SSO.

### 4. Connecter le token

Colle ton token dans l'écran de connexion de Treeporter.

La vérification initiale utilise `GET /user`. Cette requête permet de vérifier l'identité GitHub associée au token et ne demande pas, à elle seule, de permission d'accès au contenu des dépôts. Les opérations suivantes nécessitent les permissions adaptées.

---

## 🛡️ Sécurité

La sécurité des tokens GitHub est importante. Un Personal Access Token donne accès aux ressources autorisées par ses permissions : il doit donc être traité comme un mot de passe.

Treeporter applique notamment les principes suivants :

- Les tokens ne sont pas affichés dans les messages d'erreur.
- Les tokens ne sont pas volontairement exposés dans les journaux ou l'interface.
- Les requêtes authentifiées sont envoyées directement à l'API GitHub.
- Le token est conservé dans les stockages locaux du navigateur.

### Fonctionnement du stockage

Treeporter ne transmet pas le token à un serveur applicatif intermédiaire.

Le token est conservé dans le navigateur et utilisé pour envoyer les requêtes authentifiées directement à :

`https://api.github.com`

**Limite importante :** un token accessible au code du site peut également être lu par un script malveillant exécuté sur la même origine. Le stockage local ne protège pas contre ce risque. Évite donc d'utiliser Treeporter depuis un appareil compromis ou un navigateur auquel tu ne fais pas confiance.

### Bonnes pratiques

- Ne partage jamais ton token.
- Ne publie jamais ton token dans un dépôt GitHub.
- Accorde uniquement les permissions nécessaires.
- Choisis une durée d'expiration adaptée à ton utilisation.
- Évite d'enregistrer un token personnel sur un appareil partagé.
- Déconnecte-toi lorsque tu utilises un appareil qui ne t'appartient pas.
- Si ton token est exposé, révoque-le immédiatement dans les paramètres GitHub.

### Comprendre les erreurs GitHub

| Code ou erreur | Signification possible |
|---|---|
| `401` | Échec d'authentification, token invalide, expiré ou révoqué |
| `403` | Accès refusé, permission insuffisante, restriction d'organisation ou limite de débit |
| `404` | Dépôt ou ressource introuvable ou inaccessible avec les droits actuels |
| `409` | Conflit lors d'une opération |
| `422` | Requête refusée ou données non acceptées par GitHub |
| `429` | Limite de requêtes atteinte |
| `5xx` | Erreur côté serveur |

Un `403` ou un `404` sur une opération de dépôt ne prouve pas nécessairement que le token est invalide.

Le dépôt peut être inaccessible, une permission peut manquer ou une autorisation SSO peut être nécessaire pour une organisation. Les diagnostics détaillés dépendent des informations que GitHub rend disponibles au navigateur.

---

## 📸 Captures d'écran

Les captures suivantes présentent différentes étapes du parcours de transfert.

### 1. Découvrir Treeporter

<p align="center">
  <img src="https://github.com/user-attachments/assets/fde8f83a-d3c4-4bb9-a26d-9d18b60b08cd"
       alt="Écran d'accueil de Treeporter"
       width="250" />
  &nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/f7aa294a-5ecc-48e6-be96-6a587f7fbba7"
       alt="Connexion GitHub et accès au mode démo"
       width="250" />
</p>

<p align="center">
  <em>Écran d'accueil · Connexion GitHub et mode démo</em>
</p>

### 2. Préparer un transfert

<p align="center">
  <img src="https://github.com/user-attachments/assets/2e4ccc8e-f45c-4b15-b254-b64dfe3fe643"
       alt="Interface principale de transfert"
       width="420" />
</p>

<p align="center">
  <em>Interface principale après connexion</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/025b6d5c-8986-422d-b47c-c84dc77c19b1"
       alt="Ajout de fichiers, dossiers et archives ZIP"
       width="420" />
</p>

<p align="center">
  <em>Ajout de fichiers individuels, de dossiers ou d'archives ZIP</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/35109af9-f629-4793-9e49-6a4abbd84bb3"
       alt="Sélection du dépôt GitHub de destination"
       width="420" />
</p>

<p align="center">
  <em>Sélection du dépôt GitHub de destination</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/896fe340-7e2f-436c-aa2b-a67cff31e06e"
       alt="Vérification des fichiers avant transfert"
       width="420" />
</p>

<p align="center">
  <em>Vérification du contenu avant le transfert</em>
</p>

### 3. Finaliser le transfert

<p align="center">
  <img src="https://github.com/user-attachments/assets/a3915ab9-2e44-487e-9f75-0332dae51ff9"
       alt="Résultat du transfert vers GitHub"
       width="520" />
</p>

<p align="center">
  <em>Résultat du transfert vers le dépôt GitHub sélectionné</em>
</p>

---

## 🗺️ Roadmap

La roadmap présente les pistes d'évolution envisagées pour Treeporter.

Elle n'est pas un engagement de livraison : les fonctionnalités, les priorités et le calendrier peuvent évoluer.

### Évolutions envisagées

- [ ] Intégration de GitLab.
- [ ] Amélioration de l'historique des transferts.
- [ ] Améliorations de l'expérience développeur.
- [ ] Intégration de Bitbucket.

### À plus long terme

- [ ] **Treeporter Advance** — éventuelle édition premium.

> Les fonctionnalités, les modalités et le calendrier d'une éventuelle édition premium ne sont pas encore définis.

Tu souhaites proposer une fonctionnalité ?

**[Partager une idée sur GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 🧑‍💻 Développement

Tu souhaites lancer Treeporter en local, exécuter les tests ou contribuer au projet ?

### Prérequis

- Node.js 22.12 ou version ultérieure.
- npm (fourni avec Node.js).
- Git pour cloner le dépôt.
- Un ordinateur sous macOS, Windows ou Linux.

Le workflow de déploiement GitHub Actions utilise Node.js 22.

### 1. Récupérer le projet

Clone le dépôt puis place-toi dans son dossier :

```bash
git clone https://github.com/WIYOTL/Treeporter-main.git
cd Treeporter-main
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Vite affiche une adresse locale, généralement :

`http://localhost:5173`

Ouvre cette adresse dans ton navigateur pour utiliser la version de développement.

Pour tester depuis un autre appareil connecté au même réseau local, tu peux lancer Vite avec l'option réseau si nécessaire :

```bash
npm run dev -- --host 0.0.0.0
```

L'adresse réseau affichée par Vite peut alors être ouverte depuis un autre appareil du même réseau. Sur une adresse locale en HTTP, certaines fonctionnalités liées aux service workers et à l'installation PWA peuvent être limitées par le navigateur.

### 4. Construire l'application

Pour vérifier TypeScript et générer la version de production :

```bash
npm run build
```

Les fichiers compilés sont générés dans le dossier `dist/`.

### 5. Prévisualiser la version compilée

Après la compilation :

```bash
npm run preview
```

Vite démarre un serveur local de prévisualisation de la version de production.

### 6. Exécuter les tests

Lancer la suite de tests automatisés :

```bash
npm run test
```

Lancer les tests en mode surveillance :

```bash
npm run test:watch
```

Le projet contient également des scripts Playwright pour les tests end-to-end :

```bash
npm run test:e2e
```

Une interface de suivi des tests end-to-end est disponible avec :

```bash
npm run test:e2e:ui
```

Les navigateurs nécessaires à Playwright doivent être installés et configurés pour exécuter les tests end-to-end.

### Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Démarre le serveur de développement Vite |
| `npm run build` | Vérifie TypeScript et construit l'application |
| `npm run preview` | Prévisualise la version compilée |
| `npm run test` | Exécute les tests Vitest |
| `npm run test:watch` | Exécute Vitest en mode surveillance |
| `npm run test:e2e` | Lance les tests end-to-end Playwright |
| `npm run test:e2e:ui` | Lance l'interface Playwright |

### Déploiement sur GitHub Pages

Le dépôt contient un workflow GitHub Actions qui automatise le déploiement sur GitHub Pages.

Sur le dépôt GitHub :

1. Ouvre **Settings**.
2. Accède à **Pages**.
3. Dans **Build and deployment**, sélectionne **GitHub Actions** comme source.
4. Vérifie que les permissions nécessaires à GitHub Pages et aux Actions sont disponibles.

Le workflow est déclenché par un push sur la branche `main` ou manuellement depuis l'onglet **Actions**.

Il exécute les étapes suivantes :

1. Récupération du code.
2. Installation des dépendances.
3. Exécution des tests.
4. Compilation de l'application.
5. Publication du dossier `dist/` sur GitHub Pages.

Le déploiement peut être suivi depuis l'onglet **Actions** du dépôt.

> **Important :** le projet est configuré pour son chemin GitHub Pages actuel (`/Treeporter-main/`). Si tu déploies le projet sous un autre nom de dépôt ou à une autre adresse, vérifie la configuration `base` de Vite dans `vite.config.ts`.

---

## 📋 Historique des versions

Cette section présente les principales évolutions de Treeporter. Pour le détail technique des modifications, consulte le fichier [CHANGELOG.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CHANGELOG.md).

### V2.1.2 — Version actuelle

- Extraction ZIP en flux avec des limites de taille, de décompression et de nombre d'entrées.
- Invalidation correcte des conflits lors d'un changement de destination et refus des arborescences Git tronquées.
- Envoi des fichiers en Base64 sans matérialiser une chaîne JSON/Base64 complète en mémoire.
- Indicateur d'extraction ZIP fiable lors d'importations simultanées et après réinitialisation.
- Prise en charge confirmée des transferts ZIP avec les Fine-grained PAT.
- Corrections de bugs affectant notamment l'interface, les transferts fractionnés et le mode démo.
- Amélioration de l'interface et de l'expérience utilisateur.
- Refonte visuelle Dark Neon et améliorations responsive.
- Améliorations de l'accessibilité et des interactions.
- Détection dédiée des permissions liées aux Fine-grained PAT.
- Mise à jour de la documentation et du changelog.
- Validation de 197 tests sur 197.

### V2.1.0

- Internationalisation complète français / anglais.
- Prise en charge des PAT Classic et Fine-grained.
- Diagnostics plus précis des erreurs GitHub.
- Protection des tokens dans les messages d'erreur et les journaux.
- Pagination complète des branches.
- Amélioration des messages de transfert et de détection des conflits.

### V2.0.0

- Prise en charge des archives ZIP.
- Création de pull requests depuis l'écran de résultat dans les cas prévus par l'application.
- Historique des dix derniers envois.
- Progression détaillée pour les fichiers volumineux.
- Mise en place de tests automatisés et refactorisation de la logique applicative.

### Versions V1.x

Les versions V1 ont posé les bases de Treeporter : première application web/PWA, transferts de fichiers, amélioration de la gestion des conflits, persistance du token, diagnostics GitHub et évolutions de l'interface.

> **Note sur l'historique :** les anciennes notes de version disponibles dans les fichiers français et anglais ne répartissent pas toujours les mêmes fonctionnalités entre V1.1, V1.2 et V1.2.1. Pour éviter d'attribuer une évolution à une version de manière incertaine, les changements détaillés de cette période sont regroupés ici sous « Versions V1.x ». Le fichier `CHANGELOG.md` conserve les précisions et les limites documentaires.

---

## 🔧 Diagnostic GitHub

Tu rencontres un problème lors d'un transfert vers GitHub ou avec la configuration de ton token ?

Je propose une prestation indépendante de diagnostic GitHub pour aider à identifier l'origine d'un problème et présenter des pistes de résolution.

### Contenu de la prestation

- **Tarif : 20 €**.
- Jusqu'à **trois tests ciblés**, lorsque cela est techniquement possible.
- Un **rapport PDF** présentant les tests effectués, les résultats, les limites rencontrées et les recommandations.
- **Délai indicatif : 72 heures**, après confirmation du périmètre et réception des informations nécessaires.

### Déroulement

1. Tu décris le problème rencontré et le contexte technique.
2. Le périmètre du diagnostic est défini et confirmé.
3. Les tests convenus sont réalisés lorsque les informations et les conditions techniques le permettent.
4. Un rapport PDF est préparé et transmis.

### Limites de la prestation

- Le diagnostic vise à identifier et documenter un problème ; il ne garantit pas sa résolution.
- Le nombre de tests est limité à trois tests ciblés au maximum.
- Le délai de 72 heures est indicatif et commence après confirmation du périmètre et réception des informations nécessaires.
- Les modalités de paiement et la disponibilité sont confirmées par écrit avant le début de la prestation.
- **Ne transmets jamais ton Personal Access Token GitHub.** Aucun diagnostic ne nécessite que tu communiques ton token personnel.

Pour demander des informations ou vérifier la disponibilité de cette prestation, utilise la page de contact du projet :

**[Contacter Wiyotl via GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 💬 Communauté et retours

Treeporter évolue grâce aux retours, aux signalements et aux suggestions des personnes qui l'utilisent.

Tu peux contribuer de plusieurs façons :

### Signaler un bug

Si tu rencontres un problème :

1. Consulte les issues existantes pour vérifier si le problème a déjà été signalé.
2. Ouvre une nouvelle issue si nécessaire.
3. Décris le comportement observé et les étapes permettant de le reproduire.
4. Indique le comportement attendu et, si possible, les informations utiles sur ton navigateur et ton système.

**[Signaler un problème](https://github.com/WIYOTL/Treeporter-main/issues/new)**

### Proposer une fonctionnalité

Tu peux proposer une amélioration ou une nouvelle fonctionnalité en ouvrant une issue et en expliquant :

- Le besoin auquel elle répond.
- Son fonctionnement souhaité.
- Les utilisateurs qui pourraient en bénéficier.

**[Proposer une idée](https://github.com/WIYOTL/Treeporter-main/issues)**

### Contribuer au code

Pour contribuer au développement :

1. Fork le dépôt.
2. Crée une branche dédiée à tes modifications.
3. Effectue et teste tes changements.
4. Vérifie que le projet se compile correctement.
5. Ouvre une Pull Request en expliquant les modifications apportées.

Consulte le guide de contribution :

**[CONTRIBUTING.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CONTRIBUTING.md)**

### Suivre le projet

- **Code source :** [GitHub — WIYOTL/Treeporter-main](https://github.com/WIYOTL/Treeporter-main)
- **Versions :** [GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)
- **Problèmes et suggestions :** [GitHub Issues](https://github.com/WIYOTL/Treeporter-main/issues)

> **Sécurité :** ne publie jamais de token, mot de passe, clé privée ou autre information confidentielle dans une issue ou une Pull Request. Pour signaler une vulnérabilité, utilise un canal privé plutôt qu'un signalement public.

---

## 📜 Licence et marques

### Licence du code source

Treeporter est distribué sous licence **BSD 2-Clause**.

Cette licence autorise notamment la redistribution et la modification du code source et des versions binaires, sous réserve du respect des conditions de la licence, dont la conservation de la notice de copyright et du texte de licence.

Le texte juridiquement applicable est celui du fichier :

**[LICENSE — BSD 2-Clause](https://github.com/WIYOTL/Treeporter-main/blob/main/LICENSE)**

En cas de différence entre ce résumé et le fichier `LICENSE`, le fichier `LICENSE` prévaut.

### Marques et identité du projet

**Wiyotl** est une marque déposée. **Treeporter** est un produit développé et publié par Wiyotl.

La licence BSD 2-Clause concerne le code source couvert par cette licence. Elle ne signifie pas que les noms, logos, éléments d'identité visuelle ou marques associés à Wiyotl et Treeporter peuvent être utilisés librement comme s'ils étaient dépourvus de protection.

GitHub est une marque de GitHub, Inc. Treeporter est un projet indépendant et n'est ni développé, ni sponsorisé, ni officiellement approuvé par GitHub.

---

<p align="center">
  <strong>Treeporter — Simple. Rapide. Treeporter.</strong>
  <br />
  Développé par <strong>Wiyotl</strong>.
  <br />
  <a href="https://wiyotl.github.io/Treeporter-main/">Essayer Treeporter</a>
  ·
  <a href="https://github.com/WIYOTL/Treeporter-main">Voir le projet sur GitHub</a>
</p>
