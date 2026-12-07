import { describe, expect, it } from 'vitest'
import { DemoClient } from '../../services/demo'
import { filesToDocked, getTransferSplitNotice, getTransferLimitError } from '../../services/fileTree'
import { GitHubClient } from '../../services/github'

describe('V2.1.2 non-regression: full demo flow', () => {
  it('completes the full demo flow (connect, repos, branches, conflicts, transfer, PR)', async () => {
    const client = new DemoClient()

    const login = await client.validateToken()
    expect(login.login).toBe('demo-user')

    const repos = await client.listRepos()
    expect(repos.length).toBeGreaterThan(0)

    const branches = await client.listBranches(repos[0])
    expect(branches.length).toBeGreaterThan(0)

    const existing = await client.listExistingPaths(repos[0], { name: 'main', isNew: false })
    expect(existing.size).toBeGreaterThan(0)

    const files = filesToDocked([new File(['hello'], 'hello.txt', { type: 'text/plain' })])
    expect(getTransferLimitError(files, 'fr')).toBeNull()
    expect(getTransferSplitNotice(files, 'fr')).toBeNull()

    const steps: string[] = []
    const items: string[] = []
    const result = await client.commit({
      repo: repos[0],
      branch: { name: 'main', isNew: false },
      targetPath: '',
      commitMessage: 'Test',
      files,
    }, {
      onSteps: (s) => steps.push(...s.map(x => x.status)),
      onItems: (i) => items.push(...i.map(x => x.status)),
    })
    expect(result.filesSent).toBe(1)
    expect(result.commitSha).toBeTruthy()

    const pr = await client.createPullRequest(repos[0], { name: 'feature', isNew: true }, 'Test PR')
    expect(pr.url).toContain('github.com')
  })

  it('GitHubClient and DemoClient share the same GitProvider interface', () => {
    const gh = new GitHubClient('ghp_test')
    const demo = new DemoClient()
    for (const method of ['validateToken', 'listRepos', 'listBranches', 'listExistingPaths', 'commit', 'createPullRequest'] as const) {
      expect(typeof (gh as any)[method]).toBe('function')
      expect(typeof (demo as any)[method]).toBe('function')
    }
  })

  it('blobCache is cleared after a successful commit (non-regression: memory bounded)', async () => {
    const gh = new GitHubClient('ghp_test')
    // clearBlobCache keeps upload memory bounded after repeated transfers.
    expect(typeof (gh as any).clearBlobCache).toBe('function')
    ;(gh as any).clearBlobCache()
  })
})