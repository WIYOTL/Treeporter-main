import packageJson from '../../package.json'
import { LanguageSwitcher } from './LanguageSwitcher'
import { useI18n } from '../i18n/I18nProvider'

interface Props {
  onCredits: () => void
  onHelp: () => void
}

export function AppFooter({
  onCredits,
  onHelp,
}: Props) {
  const { t } = useI18n()

  return (
    <footer className="app-footer">
      <div className="app-footer-glow" aria-hidden="true" />

      <div className="app-footer-meta">
        <span className="app-footer-brand">
          Treeporter
          <span className="app-footer-brand-version">v{packageJson.version}</span>
        </span>
        <span className="app-footer-dot" aria-hidden="true" />
        <span>{t('footer.developedBy')}</span>
        <span className="app-footer-dot" aria-hidden="true" />
        <span>{t('footer.copyright')}</span>
      </div>

      <div
        className="app-footer-links"
        role="group"
        aria-label={t('footer.label')}
      >
        <button
          type="button"
          className="app-footer-link"
          onClick={onCredits}
        >
          {t('footer.credits')}
        </button>

        <button
          type="button"
          className="app-footer-link"
          onClick={onHelp}
        >
          {t('footer.help')}
        </button>

        <span className="app-footer-sep" aria-hidden="true" />

        <a
          className="app-footer-link app-footer-social"
          href="https://github.com/WIYOTL"
          target="_blank"
          rel="noreferrer"
          aria-label={t('footer.github')}
        >
          <svg className="app-footer-social-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.699-2.782.604-3.369-1.343-3.369-1.343-.455-1.156-1.11-1.464-1.11-1.464-.909-.621.069-.609.069-.609 1.004.071 1.532 1.031 1.532 1.031.892 1.529 2.341 1.087 2.91.832.091-.647.349-1.087.635-1.337-2.22-.253-4.555-1.111-4.555-4.944 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.679.919.679 1.852 0 1.337-.012 2.417-.012 2.746 0 .267.18.577.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10Z" />
          </svg>
          <span>{t('footer.github')}</span>
        </a>

        <a
          className="app-footer-link app-footer-social"
          href="https://www.instagram.com/wiyotl/"
          target="_blank"
          rel="noreferrer"
          aria-label={t('footer.instagram')}
        >
          <svg className="app-footer-social-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
          </svg>
          <span>{t('footer.instagram')}</span>
        </a>

        <a
          className="app-footer-link app-footer-social"
          href="https://dev.to/wiyotl"
          target="_blank"
          rel="noreferrer"
          aria-label={t('footer.dev')}
        >
          <svg className="app-footer-social-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.42 1.05A1.05 1.05 0 0 0 6.37 2.1v19.8a1.05 1.05 0 0 0 2.1 0V2.1A1.05 1.05 0 0 0 7.42 1.05Zm4.18 0a1.05 1.05 0 0 0-1.05 1.05v19.8a1.05 1.05 0 0 0 2.1 0V2.1A1.05 1.05 0 0 0 11.6 1.05Zm4.55 1.43a1.05 1.05 0 0 0 .93 1.63h1.1V19.9h-1.1a1.05 1.05 0 1 0 0 2.1h2.15a1.05 1.05 0 0 0 1.05-1.05V3.53a1.05 1.05 0 0 0-1.05-1.05h-2.15a1.05 1.05 0 0 0-.93 1.63Z" />
          </svg>
          <span>{t('footer.dev')}</span>
        </a>
      </div>

      <div className="app-footer-divider" aria-hidden="true" />

      <div className="language-switcher-container">
        <LanguageSwitcher />
      </div>
    </footer>
  )
}
