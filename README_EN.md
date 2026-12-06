
# 🌳 Treeporter

**Simple. Fast. Treeporter.**

Push your files to GitHub without complex Git commands or terminal operations.

![Version](https://img.shields.io/badge/version-2.1.1-blue)
![Platforms](https://img.shields.io/badge/platforms-Web%20%7C%20PWA-green)
![Languages](https://img.shields.io/badge/languages-French%20%7C%20English-orange)

🚀 **[Try Treeporter](https://wiyotl.github.io/Treeporter-main/)**

📥 **[Versions and Downloads](https://github.com/WIYOTL/Treeporter-main/releases)**

🐛 **[Report a Problem](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 📚 Table of Contents

1. [Introduction](#-introduction)
2. [Discover Treeporter](#-discover-treeporter)
3. [Features](#-features)
4. [Platforms and Access](#-platforms-and-access)
5. [Installation and Usage](#-installation-and-usage)
6. [Demo Mode](#-demo-mode)
7. [GitHub Connection](#-github-connection)
8. [Security](#-security)
9. [Screenshots](#-screenshots)
10. [Roadmap](#-roadmap)
11. [Development](#-development)
12. [Version History](#-version-history)
13. [GitHub Diagnostics](#-github-diagnostics)
14. [Community and Feedback](#-community-and-feedback)
15. [License and Trademarks](#-license-and-trademarks)

---

## 🌳 Introduction

Treeporter is an application developed by **Wiyotl** that simplifies file transfers to GitHub.

Its goal is to make common file transfer operations accessible without requiring Git command-line operations or direct terminal manipulation.

Through its interface, you can select files, choose a GitHub repository, and upload your content to the desired branch.

Whether you are a beginner developer or an experienced user, Treeporter simplifies certain operations in your GitHub workflow.

### Why use Treeporter?

- 📁 Upload individual files or entire folders.
- 🗜️ Import ZIP archives.
- 🌳 Preserve the organization and hierarchy of your files.
- 🔀 Manage conflicts with existing files.
- 📊 Track transfer progress.
- 🔁 Retry failed transfers.
- 📱 Use an interface that adapts to different screen sizes.
- 🌍 Enjoy an interface available in French and English.

Treeporter is free, and its source code is available on GitHub.

🚀 **[Try Treeporter](https://wiyotl.github.io/Treeporter-main/)**

---

## 🚀 Discover Treeporter

Want to try Treeporter before connecting your GitHub account?

Demo Mode lets you explore the interface and simulate a transfer without uploading any files to GitHub.

**[Open Treeporter](https://wiyotl.github.io/Treeporter-main/)**

To perform actual transfers, connect your GitHub account using a Personal Access Token (PAT). The required permissions are explained in the [GitHub Connection](#-github-connection) section.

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

Before a transfer, Treeporter can check whether files already exist at the same location in the selected repository and destination branch.

Several actions are available:

- **Replace:** Replace the existing file.
- **Ignore:** Keep the existing file and do not upload the new file to that location.
- **Rename:** Upload the new file using a different name.

### 📊 Transfer Tracking

- Progress tracking.
- Display the number of files and their total size.
- Detailed progress information for large files.
- Option to retry after a failure.
- Support for split transfers across multiple commits when applicable limits require it.

### 🧪 Demo Mode

Explore the interface without connecting a GitHub account and simulate the main steps of a transfer.

### 🌍 Internationalization

- French interface.
- English interface.
- Integrated language selector.

### 📱 Responsive Interface and PWA

Treeporter adapts its interface to different screen sizes, including computers, tablets, and mobile devices.

The application can also be installed as a Progressive Web App (PWA) through a compatible browser.

---

## 📥 Platforms and Access

Treeporter is primarily accessible through its web application. Depending on the browser and device, it can also be installed as a Progressive Web App (PWA).

### Web Version

🌐 **[Access the Web Version](https://wiyotl.github.io/Treeporter-main/)**

### macOS

🍎 **[Install Treeporter on macOS](https://github.com/WIYOTL/Treeporter-main)**

### Windows and Other Devices

Treeporter can be used through a compatible browser.

PWA installation options depend on your browser and operating system.

Check the GitHub Releases page to see whether a standalone package is available:

📥 **[View GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)**

### Source Code

The project's source code is available on GitHub:

**[WIYOTL / Treeporter-main](https://github.com/WIYOTL/Treeporter-main)**

---

## 🧭 Installation and Usage

### 1. Open Treeporter

Access the application:

https://wiyotl.github.io/Treeporter-main/

### 2. Choose Files to Upload

You can add:

- Individual files.
- Entire folders.
- ZIP archives.

The interface displays the selected items before the transfer.

### 3. Select the Destination

After connecting your GitHub account:

- Select the destination repository.
- Choose an existing branch or create a new one.
- Verify the contents and destination path.
- Configure your commit message.

### 4. Check the Files

Before starting the transfer, review the selected files and check for potential conflicts.

### 5. Start the Transfer

Start the upload and track its progress directly in Treeporter.

If some files fail to upload, you can use the retry function.

---

## 🧪 Demo Mode

Demo Mode lets you explore Treeporter without connecting a GitHub account.

You can:

- Add files and folders.
- Choose a dummy repository.
- Select a dummy branch.
- Examine the selected content.
- Simulate a transfer.
- Observe transfer progress.
- Test the **Retry** function.

### Error Simulation

The demo intentionally simulates the failure of approximately one out of every six files on the first attempt. This allows you to test the retry function.

**Important:** Demo Mode only simulates operations. The selected files are not uploaded to GitHub, and they are not transmitted to a server by the simulation process.

---

## 🔐 GitHub Connection

Treeporter supports two types of Personal Access Tokens (PATs):

- Personal access token (classic).
- Fine-grained personal access token.

The token type is recognized based on its format to display a badge and improve certain diagnostics. This detection does not block tokens whose formats are not recognized.

GitHub recommends Fine-grained tokens when appropriate for your intended use, as they allow more precise control over the repositories and permissions involved.

### 1. Create a GitHub Token

On GitHub:

1. Open **Settings**.
2. Go to **Developer settings**.
3. Open **Personal access tokens**.
4. Choose the desired token type.
5. Configure its permissions and, if necessary, its expiration period.

Official documentation:

[Managing your personal access tokens — GitHub Docs](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

### 2. Permissions for a Classic Token

For a Classic token:

- `repo` allows access to private and public repositories according to your account permissions.
- `public_repo` restricts access to public repositories.

Grant only the permissions necessary for your intended use.

### 3. Permissions for a Fine-grained Token

Choose the owner and the relevant repositories, then configure the necessary permissions.

| Permission | Usage |
|---|---|
| Metadata: read | Load metadata and the list of accessible repositories. |
| Contents: read | Read content, load branches, and check existing files. |
| Contents: write | Transfer files and create or update branch content. |
| Pull requests: write | Create a pull request from Treeporter when this feature is used. |
| Workflows: write | May be necessary to modify workflow files in `.github/workflows`. |

The required permissions also depend on account access, selected repositories, and rules applied by the organization.

For example, an organization may require token approval or SSO authorization.

### 4. Connect the Token

Paste your token into the Treeporter login screen.

The initial verification uses `GET /user`.

This request verifies the GitHub identity associated with the token. By itself, it does not request permission to access repository content.

Subsequent operations require the appropriate permissions.

---

## 🛡️ Security

GitHub token security is important.

A Personal Access Token grants access to the resources authorized by its permissions. Therefore, it should be treated like a password.

Treeporter follows these principles:

- Tokens are not displayed in error messages.
- Tokens are not intentionally exposed in logs or the interface.
- Authenticated requests are sent directly to the GitHub API.
- The token is stored locally in the browser.

### How Storage Works

Treeporter does not transmit the token to an intermediate application server.

The token is stored in the browser and used to send authenticated requests directly to:

https://api.github.com

**Important Limitation:** A token accessible to the site's code can also be read by a malicious script running on the same origin. Local storage does not protect against this risk.

Avoid using Treeporter on a compromised device or in a browser you do not trust.

### Best Practices

- Never share your token.
- Never publish your token in a GitHub repository.
- Grant only the permissions necessary for your use.
- Choose an expiration time appropriate for your needs.
- Avoid saving a personal token on a shared device.
- Log out when using a device that does not belong to you.
- If your token is exposed, revoke it immediately in your GitHub settings.

### Understanding GitHub Errors

| Code or Error | Possible Meaning |
|---|---|
| `401` | Authentication failed: the token may be invalid, expired, or revoked. |
| `403` | Access denied, insufficient permissions, organization restrictions, or bandwidth limits. |
| `404` | Repository or resource not found or inaccessible with the current permissions. |
| `409` | Conflict during an operation. |
| `422` | Request rejected or data not accepted by GitHub. |
| `429` | Request limit reached. |
| `5xx` | Server-side error. |

A `403` or `404` error during a repository operation does not necessarily mean that the token is invalid.

The repository may be inaccessible, a permission may be missing, or SSO authorization may be required by an organization.

Detailed diagnostics depend on the information GitHub makes available to the browser.

### Known Issue: ZIP Transfer with a Fine-grained PAT

A ZIP transfer using a Fine-grained PAT may encounter the following GitHub error:

`Resource not accessible by personal access token`

The cause has not been identified, and the issue has not been confirmed as resolved. Not all Fine-grained PATs are necessarily affected.

Treeporter specifically detects this error and displays a help message suggesting that you check:

- Token permissions.
- Selected repositories.
- Organization approval, if applicable.
- Using a Classic PAT as a workaround.

This workaround is not guaranteed to resolve the issue.

---

## 📸 Screenshots

The following screenshots show different stages of the transfer process.

### 1. Discover Treeporter

![Treeporter Home Screen](https://github.com/user-attachments/assets/f7aa294a-5ecc-48e6-be96-6a587f7fbba7)

*Home Screen — GitHub Login and Demo Mode Access*

### 2. Prepare a Transfer

![Adding files, folders, and ZIP archives](https://github.com/user-attachments/assets/025b6d5c-8986-422d-b47c-c84dc77c19b1)

*Adding files, folders, and ZIP archives*

### 3. Finalize the Transfer

Additional screenshots of the main interface, repository selection, file verification, and transfer results can be added here when their image URLs are available.

---

## 🗺️ Roadmap

The roadmap outlines the planned development directions for Treeporter.

It is not a delivery commitment: features, priorities, and timelines are subject to change.

### Planned Developments

- GitLab integration.
- Improved transfer history.
- Developer experience improvements.
- Bitbucket integration.

### Longer Term

**Treeporter Advance** — potential premium edition.

The features, terms, and timeline for a potential premium edition have not yet been defined.

### Want to Suggest a Feature?

💡 **[Share an Idea on GitHub](https://github.com/WIYOTL/Treeporter-main/issues)**

---

## 🧑‍💻 Development

Want to run Treeporter locally, execute tests, or contribute to the project?

### Prerequisites

- Node.js 18 or later.
- npm (included with Node.js).
- Git to clone the repository.
- A computer running macOS, Windows, or Linux.

The GitHub Actions deployment workflow uses Node.js 20.

### 1. Retrieve the Project

Clone the repository and navigate to its directory:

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

```text
http://localhost:5173
```

Open this address in your browser to use the development version.

To test from another device connected to the same local network, you can launch Vite with the network option if necessary:

```bash
npm run dev -- --host 0.0.0.0
```

The network address displayed by Vite can then be opened from another device on the same network.

On a local HTTP address, some features related to service workers and PWA installation may be limited by the browser.

### 4. Build the Application

To verify TypeScript and generate the production version:

```bash
npm run build
```

The compiled files are generated in the `dist/` folder.

### 5. Preview the Compiled Version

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

The browsers required by Playwright must be installed and configured to run end-to-end tests.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server. |
| `npm run build` | Check TypeScript and build the application. |
| `npm run preview` | Preview the compiled version. |
| `npm run test` | Run the Vitest tests. |
| `npm run test:watch` | Run Vitest in watch mode. |
| `npm run test:e2e` | Run the Playwright end-to-end tests. |
| `npm run test:e2e:ui` | Launch the Playwright interface. |

### Deployment to GitHub Pages

The repository contains a GitHub Actions workflow that automates deployment to GitHub Pages.

On the GitHub repository:

1. Open **Settings**.
2. Navigate to **Pages**.
3. In **Build and deployment**, select **GitHub Actions** as the source.
4. Verify that the necessary permissions for GitHub Pages and Actions are available.

The workflow is triggered by a push to the `main` branch or manually from the Actions tab.

It performs the following steps:

1. Retrieves the code.
2. Installs dependencies.
3. Runs tests.
4. Builds the application.
5. Publishes the `dist/` folder to GitHub Pages.

Deployment can be tracked from the **Actions** tab of the repository.

**Important:** The project is configured for its current GitHub Pages path (`/Treeporter-main/`). If you deploy the project under a different repository name or at a different address, check the Vite base configuration in `vite.config.ts`.

---

## 📋 Version History

This section presents the main changes to Treeporter.

For technical details, see the `CHANGELOG.md` file.

### V2.1.1 — Current Documented Version

- Bug fixes affecting the interface, split transfers, and Demo Mode.
- Improved interface and user experience.
- Dark Neon visual redesign and responsive improvements.
- Improved accessibility and interactions.
- Dedicated detection of certain errors related to Fine-grained PATs.
- Documentation and changelog updated.
- 194 out of 194 tests validated.

### V2.1.0

- Full French and English internationalization.
- Support for Classic and Fine-grained PATs.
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

The V1 versions laid the foundation for Treeporter:

- The first web application and PWA.
- File transfers.
- Improved conflict management.
- Token persistence.
- GitHub diagnostics.
- Interface enhancements.

**Note on history:** The older release notes available in the French and English files do not always distribute the same features between V1.1, V1.2, and V1.2.1.

To avoid inaccurately attributing an enhancement to a specific version, the detailed changes from this period are grouped here under **Versions V1.x**.

The `CHANGELOG.md` file retains the available details and documentation limitations.

---

## 🔧 GitHub Diagnostics

Are you experiencing a problem uploading to GitHub or configuring your token?

I offer an independent GitHub diagnostic service to help identify the source of a problem and provide possible solutions.

### Service Content

- **Price:** €20.
- Up to three targeted tests, when technically feasible.
- A PDF report detailing the tests performed, the results, any limitations encountered, and recommendations.
- **Estimated turnaround time:** 72 hours, after confirmation of the scope and receipt of the necessary information.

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

**Never share your GitHub Personal Access Token.**

No diagnostic requires you to share your personal token.

To request information or check the availability of this service, use the project's contact page:

**[Contact Wiyotl via GitHub](https://github.com/WIYOTL)**

---

## 💬 Community and Feedback

Treeporter evolves thanks to feedback, reports, and suggestions from its users.

You can contribute in several ways.

### Report a Bug

If you encounter a problem:

1. Check existing issues to see whether the problem has already been reported.
2. Open a new issue if necessary.
3. Describe the observed behavior and the steps to reproduce it.
4. Indicate the expected behavior and, if possible, useful information about your browser and system.

🐛 **[Report a Problem](https://github.com/WIYOTL/Treeporter-main/issues)**

### Suggest a Feature

You can suggest an improvement or a new feature by opening an issue and explaining:

- The need it addresses.
- How it is intended to work.
- Which users could benefit from it.

💡 **[Suggest an Idea](https://github.com/WIYOTL/Treeporter-main/issues)**

### Contribute to the Code

To contribute to development:

1. Fork the repository.
2. Create a branch dedicated to your changes.
3. Make and test your changes.
4. Verify that the project compiles correctly.
5. Open a Pull Request explaining the changes made.

See the contribution guide:

**[CONTRIBUTING.md](https://github.com/WIYOTL/Treeporter-main/blob/main/CONTRIBUTING.md)**

### Follow the Project

- **Source code:** [GitHub — WIYOTL/Treeporter-main](https://github.com/WIYOTL/Treeporter-main)
- **Versions:** [GitHub Releases](https://github.com/WIYOTL/Treeporter-main/releases)
- **Issues and suggestions:** [GitHub Issues](https://github.com/WIYOTL/Treeporter-main/issues)

**Security:** Never publish tokens, passwords, private keys, or other confidential information in an issue or Pull Request.

To report a vulnerability, use a private channel rather than a public report.

---

## 📜 License and Trademarks

### Source Code License

Treeporter is distributed under the **BSD 2-Clause License**.

This license permits, among other things, the redistribution and modification of the source code and binary versions, provided that its terms are respected, including the preservation of the copyright notice and the license text.

The legally applicable text is the file:

**[LICENSE — BSD 2-Clause](https://github.com/WIYOTL/Treeporter-main/blob/main/LICENSE)**

In case of any discrepancy between this summary and the `LICENSE` file, the `LICENSE` file prevails.

### Trademarks and Project Identity

Wiyotl is a registered trademark.

Treeporter is a product developed and published by Wiyotl.

The BSD 2-Clause License applies to the source code covered by this license. This does not mean that the names, logos, visual identity elements, or trademarks associated with Wiyotl and Treeporter can be used freely as if they were unprotected.

GitHub is a trademark of GitHub, Inc.

Treeporter is an independent project and is neither developed, sponsored, nor officially endorsed by GitHub.

---

**Treeporter — Simple. Fast. Treeporter.**

Developed by **Wiyotl**.

🚀 **[Try Treeporter](https://wiyotl.github.io/Treeporter-main/)**

🌐 **[View the Project on GitHub](https://github.com/WIYOTL/Treeporter-main)**
