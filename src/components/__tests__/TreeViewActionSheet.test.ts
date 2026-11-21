import { createElement } from 'react'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ActionSheet } from '../ActionSheet'
import { TreeView } from '../TreeView'
import { I18nProvider, LOCALE_STORAGE_KEY } from '../../i18n/I18nProvider'
import { createDockedFile } from '../../services/fileTree'

function markup(locale: 'fr' | 'en', element: ReactNode) {
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => (key === LOCALE_STORAGE_KEY ? locale : null),
    setItem: () => {},
  })
  return renderToStaticMarkup(createElement(I18nProvider, null, element))
}

afterEach(() => vi.unstubAllGlobals())

function makeFile(name: string, content: string, webkitRelativePath?: string): File {
  const f = new File([content], name, { type: 'text/plain' })
  if (webkitRelativePath) {
    Object.defineProperty(f, 'webkitRelativePath', { value: webkitRelativePath })
  }
  return f
}

describe('ActionSheet localization', () => {
  const options = [{ label: 'Fichiers', sub: 'Choisir', onSelect: () => {} }]

  it('renders the cancel button in French', () => {
    const html = markup('fr', createElement(ActionSheet, { title: 'Titre', options, onClose: () => {} }))
    expect(html).toContain('Annuler')
  })

  it('renders the cancel button in English instead of a hardcoded French label', () => {
    const html = markup('en', createElement(ActionSheet, { title: 'Title', options, onClose: () => {} }))
    expect(html).toContain('Cancel')
    expect(html).not.toContain('Annuler')
  })
})

describe('TreeView localization', () => {
  it('translates the folder item count in French', () => {
    const files = [
      createDockedFile(makeFile('index.ts', 'x'), 'projet/src/index.ts'),
      createDockedFile(makeFile('readme.md', 'x'), 'projet/readme.md'),
    ]
    const html = markup('fr', createElement(TreeView, { files, onRemove: () => {} }))

    // Folder count uses the pluralized tree.folderCount key (2 items -> plural "other")
    expect(html).toContain('2 éléments')
    // No raw i18n key should leak into the markup
    expect(html).not.toContain('tree.folderCount')
  })

  it('translates the folder item count in English', () => {
    const files = [
      createDockedFile(makeFile('index.ts', 'x'), 'projet/src/index.ts'),
      createDockedFile(makeFile('readme.md', 'x'), 'projet/readme.md'),
    ]
    const html = markup('en', createElement(TreeView, { files, onRemove: () => {} }))

    expect(html).toContain('2 items')
    expect(html).not.toContain('2 éléments')
    expect(html).not.toContain('tree.folderCount')
  })

  it('uses the singular folder count for a single file', () => {
    const files = [createDockedFile(makeFile('only.txt', 'x'), 'dossier/only.txt')]
    const fr = markup('fr', createElement(TreeView, { files, onRemove: () => {} }))
    const en = markup('en', createElement(TreeView, { files, onRemove: () => {} }))

    expect(fr).toContain('1 élément')
    expect(en).toContain('1 item')
  })

  it('translates the exclusion reason instead of showing the raw key', () => {
    const files = [createDockedFile(makeFile('.env', 'secret'), 'app/.env')]
    const fr = markup('fr', createElement(TreeView, { files, onRemove: () => {} }))
    const en = markup('en', createElement(TreeView, { files, onRemove: () => {} }))

    // The raw i18n key must never appear; the localized reason must be shown.
    expect(fr).not.toContain('file.exclude.env')
    expect(en).not.toContain('file.exclude.env')
    expect(fr).toContain('fichier de secrets (.env*)')
    expect(en).toContain('secrets file (.env*)')
  })

  it('translates the remove button aria-label', () => {
    const files = [createDockedFile(makeFile('a.txt', 'x'), 'a.txt')]
    const fr = markup('fr', createElement(TreeView, { files, onRemove: () => {} }))
    const en = markup('en', createElement(TreeView, { files, onRemove: () => {} }))

    expect(fr).toContain('aria-label="Supprimer"')
    expect(en).toContain('aria-label="Remove"')
  })

  it('renders file sizes with the locale-appropriate unit', () => {
    const files = [createDockedFile(makeFile('gros.bin', 'x'), 'gros.bin')]
    // 1 byte file -> "1 o" in French, "1 B" in English
    const fr = markup('fr', createElement(TreeView, { files, onRemove: () => {} }))
    const en = markup('en', createElement(TreeView, { files, onRemove: () => {} }))

    expect(fr).toContain('1 o')
    expect(en).toContain('1 B')
  })
})