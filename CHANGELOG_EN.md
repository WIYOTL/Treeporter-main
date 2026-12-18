<p align="center">
  <a href="CHANGELOG.md"><strong>Français</strong></a>
  ·
  <strong>English</strong>
</p>

# Changelog

This file traces the evolution of Treeporter, from its first version (V1) to the current version (V2.1.4).

Versions are presented in reverse chronological order (most recent first).

The information comes from the README.md (French) and README_EN.md (English) files at the root of the project. Release dates were provided by the project owner.

---

## V2.1.4 — December 18, 2026

### Fixed
- **Dragging a folder (HIGH)**: a folder dropped onto the transfer area appeared in `dataTransfer.files` as a 0-byte pseudo-file (Chrome/Chromium behavior) and was added as an included file, then uploaded as an empty blob to GitHub. Drops are now traversed recursively via `webkitGetAsEntry()` (`droppedItems.ts`): real files are added with their folder structure, encountered `.zip` files are extracted, and browsers without support fall back to `dataTransfer.files` (0-byte type-less pseudo-entries filtered out).
- **New branch name with spaces (HIGH)**: the Destination screen's sync effect rewrote the input with the trimmed value on every keystroke — the space disappeared as soon as it was typed, making names like “my feature” impossible and causing cursor jumps. The input is no longer rewritten while typing; trimming is only applied to the submitted value.
- **Unvalidated new branch name (HIGH)**: only empty fields were blocked. A name invalid for Git (`..`, `~ ^ : ? * [ \`, space, segment ending with `.lock`, `//`, leading/trailing `/`, `@{`…) was rejected by GitHub only at `POST /git/refs` (422), after all blobs had been uploaded. Git refname rule validation (`getBranchNameError`) plus a duplicate check against existing branches now disable the “Preview” button with a localized message. Clicking “New branch” also explicitly selects the mode (previously, continuing could upload to the still-selected existing branch).
- **Path collision after “Rename” (MEDIUM)**: rename resolution only checked existing remote paths, not the final paths of the other files in the upload — two files could target the same path (e.g. one renamed to `a (2).txt` while a local, non-conflicting `a (2).txt` was sent as-is) and GitHub rejected the tree with 422 after the upload. New shared function `resolveSendPaths`: preview and upload now use exactly the same final paths.
- **File and folder with the same name in a ZIP (MEDIUM)**: an archive containing a file `notes` and files under `notes/` (implicit folder) created duplicate React keys in the tree and would have been rejected by Git (a blob and a folder cannot share a name). `mergeDocked` now excludes the conflicting file (reason `file.exclude.pathConflict`); the folder wins.
- **Exiting demo erased the saved token (MEDIUM)**: “Exit demo” called `disconnectAuth()` and destroyed a stored real token (scenario: session verification failed due to network right before entering the demo). A dedicated `exitDemo()` resets the demo state without touching the token.
- **Duplicate React keys in TreeView**: a folder and a file with the same name produced two nodes with the same key; folder keys are now suffixed with `/`.

### Changed
- **useDock**: file merging now computes the overwritten-path list outside the `setFiles` updater (`filesRef` mirror), removing a side effect during rendering (double call under StrictMode).
- **Upload retry**: the “Retry” button resets the previous attempt's pull request link and error.
- **Invalid paths on drop**: an invalid path (practically impossible from a real system tree) is skipped with a dedicated message (`dock.invalidPath`) instead of failing the whole addition.

### Tests
- New tests: `getBranchNameError`, `markPathConflicts` (via `mergeDocked`), `resolveSendPaths` (fileTree), `collectDroppedItems`/`getDroppedEntries` traversal (droppedItems, including `readEntries` batching).
- `localizedScreens.test.ts`: `onAddDropped` prop added to ScreenDock renders.

---

## V2.1.3 — December 13, 2026

### Fixed
- **Transfer blocked by an excluded file (HIGH)**: a folder containing a file larger than 100 MB (the GitHub API limit) blocked the entire transfer on the Destination screen with the "files too large" error, even though the file was automatically excluded from the upload. Detection now only counts oversized files that are actually included; the "Include" button in the preview is hidden for those files and re-including them is prevented (the blob upload would fail anyway).
- **Destination (i18n)**: the reason for an invalid target path displayed the raw technical key (e.g. `path.emptySegment`) instead of the translated text. Now localized via `t()`.
- **Google Analytics (CSP)**: `connect-src` did not cover regional collectors (`region1.google-analytics.com`, etc.), blocking some GA4 beacons in Europe. Added `https://*.google-analytics.com` and `https://*.analytics.google.com`.
- **Temporary branch deletion (robustness)**: `gh()` tried to parse the JSON body of a 204 No Content response (Git reference DELETE), rejecting with a SyntaxError swallowed by the `catch`. A 204 now returns `undefined` without parsing.
- **Branch pagination (robustness)**: `listBranches` looped without a guard (`while (true)`), unlike `listRepos`. Now limited to 50 pages (5,000 branches) like repository pagination.
- **Split transfer progress**: the progress bar and percentage restarted from zero for each batch. Items are now accumulated across batches in `useTransfer`: progress is global and files from previous batches remain displayed as completed.

### Changed
- **README (language switcher)**: switcher link at the top of `README.md` and `README_EN.md` — the current language is shown in bold, the other is a direct link to its translation. Version badge of both READMEs aligned to 2.1.3.

### Tests
- `fileTree.test.ts`: the `hasTooLargeFiles` tests are updated — an excluded oversized file no longer blocks the transfer; only an explicit inclusion is flagged.

---

## V2.1.2 — December 7, 2026

### Fixed
- **TreeView (i18n)**: exclusion reasons displayed the raw technical key (e.g. `file.exclude.env`) instead of the translated text. Now localized via `t()`.
- **TreeView (i18n)**: the per-folder item counter ("item(s)") and the delete button aria-label ("Delete") were hardcoded; now translated via `plural()` and `t()`.
- **ActionSheet**: the "Cancel" button was hardcoded; now translated via `t('common.cancel')`.
- **ActionSheet (portal / inaccessible ZIP)**: the ActionSheet (`position: fixed`) was rendered inside `.app-content` (`position: relative; z-index: 1`), creating a stacking context. The global footer painted over the lower part of the ActionSheet, hiding the ZIP archive option. The ActionSheet is now rendered through a React portal (`createPortal` to `document.body`), with an inline fallback for server-side rendering.
- **Sticky footer (overlap)**: the `.sticky-footer` used hardcoded `-20px` negative margins, misaligned from the 600px breakpoint and overlapping the content. Now aligned via the CSS variables `--content-pad-x`/`--content-pad-bottom` (consistent at all breakpoints) + `scroll-padding-bottom` so content is never hidden.
- **"Add" button (double prefix)**: the button displayed "+ + Add" because the `+ ` prefix was hardcoded in front of a label that already contained it. Now a correct "+ Add".
- **CreditsModal**: the listed technology "JSZip" was incorrect; replaced with "fflate" (the actual dependency).
- **Google Analytics (CSP)**: the inline SHA-256 hash of the gtag script was invalid, blocking GA under CSP with console errors. The script is now externalized in `public/gtag-init.js`, removing the need for an inline hash.
- **Temporary branch (batching)**: deletion of the temporary `treeporter-temp-*` branch was only guaranteed when the PATCH succeeded. In case of a 409 conflict or network error, the branch leaked to the repository. Now wrapped in a `try/finally` (deletion guaranteed).
- **base64.test.ts**: removal of a duplicated `describe('getMaxFileSize')` block.
- **Retry after partial failure (HIGH)**: the "Retry" button now resends all files, for both simple and split transfers. An incomplete commit is never created after a blob failure, and the blobCache avoids re-uploading files that already succeeded.
- **DemoClient batching (MEDIUM)**: the demo client did not simulate splitting (>1,000 files or >1 GB). It now splits into batches and displays per-batch progress like the real GitHub client.
- **Native window.confirm**: the sign-out and dock-clear confirmations used `window.confirm()`, breaking the premium experience. Replaced with a `ConfirmModal` glassmorphism with icon, danger styling and animation.
- **Fine-grained PAT error**: the "Resource not accessible by personal access token" error now has specific detection with a detailed help message (permissions, selected repositories, organization approval, Classic PAT suggestion).
- **ZIP extraction**: streaming processing with prior limits on compressed size, decompressed volume and entry count.
- **Conflict state**: invalidation of stale results after a repository, branch or target path change; truncated Git trees are rejected.
- **Large file upload**: JSON body created as a Blob from Base64 slices, without assembling the full payload into a single string.
- **Simultaneous ZIP imports**: loading stays active while an extraction is in progress and results from before a reset are ignored.
- **Fine-grained PAT and ZIP**: the transfer is confirmed working; the unresolved limitation documentation has been removed.
- **Mobile responsive (errors and confirmations)**: confirmations are rendered outside the container that hides content, dialogs scroll if they exceed the visible height, and error banners now wrap long strings. The content area can correctly shrink within the mobile shell.
- **PWA update with a prepared transfer**: an update no longer interrupts a session containing unsent files; it waits for the upload to succeed or for the transfer area to be reset.
- **ZIP extraction on mobile**: decompression runs in a Web Worker, with the worker stopped on reset or unmount of the transfer area. The total uncompressed limit is reduced to 128 MiB to limit memory pressure on mobile devices; the E2E test checks extraction in both desktop and mobile Chromium.
- **Dependencies and deployment**: upgrade of vulnerable tooling, locked CI installs with `npm ci`, addition of a dependency audit and running E2E tests before publishing.

### Changed
- **Responsive system**: complete redesign with progressive breakpoints (360 / 420 / 600 / 900 / 1100px) with CSS variables `--content-pad-x`/`--content-pad-bottom`, enlarged touch targets (`hover: none` + `pointer: coarse`), compact mobile landscape mode, and reinforced safe-area (side insets `--safe-left`/`--safe-right`).
- **Premium footer**: complete redesign of the global footer — "Treeporter" brand in an amber→teal gradient with version badge, structured metadata (developed by · copyright), social links (GitHub / Instagram / DEV) with inline SVG icons and hover pills, central separator with a pulsing teal diamond, soft glowing halo on hover, and an isolated LanguageSwitcher area. Footer compacted to free up screen space.
- **Destination screen (UX)**: repository search with magnifier icon (turns amber on focus), clear button (×), results counter (`X repositories`), scrollable list with a thin scrollbar. Enriched repository cards (icon, default branch chip, read-only badge, teal selection badge with glow). Branch search shown automatically when there are more than 6 branches. "New branch" option as a dashed card. Real-time target path validation (✓ teal / red border). Commit message with a Reset button and character counter. Destination summary (repository › branch › path) in the sticky footer. Animated spinners for loading states.
- **Transfer Area screen (UX)**: drag and drop of files, folders and ZIP archives directly onto the area (automatic ZIP vs file detection). Premium dropzone with a floating icon when empty. Toolbar (count + size summary, Add / Clear all buttons) when files exist. Animated spinner during ZIP extraction. Visual hover feedback for drag and drop.
- **Memory (blobCache)**: purge of the blob SHA cache after a successful upload to avoid unbounded memory growth during long sessions.
- **Accessibility**: removal of `maximum-scale=1` from the viewport, re-enabling user zoom (WCAG).
- **Split transfer messages**: the `errors.transferExceedsPushSize` and `errors.transferExceedsFileCount` keys (defined but unused) are now displayed as an informational banner in the preview when the transfer will be split into several commits.
- **Fine-grained limitations**: the `connect.fineGrainedLimitations` key (defined but unused) is now displayed on the sign-in screen.
- **Transfer limit errors**: `window.alert()` replaced with an inline error banner on the destination screen.
- **Size formatting**: `getTransferLimitError` now receives the active locale (sizes formatted in the interface language).
- **StepBar**: removal of the dead `LABELS` array (labels never rendered).
- **Premium dark neon design**: complete redesign of the visual system — deeper, darker palette, neon amber/teal accents with glow effects, premium fonts (Space Grotesk, Inter, JetBrains Mono), glassmorphism on footer and modals, micro-animations (neon pulse, button shimmer, glow breathe), progress bar with a neon gradient, buttons with hover glow and sweep, inputs with neon focus ring, cards with premium box-shadow, modals with backdrop blur and entrance animation, PWA theme_color updated (#08090E).
- **Premium UI polish**: glassmorphism on cards/tickets/select rows/history entries (backdrop-filter + transparency), screen entrance animations (fade + slide-up), stagger animations on lists (nth-child delays), enriched hover states (translateY/scale + glow), illustrated empty state with a floating icon, glassmorphism modals with 24px blur, buttons with hover scale.
- **CI**: the `deploy.yml` workflow now runs `npm test` before the build.
- **Accessibility (aria-label)**: `AppFooter.tsx` now uses `t('footer.label')` instead of the hardcoded "Pied de page" text.

### Added
- New tests: `getTransferSplitNotice` (fileTree), display of `fineGrainedLimitations` and of the split banner (localizedScreens), `TreeView`/`ActionSheet` FR+EN.
- New i18n keys (FR + EN): `dock.dropHint`, `destination.repoCount.{one,other}`, `destination.branchSearch`, `destination.noBranchResults`, `destination.resetCommitMessage`, `destination.clearSearch`, `destination.readOnlyBadge`, `destination.newBranchBadge`, `destination.summaryRoot`.

---

## V2.1.1 — November 23, 2026

The changes of this version are not detailed in this changelog.

---

## V2.1.0 official — October 29, 2026

**V2.1.0-beta macOS: October 10, 2026.**

### Added
- Full internationalization: interface available in French and English, with a FR/EN language switcher.
- GitHub authentication: support for classic and fine-grained Personal Access Tokens, with automatic token type detection and a matching badge.
- More precise diagnostics for GitHub HTTP 401, 403, 404 and 429 errors, with hints about required permissions and possible organization approvals.
- Token protection: PATs are never exposed in error messages, logs or the interface (automatic redaction).
- Full branch pagination: fetching all pages of branches, not just the first 100.
- Dedicated messages for HTTP 409, 422 and 5xx errors: explicit messages with appropriate actions, without claiming an unproven repository modification.

---

## V2.0.0 — September 30, 2026

### Added
- .zip archive support: third option in "+ Add", extracts the full tree of an archive (via `fflate`, 8 kB).
- One-click Pull Request creation on the result screen, when the upload created a new branch.
- History of the last 10 uploads, displayed on the result screen.
- Byte-precise progress for large files during upload.
- Automated tests (`npm run test`) covering file management logic and token detection.

### Changed
- App update never applied during an ongoing upload — deferred until the end of the transfer.
- Internal refactor: `App.tsx` reduced from 436 to ~230 lines; logic extracted into 5 dedicated hooks (`useAuth`, `useDock`, `useDestination`, `useConflicts`, `useTransfer`, `usePwaUpdate`).

---

## V1.2.1 — September 11, 2026

*Documented only in README_EN.md (English). No corresponding section exists in README.md (French): a V1.2.1 section had been added there but contained an exact duplicate of V1.2 and was removed._

### Added
- More reliable token persistence: added a `localStorage` fallback in addition to IndexedDB (known IndexedDB bugs in PWAs installed on iOS) + automatic retry if the first attempt fails.
- Token type displayed (badge "Classic" / "Fine-grained") once signed in.

### Changed
- Write-permission check on the selected repository before even choosing the branch (based on the permissions returned by GitHub).
- Diagnostics for fine-grained token errors: specific, actionable error message for the 401 scenario (diagnosis established, no fix of the underlying code).

---

## V1.2 — August 30, 2026

*The attribution of features to this version differs between the two languages; the sources do not allow a definitive attribution:*

- **In README.md (French)**: V1.2 documents token persistence (`localStorage` + IndexedDB), the token type badge, the write-permission check and the 401 diagnostics for fine-grained tokens.
- **In README_EN.md (English)**: V1.2 documents conflict detection, accented filename normalization, clearer error messages, confirmation before clearing/signing out, and flagging of large files.

This inconsistency between the two READMEs is reported as is; neither version is privileged.

### Added (per README_EN.md)
- Conflict detection: before the upload, Treeporter checks whether files already exist at the same path in the target repository/branch, and offers to replace, ignore or rename them.
- Accented filenames (é, à, ç…) normalized to match exactly what is uploaded to GitHub.

### Changed (per README_EN.md)
- Clearer error messages (network down, insufficient permissions, repository/branch not found).
- Confirmation requested before clearing the file list or signing out.
- Flagging of large files (> 20 MB) directly in the preview before upload.

### Added / Changed (per README.md)
- More reliable token persistence: added a `localStorage` fallback in addition to IndexedDB + automatic retry if the first attempt fails.
- Token type displayed (badge "Classic" / "Fine-grained") once signed in.
- Write-permission check on the selected repository before even choosing the branch.
- Diagnostics for fine-grained tokens: messages accounting for the operation and the permissions.

---

## V1.1 — August 20, 2026

*The attribution of features to this version differs between the two languages; the sources do not allow a definitive attribution:*

- **In README.md (French)**: V1.1 documents conflict detection, accented filename normalization, clearer error messages, confirmation before clearing/signing out, and flagging of large files.
- **In README_EN.md (English)**: V1.1 only documents bug fixes from V1.0.0.

This inconsistency between the two READMEs is reported as is; neither version is privileged.

### Added (per README.md)
- Conflict detection: before the upload, Treeporter checks whether files already exist at the same path in the target repository/branch, and offers to replace, ignore or rename them.
- Accented filenames (é, à, ç…) normalized to match exactly what is uploaded to GitHub.

### Changed (per README.md)
- Clearer error messages (network down, insufficient permissions, repository/branch not found).
- Confirmation requested before clearing the file list or signing out.
- Flagging of large files (> 20 MB) directly in the preview before upload.

### Fixed (per README_EN.md)
- Bug fixes from V1.0.0.

---

## V1.0.0 — August 15, 2026

Documented in README.md (French) and README_EN.md (English).

### Added
- First launch of Treeporter.
- First version of the PWA.
- First real actions.
- Support limited to native files and small folders.

---

## Undocumented versions

Potential versions between V1.0.0 and V2.0.0 (for example V1.3, V1.4, V1.5, V1.6, V1.7, V1.8, V1.9) are not mentioned in any available source. Their existence is neither confirmed nor denied.

## Sources used

- `README.md` and `README_EN.md`: currently documented versions and features.
- Release dates: information provided by the project owner.
- `package.json`: current version number (2.1.3).
- Source code: features and fixes present in the application.

## Limitations

- Release dates were provided by the project owner and are not all corroborated by a GitHub tag.
- The inconsistencies between README.md and README_EN.md (feature attribution to versions V1.1, V1.2 and V1.2.1; absence of V1.2.1 in the French version) are reported as is.
- No feature, date or version number was invented.
