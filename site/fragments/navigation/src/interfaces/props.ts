import type { ReactNode } from 'react'

export interface Props {
  brand?: string
  logo?: string
  chat?: ReactNode
  registrationUrl: string
  loginUrl: string
  logoutUrl: string
  settingsUrl: string
  portfolioUrl?: string
  projectsUrl?: string
  newProjectUrl?: string
  repliesUrl?: string
}
