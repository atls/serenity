import type { ReactNode } from 'react'

export interface Props {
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
