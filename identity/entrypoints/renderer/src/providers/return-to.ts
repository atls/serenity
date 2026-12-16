export const resolveReturnTo = (
  requested: string | undefined,
  siteUrl: string,
  accountsUrl: string,
  cabinetUrl = process.env.SERENITY_CABINET_URL
): string => {
  if (!requested) return siteUrl

  try {
    const target = new URL(requested, accountsUrl)
    const siteOrigin = new URL(siteUrl).origin
    const accountsOrigin = new URL(accountsUrl).origin
    if (
      (target.protocol === 'https:' || target.protocol === 'http:') &&
      !target.username &&
      !target.password &&
      (target.origin === siteOrigin ||
        target.origin === accountsOrigin ||
        (cabinetUrl && target.origin === new URL(cabinetUrl).origin))
    ) {
      return target.href
    }
  } catch {
    return siteUrl
  }

  return siteUrl
}
