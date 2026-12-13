import { useEffect, useRef, useState } from 'react'
import type { DockedFile } from '../types'
import { filesToDocked, mergeDocked } from '../services/fileTree'
import { zipToDocked } from '../services/zip'
import { messageFromError } from '../i18n/message'
import type { MessageDescriptor } from '../i18n/message'
import { useI18n } from '../i18n/I18nProvider'

// Fichiers/dossiers ajoutés dans la "zone de transfert" (écran Dock). Extrait de App.tsx
// (V2.0.0) sans changer le comportement.
export function useDock() {
  const { t, formatNumber } = useI18n()
  const zipEpoch = useRef(0)
  const activeZipExtractions = useRef(0)
  const zipAbortControllers = useRef(new Set<AbortController>())
  const [files, setFiles] = useState<DockedFile[]>([])
  const [overwriteNotice, setOverwriteNotice] = useState<string[] | null>(null)
  const [zipLoading, setZipLoading] = useState(false)
  const [zipError, setZipError] = useState<MessageDescriptor | null>(null)
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false)

  useEffect(() => () => {
    zipEpoch.current += 1
    for (const controller of zipAbortControllers.current) {
      controller.abort()
    }
    zipAbortControllers.current.clear()
  }, [])

  function mergeAndNotify(added: DockedFile[]) {
    setFiles((prev) => {
      const { files: merged, overwritten } = mergeDocked(prev, added)
      setOverwriteNotice(overwritten.length > 0 ? overwritten : null)
      return merged
    })
  }

  function handleAdd(fileList: FileList) {
    mergeAndNotify(filesToDocked(fileList))
  }

  async function handleAddZip(zipFile: File) {
    const currentEpoch = zipEpoch.current
    const controller = new AbortController()
    zipAbortControllers.current.add(controller)
    activeZipExtractions.current += 1
    setZipLoading(true)
    setZipError(null)
    try {
      const extracted = await zipToDocked(zipFile, controller.signal)
      if (currentEpoch === zipEpoch.current) mergeAndNotify(extracted)
    } catch (err) {
      if (currentEpoch === zipEpoch.current && !controller.signal.aborted) {
        setZipError(messageFromError(err, 'errors.zipRead'))
      }
    } finally {
      zipAbortControllers.current.delete(controller)
      if (currentEpoch === zipEpoch.current) {
        activeZipExtractions.current -= 1
        setZipLoading(activeZipExtractions.current > 0)
      }
    }
  }

  function handleRemove(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  function handleToggleExclude(id: string) {
    setFiles((prev) => prev.map((f) => {
      if (f.id !== id) return f
      // Un fichier au-delà de la limite de l'API GitHub (100 Mo) ne peut pas être
      // ré-inclus : l'upload du blob échouerait quoi qu'il arrive.
      if (f.excluded && f.isTooLarge) return f
      return { ...f, excluded: !f.excluded }
    }))
  }

  function requestClear() {
    if (files.length === 0) return
    setClearConfirmOpen(true)
  }

  function confirmClear() {
    setFiles([])
    setOverwriteNotice(null)
    setClearConfirmOpen(false)
  }

  function cancelClear() {
    setClearConfirmOpen(false)
  }

  function dismissOverwriteNotice() {
    setOverwriteNotice(null)
  }

  function dismissZipError() {
    setZipError(null)
  }

  function resetDock() {
    zipEpoch.current += 1
    for (const controller of zipAbortControllers.current) {
      controller.abort()
    }
    zipAbortControllers.current.clear()
    activeZipExtractions.current = 0
    setFiles([])
    setOverwriteNotice(null)
    setZipLoading(false)
    setZipError(null)
    setClearConfirmOpen(false)
  }

  return {
    files,
    overwriteNotice,
    zipLoading,
    zipError,
    clearConfirmOpen,
    clearConfirmMessage: t('dock.clearConfirm', { count: formatNumber(files.length) }),
    handleAdd,
    handleAddZip,
    handleRemove,
    handleToggleExclude,
    requestClear,
    confirmClear,
    cancelClear,
    dismissOverwriteNotice,
    dismissZipError,
    resetDock,
  }
}
