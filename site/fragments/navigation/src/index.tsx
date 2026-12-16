import { useUser }     from '@atls/react-user'
import { useCallback } from 'react'
import { useIntl }     from 'react-intl'
import React           from 'react'

import { Condition }   from '@ui/condition'
import { useDrawer }   from '@ui/drawer'

import { Navigation }  from './view.js'
import { useProfile }  from './hook/hook.js'

const TRAEFIK_LOCAL_PORTS = ['18880', '18443']

const resolveLocalAuthBaseUrl = () => {
  if (typeof window === 'undefined') {
    return null
  }

  const { hostname, port, protocol } = window.location

  if (hostname === '127.0.0.1') {
    return 'http://127.0.0.1:3002'
  }

  if (hostname === 'localhost') {
    const authProtocol = protocol === 'https:' ? 'https' : 'http'
    const authPort = TRAEFIK_LOCAL_PORTS.includes(port) ? `:${port}` : ':3002'

    return `${authProtocol}://localhost${authPort}`
  }

  if (hostname.endsWith('.localhost')) {
    const authProtocol = protocol === 'https:' ? 'https' : 'http'
    const authPort = port ? `:${port}` : ''

    return `${authProtocol}://accounts.localhost${authPort}`
  }

  return null
}

const NavigationContent = ({ profile }: { profile: ReturnType<typeof useProfile> }) => {
  const { visible: visibleMenu, open: openMenu, close: closeMenu } = useDrawer('menu')
  const { visible: visibleCatalog, open: openCatalog, close: closeCatalog } = useDrawer('catalog')

  const intl = useIntl()

  let endpoint: string | null = null

  if (typeof window !== 'undefined') {
    endpoint = window.location.hostname
  }

  const localAuthBaseUrl = resolveLocalAuthBaseUrl()

  const authBaseUrl = localAuthBaseUrl || `https://accounts.${endpoint}`

  const onLogin = useCallback(() => {
    window.location.href = `${authBaseUrl}/signin?continue=${encodeURIComponent(window.location.href)}`
  }, [authBaseUrl])

  const onLogout = useCallback(() => {
    const continueUrl = `${window.location.origin}/`

    window.location.href = `${authBaseUrl}/signout?continue=${encodeURIComponent(continueUrl)}`
  }, [authBaseUrl])

  const onOpenSettings = useCallback(() => {
    window.location.href = `${authBaseUrl}/profile/settings`
  }, [authBaseUrl])

  const onOpenPortfolio = useCallback(() => {
    window.location.href = `https://cabinet.${endpoint}/portfolio`
  }, [endpoint])

  const onOpenSubscription = useCallback(() => {
    window.location.href = `https://cabinet.${endpoint}/subscription`
  }, [endpoint])

  const onOpenMyProjects = useCallback(() => {
    window.location.href = `https://cabinet.${endpoint}/projects`
  }, [endpoint])

  const onOpenNewMyProjects = useCallback(() => {
    window.location.href = `https://cabinet.${endpoint}/projects/new`
  }, [endpoint])

  const onOpenMyReplies = useCallback(() => {
    window.location.href = `https://cabinet.${endpoint}/replies`
  }, [endpoint])

  return (
    <Navigation
      intl={intl}
      profile={profile}
      visibleMenu={visibleMenu}
      openMenu={openMenu}
      closeMenu={closeMenu}
      visibleCatalog={visibleCatalog}
      openCatalog={openCatalog}
      closeCatalog={closeCatalog}
      onLogin={onLogin}
      onLogout={onLogout}
      onOpenSettings={onOpenSettings}
      onOpenPortfolio={onOpenPortfolio}
      onOpenSubscription={onOpenSubscription}
      onOpenMyProjects={onOpenMyProjects}
      onOpenNewMyProjects={onOpenNewMyProjects}
      onOpenMyReplies={onOpenMyReplies}
    />
  )
}

const MemberNavigation = () => <NavigationContent profile={useProfile()} />

const NavigationFragment = () => {
  const user: unknown = useUser()
  const signedIn = typeof user === 'string' && user.length > 0
  return (
    <>
      <Condition match={signedIn}>
        <MemberNavigation />
      </Condition>
      <Condition match={!signedIn}>
        <NavigationContent profile={{}} />
      </Condition>
    </>
  )
}

export default NavigationFragment
