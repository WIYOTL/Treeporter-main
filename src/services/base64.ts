/** Limite GitHub pour un blob envoyé par l'API REST. */
const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024 // 100 Mo (limite GitHub API)
const INPUT_CHUNK_SIZE = 768 * 1024
const BINARY_CHUNK_SIZE = 0x6000

function assertFileSize(file: File): void {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(`File too large: ${file.size} bytes exceeds GitHub API limit of ${MAX_FILE_SIZE_BYTES} bytes`)
  }
}

async function encodeChunk(file: File, offset: number, end: number): Promise<string> {
  const bytes = new Uint8Array(await file.slice(offset, end).arrayBuffer())
  let binary = ''
  for (let index = 0; index < bytes.length; index += BINARY_CHUNK_SIZE) {
    binary += String.fromCharCode(...bytes.subarray(index, index + BINARY_CHUNK_SIZE))
  }
  return btoa(binary)
}

async function fileToBase64Parts(file: File): Promise<string[]> {
  assertFileSize(file)
  const parts: string[] = []
  for (let offset = 0; offset < file.size; offset += INPUT_CHUNK_SIZE) {
    const end = Math.min(offset + INPUT_CHUNK_SIZE, file.size)
    parts.push(await encodeChunk(file, offset, end))
  }
  return parts
}

export async function fileToBase64(file: File): Promise<string> {
  return (await fileToBase64Parts(file)).join('')
}

export async function fileToBase64JsonBlob(file: File): Promise<Blob> {
  assertFileSize(file)
  const parts: BlobPart[] = ['{"content":"']
  for (let offset = 0; offset < file.size; offset += INPUT_CHUNK_SIZE) {
    const end = Math.min(offset + INPUT_CHUNK_SIZE, file.size)
    parts.push(new Blob([await encodeChunk(file, offset, end)]))
  }
  parts.push('","encoding":"base64"}')
  return new Blob(parts, {
    type: 'application/json',
  })
}

/** Retourne la taille maximale autorisée pour un fichier (100 Mo pour GitHub API) */
export function getMaxFileSize(): number {
  return MAX_FILE_SIZE_BYTES
}
