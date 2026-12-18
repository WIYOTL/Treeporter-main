import { useEffect, useRef, useState } from 'react'
import type { DockedFile } from '../types'
import { createDockedFile, filesToDocked, mergeDocked } from '../services/fileTree'
import type { DroppedItem } from '../services/droppedItems'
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
  // Miroir de `files` : permet de calculer une fusion complète (et la liste des
  // chemins écrasés) en dehors de l'updater de setFiles, sans effet de bord
  // pendant le rendu.
  const filesRef = useRef<DockedFile[]>([])
  const [files, setFiles] = useState<DockedFile[]>([])
  const [overwriteNotice, setOverwriteNotice] = useState<string[] | null>(null)
  const [zipLoading, setZipLoading] = useState(false)
  const [zipError, setZipError] = useState<MessageDescriptor | null>(null)
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false)

  function updateFiles(next: DockedFile[]) {
    filesRef.current = next
    setFiles(next)
  }

  useEffect(() => () => {
    zipEpoch.current += 1
    for (const controller of zipAbortControllers.current) {
      controller.abort()
    }
    zipAbortControllers.current.clear()
  }, [])

  function mergeAndNotify(added: DockedFile[]) {
    const { files: merged, overwritten } = mergeDocked(filesRef.current, added)
    updateFiles(merged)
    setOverwriteNotice(overwritten.length > 0 ? overwritten : null)
  }

  function handleAdd(fileList: FileList) {
    mergeAndNotify(filesToDocked(fileList))
  }

  /** Ajout de fichiers issus d'un glisser-déposer de dossiers (chemins reconstruits
   *  par traversée des entrées, webkitRelativePath n'existe pas dans ce cas). */
  function handleAddDropped(dropped: DroppedItem[]) {
    const docked: DockedFile[] = []
    let invalidPath: string | null = null
    for (const { file, relativePath } of dropped) {
      try {
        docked.push(createDockedFile(file, relativePath))
      } catch (error) {
        // Pratiquement impossible via une vraie arborescence système, mais on ne
        // casse jamais l'ajout des autres fichiers pour un chemin invalide isolé.
        if (!invalidPath && error instanceof Error && 'path' in error) {
          invalidPath = String((error as { path: unknown }).path)
        }
      }
    }
    if (docked.length > 0) {
      mergeAndNotify(docked)
    }
    if (invalidPath) {
      setZipError({ key: 'dock.invalidPath', values: { path: invalidPath } })
    }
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
    updateFiles(filesRef.current.filter((f) => f.id !== id))
  }

  function handleToggleExclude(id: string) {
    updateFiles(filesRef.current.map((f) => {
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
    updateFiles([])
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
    updateFiles([])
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
    handleAddDropped,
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
