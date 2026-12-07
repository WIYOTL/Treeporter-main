import type { ScreenId } from '../types'

interface UpdateSafetyState {
  screen: ScreenId
  hasFiles: boolean
  transferSucceeded: boolean
  isBusy: boolean
}

export function canSafelyApplyPwaUpdate({
  screen,
  hasFiles,
  transferSucceeded,
  isBusy,
}: UpdateSafetyState): boolean {
  if (isBusy) return false
  if (screen === 'connect') return true
  if (screen === 'dock') return !hasFiles
  return screen === 'result' && transferSucceeded
}
