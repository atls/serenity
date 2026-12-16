import type { destinations } from './links.js'

import { accessUrl }         from './links.js'

export function navigation(links: ReturnType<typeof destinations>) {
  const access = (route: 'signin' | 'signup') => () => {
    window.location.assign(accessUrl(links, route, window.location.href))
  }
  const { cabinet } = links
  const inCabinet = (path: string) =>
    cabinet
      ? () => {
          window.location.assign(new URL(path, cabinet).href)
        }
      : undefined

  return {
    onLogin: access('signin'),
    onRegistration: access('signup'),
    onLogout: () => {
      window.location.assign(links.logout)
    },
    onOpenSettings: () => {
      window.location.assign(links.settings)
    },
    onOpenPortfolio: inCabinet('/portfolio'),
    onOpenMyProjects: inCabinet('/projects'),
    onOpenNewMyProjects: inCabinet('/projects/new'),
    onOpenMyReplies: inCabinet('/replies'),
  }
}
