import type { MeQuery } from '@serenity/api/serenity/public'

export interface Props {
  me: MeQuery['me']
  brand?: string
  logo?: string
  registrationUrl: string
  loginUrl: string
  logoutUrl: string
  settingsUrl: string
  portfolioUrl?: string
  projectsUrl?: string
  newProjectUrl?: string
  repliesUrl?: string
}
