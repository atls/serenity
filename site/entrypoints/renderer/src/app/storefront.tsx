'use client'

import type { Provider }   from 'react'
import type { ReactNode }  from 'react'

import type { storefront } from './request.js'

import { ApolloProvider }  from '@apollo/client/react'
import { UserProvider }    from '@atls/react-user'
import { usePathname }     from 'next/navigation.js'
import { useSearchParams } from 'next/navigation.js'
import { useMemo }         from 'react'
import dynamic             from 'next/dynamic.js'

import { ProjectPage }     from '@collaboration/client/project/detail'
import { SpecialistPage }  from '@collaboration/client/specialist/detail'
import { SpecialistsPage } from '@collaboration/client/specialist/list'
import { Footer }          from '@serenity/ui/footer'
import { Box }             from '@serenity/ui/layout'
import { Main }            from '@serenity/ui/layout'
import { ChatProvider }    from '@ui/chat'
import { ThemeProvider }   from '@ui/theme'
import { createClient }    from '@serenity/api/serenity/public/client'
import Navigation          from '@site/navigation-fragment'

import { useNavigation }   from '../navigation/hook/hook.js'
import { shell }           from './styles.css.js'
import { content }         from './styles.css.js'

const Session = UserProvider as Provider<string | null>
const Chat = dynamic(async () => (await import('@collaboration/client/discussion/chat')).Chat, {
  ssr: false,
})
type Props = ReturnType<Awaited<ReturnType<typeof storefront>>['props']> & {
  children?: ReactNode
  projectId?: string
  specialists?: boolean
  specialistId?: string
}
export function Storefront({
  children,
  projectId,
  specialists,
  specialistId,
  user,
  apolloUrl,
  credentials,
  apolloState,
  links,
  footer,
  name,
  logo,
}: Props) {
  const pathname = usePathname()
  const query = useSearchParams().toString()
  const menu = useNavigation(links, `${pathname}?${query}`.replace(/\?$/u, ''))
  const client = useMemo(
    () => createClient({ apolloUrl, credentials, apolloState }),
    [apolloUrl, credentials, apolloState]
  )
  return (
    <ApolloProvider client={client}>
      <Session value={user}>
        <ThemeProvider>
          <ChatProvider>
            <Box flexDirection='column' className={shell}>
              <Navigation {...menu} brand={name} logo={logo} chat={<Chat />} />

              <Main className={content}>
                {projectId && (
                  <ProjectPage id={projectId} navigation={menu} hitsOrigin={links.hits} />
                )}
                {specialists && <SpecialistsPage loginUrl={menu.loginUrl} />}
                {specialistId && <SpecialistPage id={specialistId} loginUrl={menu.loginUrl} />}
                {children}
              </Main>
              <Footer links={footer} />
            </Box>
          </ChatProvider>
        </ThemeProvider>
      </Session>
    </ApolloProvider>
  )
}
