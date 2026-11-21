import { useRef, useState } from 'react'
import type { DockedFile } from '../types'
import { TreeView } from './TreeView'
import { ActionSheet } from './ActionSheet'
import { ConfirmModal } from './ConfirmModal'
import { formatBytes, totalSize } from '../services/fileTree'
import type { MessageDescriptor } from '../i18n/message'
import { useI18n } from '../i18n/I18nProvider'

interface Props {
  files: DockedFile[]
  onAdd: (fileList: FileList) => void
  onAddZip: (zipFile: File) => void
  onRemove: (id: string) => void
  onRequestClear: () => void
  onConfirmClear: () => void
  onCancelClear: () => void
  clearConfirmOpen: boolean
  clearConfirmMessage: string
  onContinue: () => void
  overwriteNotice: string[] | null
  onDismissOverwriteNotice: () => void
  zipLoading: boolean
  zipError: MessageDescriptor | null
  onDismissZipError: () => void
}

function isZipFile(file: File): boolean {
  return (
    /\.zip$/i.test(file.name) ||
    file.type === 'application/zip' ||
    file.type === 'application/x-zip-compressed'
  )
}

export function ScreenDock({
  files,
  onAdd,
  onAddZip,
  onRemove,
  onRequestClear,
  onConfirmClear,
  onCancelClear,
  clearConfirmOpen,
  clearConfirmMessage,
  onContinue,
  overwriteNotice,
  onDismissOverwriteNotice,
  zipLoading,
  zipError,
  onDismissZipError,
}: Props) {
  const { locale, t, plural, formatMessage, formatNumber } = useI18n()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const filesInputRef = useRef<HTMLInputElement>(null)
  const dirInputRef = useRef<HTMLInputElement>(null)
  const zipInputRef = useRef<HTMLInputElement>(null)

  const includedCount = files.filter((f) => !f.excluded).length
  const isEmpty = files.length === 0

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)

    const droppedFiles = e.dataTransfer.files
    if (!droppedFiles || droppedFiles.length === 0) return

    const zipFiles = Array.from(droppedFiles).filter(isZipFile)
    const plainFiles = Array.from(droppedFiles).filter((f) => !isZipFile(f))

    if (zipFiles.length === 1 && plainFiles.length === 0) {
      onAddZip(zipFiles[0])
      return
    }

    // Plusieurs fichiers (éventuellement mêlés à un zip) : on ajoute les
    // fichiers simples, puis chaque zip est extrait séparément.
    if (plainFiles.length > 0) {
      const dt = new DataTransfer()
      plainFiles.forEach((f) => dt.items.add(f))
      onAdd(dt.files)
    }
    zipFiles.forEach((z) => onAddZip(z))
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    if (!dragOver) setDragOver(true)
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)
  }

  return (
    <div>
      <div className="h1">{t('dock.title')}</div>
      <p className="p-dim">{t('dock.instructions')}</p>

      {overwriteNotice && overwriteNotice.length > 0 && (
        <div className="banner banner-info" style={{ marginTop: 12 }}>
          {plural('dock.overwrite.one', 'dock.overwrite.other', overwriteNotice.length, {
            paths: '', count: formatNumber(overwriteNotice.length),
          })}
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
            {overwriteNotice.slice(0, 3).join(', ')}
            {overwriteNotice.length > 3 ? `, +${formatNumber(overwriteNotice.length - 3)}` : ''}
          </span>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 6 }} onClick={onDismissOverwriteNotice}>
            {t('common.understood')}
          </button>
        </div>
      )}

      {zipLoading && (
        <div className="banner banner-info" style={{ marginTop: 12 }}>
          <span className="dock-spinner" aria-hidden="true" />
          {t('dock.extractingZip')}
        </div>
      )}

      {zipError && (
        <div className="banner banner-error" style={{ marginTop: 12 }}>
          {formatMessage(zipError)}
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 6 }} onClick={onDismissZipError}>
            {t('common.understood')}
          </button>
        </div>
      )}

      {/* input fichiers multiples */}
      <input
        ref={filesInputRef}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files) onAdd(e.target.files)
          e.target.value = ''
        }}
      />
      {/* input dossier complet (webkitdirectory) */}
      <input
        ref={dirInputRef}
        type="file"
        multiple
        hidden
        {...({ webkitdirectory: 'true', directory: 'true' } as any)}
        onChange={(e) => {
          if (e.target.files) onAdd(e.target.files)
          e.target.value = ''
        }}
      />
      {/* input archive .zip */}
      <input
        ref={zipInputRef}
        type="file"
        accept=".zip,application/zip,application/x-zip-compressed"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) onAddZip(file)
          e.target.value = ''
        }}
      />

      {isEmpty ? (
        <div
          className={`dock-dropzone ${dragOver ? 'is-dragover' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <span className="dock-dropzone-icon" aria-hidden="true">📂</span>
          <div className="dock-dropzone-title">{t('dock.emptyTitle')}</div>
          <p className="dock-dropzone-desc">{t('dock.emptyDescription')}</p>
          <button
            type="button"
            className="btn btn-primary dock-dropzone-btn"
            onClick={() => setSheetOpen(true)}
          >
            {t('dock.add')}
          </button>
          <span className="dock-dropzone-hint">{t('dock.dropHint')}</span>
        </div>
      ) : (
        <div
          className={dragOver ? 'is-dragover' : ''}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="dock-toolbar">
            <div className="dock-summary">
              <span className="dock-summary-count">
                {plural('dock.item.one', 'dock.item.other', includedCount)}
              </span>
              <span className="dock-summary-size">{formatBytes(totalSize(files), locale)}</span>
            </div>
            <div className="dock-toolbar-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm dock-add-more"
                onClick={() => setSheetOpen(true)}
              >
                {t('dock.add')}
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onRequestClear}>
                {t('dock.clear')}
              </button>
            </div>
          </div>
          <TreeView files={files} onRemove={onRemove} />
        </div>
      )}

      {sheetOpen && (
        <ActionSheet
          title={t('dock.addQuestion')}
          onClose={() => setSheetOpen(false)}
          options={[
            { label: t('dock.files'), sub: t('dock.chooseFiles'), onSelect: () => filesInputRef.current?.click() },
            { label: t('dock.folder'), sub: t('dock.keepTree'), onSelect: () => dirInputRef.current?.click() },
            { label: t('dock.zip'), sub: t('dock.extractTree'), onSelect: () => zipInputRef.current?.click() },
          ]}
        />
      )}

      <ConfirmModal
        open={clearConfirmOpen}
        title={t('dock.clear')}
        message={clearConfirmMessage}
        danger
        onConfirm={onConfirmClear}
        onClose={onCancelClear}
      />

      <div className="sticky-footer">
        <button className="btn btn-primary" disabled={includedCount === 0} onClick={onContinue}>
          {plural('dock.continue.one', 'dock.continue.other', includedCount)}
        </button>
      </div>
    </div>
  )
}