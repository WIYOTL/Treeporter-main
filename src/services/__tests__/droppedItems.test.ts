import { describe, expect, it } from 'vitest'
import type { FileSystemEntryLike } from '../droppedItems'
import { collectDroppedItems, getDroppedEntries } from '../droppedItems'

// Faux FileSystemEntry : mêmes callbacks que l'API navigateur, sans DOM.
function makeFileEntry(name: string, content: string): FileSystemEntryLike {
  return {
    isFile: true,
    isDirectory: false,
    name,
    file: (success) => success(new File([content], name)),
  }
}

function makeDirectoryEntry(
  name: string,
  children: FileSystemEntryLike[]
): FileSystemEntryLike {
  let readCount = 0
  return {
    isFile: false,
    isDirectory: true,
    name,
    createReader: () => ({
      // readEntries retourne au maximum 100 entrées par appel : on simule ce
      // découpage par lots de 2 pour vérifier la boucle jusqu'au lot vide.
      readEntries: (success) => {
        const start = readCount * 2
        const batch = children.slice(start, start + 2)
        readCount += 1
        success(batch)
      },
    }),
  }
}

describe('collectDroppedItems (V2.1.4 : glisser-déposer de dossiers)', () => {
  it('récupère les fichiers déposés à plat', async () => {
    const items = await collectDroppedItems([
      makeFileEntry('a.txt', 'a'),
      makeFileEntry('b.txt', 'b'),
    ])
    expect(items.map((i) => i.relativePath)).toEqual(['a.txt', 'b.txt'])
    expect(items[0].file.size).toBe(1)
  })

  it('parcourt récursivement un dossier déposé et reconstruit les chemins', async () => {
    const folder = makeDirectoryEntry('projet', [
      makeFileEntry('README.md', 'r'),
      makeDirectoryEntry('src', [
        makeFileEntry('index.ts', 'i'),
        makeFileEntry('app.tsx', 'a'),
      ]),
    ])
    const items = await collectDroppedItems([folder])
    expect(items.map((i) => i.relativePath).sort()).toEqual([
      'projet/README.md',
      'projet/src/app.tsx',
      'projet/src/index.ts',
    ])
  })

  it('épuise un dossier livré en plusieurs lots par readEntries (> 2 entrées ici)', async () => {
    const children = Array.from({ length: 5 }, (_, i) => makeFileEntry(`f${i}.txt`, 'x'))
    const items = await collectDroppedItems([makeDirectoryEntry('docs', children)])
    expect(items).toHaveLength(5)
    expect(items.map((i) => i.relativePath)).toEqual([
      'docs/f0.txt',
      'docs/f1.txt',
      'docs/f2.txt',
      'docs/f3.txt',
      'docs/f4.txt',
    ])
  })

  it('ignore les entrées dont le fichier est illisible', async () => {
    const broken: FileSystemEntryLike = {
      isFile: true,
      isDirectory: false,
      name: 'perdu.txt',
      // pas de callback file() : l'entrée est ignorée, sans faire échouer le lot
    }
    const items = await collectDroppedItems([broken, makeFileEntry('ok.txt', 'o')])
    expect(items.map((i) => i.relativePath)).toEqual(['ok.txt'])
  })

  it('retourne une liste vide sans entrée', async () => {
    expect(await collectDroppedItems([])).toEqual([])
  })
})

describe('getDroppedEntries (extraction synchrone des entrées)', () => {
  it('extrait les entrées des items de type file avec webkitGetAsEntry', () => {
    const entry = makeFileEntry('a.txt', 'a')
    const dataTransfer = {
      items: [
        { kind: 'file', webkitGetAsEntry: () => entry },
        { kind: 'string', webkitGetAsEntry: () => null },
      ],
    } as unknown as DataTransfer

    const entries = getDroppedEntries(dataTransfer)
    expect(entries).toHaveLength(1)
    expect(entries[0].name).toBe('a.txt')
  })

  it('ne retient que les entrées non nulles', () => {
    const dataTransfer = {
      items: [
        { kind: 'file', webkitGetAsEntry: () => null },
        { kind: 'file' }, // navigateur sans webkitGetAsEntry
      ],
    } as unknown as DataTransfer

    expect(getDroppedEntries(dataTransfer)).toEqual([])
  })
})
