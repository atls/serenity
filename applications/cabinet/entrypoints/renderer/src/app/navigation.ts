import { origins } from './config.js'

export const links = ({ site, cabinet, accounts } = origins()) => {
  const accountLink = (path: string, destination: string) => {
    const url = new URL(path, accounts)
    url.searchParams.set('return_to', new URL(destination, cabinet).href)
    return url.href
  }
  return {
    site,
    projects: new URL('/projects', site).href,
    specialists: new URL('/specialists', site).href,
    login: accountLink('/signin', '/settings'),
    logout: accountLink('/signout', '/signed-out'),
    security: new URL('/profile/settings', accounts).href,
  }
}

export type Navigation = ReturnType<typeof links>
