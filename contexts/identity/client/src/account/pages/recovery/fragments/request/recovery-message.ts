export function recoveryMessage(notices: ReadonlyArray<{ id: number; type: string }>) {
  if (notices.some(({ id }) => id === 4060004 || id === 4060005)) return 'invalid'
  if (notices.some(({ type }) => type === 'error')) return 'error'
  if (notices.some(({ type }) => type === 'info')) return 'sent'
  return null
}
