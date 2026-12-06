<p align="center"> 
<img width="192" height="192" alt="Logo Treeporter" src="https://github.com/user-attachments/assets/ea745944-d66c-4704-87ea-ded9fbe4d2a0" />
</p>

<h1 align="center">Treeporter</h1>

<p align="center"> 
<strong>Simple. Fast. Treeporter.</strong> 
<br /> 
Push your files to GitHub without complex Git commands or terminal.
</p>

<p align="center"> 
<img src="https://img.shields.io/badge/version-2.1.1-blue" alt="Version 2.1.1" /> 
<img src="https://img.shields.io/badge/platform-Web%20%7C%20PWA-lightgrey" alt="Platforms: Web and PWA" /> 
<img src="https://img.shields.io/badge/language-FR%20%7C%20EN-green" alt="Languages: French and English" /> 
<img src="https://img.shields.io/badge/PWA-Available-purple" alt="PWA available" /> 
<img src="https://img.shields.io/github/stars/WIYOTL/Treeporter-main?style=social" alt="GitHub Stars" />

</p>

<p align="center">
<a href="https://wiyotl.github.io/Treeporter-main/"><strong>🚀 Try Treeporter</strong></a>


<a href="https://github.com/WIYOTL/Treeporter-main/releases"><strong>📥 Versions and Downloads</strong></a>

<a href="https://github.com/WIYOTL/Treeporter-main/issues"><strong>🐛 Report a Problem</strong></a>

</p>

---

## 📚 Table of Contents

- [Introduction](#-introduction)
- [Discover Treeporter](#-discover-treeporter)
- [Features](#-features)
- [Platforms and [Access](#-Platforms-and-Access)

- [Installation and Usage](#-Installation-and-Usage)
- [Demo Mode](#-Demo Mode)
- [GitHub Login](#-GitHub Login)
- [Security](#-Security)
- [Screenshots](#-Screenshots)
- [Roadmap](#-Roadmap)
- [Development](#-Development)
- [Version History](#-Version History)
- [GitHub Diagnostics](#-GitHub Diagnostics)
- [Community and Feedback](#-Community-and-Feedback)
- [License and Trademarks](#-License-and-Trademarks)

---

## 🌳 Introduction

**Treeporter** is an application developed by **Wiyotl** that simplifies file transfers to GitHub.

Its goal is to make common file transfer operations accessible without having to use the Git command line or directly manipulate a terminal.

From its interface, you can select files, choose a GitHub repository, and push your content to the desired branch.

Whether you're a beginner developer or an experienced user, Treeporter simplifies certain operations in your GitHub workflow.

### Why use Treeporter?

- 📁 Upload individual files or entire folders.

- 🗜️ Import ZIP archives.

- 🌳 Preserve the organization and hierarchy of your files.

- 🔀 Manage conflicts with existing files.

- 📊 Track the progress of transfers.

- 🔁 Retry failed transfers.

- 📱 Use an interface that adapts to different screen sizes.

- 🌍 Enjoy an interface available in French and English.

Treeporter is free and its source code is available on GitHub.

<p align="center">
<a href="https://wiyotl.github.io/Treeporter-main/">

<img src="https://img.shields.io/badge/ESSAYER%20TREEPORTER-Ouvrir%20l'application-3ee8b0?style=for-the-badge" alt="Try Treeporter" />

</a>
</p>

---

## 🚀 Discover Treeporter

Want to try Treeporter before connecting your GitHub account?

The **demo mode** lets you test the interface and simulate a transfer without uploading any files to GitHub.

**[Open Treeporter](https://wiyotl.github.io/Treeporter-main/)**

To perform actual transfers, connect your GitHub account using a Personal Access Token (PAT). The necessary permissions are detailed in the [GitHub Connection](#-connection-github) section.

---

## ✨ Features

### 📁 File Management

- Import individual files.

- Import entire folders.

- Import ZIP archives.

- Preserve folder hierarchy.

- Drag and drop files, folders, and ZIP archives.

- Preview selected content before transfer.

### 🔀 Conflict Management

Before the transfer, Treeporter can check if files already exist in the same location in the repository and the destination branch.

Several actions are available:

- **Replace**: replace the existing file.

- **Ignore**: keep the existing file and do not send the new file to that location.

- **Rename**: send the new file with a different name.

### 📊 Transfer Tracking

- Progress tracking.

- Displays the number of files and their total size.

- Detailed progress for large files.

- Option to retry after a failure.

- Supports split transfers across multiple commits when applicable limits require it.

### 🧪 Demo Mode

Explore the interface without a GitHub connection and simulate the main steps of a transfer.

### 🌍 Internationalization

- Interface in French.

- Interface in English.

- Select Integrated language selector.

### 📱 Responsive Interface and PWA

Treeporter adapts its interface to different screen sizes, including computers, tablets, and mobile devices. The application can also be installed as a PWA from a compatible browser.

---

## 📥 Platforms and Access

Treeporter is primarily accessible through its web application. Depending on the browser and device used, it can also be installed as a Progressive Web App (PWA).

### Web Version

<details>
<summary><strong>🌐 Access the Web Version</strong></summary>

No installation required.

**[Open Treeporter](https://wiyotl.github.io/Treeporter-main/)**

</details>

### macOS

<details>
<summary><strong>🍎 Install Treeporter on macOS</strong></summary>

On macOS, Treeporter can be added to the Dock from Safari as a web application.

1. Open [Treeporter](https://wiyotl.github.io/Treeporter-main/) in Safari.

2. Open the **File** menu.

3. Select **Add to Dock**.

4. Treeporter appears in the Dock and can be launched independently of the browser.

The availability of this option depends on the macOS and Safari versions.

</details>

### Windows and other devices

Treeporter can be used from a compatible browser. PWA installation options depend on your browser and operating system.

Check the GitHub releases page to see if a standalone package is available:

**[View GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)**

### Source Code

The project's source code is available on GitHub:

**[WIYOTL / Treeporter-main](https://github.com/WIYOTL/Treeporter-main)**

---

## 🧭 Installation and Usage

### 1. Open Treeporter

Access the application:

**https://wiyotl.github.io/Treeporter-main/**

### 2. Choose Files to Upload

You can add:

- Individual files.

- Entire folders.

- ZIP archives.

The interface displays the selected items before the transfer.

### 3. Select the destination

After connecting your GitHub account:

1. Select the destination repository.

2. Choose an existing branch or create a new one.

3. Verify the contents and destination path.

4. Configure your commit message.

### 4. Check the files

Before starting the transfer, check the selected files and for any conflicts.

### 5. Start the transfer

Start the upload and track its progress directly in Treeporter.

If some files fail to upload, you can use the retry function.

---

## 🧪 Demo mode

Demo mode lets you explore Treeporter without connecting a GitHub account.

You can:

- Add files and folders.

- Choose a dummy repository.

- Select a dummy branch.

- Examine the selected content.

- Simulate a transfer.

- Observe the progress.

- Test the "Retry" function.

### Error Simulation

The demo intentionally simulates the failure of approximately one out of six files on the first attempt to allow testing of the retry function.

> **Important:** The demo mode simulates operations. The selected files are not uploaded to GitHub and are not transmitted to a server by the simulation process.

---

## 🔐 GitHub Connection

Treeporter supports two types of Personal Access Tokens (PATs):

- **Personal access token (classic)**

- **Fine-grained personal access token**

The token type is recognized based on its format to display a badge and improve certain diagnostics. This detection does not block a token whose format is not recognized.

GitHub recommends fine-grained tokens when appropriate for your intended use, as they allow for more precise control over the repositories and permissions involved.

### 1. Create a GitHub Token

On GitHub:

1. Open **Settings**.

2. Go to **Developer settings**.

3. Open **Personal access tokens**.

4. Choose the desired token type.

5. Configure its permissions and, if necessary, its validity period.

Official documentation:

[Managing your personal access tokens — GitHub Docs](https://docs.github.com/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

### 2. Permissions for a Classic token

For a Classic token:

- `repo` allows access to private and public repositories according to account permissions.

- `public_repo` restricts access to public repositories.

Grant only the permissions necessary for your use.

### 3. Permissions for a Fine-grained token

Choose the owner and the relevant repositories, then configure the necessary permissions.

| Permission | Usage |

|---|---|

| Metadata: read | Load metadata and the list of accessible repositories |

| Contents: read | Read content, load branches, and check existing files |

| Contents: write | Transfer files and create to update the content of a branch |

| Pull requests: write | Create a pull request from Treeporter, when this feature is used |

| Workflows: write | May be necessary to modify workflow files in `.github/workflows` |

The necessary permissions also depend on account access, selected repositories, and rules applied by the organization. An organization may, for example, require token approval or SSO rules.

### 4. Connect the token

Paste your token into the Treeporter login screen.

The initial verification uses `GET /user`. This request verifies the GitHub identity associated with the token and does not, on its own, request permission to access repository content. Subsequent operations require the appropriate permissions.

---

## 🛡️ Security

The security of GitHub tokens is important. A Personal Access Token grants access to the resources authorized by its permissions; therefore, it should be treated like a password.

Treeporter adheres to the following principles:

- Tokens are not displayed in error messages.

- Tokens are not intentionally exposed in logs or the interface.

- Authenticated requests are sent directly to the GitHub API.

- The token is stored locally in the browser.

### How Storage Works

Treeporter does not transmit the token to an intermediate application server.

The token is stored in the browser and used to send authenticated requests directly to:

`https://api.github.com`

**Important Limitation:** A token accessible to the site's code can also be read by a malicious script running on the same origin. Local storage does not protect against this risk. Avoid using Treeporter from a compromised device or a browser you don't trust.

### Best Practices

- Never share your token.

- Never publish your token to a GitHub repository.

- Grant only the necessary permissions.

- Choose an expiration time appropriate for your use.

- Avoid saving a personal token on a shared device.

- Log out when using a device that doesn't belong to you.

- If your token is exposed, revoke it immediately in your GitHub settings.

### Understanding GitHub Errors

| Code or Error | Possible Meaning |

|---|---|

| `401` | Authentication failed, token invalid, expired, or revoked |

| `403` | Access denied, insufficient permissions, organization restriction, or bandwidth limit |

| `404` | Repository or resource not found or inaccessible with current permissions |

| `409` | Conflict during operation |

| `422` | Request rejected or data not accepted by GitHub |

| `429` | Request limit reached |

| `5xx` | Server-side error |

A `403` or `404` error on a deposit operation does not necessarily prove that the token is invalid.

The repository may be inaccessible, a permission may be missing, or SSO authorization may be required for an organization. Detailed diagnostics depend on the information that GitHub makes available to the browser.

### Known Issue: ZIP Transfer with a Fine-Grained PAT

A ZIP transfer using a Fine-Grained PAT may encounter the following GitHub error:

`Resource not accessible by personal access token`

The cause is not identified, and the issue is not confirmed as resolved. Not all Fine-Grained PATs are necessarily affected.

Treeporter specifically detects this error and displays a help message suggesting, among other things, checking:

- Token permissions.

- Selected repositories.

- Organization approval (if applicable).

- Using a Classic PAT as a workaround.

This workaround is not guaranteed to resolve the issue.

---

## 📸 Screenshots

The following screenshots show different stages of the transfer process.

### 1. Discover Treeporter

<p align="center">
<img src="https://github.com/user-attachments/assets/fde8f83a-d3c4-4bb9-a26d-9d18b60b08cd"

alt="Treeporter Home Screen"

width="250" />

&nbsp;&nbsp; <img src="https://github.com/user-attachments/assets/f7aa294a-5ecc-48e6-be96-6a587f7fbba7"

alt="GitHub Login and Demo Mode Access"

width="250" />

</p>

<p align="center">
<em>Home Screen · GitHub Login and Demo Mode</em>

</p>

### 2. Prepare a Transfer

<p align="center">
<img src="https://github.com/user-attachments/assets/2e4ccc8e-f45c-4b15-b254-b64dfe3fe643"

alt="Main Transfer Interface"

width="420" />

</p>

<p align="center">
<em>Main Interface After</em> Login


<p align="center">

<img src="https://github.com/user-attachments/assets/025b6d5c-8986-422d-b47c-c84dc77c19b1"

alt="Adding files, folders, and ZIP archives"

width="420" />

<p align="center">
<em>Adding files, folders or ZIP archives</em>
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
<em>Content Verification Before Transfer</em>


### 3. Finalize the Transfer

<p align="center">
<img src="https://github.com/user-attachments/assets/a3915ab9-2e44-487e-9f75-0332dae51ff9"

alt="Result of the transfer to GitHub"

width="520" />

</p>

<p align="center">
<em>Result of the transfer to the selected GitHub repository</em>

</p>

---

## 🗺️ Roadmap

The roadmap outlines the planned development paths for Treeporter.

It is not a delivery commitment: features, priorities, and the timeline are subject to change.

### Planned Developments

- [ ] GitLab integration.

- [ ] Improved transfer history.

- [ ] Developer experience improvements.

- [ ] Bitbucket integration.

### Longer Term

- [ ] **Treeporter Advance** — potential premium edition.

> The features, terms, and timeline for a potential premium edition are not yet defined.

Want to suggest a feature?

**[Share an idea on GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 🧑‍💻 Development

Want to run Treeporter locally, run tests, or contribute to the project?

### Prerequisites

- Node.js 18 or later.

- npm (included with Node.js).

- Git to clone the repository.

- A computer running macOS, Windows, or Linux.

The GitHub Actions deployment workflow uses Node.js 20.

### 1. Retrieve the project

Clone the repository and navigate to its directory:

```bash
git clone https://github.com/WIYOTL/Treeporter-main.git
cd Treeporter-main
```

### 2. Install the dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Quickly display a local address, usually:

`http://localhost:5173`

Open this address in your browser to use the development version.

To test from another device connected to the same local network, you can launch Vite with the network option if necessary:

```bash
npm run dev -- --host 0.0.0.0
```

The network address displayed by Vite can then be opened from another device on the same network. On a local HTTP address, some features related to service workers and PWA installation may be limited by the browser.

### 4. Build the application

To verify TypeScript and generate the production version:

```bash
npm run build
```

The compiled files are generated in the `dist/` folder.

### 5. Preview the compiled version

After compilation:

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

The project also includes Playwright scripts for end-to-end testing:

```bash
npm run test:e2e
```

An end-to-end test monitoring interface is available with:

```bash
npm run test:e2e:ui
```

The browsers required for Playwright must be installed and configured to run end-to-end tests.

### Available Scripts

| Command | Description |

|---|---|
| `npm run dev` | Starts the development server quickly |
| `npm run build` | Checks TypeScript and builds the application |
| `npm run preview` | Preview the compiled version |

| `npm run test` | Run the Vitest tests |

| `npm run test:watch` | Run Vitest in watch mode |

| `npm run test:e2e` | Run the Playwright end-to-end tests |

| `npm run test:e2e:ui` | Launch the Playwright interface |

### Deployment to GitHub Pages

The repository contains a GitHub Actions workflow that automates deployment to GitHub Pages.

On the GitHub repository:

1. Open **Settings**.

2. Navigate to **Pages**.

3. In **Build and deployment**, select **GitHub Actions** as the source.

4. Verify that the necessary permissions for GitHub Pages and Actions are available.

The workflow is triggered by a push to the `main` branch or manually from the **Actions** tab.

It executes the following steps:

1. Retrieve the code.

2. Install dependencies.

3. Run tests.

4. Compile the application.

5. Publish the `dist/` folder to GitHub Pages.

The deployment can be tracked from the **Actions** tab of the repository.

> **Important:** The project is configured for its current GitHub Pages path (`/Treeporter-main/`). If you deploy the project under a different repository name or to a different address, check the Vite `base` configuration in `vite.config.ts`.

---

## 📋 Version History

This section presents the main changes to Treeporter. For technical details of the changes, see the [CHANGELOG.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CHANGELOG.md) file.

### V2.1.1 — Current Documented Version

- Bug fixes affecting the interface, split transfers, and demo mode.

- Improved interface and user experience.

- Dark Neon visual redesign and responsive improvements.

- Improved accessibility and interactions.

- Dedicated detection of certain errors related to Fine-grained PAT.

- Documentation and changelog updated.

- 194 out of 194 tests validated.

### V2.1.0

- Full French/English internationalization.

- Support for Classic and Fine-grained PAT.

- More accurate GitHub error diagnostics.

- Token protection in error messages and logs.

- Full branch pagination.

- Improved transfer messages and conflict detection.

### V2.0.0

- Support for ZIP archives.

- Pull request creation from the results screen in cases defined by the application.

- History of the last ten uploads.

- Detailed progress tracking for large files.

- Implementation of automated tests and refactoring of application logic.

### Versions V1.x

The V1 versions laid the foundation for Treeporter: the first web application/PWA, file transfers, improved conflict management, token persistence, GitHub diagnostics, and interface enhancements.

> **Note on history:** The older release notes available in the French and English files do not always distribute the same features between V1.1, V1.2, and V1.2.1. To avoid inaccurately attributing an enhancement to a version, the detailed changes from this period are grouped here under "Versions V1.x." The `CHANGELOG.md` file retains the details and documentation limitations.

---

## 🔧 GitHub Diagnostics

Are you experiencing a problem uploading to GitHub or with your token configuration?

I offer an independent GitHub diagnostic service to help identify the source of a problem and provide possible solutions.

### Service Content

- **Price: €20**.

- Up to **three targeted tests**, when technically feasible.

- A **PDF report** detailing the tests performed, the results, any limitations encountered, and recommendations.

- **Estimated turnaround time: 72 hours**, after confirmation of the scope and receipt of the necessary information.

### Process

1. You describe the problem encountered and the technical context.

2. The scope of the diagnostic is defined and confirmed.

3. The agreed-upon tests are performed when the information and technical conditions allow.

4. A PDF report is prepared and sent.

### Service Limitations

- The diagnostic aims to identify and document a problem; it does not guarantee its resolution.

- The number of tests is limited to a maximum of three targeted tests.

- The 72-hour turnaround time is an estimate and begins after confirmation of the scope and receipt of the necessary information.

- Payment terms and availability are confirmed in writing before the service begins.

- **Never share your GitHub Personal Access Token.** No diagnostic requires you to share your personal token.

To request information or check the availability of this service, use the project's contact page:

**[Contact Wiyotl via GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 💬 Community and Feedback

Treeporter evolves thanks to the feedback, reports, and suggestions of its users.

You can contribute in several ways:

### Report a Bug

If you encounter a problem:

1. Check existing issues to see if the problem has already been reported.

2. Open a new issue if necessary.

3. Describe the observed behavior and the steps to reproduce it.

4. Indicate the expected behavior and, if possible, useful information about your browser and system.

**[Report a problem](https://github.com/WIYOTL/Treeporter-main/issues/new)**

### Suggest a feature

You can suggest an improvement or a new feature by opening an issue and explaining:

- The need it addresses.

- How it is intended to work.

- The users who could benefit from it.

**[Suggest an idea](https://github.com/WIYOTL/Treeporter-main/issues)**

### Contribute to the code

To contribute to development:

1. Fork the repository.

2. Create a branch dedicated to your changes.

3. Make and test your changes.

4. Verify that the project compiles correctly.

5. Open a Pull Request explaining the changes made.

See the contribution guide:

**[CONTRIBUTING.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CONTRIBUTING.md)**

### Follow the project

- **Source code:** [GitHub — WIYOTL/Treeporter-main](https://github.com/WIYOTL/Treeporter-main)
- **Versions:** [GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)
- **Issues and suggestions:** [GitHub Issues](https://github.com/WIYOTL/Treeporter-main/issues)

> **Security:** Never publish tokens, passwords, private keys, or other confidential information in an issue or pull request. To report a vulnerability, use a private channel rather than a public report.

---

## 📜 License and Trademarks

### Source Code License

Treeporter is distributed under the **BSD 2-Clause** license.

This license permits, among other things, the redistribution and modification of the source code and binary versions, provided that the terms of the license are respected, including the preservation of the copyright notice and the license text.

The legally applicable text is that of the file:

**[LICENSE — BSD 2-Clause](https://github.com/WIYOTL/Treeporter-main/blob/main/LICENSE)**

In case of any discrepancy between this summary and the `LICENSE` file, the `LICENSE` file prevails.

### Trademarks and Project Identity

**Wiyotl** is a registered trademark. **Treeporter** is a product developed and published by Wiyotl.

The BSD 2-Clause license applies to the source code covered by this license. This does not mean that the names, logos, visual identity elements, or trademarks associated with Wiyotl and Treeporter can be used freely as if they were unprotected.

GitHub is a trademark of GitHub, Inc. Treeporter is an independent project and is neither developed, sponsored, nor officially endorsed by GitHub.

---

<p align="center">
<strong>Treeporter — Simple. Fast. Treeporter.</strong>

<br />
Developed by <strong>Wiyotl</strong>.

<br />
<a href="https://wiyotl.github.io/Treeporter-main/">Try Treeporter</a>

<a href="https://github.com/WIYOTL/Treeporter-main">View the project on GitHub</a>

</p>
