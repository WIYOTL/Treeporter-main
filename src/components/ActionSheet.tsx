import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n/I18nProvider'

interface Option {
  label: string
  sub?: string
  onSelect: () => void
}

interface Props {
  title: string
  options: Option[]
  onClose: () => void
}

export function ActionSheet({ title, options, onClose }: Props) {
  const { t } = useI18n()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  if (typeof document === 'undefined') {
    return (
      <div
        className="action-sheet-backdrop"
        role="presentation"
        onClick={onClose}
      >
        <div
          className="action-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="action-sheet-handle" aria-hidden="true" />
          <div className="section-label action-sheet-title">{title}</div>
          <div className="action-sheet-options">
            {options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                className="select-row action-sheet-option"
                onClick={() => {
                  opt.onSelect()
                  onClose()
                }}
              >
                <div className="select-row-title">{opt.label}</div>
                {opt.sub && <div className="select-row-sub">{opt.sub}</div>}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-ghost action-sheet-cancel"
            onClick={onClose}
          >
            {t('common.cancel')}
          </button>
        </div>
      </div>
    )
  }

  return createPortal(
    <div
      className="action-sheet-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="action-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="action-sheet-handle" aria-hidden="true" />

        <div className="section-label action-sheet-title">{title}</div>

        <div className="action-sheet-options">
          {options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              className="select-row action-sheet-option"
              onClick={() => {
                opt.onSelect()
                onClose()
              }}
            >
              <div className="select-row-title">{opt.label}</div>
              {opt.sub && <div className="select-row-sub">{opt.sub}</div>}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-ghost action-sheet-cancel"
          onClick={onClose}
        >
          {t('common.cancel')}
        </button>
      </div>
    </div>,
    document.body,
  )
}