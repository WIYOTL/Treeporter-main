import { useRef, useState } from 'react'
import type { RefObject } from 'react'
import type { DockedFile, Destination, UploadStep, UploadItem, SendResult, ConflictResolution } from '../types'
import type { GitProvider } from '../services/gitProvider'
import { GitDockError } from '../services/gitProvider'
import { resolveSendPaths } from '../services/fileTree'
import { messageFromError } from '../i18n/message'
import type { MessageDescriptor } from '../i18n/message'

// Envoi vers GitHub : progression, erreurs, retry ciblé, résultat final. Extrait de App.tsx
// (V2.0.0) sans changer le comportement.
export function useTransfer(providerRef: RefObject<GitProvider | null>) {
  const runningRef = useRef(false)
  const [steps, setSteps] = useState<UploadStep[]>([])
  const [items, setItems] = useState<UploadItem[]>([])
  const [incomplete, setIncomplete] = useState(false)
  const [fatalError, setFatalError] = useState<MessageDescriptor | null>(null)
  const [result, setResult] = useState<SendResult | null>(null)
  const [currentBatch, setCurrentBatch] = useState(1)
  const [totalBatches, setTotalBatches] = useState(1)

  async function runCommit(
    destination: Destination,
    files: DockedFile[],
    conflictChoices: Map<string, ConflictResolution>,
    existingPaths: Set<string> | null,
    onlyItemIds?: string[]
  ): Promise<SendResult | null> {
    if (runningRef.current) return null
    if (!providerRef.current || !destination.repo || !destination.branch) return null
    runningRef.current = true
    setFatalError(null)
    setIncomplete(false)

    // Applique les résolutions de conflits choisies par l'utilisateur : les fichiers "Ignorer"
    // sont retirés de l'envoi, les fichiers "Renommer" reçoivent un chemin alternatif libre.
    // resolveSendPaths résout les renommages contre les chemins distants ET les chemins
    // finaux des autres fichiers : deux fichiers ne peuvent plus viser le même chemin
    // (sinon GitHub rejetterait l'arbre en 422 après l'upload des blobs).
    const finalPaths = resolveSendPaths(files, destination.targetPath, conflictChoices, existingPaths)
    const filesForSend: DockedFile[] = []
    for (const f of files) {
      if (conflictChoices.get(f.id) === 'ignore') continue
      const finalPath = finalPaths.get(f.id)
      filesForSend.push(finalPath !== undefined ? { ...f, renamedPath: finalPath } : f)
    }

    try {
      // En mode fractionné, chaque batch réémet sa propre liste d'items : on les
      // accumule par id pour que la progression et le pourcentage restent globaux
      // (les fichiers des batches précédents restent affichés comme « done »).
      const accumulatedItems = new Map<string, UploadItem>()
      const res = await providerRef.current.commit(
        {
          repo: destination.repo,
          branch: destination.branch,
          targetPath: destination.targetPath,
          commitMessage: destination.commitMessage,
          files: filesForSend,
        },
        {
          onSteps: setSteps,
          onItems: (incoming: UploadItem[]) => {
            for (const item of incoming) accumulatedItems.set(item.id, item)
            setItems(Array.from(accumulatedItems.values()))
          },
          onBatchProgress: (current: number, total: number) => {
            setCurrentBatch(current)
            setTotalBatches(total)
          }
        },
        onlyItemIds
      )
      setResult(res)
      return res
    } catch (err) {
      if (err instanceof GitDockError && err.message === 'INCOMPLETE') {
        setIncomplete(true)
      } else {
        setFatalError(messageFromError(err, 'errors.transfer'))
      }
      return null
    } finally {
      runningRef.current = false
    }
  }

  function handleRetry(
    destination: Destination,
    files: DockedFile[],
    conflictChoices: Map<string, ConflictResolution>,
    existingPaths: Set<string> | null
  ): Promise<SendResult | null> {
    // Aucun commit n'est créé tant que tous les blobs de l'envoi ne sont pas prêts.
    // Reprendre tous les fichiers garantit un arbre complet ; le blobCache évite de
    // téléverser à nouveau ceux qui ont déjà réussi.
    return runCommit(destination, files, conflictChoices, existingPaths)
  }

  function resetTransfer() {
    setSteps([])
    setItems([])
    setIncomplete(false)
    setFatalError(null)
    setResult(null)
  }

  return {
    steps,
    items,
    currentBatch,
    totalBatches,
    incomplete,
    fatalError,
    result,
    runCommit,
    handleRetry,
    resetTransfer,
  }
}
