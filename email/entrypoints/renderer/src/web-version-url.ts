export function resolveWebVersionUrl(
  sendingId: string,
  baseUrl = process.env.WEB_VERSION_URL
): string | undefined {
  if (!baseUrl || !/^[\w-]+$/.test(sendingId)) return undefined

  try {
    const url = new URL(baseUrl)
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash)
      return undefined

    url.pathname = `${url.pathname.replace(/\/$/, '')}/${sendingId}`
    return url.href
  } catch {
    return undefined
  }
}
