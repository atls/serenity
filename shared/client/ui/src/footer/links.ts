export function footerLinks(env: Readonly<Record<string, string | undefined>>) {
  return {
    rules: env.SERENITY_RULES_URL,
    offer: env.SERENITY_OFFER_URL,
    privacy: env.SERENITY_PRIVACY_URL,
    consent: env.SERENITY_CONSENT_URL,
    vk: env.SERENITY_VK_URL,
    max: env.SERENITY_MAX_URL,
    telegram: env.SERENITY_TELEGRAM_URL,
    threads: env.SERENITY_THREADS_URL,
    version: env.SERENITY_VERSION,
    creator: env.SERENITY_CREATOR_URL ?? 'https://atls.team',
  }
}
