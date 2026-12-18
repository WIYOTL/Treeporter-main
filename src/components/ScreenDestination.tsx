import { useEffect, useRef, useState } from 'react'
import type { MessageDescriptor } from '../i18n/message'
import type { RepoRef, Destination } from '../types'
import { getBranchNameError, getTargetPathError } from '../services/fileTree'
import { useI18n } from '../i18n/I18nProvider'

interface Props {
  repos: RepoRef[]
  branches: string[]
  loadingRepos: boolean
  reposLoaded: boolean
  repositoryLoadError: MessageDescriptor | null
  loadingBranches: boolean
  emptyRepo: boolean
  branchError: MessageDescriptor | null
  destination: Destination
  onSelectRepo: (repo: RepoRef) => void
  loadRepos: () => Promise<void>
  onChange: (partial: Partial<Destination>) => void
  onBack: () => void
  onContinue: () => void
  onRetryBranches: () => void
  transferLimitError: MessageDescriptor | null
  onDismissTransferLimitError: () => void
}

const SEARCH_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="destination-search-icon">
    <path d="M21 21l-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
  </svg>
)

const CLOSE_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="destination-search-close-icon">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

const CHECK_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="destination-check-icon">
    <path d="M5 13l4 4L19 7" />
  </svg>
)

export function ScreenDestination({
  repos,
  branches,
  loadingRepos,
  reposLoaded,
  repositoryLoadError,
  loadingBranches,
  emptyRepo,
  branchError,
  destination,
  onSelectRepo,
  loadRepos,
  onChange,
  onBack,
  onContinue,
  onRetryBranches,
  transferLimitError,
  onDismissTransferLimitError,
}: Props) {
  const { t, plural, formatMessage, formatNumber } = useI18n()
  const [repoQuery, setRepoQuery] = useState('')
  const [branchQuery, setBranchQuery] = useState('')
  const [newBranchMode, setNewBranchMode] = useState(false)
  const [newBranchName, setNewBranchName] = useState('')
  // À vrai dès que l'utilisateur tape dans le champ : sans cela, l'effet de
  // synchronisation ci-dessous réécrivait l'input avec la valeur trimmée à chaque
  // frappe, supprimant l'espace au moment même où on le tape (impossible de saisir
  // un nom comme «ma feature» et sauts de curseur).
  const newBranchNameEdited = useRef(false)

  useEffect(() => {
    if (destination.branch?.isNew) {
      setNewBranchMode(true)
      if (!newBranchNameEdited.current) {
        setNewBranchName(destination.branch.name)
      }
    } else {
      setNewBranchMode(false)
      setNewBranchName('')
      newBranchNameEdited.current = false
    }
  }, [destination.branch])

  useEffect(() => {
    setBranchQuery('')
  }, [destination.repo?.fullName])

  const filteredRepos = repos.filter((repo) =>
    repo.fullName.toLowerCase().includes(repoQuery.toLowerCase())
  )

  const filteredBranches = branches.filter((b) =>
    b.toLowerCase().includes(branchQuery.toLowerCase())
  )

  const showBranchSearch = branches.length > 6

  const targetPathError = getTargetPathError(
    destination.targetPath
  )

  // Validation du nom de nouvelle branche (règles Git ref) + doublon éventuel
  // avec une branche existante du dépôt. Un nom invalide n'est rejeté par
  // GitHub qu'au POST /git/refs, après l'upload de tous les blobs.
  const newBranchError = newBranchMode && destination.branch?.isNew
    ? getBranchNameError(newBranchName)
    : null
  const newBranchDuplicate =
    newBranchMode &&
    destination.branch?.isNew === true &&
    newBranchName.trim().length > 0 &&
    branches.some((b) => b === newBranchName.trim())

  const canContinue = Boolean(
    destination.repo &&
      destination.repo.canPush !== false &&
      destination.branch &&
      destination.branch.name.trim().length > 0 &&
      !newBranchError &&
      !newBranchDuplicate &&
      destination.commitMessage.trim() &&
      !emptyRepo &&
      !branchError &&
      !targetPathError
  )

  const showSummary = Boolean(destination.repo && destination.branch)

  const commitDefault = destination.commitMessage === t('destination.defaultCommitMessage')

  return (
    <div>
      <div className="h1">{t('destination.title')}</div>

      <p className="p-dim">{t('destination.instructions')}</p>

      <div className="destination-step">
        <div className="section-label">{t('destination.repository')}</div>

        {loadingRepos ? (
          <div className="destination-loading">
            <span className="destination-spinner" aria-hidden="true" />
            <span className="p-dim">{t('destination.loadingRepositories')}</span>
          </div>
        ) : repositoryLoadError ? (
          <div
            className="banner banner-error"
            style={{ marginBottom: 12 }}
          >
            <div>
              {t('destination.repositoryLoadFailed')}
            </div>

            {formatMessage(repositoryLoadError)}

            <button
              className="btn btn-secondary btn-sm"
              style={{
                display: 'block',
                marginTop: 10,
              }}
              onClick={() => {
                void loadRepos()
              }}
            >
              {t('common.retry')}
            </button>
          </div>
        ) : (
          <>
            <div className="destination-search">
              {SEARCH_ICON}
              <input
                placeholder={t('destination.searchRepository')}
                value={repoQuery}
                onChange={(event) =>
                  setRepoQuery(event.target.value)
                }
              />
              {repoQuery.length > 0 && (
                <button
                  type="button"
                  className="destination-search-clear"
                  aria-label={t('destination.clearSearch')}
                  onClick={() => setRepoQuery('')}
                >
                  {CLOSE_ICON}
                </button>
              )}
            </div>

            {repos.length > 0 && (
              <div className="destination-count">
                {plural(
                  'destination.repoCount.one',
                  'destination.repoCount.other',
                  repoQuery.length > 0 ? filteredRepos.length : repos.length
                )}
              </div>
            )}

            <div className="destination-repo-list">
              {filteredRepos.map((repo) => {
                const isSelected = destination.repo?.fullName === repo.fullName
                const isReadOnly = repo.canPush === false
                return (
                  <button
                    key={repo.fullName}
                    className={`select-row destination-row ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    style={{ width: '100%' }}
                    onClick={() => {
                      onSelectRepo(repo)
                      setNewBranchMode(false)
                    }}
                  >
                    <span className="destination-row-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </span>

                    <span className="destination-row-main">
                      <span className="select-row-title">{repo.fullName}</span>
                      <span className="destination-row-badges">
                        <span className="repo-chip">{repo.defaultBranch}</span>
                        {isReadOnly && (
                          <span className="repo-chip repo-chip-readonly">
                            {t('destination.readOnlyBadge')}
                          </span>
                        )}
                      </span>
                    </span>

                    {isSelected && (
                      <span className="destination-check">{CHECK_ICON}</span>
                    )}
                  </button>
                )
              })}

              {filteredRepos.length === 0 && (
                <div className="destination-empty">
                  {repoQuery.length > 0
                    ? t('destination.noSearchResults')
                    : t('destination.noRepositories')}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {destination.repo &&
        destination.repo.canPush === false && (
          <div
            className="banner banner-error"
            style={{ marginBottom: 12 }}
          >
            {t('destination.noWriteAccess', { repository: destination.repo.fullName })}
          </div>
        )}

      {destination.repo && (
        <>
          <div className="destination-step">
            <div className="section-label">{t('destination.branch')}</div>

            {loadingBranches ? (
              <div className="destination-loading">
                <span className="destination-spinner" aria-hidden="true" />
                <span className="p-dim">{t('destination.loadingBranches')}</span>
              </div>
            ) : emptyRepo ? (
              <div
                className="banner banner-info"
                style={{ marginBottom: 12 }}
              >
                {t('destination.emptyRepository')}
              </div>
            ) : branchError ? (
              <div
                className="banner banner-error"
                style={{ marginBottom: 12 }}
              >
                {t('destination.branchLoadFailed')}{' '}
                {formatMessage(branchError)}
                <button
                  className="btn btn-secondary btn-sm"
                  style={{
                    display: 'block',
                    marginTop: 10,
                  }}
                  onClick={() => {
                    void onRetryBranches()
                  }}
                >
                  {t('common.retry')}
                </button>
              </div>
            ) : (
              <>
                {showBranchSearch && (
                  <div className="destination-search">
                    {SEARCH_ICON}
                    <input
                      placeholder={t('destination.branchSearch')}
                      value={branchQuery}
                      onChange={(event) => setBranchQuery(event.target.value)}
                    />
                    {branchQuery.length > 0 && (
                      <button
                        type="button"
                        className="destination-search-clear"
                        aria-label={t('destination.clearSearch')}
                        onClick={() => setBranchQuery('')}
                      >
                        {CLOSE_ICON}
                      </button>
                    )}
                  </div>
                )}

                <div className="destination-branch-list">
                  {filteredBranches.map((branchName) => {
                    const isSelected =
                      !newBranchMode &&
                      destination.branch?.name === branchName
                    return (
                      <button
                        key={branchName}
                        className={`select-row destination-row destination-row-branch ${
                          isSelected ? 'is-selected' : ''
                        }`}
                        style={{ width: '100%' }}
                        onClick={() => {
                          setNewBranchMode(false)
                          onChange({
                            branch: {
                              name: branchName,
                              isNew: false,
                            },
                          })
                        }}
                      >
                        <span className="destination-row-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M6 3a3 3 0 1 0 0 6c.35 0 .69-.07 1-.19V11a3 3 0 0 0 3 3h1v1.81A3 3 0 1 0 13 16v-4h1a3 3 0 0 0 3-3V8.81A3 3 0 1 0 15 8.4V11a1 1 0 0 1-1 1h-1V8.81A3 3 0 1 0 11 8.4V9H10a1 1 0 0 1-1-1V8.81A3 3 0 1 0 6 3z" />
                          </svg>
                        </span>
                        <span className="select-row-title">{branchName}</span>
                        {isSelected && (
                          <span className="destination-check">{CHECK_ICON}</span>
                        )}
                      </button>
                    )
                  })}

                  {filteredBranches.length === 0 && branchQuery.length > 0 && (
                    <div className="destination-empty">
                      {t('destination.noBranchResults')}
                    </div>
                  )}

                  <button
                    className={`select-row destination-row destination-row-new ${
                      newBranchMode ? 'is-selected' : ''
                    }`}
                    style={{ width: '100%' }}
                    onClick={() => {
                      setNewBranchMode(true)
                      // Sélectionner explicitement le mode nouvelle branche : sans
                      // cela, continuer envoyait vers la branche existante encore
                      // sélectionnée alors que l'UI affichait « Nouvelle branche ».
                      onChange({
                        branch: { name: '', isNew: true },
                      })
                    }}
                  >
                    <span className="destination-row-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                    <span className="select-row-title">
                      {t('destination.newBranch')}
                    </span>
                    {newBranchMode && (
                      <span className="destination-check">{CHECK_ICON}</span>
                    )}
                  </button>
                </div>

                {newBranchMode && (
                  <div className={`field destination-newbranch ${newBranchError || newBranchDuplicate ? 'is-invalid' : ''}`} style={{ marginTop: 8 }}>
                    <input
                      placeholder={t('destination.newBranchPlaceholder')}
                      value={newBranchName}
                      onChange={(event) => {
                        const branchName = event.target.value

                        newBranchNameEdited.current = true
                        setNewBranchName(branchName)

                        onChange({
                          branch: {
                            name: branchName.trim(),
                            isNew: true,
                          },
                        })
                      }}
                    />

                    <div className="field-hint">
                      {t('destination.branchCreatedFrom', { branch: destination.repo.defaultBranch })}
                    </div>

                    {newBranchError && (
                      <div className="field-hint destination-path-error">
                        {t('destination.invalidBranchName', { reason: t(newBranchError) })}
                      </div>
                    )}

                    {!newBranchError && newBranchDuplicate && (
                      <div className="field-hint destination-path-error">
                        {t('destination.invalidBranchName', { reason: t('branchName.alreadyExists') })}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="destination-step">
            <div className="section-label">
              {t('destination.targetPath')}
            </div>

            <div
              className={`field destination-path ${
                targetPathError ? 'is-invalid' : ''
              }`}
            >
              <div className="destination-path-input">
                <input
                  placeholder={t('destination.targetPathPlaceholder')}
                  value={destination.targetPath}
                  onChange={(event) =>
                    onChange({
                      targetPath: event.target.value,
                    })
                  }
                />
                {destination.targetPath.length > 0 && !targetPathError && (
                  <span className="destination-path-valid" aria-hidden="true">
                    {CHECK_ICON}
                  </span>
                )}
              </div>

              <div className="field-hint">
                {t('destination.targetPathHint')}
              </div>

              {targetPathError && (
                <div
                  className="field-hint destination-path-error"
                >
                  {t('destination.invalidTargetPath', { reason: t(targetPathError) })}
                </div>
              )}
            </div>
          </div>

          <div className="destination-step">
            <div className="section-label destination-commit-label">
              <span>{t('destination.commitMessage')}</span>
              {!commitDefault && (
                <button
                  type="button"
                  className="destination-reset"
                  onClick={() =>
                    onChange({
                      commitMessage: t('destination.defaultCommitMessage'),
                    })
                  }
                >
                  {t('destination.resetCommitMessage')}
                </button>
              )}
            </div>

            <div className="field destination-commit">
              <textarea
                value={destination.commitMessage}
                onChange={(event) =>
                  onChange({
                    commitMessage: event.target.value,
                  })
                }
              />
              <div className="destination-commit-meta">
                <span>{formatNumber(destination.commitMessage.length)}</span>
              </div>
            </div>
          </div>
        </>
      )}

      {transferLimitError && (
        <div className="banner banner-error" style={{ marginBottom: 12 }}>
          {formatMessage(transferLimitError)}
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 6 }} onClick={onDismissTransferLimitError}>
            {t('common.understood')}
          </button>
        </div>
      )}

      <div className="sticky-footer">
        {showSummary && (
          <div className="destination-summary">
            <span className="destination-summary-repo">
              {destination.repo?.fullName}
            </span>
            <span className="destination-summary-sep" aria-hidden="true">›</span>
            <span className="destination-summary-branch">
              {destination.branch?.name || '—'}
            </span>
            {destination.targetPath.trim() && (
              <>
                <span className="destination-summary-sep" aria-hidden="true">›</span>
                <span className="destination-summary-path">
                  {destination.targetPath}
                </span>
              </>
            )}
          </div>
        )}

        <button
          className="btn btn-primary"
          disabled={!canContinue}
          onClick={onContinue}
        >
          {t('destination.preview')}
        </button>

        <button
          className="btn btn-ghost"
          onClick={onBack}
        >
          {t('common.back')}
        </button>
      </div>
    </div>
  )
}