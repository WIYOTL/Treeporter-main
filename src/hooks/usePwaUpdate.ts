import { useEffect, useRef, useState } from 'react'
import { registerSW } from 'virtual:pwa-register'

// Enregistre le service worker manuellement (registerType: 'prompt' dans vite.config.ts).
// L'application décide quand appliquer une mise à jour pour préserver les fichiers préparés.
export function usePwaUpdate() {
  const [updateReady, setUpdateReady] = useState(false)
  const updateFnRef = useRef<((reloadPage?: boolean) => Promise<void>) | null>(null)

  useEffect(() => {
    const updateSW = registerSW({
      onNeedRefresh() {
        setUpdateReady(true)
      },
    })
    updateFnRef.current = updateSW
  }, [])

  function applyUpdateNow() {
    if (updateFnRef.current) {
      updateFnRef.current(true)
      setUpdateReady(false)
    }
  }

  return { updateReady, applyUpdateNow }
}
