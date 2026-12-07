import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { DockedFile } from '../../types'
import { I18nProvider } from '../../i18n/I18nProvider'
import { zipToDocked } from '../../services/zip'
import { useDock } from '../useDock'

vi.mock('../../services/zip', () => ({ zipToDocked: vi.fn() }))

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

function mount() {
  const state: { current: ReturnType<typeof useDock> | null } = { current: null }
  let renderer: ReturnType<typeof create>
  function HookProbe() {
    state.current = useDock()
    return null
  }
  act(() => {
    renderer = create(createElement(I18nProvider, null, createElement(HookProbe)))
  })
  return { get current() { return state.current! }, renderer: renderer! }
}

const zip = new File(['zip'], 'archive.zip')

describe('useDock ZIP extraction state', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('keeps the loading indicator active until every concurrent import finishes', async () => {
    const first = deferred<DockedFile[]>()
    const second = deferred<DockedFile[]>()
    vi.mocked(zipToDocked)
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise)
    const mounted = mount()
    let firstImport!: Promise<void>
    let secondImport!: Promise<void>

    await act(async () => {
      firstImport = mounted.current.handleAddZip(zip)
      secondImport = mounted.current.handleAddZip(zip)
    })
    expect(mounted.current.zipLoading).toBe(true)

    await act(async () => {
      first.resolve([])
      await firstImport
    })
    expect(mounted.current.zipLoading).toBe(true)

    await act(async () => {
      second.resolve([])
      await secondImport
    })
    expect(mounted.current.zipLoading).toBe(false)
    mounted.renderer.unmount()
  })

  it('ignores extraction results started before a dock reset', async () => {
    const pending = deferred<DockedFile[]>()
    vi.mocked(zipToDocked).mockReturnValueOnce(pending.promise)
    const mounted = mount()
    let importTask!: Promise<void>
    const extracted: DockedFile = {
      id: 'stale',
      relativePath: 'stale.txt',
      file: new File(['stale'], 'stale.txt'),
      size: 5,
      excluded: false,
    }

    await act(async () => {
      importTask = mounted.current.handleAddZip(zip)
    })
    act(() => mounted.current.resetDock())
    expect(vi.mocked(zipToDocked).mock.calls[0][1]?.aborted).toBe(true)
    await act(async () => {
      pending.resolve([extracted])
      await importTask
    })

    expect(mounted.current.files).toEqual([])
    expect(mounted.current.zipLoading).toBe(false)
    mounted.renderer.unmount()
  })
})
