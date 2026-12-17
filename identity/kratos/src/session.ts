export const resolveSessionUser = async (cookie?: string): Promise<string | null> => {
  if (!cookie || !process.env.KRATOS_PUBLIC_URL) return null

  try {
    const url = new URL('/sessions/whoami', process.env.KRATOS_PUBLIC_URL)
    const response = await fetch(url, {
      headers: { accept: 'application/json', cookie },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    })
    if (!response.ok) return null

    const session: unknown = await response.json()
    if (
      !session ||
      typeof session !== 'object' ||
      !('active' in session) ||
      session.active !== true ||
      !('identity' in session)
    )
      return null

    const { identity } = session
    if (!identity || typeof identity !== 'object' || !('id' in identity)) return null
    return typeof identity.id === 'string' && identity.id.trim() ? identity.id : null
  } catch {
    return null
  }
}
