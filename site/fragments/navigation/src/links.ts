export interface AccountLinks {
  onLogout: () => void
  onOpenSettings: () => void
  onOpenPortfolio?: () => void
  onOpenMyProjects?: () => void
  onOpenNewMyProjects?: () => void
  onOpenMyReplies?: () => void
}

export interface NavigationLinks extends AccountLinks {
  onLogin: () => void
}
