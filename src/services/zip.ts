import type { DockedFile } from '../types'
import { createDockedFile, InvalidPathError } from './fileTree'
import { MessageError } from '../i18n/message'
import {
  extractZip,
  MAX_ZIP_ARCHIVE_SIZE_BYTES,
  MAX_ZIP_ENTRIES,
  MAX_ZIP_UNCOMPRESSED_SIZE_BYTES,
  ZipExtractionError,
} from './zipExtraction'
import type { ExtractedZipEntry, ZipWorkerResponse } from './zipExtraction'

export {
  MAX_ZIP_ARCHIVE_SIZE_BYTES,
  MAX_ZIP_ENTRIES,
  MAX_ZIP_UNCOMPRESSED_SIZE_BYTES,
}

function extractInWorker(
  zipFile: File,
  signal?: AbortSignal
): Promise<ExtractedZipEntry[]> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./zip.worker.ts', import.meta.url), {
      type: 'module',
    })
    let settled = false

    const cleanup = () => {
      signal?.removeEventListener('abort', onAbort)
      worker.terminate()
    }

    const fail = (error: Error) => {
      if (settled) return
      settled = true
      cleanup()
      reject(error)
    }

    const onAbort = () => {
      fail(signal?.reason instanceof Error
        ? signal.reason
        : new DOMException('ZIP extraction cancelled', 'AbortError'))
    }

    worker.addEventListener('message', (event: MessageEvent<ZipWorkerResponse>) => {
      const response = event.data
      if (response.type === 'success') {
        if (settled) return
        settled = true
        cleanup()
        resolve(response.entries)
      } else {
        fail(new ZipExtractionError(response.reason))
      }
    })
    worker.addEventListener('error', () => {
      fail(new ZipExtractionError('unreadable'))
    })

    if (signal?.aborted) {
      onAbort()
      return
    }
    signal?.addEventListener('abort', onAbort, { once: true })

    try {
      worker.postMessage(zipFile)
    } catch {
      fail(new ZipExtractionError('unreadable'))
    }
  })
}

export async function zipToDocked(
  zipFile: File,
  signal?: AbortSignal
): Promise<DockedFile[]> {
  const unreadableArchive = () => new MessageError({
    key: 'dock.zipUnreadable',
    values: { filename: zipFile.name },
  })
  const limitExceeded = () => new MessageError({ key: 'dock.zipLimitExceeded' })

  if (zipFile.size < 22) {
    throw unreadableArchive()
  }
  if (zipFile.size > MAX_ZIP_ARCHIVE_SIZE_BYTES) {
    throw limitExceeded()
  }

  let entries: ExtractedZipEntry[]
  try {
    entries = typeof Worker === 'undefined'
      ? await extractZip(zipFile, signal)
      : await extractInWorker(zipFile, signal)
  } catch (error) {
    if (signal?.aborted) throw error
    if (error instanceof ZipExtractionError && error.reason === 'limit') {
      throw limitExceeded()
    }
    if (error instanceof MessageError) throw error
    throw unreadableArchive()
  }

  if (entries.length === 0) {
    throw new MessageError({ key: 'dock.zipEmpty', values: { filename: zipFile.name } })
  }

  try {
    return entries.map(({ file, path }) => createDockedFile(file, path))
  } catch (error) {
    if (error instanceof InvalidPathError) {
      throw new MessageError({
        key: 'errors.invalidArchivePath',
        values: { path: error.path },
        related: { key: error.reason },
      })
    }
    throw unreadableArchive()
  }
}
