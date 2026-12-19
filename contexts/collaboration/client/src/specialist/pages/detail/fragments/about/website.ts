export function website(value?: string | null) {
  const url = URL.parse(value ?? '')
  if (!url || url.username || url.password) return null
  return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
}
