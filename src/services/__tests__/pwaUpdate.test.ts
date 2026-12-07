import { describe, expect, it } from 'vitest'
import { canSafelyApplyPwaUpdate } from '../pwaUpdate'

describe('canSafelyApplyPwaUpdate', () => {
  it('allows updates on the connection screen and an empty transfer area', () => {
    expect(canSafelyApplyPwaUpdate({
      screen: 'connect',
      hasFiles: false,
      transferSucceeded: false,
      isBusy: false,
    })).toBe(true)
    expect(canSafelyApplyPwaUpdate({
      screen: 'dock',
      hasFiles: false,
      transferSucceeded: false,
      isBusy: false,
    })).toBe(true)
  })

  it('waits while files are staged or the current screen has unsaved work', () => {
    expect(canSafelyApplyPwaUpdate({
      screen: 'dock',
      hasFiles: true,
      transferSucceeded: false,
      isBusy: false,
    })).toBe(false)
    expect(canSafelyApplyPwaUpdate({
      screen: 'preview',
      hasFiles: false,
      transferSucceeded: false,
      isBusy: false,
    })).toBe(false)
  })

  it('allows a completed transfer but defers while another operation is busy', () => {
    expect(canSafelyApplyPwaUpdate({
      screen: 'result',
      hasFiles: true,
      transferSucceeded: true,
      isBusy: false,
    })).toBe(true)
    expect(canSafelyApplyPwaUpdate({
      screen: 'result',
      hasFiles: true,
      transferSucceeded: true,
      isBusy: true,
    })).toBe(false)
  })
})
