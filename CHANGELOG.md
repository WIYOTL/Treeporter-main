# Changelog

<p align="center">
  <strong>Français</strong>
  ·
  <a href="CHANGELOG_EN.md"><strong>English</strong></a>
</p>

Ce fichier retrace l'évolution de Treeporter, de sa première version (V1) à la version actuelle (V2.1.4).

Les versions sont présentées dans l'ordre chronologique inverse (la plus récente en premier).

Les informations proviennent des fichiers README.md (français) et README_EN.md (anglais) à la racine du projet. Les dates de publication ont été fournies par le propriétaire du projet.

---

## V2.1.4 — 18 décembre 2026

### Fixed
- **Glisser-déposer d'un dossier (HIGH)** : un dossier déposé sur la zone de transfert apparaissait dans `dataTransfer.files` comme un pseudo-fichier de 0 octet (comportement Chrome/Chromium) et était ajouté comme fichier inclus, puis envoyé comme blob vide sur GitHub. Le dépôt est désormais parcouru récursivement via `webkitGetAsEntry()` (`droppedItems.ts`) : les vrais fichiers sont ajoutés avec leur arborescence, les `.zip` rencontrés sont extraits, et les navigateurs sans support conservent le repli sur `dataTransfer.files` (pseudo-entrées de 0 octet sans type écartées).
- **Nom de nouvelle branche avec espaces (HIGH)** : l'effet de synchronisation de l'écran Destination réécrivait le champ avec la valeur trimmée à chaque frappe — l'espace disparaissait au moment même où on le tapait, rendant impossible un nom comme « ma feature » et causant des sauts de curseur. Le champ n'est plus réécrit pendant la saisie ; le trim n'est appliqué qu'à la valeur envoyée.
- **Nom de nouvelle branche non validé (HIGH)** : seuls les champs vides étaient bloqués. Un nom invalide pour Git (`..`, `~ ^ : ? * [ \`, espace, segment se terminant par `.lock`, `//`, début/fin par `/`, `@{`…) n'était rejeté par GitHub qu'au `POST /git/refs` (422), après l'upload de tous les blobs. Une validation des règles de références Git (`getBranchNameError`) + un contrôle de doublon avec les branches existantes bloquent désormais le bouton « Aperçu » avec un message localisé. Cliquer « Nouvelle branche » sélectionne aussi explicitement le mode (avant, continuer pouvait envoyer vers la branche existante encore sélectionnée).
- **Collision de chemins après « Renommer » (MEDIUM)** : la résolution d'un renommage ne vérifiait que les chemins distants existants, pas les chemins finaux des autres fichiers de l'envoi — deux fichiers pouvaient viser le même chemin (ex. un renommé en `a (2).txt` pendant qu'un fichier local `a (2).txt` non conflictuel y était envoyé tel quel) et GitHub rejetait l'arbre en 422 après l'upload. Nouvelle fonction partagée `resolveSendPaths` : l'aperçu et l'envoi utilisent exactement les mêmes chemins finaux.
- **Fichier et dossier de même nom dans un ZIP (MEDIUM)** : une archive contenant un fichier `notes` et des fichiers sous `notes/` (dossier implicite) créait des clés React dupliquées dans l'arborescence et aurait été rejetée par Git (un blob et un dossier ne peuvent partager un nom). `mergeDocked` exclut désormais le fichier en collision (raison `file.exclude.pathConflict`) ; le dossier gagne.
- **Quitter la démo effaçait le token enregistré (MEDIUM)** : « Quitter la démo » appelait `disconnectAuth()` et détruisait un token réel stocké (scénario : vérification de session échouée pour cause de réseau juste avant d'entrer en démo). Un `exitDemo()` dédié réinitialise l'état de démo sans toucher au token.
- **Clés React dupliquées dans TreeView** : un dossier et un fichier de même nom produisaient deux nœuds avec la même clé ; la clé des dossiers est désormais suffixée par `/`.

### Changed
- **useDock** : la fusion des fichiers calcule désormais la liste des chemins écrasés en dehors de l'updater de `setFiles` (miroir `filesRef`), supprimant un effet de bord pendant le rendu (double appel sous StrictMode).
- **Retry d'envoi** : le bouton « Réessayer » réinitialise le lien et l'erreur de Pull Request de la tentative précédente.
- **Chemins invalides au drop** : un chemin invalide (pratiquement impossible via une vraie arborescence système) est ignoré avec un message dédié (`dock.invalidPath`) au lieu de faire échouer tout l'ajout.

### Tests
- Nouveaux tests : `getBranchNameError`, `markPathConflicts` (via `mergeDocked`), `resolveSendPaths` (fileTree), traversal `collectDroppedItems`/`getDroppedEntries` (droppedItems, avec découpage par lots de `readEntries`).
- `localizedScreens.test.ts` : prop `onAddDropped` ajouté aux rendus ScreenDock.

---

## V2.1.3 — 13 décembre 2026

### Fixed
- **Transfert bloqué par un fichier exclu (HIGH)** : un dossier contenant un fichier de plus de 100 Mo (limite de l'API GitHub) bloquait tout le transfert sur l'écran Destination avec l'erreur « fichiers trop volumineux », alors même que le fichier était automatiquement exclu de l'envoi. La détection ne compte désormais que les fichiers trop gros réellement inclus ; le bouton « Inclure » de l'aperçu est masqué pour ces fichiers et leur ré-inclusion est empêchée (l'upload du blob échouerait de toute façon).
- **Destination (i18n)** : la raison d'un chemin cible invalide affichait la clé technique brute (ex. `path.emptySegment`) au lieu du texte traduit. Désormais localisée via `t()`.
- **Google Analytics (CSP)** : `connect-src` ne couvrait pas les collecteurs régionaux (`region1.google-analytics.com`, etc.), bloquant certains beacons GA4 en Europe. Ajout de `https://*.google-analytics.com` et `https://*.analytics.google.com`.
- **Suppression de branche temporaire (robustesse)** : `gh()` tentait de parser le corps JSON d'une réponse 204 No Content (DELETE de référence Git), rejetant avec une SyntaxError avalée par le `catch`. Un 204 retourne désormais `undefined` sans parsing.
- **Pagination des branches (robustesse)** : `listBranches` bouclait sans garde-fou (`while (true)`), contrairement à `listRepos`. Limitée à 50 pages (5000 branches) comme la pagination des dépôts.
- **Progression en mode fractionné** : la barre de progression et le pourcentage repartaient à zéro à chaque batch. Les items sont désormais accumulés entre batches dans `useTransfer` : la progression est globale et les fichiers des batches précédents restent affichés comme terminés.

### Changed
- **README (bascule de langue)** : lien de bascule en tête de `README.md` et `README_EN.md` — la langue courante est affichée en gras, l'autre est un lien direct vers sa traduction. Badge de version des deux README aligné sur 2.1.3.

### Tests
- `fileTree.test.ts` : les tests de `hasTooLargeFiles` sont mis à jour — un fichier trop gros exclu ne bloque plus le transfert ; seule une inclusion explicite est signalée.

---

## V2.1.2 — 7 décembre 2026

### Fixed
- **TreeView (i18n)** : les raisons d'exclusion affichaient la clé technique brute (ex. `file.exclude.env`) au lieu du texte traduit. Désormais localisées via `t()`.
- **TreeView (i18n)** : le compteur d'éléments par dossier (« élément(s) ») et l'aria-label du bouton supprimer (« Supprimer ») étaient codés en dur ; désormais traduits via `plural()` et `t()`.
- **ActionSheet** : le bouton « Annuler » était codé en dur ; désormais traduits via `t('common.cancel')`.
- **ActionSheet (portail / ZIP inaccessible)** : l'ActionSheet (`position: fixed`) était rendu à l'intérieur de `.app-content` (`position: relative; z-index: 1`), créant un contexte d'empilement. Le footer global se peignait au-dessus de la partie basse de l'ActionSheet, masquant l'option d'ajout d'archive ZIP. L'ActionSheet est désormais rendu via un portail React (`createPortal` vers `document.body`), avec un rendu inline en repli pour le rendu serveur.
- **Sticky footer (chevauchement)** : le `.sticky-footer` utilisait des marges négatives `-20px` codées en dur, désalignées dès le breakpoint 600px et chevauchant le contenu. Désormais aligné via les variables CSS `--content-pad-x`/`--content-pad-bottom` (cohérent à tous les breakpoints) + `scroll-padding-bottom` pour que le contenu ne soit jamais masqué.
- **Bouton « Ajouter » (double préfixe)** : le bouton affichait « + + Ajouter » car le préfixe `+ ` était ajouté en dur devant un libellé qui le contenait déjà. Désormais « + Ajouter » correct.
- **CreditsModal** : la technologie listée « JSZip » était incorrecte ; remplacée par « fflate » (dépendance réelle).
- **Google Analytics (CSP)** : le hash SHA-256 inline du script gtag était invalide, bloquant GA sous CSP avec erreurs console. Le script est désormais externalisé dans `public/gtag-init.js`, supprimant le besoin de hash inline.
- **Branche temporaire (batching)** : la suppression de la branche temporaire `treeporter-temp-*` n'était garantie qu'en cas de succès du PATCH. En cas de conflit 409 ou d'erreur réseau, la branche fuyait sur le dépôt. Désormais encadrée dans un `try/finally` (suppression garantie).
- **base64.test.ts** : suppression d'un bloc `describe('getMaxFileSize')` dupliqué.
- **Retry après échec partiel (HIGH)** : le bouton « Réessayer » renvoie désormais tous les fichiers, en transfert simple comme fractionné. Un commit incomplet n'est jamais créé après l'échec d'un blob, et le blobCache évite de ré-uploader ceux déjà envoyés.
- **DemoClient batching (MEDIUM)** : le client de démonstration ne simulait pas le fractionnement (>1000 fichiers ou >1 Go). Désormais, il découpe en batches et affiche la progression par batch comme le client GitHub réel.
- **window.confirm natif** : les confirmations de déconnexion et de vidage du dock utilisaient `window.confirm()`, cassant l'expérience premium. Remplacées par un `ConfirmModal` glassmorphism avec icône, danger styling et animation.
- **Erreur Fine-grained PAT** : l'erreur « Resource not accessible by personal access token » dispose désormais d'une détection spécifique avec un message d'aide détaillé (permissions, dépôts sélectionnés, approbation organisation, suggestion Classic PAT).
- **Extraction ZIP** : traitement en flux avec limites préalables de taille compressée, de volume décompressé et de nombre d'entrées.
- **État des conflits** : invalidation des résultats obsolètes après changement de dépôt, branche ou chemin cible ; les arbres Git tronqués sont refusés.
- **Upload de fichiers volumineux** : création du corps JSON en Blob à partir de tranches Base64, sans assembler la charge complète en une chaîne.
- **Imports ZIP simultanés** : le chargement reste actif tant qu'une extraction est en cours et les résultats antérieurs à une réinitialisation sont ignorés.
- **Fine-grained PAT et ZIP** : le transfert est confirmé fonctionnel ; la documentation de limitation non résolue a été retirée.
- **Responsive mobile (erreurs et confirmations)** : les confirmations sont rendues hors du conteneur qui masque le contenu, les boîtes de dialogue défilent si elles dépassent la hauteur visible, et les bannières d'erreur replient désormais les longues chaînes. La zone de contenu peut correctement se réduire dans le shell mobile.
- **Mise à jour PWA avec transfert préparé** : une mise à jour n'interrompt plus une session contenant des fichiers non envoyés ; elle attend la réussite de l'envoi ou la remise à zéro de la zone de transfert.
- **Extraction ZIP sur mobile** : la décompression est exécutée dans un Web Worker, avec arrêt du worker lors d'une réinitialisation ou du démontage de la zone de transfert. La limite totale décompressée est réduite à 128 Mio pour limiter la pression mémoire sur les appareils mobiles ; le test E2E vérifie l’extraction dans Chromium desktop et mobile.
- **Dépendances et déploiement** : mise à niveau de l'outillage vulnérable, verrouillage des installations CI avec `npm ci`, ajout de l'audit des dépendances et exécution des tests E2E avant publication.

### Changed
- **Système responsive** : refonte complète en breakpoints progressifs (360 / 420 / 600 / 900 / 1100px) avec variables CSS `--content-pad-x`/`--content-pad-bottom`, cibles tactiles agrandies (`hover: none` + `pointer: coarse`), mode paysage mobile compact, et safe-area renforcée (encoches latérales `--safe-left`/`--safe-right`).
- **Footer premium** : refonte du pied de page global — marque « Treeporter » en dégradé amber→teal avec badge version, métadonnées structurées (développé par · copyright), liens sociaux (GitHub / Instagram / DEV) avec icônes SVG inline et pastilles au survol, séparateur central avec losange teal pulsé, halo lumineux diffus au survol, et zone LanguageSwitcher isolée. Footer compacté pour libérer de l'espace écran.
- **Écran Destination (UX)** : recherche de dépôts avec icône loupe (vire à l'ambre au focus), bouton clear (×), compteur de résultats (`X dépôts`), liste scrollable avec scrollbar fine. Cartes de dépôts enrichies (icône, chip branche par défaut, badge lecture seule, badge de sélection circulaire teal avec glow). Recherche de branche automatique si plus de 6 branches. Option « Nouvelle branche » en carte pointillée. Validation du chemin cible en temps réel (✓ teal / bordure rouge). Message de commit avec bouton Réinitialiser et compteur de caractères. Résumé de destination (dépôt › branche › chemin) dans le sticky footer. Spinners animés pour les chargements.
- **Écran Zone de Transfert (UX)** : glisser-déposer de fichiers, dossiers et archives ZIP directement sur la zone (détection automatique ZIP vs fichiers). Dropzone premium avec icône flottante quand vide. Barre d'outils (résumé count + taille, boutons Ajouter / Tout vider) quand des fichiers existent. Spinner animé pendant l'extraction ZIP. Feedback visuel au survol du glisser-déposer.
- **Mémoire (blobCache)** : purge du cache des SHA de blobs après un envoi réussi pour éviter une croissance mémoire non bornée sur de longues sessions.
- **Accessibilité** : retrait de `maximum-scale=1` du viewport, réactivant le zoom utilisateur (WCAG).
- **Messages de fractionnement** : les clés `errors.transferExceedsPushSize` et `errors.transferExceedsFileCount` (définies mais inutilisées) sont désormais affichées sous forme de bannière informative dans l'aperçu lorsque le transfert sera fractionné en plusieurs commits.
- **Limitations fine-grained** : la clé `connect.fineGrainedLimitations` (définie mais inutilisée) est désormais affichée sur l'écran de connexion.
- **Erreurs de limite de transfert** : `window.alert()` remplacé par une bannière d'erreur inline dans l'écran de destination.
- **Format des tailles** : `getTransferLimitError` reçoit désormais la locale active (tailles formatées dans la langue de l'interface).
- **StepBar** : suppression du tableau `LABELS` mort (libellés non rendus).
- **Design premium dark neon** : refonte complète du système visuel — palette plus sombre et profonde, accents neon amber/teal avec effets de glow, polices premium (Space Grotesk, Inter, JetBrains Mono), glassmorphism sur footer et modals, micro-animations (pulse neon, shimmer boutons, glow breathe), barre de progression avec gradient neon, boutons avec hover glow et sweep, inputs avec focus ring neon, cartes avec box-shadow premium, modals avec backdrop blur et animation d'entrée, PWA theme_color mis à jour (#08090E).
- **Polish UI premium** : glassmorphism sur cartes/tickets/select rows/history entries (backdrop-filter + transparence), animations d'entrée d'écran (fade + slide-up), stagger animations sur les listes (nth-child delays), hover states enrichis (translateY/scale + glow), empty state illustré avec icône flottante, modals glassmorphism avec blur 24px, boutons avec scale au hover.
- **CI** : le workflow `deploy.yml` lance désormais `npm test` avant le build.
- **Accessibilité (aria-label)** : `AppFooter.tsx` utilise désormais `t('footer.label')` au lieu du texte codé en dur « Pied de page ».

### Ajout
- Nouveaux tests : `getTransferSplitNotice` (fileTree), affichage de `fineGrainedLimitations` et de la bannière de fractionnement (localizedScreens), `TreeView`/`ActionSheet` FR+EN.
- Nouvelles clés i18n (FR + EN) : `dock.dropHint`, `destination.repoCount.{one,other}`, `destination.branchSearch`, `destination.noBranchResults`, `destination.resetCommitMessage`, `destination.clearSearch`, `destination.readOnlyBadge`, `destination.newBranchBadge`, `destination.summaryRoot`.

---

## V2.1.1 — 23 novembre 2026

Les changements de cette version ne sont pas détaillés dans le présent changelog.

---

## V2.1.0 officiel — 29 octobre 2026

**V2.1.0-beta macOS : 10 octobre 2026.**

### Ajout
- Internationalisation complète : interface disponible en français et en anglais, avec un sélecteur de langue FR/EN.
- Authentification GitHub : prise en charge des Personal Access Tokens classic et fine-grained, avec détection automatique du type de token et affichage d'un badge correspondant.
- Diagnostics plus précis pour les erreurs GitHub HTTP 401, 403, 404 et 429, avec indications sur les permissions requises et les éventuelles approbations d'organisation.
- Protection des jetons : les PAT ne sont jamais exposés dans les messages d'erreur, les journaux ou l'interface (redaction automatique).
- Pagination complète des branches : récupération de toutes les pages de branches, pas seulement les 100 premières.
- Messages dédiés pour les erreurs HTTP 409, 422 et 5xx : messages explicites avec actions adaptées, sans affirmer de modification de dépôt non démontrée.
- Messages d'erreur de transfert et de vérification des conflits améliorés : messages plus clairs avec indication des actions concrètes ; aucune résolution automatique n'est promise.

---

## V2.0.0 — 30 septembre 2026

### Added
- Support des archives .zip : troisième option dans « + Ajouter », extrait l'arborescence complète d'une archive (via `fflate`, 8 Ko).
- Création de Pull Request en un clic sur l'écran de résultat, quand l'envoi a créé une nouvelle branche.
- Historique des 10 derniers envois, affiché sur l'écran de résultat.
- Progression à l'octet près pour les fichiers volumineux pendant l'envoi.
- Tests automatisés (`npm run test`) sur la logique de gestion de fichiers et de détection de token.

### Changed
- Mise à jour de l'app jamais appliquée pendant un envoi en cours — différée jusqu'à la fin du transfert.
- Refactor interne : `App.tsx` réduit de 436 à ~230 lignes ; logique extraite en 5 hooks dédiés (`useAuth`, `useDock`, `useDestination`, `useConflicts`, `useTransfer`, `usePwaUpdate`).

---

## V1.2.1 — 11 septembre 2026

*Documenté uniquement dans README_EN.md (anglais). Aucune section correspondante n'est présente dans README.md (français) : une section V1.2.1 y avait été ajoutée mais contenait un doublon exact de V1.2 et a été retirée._

### Added
- Persistance du token plus fiable : ajout d'un secours `localStorage` en plus d'IndexedDB (bugs connus d'IndexedDB dans les PWA installées sur iOS) + nouvelle tentative automatique si la première ouverture échoue.
- Type de token affiché (badge « Classic » / « Fine-grained ») une fois connecté.

### Changed
- Vérification des droits d'écriture sur le dépôt sélectionné avant même de choisir la branche (basée sur les permissions renvoyées par GitHub).
- Diagnostic des erreurs de tokens fine-grained : message d'erreur spécifique et actionable pour le scénario 401 (diagnostic établi, pas de correction du code sous-jacent).

---

## V1.2 — 30 août 2026

*L'attribution des fonctionnalités à cette version diffère entre les deux langues ; les sources ne permettent pas d'établir une attribution définitive :_

- **Dans README.md (français)** : V1.2 documente la persistance du token (`localStorage` + IndexedDB), le badge de type de token, la vérification des droits d'écriture et le diagnostic 401 pour les tokens fine-grained.
- **Dans README_EN.md (anglais)** : V1.2 documente la détection de conflits, la normalisation des noms de fichiers accentués, les messages d'erreur plus clairs, la confirmation avant suppression/déconnexion, et le repérage des fichiers volumineux.

Cette incohérence entre les deux READMEs est signalée telle quelle ; aucune des deux versions n'est privilégiée.

### Added (selon README_EN.md)
- Détection de conflits : avant l'envoi, Treeporter vérifie si des fichiers existent déjà au même chemin dans le dépôt/branche cible, et propose de les remplacer, ignorer ou renommer.
- Noms de fichiers accentués (é, à, ç…) normalisés pour correspondre exactement à ce qui est envoyé sur GitHub.

### Changed (selon README_EN.md)
- Messages d'erreur plus clairs (réseau coupé, permissions insuffisantes, dépôt/branche introuvable).
- Confirmation demandée avant de vider la liste de fichiers ou de se déconnecter.
- Repérage des fichiers volumineux (> 20 Mo) directement dans l'aperçu avant envoi.

### Added / Changed (selon README.md)
- Persistance du token plus fiable : ajout d'un secours `localStorage` en plus d'IndexedDB + nouvelle tentative automatique si la première ouverture échoue.
- Type de token affiché (badge « Classic » / « Fine-grained ») une fois connecté.
- Vérification des droits d'écriture sur le dépôt sélectionné avant même de choisir la branche.
- Diagnostic des erreurs de tokens fine-grained : messages tenant compte de l'opération et des permissions.

---

## V1.1 — 20 août 2026

*L'attribution des fonctionnalités à cette version diffère entre les deux langues ; les sources ne permettent pas d'établir une attribution définitive :_

- **Dans README.md (français)** : V1.1 documente la détection de conflits, la normalisation des noms de fichiers accentués, les messages d'erreur plus clairs, la confirmation avant suppression/déconnexion, et le repérage des fichiers volumineux.
- **Dans README_EN.md (anglais)** : V1.1 documente uniquement des corrections de bugs de la V1.0.0.

Cette incohérence entre les deux READMEs est signalée telle quelle ; aucune des deux versions n'est privilégiée.

### Added (selon README.md)
- Détection de conflits : avant l'envoi, Treeporter vérifie si des fichiers existent déjà au même chemin dans le dépôt/branche cible, et propose de les remplacer, ignorer ou renommer.
- Noms de fichiers accentués (é, à, ç…) normalisés pour correspondre exactement à ce qui est envoyé sur GitHub.

### Changed (selon README.md)
- Messages d'erreur plus clairs (réseau coupé, permissions insuffisantes, dépôt/branche introuvable).
- Confirmation demandée avant de vider la liste de fichiers ou de se déconnecter.
- Repérage des fichiers volumineux (> 20 Mo) directement dans l'aperçu avant envoi.

### Fixed (selon README_EN.md)
- Corrections de bugs de la V1.0.0.

---

## V1.0.0 — 15 août 2026

Documenté dans README.md (français) et README_EN.md (anglais).

### Added
- Premier lancement de Treeporter.
- Première version de la PWA.
- Premières actions réelles.
- Support limité aux fichiers natifs et petits dossiers.

---

## Versions non documentées

Les versions potentielles entre V1.0.0 et V2.0.0 (par exemple V1.3, V1.4, V1.5, V1.6, V1.7, V1.8, V1.9) ne sont mentionnées dans aucune source disponible. Leur existence n'est ni confirmée ni infirmée.

## Sources utilisées

- `README.md` et `README_EN.md` : versions et fonctionnalités actuellement documentées.
- Dates de publication des versions : informations fournies par le propriétaire du projet.
- `package.json` : numéro de version actuel (2.1.4).
- Code source : fonctionnalités et corrections présentes dans l'application.

## Limitations

- Les dates de publication des versions ont été fournies par le propriétaire du projet et ne sont pas toutes corroborées par un tag GitHub.
- Les incohérences entre README.md et README_EN.md (attribution des fonctionnalités aux versions V1.1, V1.2 et V1.2.1 ; absence de V1.2.1 dans la version française) sont signalées telles quelles.
- Aucune fonctionnalité, date ou numéro de version n'a été inventé.
