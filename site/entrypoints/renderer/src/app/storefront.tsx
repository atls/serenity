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

import { ChatProvider }    from '@collaboration/client/discussion/session'
import { ProjectPage }     from '@collaboration/client/project/detail'
import { SpecialistPage }  from '@collaboration/client/specialist/detail'
import { SpecialistsPage } from '@collaboration/client/specialist/list'
import { Footer }          from '@serenity/ui/footer'
import { Box }             from '@serenity/ui/layout'
import { Main }            from '@serenity/ui/layout'
import { Condition }       from '@ui/condition'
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
        <ChatProvider key={user} chat={<Chat />}>
          <Box flexDirection='column' className={shell}>
            <Navigation {...menu} brand={name} logo={logo} />

            <Main className={content}>
              <Condition value={projectId}>
                {(id) => <ProjectPage id={id} navigation={menu} hitsOrigin={links.hits} />}
              </Condition>
              <Condition match={Boolean(specialists)}>
                <SpecialistsPage loginUrl={menu.loginUrl} />
              </Condition>
              <Condition value={specialistId}>
                {(id) => <SpecialistPage id={id} loginUrl={menu.loginUrl} />}
              </Condition>
              {children}
            </Main>
            <Footer links={footer} />
          </Box>
        </ChatProvider>
      </Session>
    </ApolloProvider>
  )
}
