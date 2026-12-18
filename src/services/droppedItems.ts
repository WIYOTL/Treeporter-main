// Glisser-déposer de dossiers : `dataTransfer.files` expose un dossier déposé
// comme un pseudo-Fichier de 0 octet (comportement Chrome/Chromium) — l'ajouter
// tel quel créerait un fichier vide sur GitHub. On utilise l'API
// `webkitGetAsEntry()` pour parcourir récursivement les dossiers déposés et
// récupérer les vrais fichiers avec leur chemin relatif.
//
// Les objets `dataTransfer` ne sont plus accessibles après le gestionnaire
// d'événement : `getDroppedEntries()` doit être appelé de manière synchrone dans
// le handler, seule la traversée (lente) est asynchrone.

export interface DroppedItem {
  file: File
  relativePath: string
}

/** Sous-ensemble de l'API FileSystemEntry réellement utilisée (non standard, non typée partout). */
export interface FileSystemEntryLike {
  readonly isFile: boolean
  readonly isDirectory: boolean
  readonly name: string
  file?: (
    successCallback: (file: File) => void,
    errorCallback?: (error: unknown) => void
  ) => void
  createReader?: () => {
    readEntries: (
      successCallback: (entries: FileSystemEntryLike[]) => void,
      errorCallback?: (error: unknown) => void
    ) => void
  }
}

const MAX_DIRECTORY_DEPTH = 20

export function getDroppedEntries(dataTransfer: DataTransfer): FileSystemEntryLike[] {
  const entries: FileSystemEntryLike[] = []
  for (const item of Array.from(dataTransfer.items ?? [])) {
    if (item.kind !== 'file') continue
    const entry = (item as DataTransferItem & {
      webkitGetAsEntry?: () => FileSystemEntryLike | null
    }).webkitGetAsEntry?.()
    if (entry) entries.push(entry)
  }
  return entries
}

function entryFile(entry: FileSystemEntryLike): Promise<File | null> {
  return new Promise((resolve) => {
    if (!entry.file) {
      resolve(null)
      return
    }
    entry.file(
      (file) => resolve(file),
      () => resolve(null)
    )
  })
}

function readEntriesBatch(reader: {
  readEntries: (
    successCallback: (entries: FileSystemEntryLike[]) => void,
    errorCallback?: (error: unknown) => void
  ) => void
}): Promise<FileSystemEntryLike[]> {
  return new Promise((resolve) => {
    reader.readEntries(
      (batch) => resolve(batch),
      () => resolve([])
    )
  })
}

// readEntries ne retourne au maximum que 100 entrées par appel : il faut boucler
// jusqu'à un lot vide pour épuiser un dossier, sinon les dossiers de plus de
// 100 fichiers seraient tronqués silencieusement.
async function collectFromEntry(
  entry: FileSystemEntryLike,
  parentPath: string,
  out: DroppedItem[],
  depth: number
): Promise<void> {
  const path = parentPath ? `${parentPath}/${entry.name}` : entry.name

  if (entry.isFile) {
    const file = await entryFile(entry)
    if (file) out.push({ file, relativePath: path })
    return
  }

  if (!entry.isDirectory || !entry.createReader || depth >= MAX_DIRECTORY_DEPTH) return

  const reader = entry.createReader()
  for (;;) {
    const batch = await readEntriesBatch(reader)
    if (batch.length === 0) break
    for (const child of batch) {
      await collectFromEntry(child, path, out, depth + 1)
    }
  }
}

export async function collectDroppedItems(
  entries: FileSystemEntryLike[]
): Promise<DroppedItem[]> {
  const items: DroppedItem[] = []
  for (const entry of entries) {
    await collectFromEntry(entry, '', items, 0)
  }
  return items
}
