import type { OryClientConfiguration } from '@ory/elements-react'

export function accountConfig(
  origin: string,
  site: string,
  name: string,
  locale: string
): OryClientConfiguration {
  return {
    sdk: { url: origin },
    intl: { locale: locale === 'ru' ? 'ru' : 'en' },
    project: {
      name,
      default_redirect_url: site,
      login_ui_url: new URL('/login', origin).href,
      registration_ui_url: new URL('/registration', origin).href,
      recovery_ui_url: new URL('/recovery', origin).href,
      settings_ui_url: new URL('/settings', origin).href,
      error_ui_url: new URL('/login', origin).href,
      verification_ui_url: new URL('/verification', origin).href,
      registration_enabled: true,
      recovery_enabled: true,
      verification_enabled: false,
    },
  }
}

export interface AccountPageProps {
  origin: string
  site: string
  name: string
  back: string
}
