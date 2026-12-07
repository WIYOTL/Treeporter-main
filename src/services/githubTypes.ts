// Types des réponses de l'API GitHub REST v3 utilisées par Treeporter.
// Ces interfaces décrivent la forme des réponses JSON de api.github.com.
// Elles ne sont pas exhaustives : seuls les champs consommés par Treeporter
// sont déclarés. Les champs optionnels reflètent les cas où GitHub peut omettre
// une valeur (ex. permissions.push absent pour un token sans accès).

/** Réponse de `GET /user/repos` (liste paginée de dépôts). */
export interface GitHubRepo {
  name: string
  full_name: string
  default_branch: string
  owner: { login: string }
  permissions?: {
    push?: boolean
    [key: string]: boolean | undefined
  }
  [key: string]: unknown
}

/** Réponse de `GET /repos/{owner}/{repo}/branches` (branche). */
export interface GitHubBranch {
  name: string
  [key: string]: unknown
}

/** Réponse de `GET /repos/{owner}/{repo}/git/ref/heads/{branch}` ou `git/refs`. */
export interface GitHubRef {
  object: { sha: string }
  [key: string]: unknown
}

/** Réponse de `GET /repos/{owner}/{repo}/git/trees/{sha}?recursive=1`. */
export interface GitHubTree {
  truncated?: boolean
  tree: Array<{
    path: string
    type: string
    sha?: string
    [key: string]: unknown
  }>
  [key: string]: unknown
}

/** Réponse de `POST /repos/{owner}/{repo}/pulls` (Pull Request créée). */
export interface GitHubPullRequest {
  html_url: string
  number: number
  [key: string]: unknown
}

/** Réponse de `GET /repos/{owner}/{repo}/git/commits/{sha}` (commit). */
export interface GitHubCommit {
  sha: string
  tree?: { sha: string }
  [key: string]: unknown
}

/** Réponse de `POST /repos/{owner}/{repo}/git/trees` (arbre créé). */
export interface GitHubCreatedTree {
  sha: string
  [key: string]: unknown
}

/** Réponse de `GET /user` (utilisateur authentifié). */
export interface GitHubUser {
  login: string
  [key: string]: unknown
}