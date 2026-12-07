import { useRef, useState } from 'react'
import type { RefObject } from 'react'
import type { DockedFile, Destination, ConflictResolution } from '../types'
import type { GitProvider } from '../services/gitProvider'
import { joinTargetPath } from '../services/fileTree'
import { messageFromError } from '../i18n/message'
import type { MessageDescriptor } from '../i18n/message'

// Détection de conflits (fichiers déjà présents dans le dépôt/branche cible) et résolutions
// choisies par l'utilisateur (Remplacer/Ignorer/Renommer). Extrait de App.tsx (V2.0.0) sans
// changer le comportement.
export function useConflicts(providerRef: RefObject<GitProvider | null>) {
  const requestId = useRef(0)
  const destinationKey = useRef<string | null>(null)
  const [existingPaths, setExistingPaths] = useState<Set<string> | null>(null)
  const [conflictLoading, setConflictLoading] = useState(false)
  const [conflictCheckError, setConflictCheckError] = useState<MessageDescriptor | null>(null)
  const [conflictChoices, setConflictChoices] = useState<Map<string, ConflictResolution>>(new Map())

  async function checkConflicts(destination: Destination, files: DockedFile[]) {
    if (!providerRef.current || !destination.repo || !destination.branch) return
    const key = [
      destination.repo.fullName,
      destination.branch.name,
      destination.branch.isNew,
      destination.targetPath.trim(),
    ].join('\0')
    const sameDestination = destinationKey.current === key
    destinationKey.current = key
    const currentRequestId = ++requestId.current
    if (!sameDestination) {
      setExistingPaths(null)
      setConflictChoices(new Map())
    }
    setConflictLoading(true)
    setConflictCheckError(null)
    try {
      const paths = await providerRef.current.listExistingPaths(destination.repo, destination.branch)
      if (currentRequestId !== requestId.current) return
      setExistingPaths(paths)
      setConflictChoices((prev) => {
        const next = new Map<string, ConflictResolution>()
        for (const f of files) {
          if (f.excluded) continue
          const path = joinTargetPath(destination.targetPath, f.relativePath)
          if (paths.has(path)) {
            next.set(f.id, (sameDestination ? prev.get(f.id) : undefined) ?? 'replace')
          }
        }
        return next
      })
    } catch (err) {
      if (currentRequestId === requestId.current) {
        setExistingPaths(null)
        const detail = messageFromError(err, 'errors.conflictCheck')
        setConflictCheckError({ key: 'errors.conflictCheck', related: detail })
      }
    } finally {
      if (currentRequestId === requestId.current) setConflictLoading(false)
    }
  }

  function setConflictChoice(fileId: string, resolution: ConflictResolution) {
    setConflictChoices((prev) => new Map(prev).set(fileId, resolution))
  }

  function applyBulkConflictChoice(resolution: ConflictResolution) {
    setConflictChoices((prev) => {
      const next = new Map(prev)
      for (const id of next.keys()) next.set(id, resolution)
      return next
    })
  }

  function resetConflicts() {
    requestId.current += 1
    destinationKey.current = null
    setExistingPaths(null)
    setConflictLoading(false)
    setConflictCheckError(null)
    setConflictChoices(new Map())
  }

  return {
    existingPaths,
    conflictLoading,
    conflictCheckError,
    conflictChoices,
    checkConflicts,
    setConflictChoice,
    applyBulkConflictChoice,
    resetConflicts,
  }
}
