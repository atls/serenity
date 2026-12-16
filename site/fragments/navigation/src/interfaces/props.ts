import type { ReactNode } from 'react'

export interface Props {
  chat?: ReactNode
  onLogin: () => void
  onLogout: () => void
  onOpenSettings: () => void
  onOpenPortfolio?: () => void
  onOpenMyProjects?: () => void
  onOpenNewMyProjects?: () => void
  onOpenMyReplies?: () => void
}
