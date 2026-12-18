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

import { Footer }          from '@serenity/ui/footer'
import { Main }            from '@serenity/ui/layout'
import { ProjectPage }     from '@site/projects-detail-page'
import { SpecialistPage }  from '@site/specialists-detail-page'
import { ChatProvider }    from '@ui/chat'
import { DrawerProvider }  from '@ui/drawer'
import { ThemeProvider }   from '@ui/theme'
import { createClient }    from '@serenity/api/serenity/public/client'
import Catalog             from '@site/catalog-fragment'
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
  specialistId?: string
}
export function Storefront({
  children,
  projectId,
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
            <DrawerProvider>
              <div className={shell}>
                <Navigation {...menu} brand={name} logo={logo} chat={<Chat />} />
                <Catalog />
                <Main className={content}>
                  {projectId && (
                    <ProjectPage id={projectId} navigation={menu} hitsOrigin={links.hits} />
                  )}
                  {specialistId && <SpecialistPage id={specialistId} navigation={menu} />}
                  {children}
                </Main>
                <Footer links={footer} />
              </div>
            </DrawerProvider>
          </ChatProvider>
        </ThemeProvider>
      </Session>
    </ApolloProvider>
  )
}
