import { Unzip, UnzipInflate, UnzipPassThrough } from 'fflate'

export const MAX_ZIP_ARCHIVE_SIZE_BYTES = 250 * 1024 * 1024
export const MAX_ZIP_UNCOMPRESSED_SIZE_BYTES = 128 * 1024 * 1024
export const MAX_ZIP_ENTRIES = 10_000
const ZIP_INPUT_CHUNK_SIZE = 64 * 1024

export interface ExtractedZipEntry {
  path: string
  file: File
}

export type ZipWorkerResponse =
  | { type: 'success'; entries: ExtractedZipEntry[] }
  | { type: 'failure'; reason: ZipExtractionError['reason'] }

export class ZipExtractionError extends Error {
  constructor(readonly reason: 'unreadable' | 'limit') {
    super(reason)
    this.name = 'ZipExtractionError'
  }
}

export async function extractZip(
  zipFile: File,
  signal?: AbortSignal
): Promise<ExtractedZipEntry[]> {
  const unreadableArchive = () => new ZipExtractionError('unreadable')
  const limitExceeded = () => new ZipExtractionError('limit')

  if (zipFile.size < 22) throw unreadableArchive()
  if (zipFile.size > MAX_ZIP_ARCHIVE_SIZE_BYTES) throw limitExceeded()

  const files: ExtractedZipEntry[] = []
  let entryCount = 0
  let uncompressedSize = 0
  let failure: ZipExtractionError | null = null

  const unzip = new Unzip((entry) => {
    if (failure) {
      entry.terminate()
      return
    }

    entryCount += 1
    if (entryCount > MAX_ZIP_ENTRIES) {
      failure = limitExceeded()
      entry.terminate()
      return
    }

    if (
      entry.originalSize !== undefined &&
      entry.originalSize > MAX_ZIP_UNCOMPRESSED_SIZE_BYTES - uncompressedSize
    ) {
      failure = limitExceeded()
      entry.terminate()
      return
    }

    const data: Blob[] = []

    entry.ondata = (error, chunk, final) => {
      if (error) {
        failure = unreadableArchive()
        entry.terminate()
        return
      }

      if (chunk.byteLength > MAX_ZIP_UNCOMPRESSED_SIZE_BYTES - uncompressedSize) {
        failure = limitExceeded()
        entry.terminate()
        return
      }

      uncompressedSize += chunk.byteLength
      if (!entry.name.endsWith('/') && chunk.byteLength > 0) {
        const bytes = new ArrayBuffer(chunk.byteLength)
        new Uint8Array(bytes).set(chunk)
        data.push(new Blob([bytes]))
      }

      if (final && !entry.name.endsWith('/')) {
        try {
          files.push({
            file: new File(data, entry.name.split('/').pop() || entry.name),
            path: entry.name,
          })
          data.length = 0
        } catch {
          failure = unreadableArchive()
        }
      }
    }

    try {
      entry.start()
    } catch {
      failure = unreadableArchive()
    }
  })

  unzip.register(UnzipPassThrough)
  unzip.register(UnzipInflate)

  try {
    for (let offset = 0; offset < zipFile.size; offset += ZIP_INPUT_CHUNK_SIZE) {
      if (signal?.aborted) throw signal.reason
      const end = Math.min(offset + ZIP_INPUT_CHUNK_SIZE, zipFile.size)
      const chunk = new Uint8Array(await zipFile.slice(offset, end).arrayBuffer())
      if (signal?.aborted) throw signal.reason
      unzip.push(chunk, end === zipFile.size)
      if (failure) throw failure
    }
  } catch (error) {
    if (signal?.aborted) throw error
    if (error instanceof ZipExtractionError) throw error
    throw unreadableArchive()
  }

  if (failure) throw failure
  return files
}
