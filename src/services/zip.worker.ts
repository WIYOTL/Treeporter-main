import { extractZip, ZipExtractionError } from './zipExtraction'
import type { ZipWorkerResponse } from './zipExtraction'

self.addEventListener('message', (event: MessageEvent<File>) => {
  void extractZip(event.data).then(
    (entries) => {
      const response: ZipWorkerResponse = { type: 'success', entries }
      self.postMessage(response)
    },
    (error: unknown) => {
      const reason = error instanceof ZipExtractionError ? error.reason : 'unreadable'
      const response: ZipWorkerResponse = { type: 'failure', reason }
      self.postMessage(response)
    }
  )
})
