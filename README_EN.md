<p align="center">
  <a href="README.md"><strong>Français</strong></a>
  ·
  <strong>English</strong>
</p>

<p align="center">
  <img width="192" height="192" alt="Treeporter logo" src="https://github.com/user-attachments/assets/ea745944-d66c-4704-87ea-ded9fbe4d2a0" />
</p>

<h1 align="center">Treeporter</h1>

<p align="center">
  <strong>Simple. Fast. Treeporter.</strong>
  <br />
  Upload files, folders and ZIP archives to GitHub from any device. No terminal or Git commands required.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.1.3-blue" alt="Version 2.1.3" />
  <img src="https://img.shields.io/badge/platform-Web%20%7C%20PWA%20%7C%20macOS-lightgrey" alt="Platforms: Web, PWA, macOS" />
  <img src="https://img.shields.io/badge/language-FR%20%7C%20EN-green" alt="Languages: French and English" />
  <img src="https://img.shields.io/badge/PWA-Available-purple" alt="PWA available" />
  <img src="https://img.shields.io/github/stars/WIYOTL/Treeporter-main?style=social" alt="GitHub Stars" />
</p>

<p align="center">
  <a href="https://wiyotl.github.io/Treeporter-main/"><strong>🚀 Try Treeporter</strong></a>
  ·
  <a href="https://github.com/WIYOTL/Treeporter-main/releases"><strong>📥 Versions and downloads</strong></a>
  ·
  <a href="https://github.com/WIYOTL/Treeporter-main/issues"><strong>🐛 Report an issue</strong></a>
</p>

---

## 📚 Table of Contents

- [Introduction](#-introduction)
- [Discover Treeporter](#-discover-treeporter)
- [Features](#-features)
- [Platforms and Access](#-platforms-and-access)
- [Installation and Usage](#-installation-and-usage)
- [Demo Mode](#-demo-mode)
- [GitHub Connection](#-github-connection)
- [Security](#-security)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Development](#-development)
- [Version History](#-version-history)
- [GitHub Diagnostics](#-github-diagnostics)
- [Community and Feedback](#-community-and-feedback)
- [License and Trademarks](#-license-and-trademarks)

---

## 🌳 Introduction

**Treeporter** is an application developed by **Wiyotl** that simplifies uploading files to GitHub.

Its goal is to make common transfer operations accessible without having to use Git on the command line or handle a terminal directly.

From its interface, you can select files, choose a GitHub repository and send your content to the branch of your choice.

Whether you are a beginner developer or an experienced user, Treeporter helps simplify certain operations in your GitHub workflow.

### Why use Treeporter?

- 📁 Upload individual files or entire folders.
- 🗜️ Import ZIP archives.
- 🌳 Preserve the organization and folder structure of your files.
- 🔀 Handle conflicts with files that already exist.
- 📊 Track transfer progress.
- 🔁 Retry failed transfers.
- 📱 Use an interface adapted to different screen sizes.
- 🌍 Enjoy an interface available in French and English.

Treeporter is offered free of charge and its source code is available on GitHub.

<p align="center">
  <a href="https://wiyotl.github.io/Treeporter-main/">
    <img src="https://img.shields.io/badge/TRY%20TREEPORTER-Open%20the%20app-3ee8b0?style=for-the-badge" alt="Try Treeporter" />
  </a>
</p>

---

## 🚀 Discover Treeporter

Would you like to try Treeporter before connecting your GitHub account?

<p align="center">
  <img
    src="Treeporter.gif"
    alt="Animated demo of Treeporter V2.1.2"
    width="800"
  />
</p>

The **demo mode** lets you explore the interface and simulate a transfer without uploading any files to GitHub.

**[Open Treeporter](https://wiyotl.github.io/Treeporter-main/)**

To perform real transfers, connect your GitHub account using a Personal Access Token (PAT). The required permissions are detailed in the [GitHub Connection](#-github-connection) section.


---

## ✨ Features

### 📁 File Management

- Import individual files.
- Import entire folders.
- Import ZIP archives.
- Preserve the folder structure.
- Drag and drop files, folders and ZIP archives.
- Preview the selected content before the transfer.

ZIP archives are limited to 250 MiB compressed, 128 MiB uncompressed and 10,000 entries.

### 🔀 Conflict Management

Before the transfer, Treeporter can check whether files already exist at the same location in the destination repository and branch.

Several actions are available:

- **Replace**: replace the existing file.
- **Ignore**: keep the existing file and do not upload the new file to that location.
- **Rename**: upload the new file under a different name.

### 📊 Transfer Tracking

- Progress tracking.
- File count and total size display.
- Detailed progress for large files.
- Ability to retry after a failure.
- Handling of transfers split into several commits when the applicable limits require it.

### 🧪 Demo Mode

Explore the interface without connecting a GitHub account and simulate the main steps of a transfer.

### 🌍 Internationalization

- French interface.
- English interface.
- Built-in language switcher.

### 📱 Responsive Interface and PWA

Treeporter adapts its interface to different screen sizes, in particular on desktop, tablet and mobile. The app can also be installed as a PWA from a compatible browser.

---

## 📥 Platforms and Access

Treeporter is primarily accessible through its web app. Depending on the browser and device used, it can also be installed as a progressive web app (PWA).

### Web Version

<details>
<summary><strong>🌐 Access the Web version</strong></summary>

No installation required.

**[Open Treeporter](https://wiyotl.github.io/Treeporter-main/)**

</details>

### macOS

<details>
<summary><strong>🍎 Install Treeporter on macOS</strong></summary>

On macOS, Treeporter can be added to the Dock from Safari as a web app.

1. Open [Treeporter](https://wiyotl.github.io/Treeporter-main/) in Safari.
2. Open the **File** menu.
3. Select **Add to Dock**.
4. Treeporter appears in the Dock and can be launched separately from the browser.

The availability of this option depends on your macOS and Safari versions.

</details>

### Windows and Other Devices

Treeporter can be used from a compatible browser. PWA installation possibilities depend on the browser and operating system used.

Check the GitHub releases page to see whether a standalone package is actually available:

**[View GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)**

### Source Code

The project source code is available on GitHub:

**[WIYOTL / Treeporter-main](https://github.com/WIYOTL/Treeporter-main)**

---

## 🧭 Installation and Usage

### 1. Open Treeporter

Go to the app:

**https://wiyotl.github.io/Treeporter-main/**

### 2. Choose the Files to Upload

You can add:

- Individual files.
- Entire folders.
- ZIP archives.

The interface displays the selected items before the transfer.

### 3. Select the Destination

After connecting your GitHub account:

1. Select the destination repository.
2. Choose an existing branch or create a new branch.
3. Check the content and the destination path.
4. Configure your commit message.

### 4. Check the Files

Before starting the transfer, review the selected files and any conflicts.

### 5. Start the Transfer

Start the upload and follow its progress directly in Treeporter.

If some files fail, you can use the retry feature.

---

## 🧪 Demo Mode

Demo mode lets you explore Treeporter without connecting a GitHub account.

In particular, you can:

- Add files and folders.
- Choose a fictitious repository.
- Select a fictitious branch.
- Review the selected content.
- Simulate a transfer.
- Watch the progress.
- Try the "Retry" feature.

### Error Simulation

The demo deliberately simulates the failure of about one file in six on the first attempt so that the retry feature can be tested.

> **Important:** demo mode simulates the operations. The selected files are not uploaded to GitHub and are not transmitted to a server by the simulation process.

---

## 🔐 GitHub Connection

Treeporter supports two types of Personal Access Tokens (PAT):

- **Personal access token (classic)**
- **Fine-grained personal access token**

The token type is recognized from its format in order to display a badge and improve certain diagnostics. This detection does not block a token whose format is not recognized.

GitHub recommends Fine-grained tokens when they suit the intended use, since they allow more precise restriction of the repositories and permissions involved.

### 1. Create a GitHub Token

On GitHub:

1. Open **Settings**.
2. Go to **Developer settings**.
3. Open **Personal access tokens**.
4. Choose the desired token type.
5. Configure its permissions and, if necessary, its expiration period.

Official documentation:

[Managing your personal access tokens — GitHub Docs](https://docs.github.com/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

### 2. Permissions for a Classic Token

For a Classic token:

- `repo` grants access to private and public repositories according to the account's rights.
- `public_repo` limits access to public repositories.

Grant only the permissions needed for your use.

### 3. Permissions for a Fine-grained Token

Choose the owner and the repositories involved, then configure the required permissions.

| Permission | Usage |
|---|---|
| Metadata: read | Load metadata and the list of accessible repositories |
| Contents: read | Read content, load branches and check existing files |
| Contents: write | Upload files and create or update the content of a branch |
| Pull requests: write | Create a pull request from Treeporter, when this feature is used |
| Workflows: write | May be required to modify workflow files in `.github/workflows` |

The required rights also depend on the account's access, the selected repositories and the rules enforced by the organization. An organization may in particular require token approval or enforce SSO rules.

### 4. Connect the Token

Paste your token into the Treeporter login screen.

The initial verification uses `GET /user`. This request verifies the GitHub identity associated with the token and, on its own, does not request permission to access repository content. Subsequent operations require the appropriate permissions.

---

## 🛡️ Security

The security of GitHub tokens matters. A Personal Access Token grants access to the resources authorized by its permissions: it must therefore be treated like a password.

Treeporter applies the following principles in particular:

- Tokens are not displayed in error messages.
- Tokens are not intentionally exposed in logs or in the interface.
- Authenticated requests are sent directly to the GitHub API.
- The token is kept in the browser's local storage.

### How Storage Works

Treeporter does not transmit the token to an intermediate application server.

The token is kept in the browser and used to send authenticated requests directly to:

`https://api.github.com`

**Important limitation:** a token accessible to the site's code can also be read by a malicious script running on the same origin. Local storage does not protect against this risk. Avoid using Treeporter from a compromised device or a browser you do not trust.

### Best Practices

- Never share your token.
- Never publish your token in a GitHub repository.
- Grant only the permissions you need.
- Choose an expiration period suited to your use.
- Avoid saving a personal token on a shared device.
- Sign out when using a device that is not yours.
- If your token is exposed, revoke it immediately in the GitHub settings.

### Understanding GitHub Errors

| Code or error | Possible meaning |
|---|---|
| `401` | Authentication failure, invalid, expired or revoked token |
| `403` | Access denied, insufficient permission, organization restriction or rate limit |
| `404` | Repository or resource not found or inaccessible with current rights |
| `409` | Conflict during an operation |
| `422` | Request refused or data not accepted by GitHub |
| `429` | Request limit reached |
| `5xx` | Server-side error |

A `403` or `404` on a repository operation does not necessarily prove that the token is invalid.

The repository may be inaccessible, a permission may be missing or an SSO authorization may be required for an organization. Detailed diagnostics depend on the information GitHub makes available to the browser.

---

## 📸 Screenshots

The following screenshots show different steps of the transfer flow.

### 1. Discover Treeporter

<p align="center">
  <img src="https://github.com/user-attachments/assets/fde8f83a-d3c4-4bb9-a26d-9d18b60b08cd"
       alt="Treeporter home screen"
       width="250" />
  &nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/f7aa294a-5ecc-48e6-be96-6a587f7fbba7"
       alt="GitHub connection and demo mode access"
       width="250" />
</p>

<p align="center">
  <em>Home screen · GitHub connection and demo mode</em>
</p>

### 2. Prepare a Transfer

<p align="center">
  <img src="https://github.com/user-attachments/assets/2e4ccc8e-f45c-4b15-b254-b64dfe3fe643"
       alt="Main transfer interface"
       width="420" />
</p>

<p align="center">
  <em>Main interface after sign-in</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/025b6d5c-8986-422d-b47c-c84dc77c19b1"
       alt="Adding files, folders and ZIP archives"
       width="420" />
</p>

<p align="center">
  <em>Adding individual files, folders or ZIP archives</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/35109af9-f629-4793-9e49-6a4abbd84bb3"
       alt="Selecting the destination GitHub repository"
       width="420" />
</p>

<p align="center">
  <em>Selecting the destination GitHub repository</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/896fe340-7e2f-436c-aa2b-a67cff31e06e"
       alt="Checking files before transfer"
       width="420" />
</p>

<p align="center">
  <em>Reviewing the content before the transfer</em>
</p>

### 3. Finalize the Transfer

<p align="center">
  <img src="https://github.com/user-attachments/assets/a3915ab9-2e44-487e-9f75-0332dae51ff9"
       alt="Transfer result to GitHub"
       width="520" />
</p>

<p align="center">
  <em>Transfer result to the selected GitHub repository</em>
</p>

---

## 🗺️ Roadmap

The roadmap presents the directions considered for Treeporter's evolution.

It is not a delivery commitment: features, priorities and timing may change.

### Planned Developments

- [ ] GitLab integration.
- [ ] Improvement of the transfer history.
- [ ] Developer experience improvements.
- [ ] Bitbucket integration.

### Longer Term

- [ ] **Treeporter Advance** — possible premium edition.

> The features, terms and timing of a possible premium edition are not yet defined.

Would you like to suggest a feature?

**[Share an idea on GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 🧑‍💻 Development

Would you like to run Treeporter locally, run the tests or contribute to the project?

### Prerequisites

- Node.js 22.12 or later.
- npm (bundled with Node.js).
- Git to clone the repository.
- A computer running macOS, Windows or Linux.

The GitHub Actions deployment workflow uses Node.js 22.

### 1. Retrieve the Project

Clone the repository then move into its folder:

```bash
git clone https://github.com/WIYOTL/Treeporter-main.git
cd Treeporter-main
```

### 2. Install the Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Vite displays a local address, usually:

`http://localhost:5173`

Open this address in your browser to use the development version.

To test from another device connected to the same local network, you can run Vite with the network option if needed:

```bash
npm run dev -- --host 0.0.0.0
```

The network address displayed by Vite can then be opened from another device on the same network. On a local HTTP address, some features related to service workers and PWA installation may be limited by the browser.

### 4. Build the Application

To check TypeScript and generate the production version:

```bash
npm run build
```

The compiled files are generated in the `dist/` folder.

### 5. Preview the Compiled Version

After building:

```bash
npm run preview
```

Vite starts a local preview server for the production version.

### 6. Run the Tests

Run the automated test suite:

```bash
npm run test
```

Run the tests in watch mode:

```bash
npm run test:watch
```

The project also contains Playwright scripts for end-to-end tests:

```bash
npm run test:e2e
```

An end-to-end test monitoring interface is available with:

```bash
npm run test:e2e:ui
```

The browsers required by Playwright must be installed and configured to run the end-to-end tests.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Checks TypeScript and builds the app |
| `npm run preview` | Previews the compiled version |
| `npm run test` | Runs the Vitest tests |
| `npm run test:watch` | Runs Vitest in watch mode |
| `npm run test:e2e` | Runs the Playwright end-to-end tests |
| `npm run test:e2e:ui` | Runs the Playwright UI |

### Deployment to GitHub Pages

The repository contains a GitHub Actions workflow that automates deployment to GitHub Pages.

On the GitHub repository:

1. Open **Settings**.
2. Go to **Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Check that the permissions required by GitHub Pages and Actions are available.

The workflow is triggered by a push to the `main` branch or manually from the **Actions** tab.

It runs the following steps:

1. Code checkout.
2. Dependency installation.
3. Test execution.
4. App build.
5. Publication of the `dist/` folder to GitHub Pages.

The deployment can be followed from the repository's **Actions** tab.

> **Important:** the project is configured for its current GitHub Pages path (`/Treeporter-main/`). If you deploy the project under a different repository name or at a different address, check the Vite `base` configuration in `vite.config.ts`.

---

## 📋 Version History

This section presents the main evolutions of Treeporter. For the technical details of the changes, see the [CHANGELOG.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CHANGELOG.md) file.

### V2.1.2 — Current Version

- Streaming ZIP extraction with size, decompression and entry count limits.
- Proper conflict invalidation when the destination changes and rejection of truncated Git trees.
- File upload as Base64 without materializing a complete JSON/Base64 string in memory.
- Reliable ZIP extraction indicator during simultaneous imports and after a reset.
- Confirmed support for ZIP transfers with Fine-grained PATs.
- Bug fixes affecting in particular the interface, split transfers and demo mode.
- Interface and user experience improvements.
- Dark Neon visual redesign and responsive improvements.
- Accessibility and interaction improvements.
- Dedicated detection of Fine-grained PAT permissions.
- Documentation and changelog updates.
- 197 tests validated out of 197.

### V2.1.0

- Full French / English internationalization.
- Support for Classic and Fine-grained PATs.
- More precise GitHub error diagnostics.
- Token protection in error messages and logs.
- Full branch pagination.
- Improved transfer messages and conflict detection.

### V2.0.0

- ZIP archive support.
- Pull request creation from the result screen in the cases handled by the app.
- History of the last ten uploads.
- Detailed progress for large files.
- Automated tests and refactoring of the application logic.

### Versions V1.x

The V1 versions laid the foundations of Treeporter: first web/PWA app, file transfers, improved conflict handling, token persistence, GitHub diagnostics and interface evolutions.

> **Note on history:** the old release notes available in the French and English files do not always assign the same features to V1.1, V1.2 and V1.2.1. To avoid attributing an evolution to a specific version with any uncertainty, the detailed changes of that period are grouped here under "Versions V1.x". The `CHANGELOG.md` file keeps the details and the documentary limitations.

---

## 🔧 GitHub Diagnostics

Are you running into a problem during a transfer to GitHub or with your token configuration?

I offer an independent GitHub diagnostics service to help identify the root cause of a problem and outline possible resolutions.

### Service Content

- **Price: €20**.
- Up to **three targeted tests**, when technically possible.
- A **PDF report** presenting the tests performed, the results, the limitations encountered and the recommendations.
- **Indicative turnaround time: 72 hours**, after confirmation of the scope and receipt of the necessary information.

### Process

1. You describe the problem encountered and the technical context.
2. The scope of the diagnosis is defined and confirmed.
3. The agreed tests are carried out when the information and technical conditions allow it.
4. A PDF report is prepared and sent.

### Service Limitations

- The diagnosis aims to identify and document a problem; it does not guarantee its resolution.
- The number of tests is limited to three targeted tests at most.
- The 72-hour turnaround time is indicative and starts after confirmation of the scope and receipt of the necessary information.
- Payment terms and availability are confirmed in writing before the service begins.
- **Never send your GitHub Personal Access Token.** No diagnosis requires you to share your personal token.

To request information or check the availability of this service, use the project's contact page:

**[Contact Wiyotl via GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 💬 Community and Feedback

Treeporter evolves thanks to the feedback, reports and suggestions of the people who use it.

You can contribute in several ways:

### Report a Bug

If you run into a problem:

1. Check the existing issues to see whether the problem has already been reported.
2. Open a new issue if needed.
3. Describe the observed behavior and the steps to reproduce it.
4. State the expected behavior and, if possible, useful information about your browser and system.

**[Report an issue](https://github.com/WIYOTL/Treeporter-main/issues/new)**

### Suggest a Feature

You can suggest an improvement or a new feature by opening an issue and explaining:

- The need it addresses.
- How it should work.
- Which users could benefit from it.

**[Suggest an idea](https://github.com/WIYOTL/Treeporter-main/issues)**

### Contribute to the Code

To contribute to the development:

1. Fork the repository.
2. Create a branch dedicated to your changes.
3. Make and test your changes.
4. Check that the project builds correctly.
5. Open a Pull Request explaining the changes made.

See the contribution guide:

**[CONTRIBUTING.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CONTRIBUTING.md)**

### Follow the Project

- **Source code:** [GitHub — WIYOTL/Treeporter-main](https://github.com/WIYOTL/Treeporter-main)
- **Releases:** [GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)
- **Issues and suggestions:** [GitHub Issues](https://github.com/WIYOTL/Treeporter-main/issues)

> **Security:** never publish a token, password, private key or any other confidential information in an issue or a Pull Request. To report a vulnerability, use a private channel rather than a public report.

---

## 📜 License and Trademarks

### Source Code License

Treeporter is distributed under the **BSD 2-Clause** license.

This license notably allows the redistribution and modification of the source code and binary versions, provided the terms of the license are respected, including keeping the copyright notice and the license text.

The legally applicable text is the one in the file:

**[LICENSE — BSD 2-Clause](https://github.com/WIYOTL/Treeporter-main/blob/main/LICENSE)**

In case of any difference between this summary and the `LICENSE` file, the `LICENSE` file prevails.

### Trademarks and Project Identity

**Wiyotl** is a registered trademark. **Treeporter** is a product developed and published by Wiyotl.

The BSD 2-Clause license covers the source code licensed under it. It does not mean that the names, logos, visual identity elements or trademarks associated with Wiyotl and Treeporter may be used freely as if they were unprotected.

GitHub is a trademark of GitHub, Inc. Treeporter is an independent project and is neither developed, sponsored nor officially endorsed by GitHub.

---

<p align="center">
  <strong>Treeporter — Simple. Fast. Treeporter.</strong>
  <br />
  Developed by <strong>Wiyotl</strong>.
  <br />
  <a href="https://wiyotl.github.io/Treeporter-main/">Try Treeporter</a>
  ·
  <a href="https://github.com/WIYOTL/Treeporter-main">View the project on GitHub</a>
</p>
