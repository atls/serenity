import type { NormalizedCacheObject } from '@apollo/client'
import type { AppContext }            from 'next/app'
import type { AppProps }              from 'next/app'

import { ApolloClient }               from '@apollo/client'
import { InMemoryCache }              from '@apollo/client'
import { ApolloProvider }             from '@apollo/client/react'
import { prerenderStatic }            from '@apollo/client/react/ssr'
import { renderToString }             from 'react-dom/server'
import App                            from 'next/app'
import React                          from 'react'

import { ChatProvider }               from '@ui/chat'
import { ThemeProvider }              from '@ui/theme'
import { injectGlobalStyles }         from '@ui/theme'

import { createGatewayLink }          from '../providers/gateway-link.js'
import { resolveServerGatewayUrl }    from '../providers/gateway-link.js'
import { withAuth }                   from '../providers/index.js'
import { withEmotion }                from '../providers/index.js'
import { withIntl }                   from '../providers/index.js'
import { withUser }                   from '../providers/index.js'

interface ApolloProps {
  apolloUrl: string
  apolloState?: NormalizedCacheObject
  apolloClient?: ApolloClient
  token?: string | null
}

function createClient({ apolloUrl, apolloState, token }: ApolloProps, cookie?: string) {
  const cache = new InMemoryCache()
  if (apolloState) cache.restore(apolloState)
  return new ApolloClient({
    cache,
    ssrMode: typeof window === 'undefined',
    link: createGatewayLink({
      uri: apolloUrl,
      headers: { ...(token ? { authorization: token } : {}), ...(cookie ? { cookie } : {}) },
    }),
  })
}

function SiteApp({ Component, pageProps }: AppProps) {
  return (
    <ChatProvider>
      <Component {...pageProps} />
    </ChatProvider>
  )
}

const StyledPage = withEmotion({ Provider: ThemeProvider, injectGlobalStyles })(SiteApp)
const LocalizedPage = withIntl({ default: 'ru' })<AppProps>((props) => <StyledPage {...props} />)
const UserPage = withUser()<React.ComponentProps<typeof LocalizedPage>>(LocalizedPage)
const Page = withAuth()<React.ComponentProps<typeof UserPage>>(UserPage)

let browserClient: ReturnType<typeof createClient> | undefined
let browserToken: ApolloProps['token']

function SerenityApp({
  apolloClient,
  apolloUrl,
  apolloState,
  token,
  ...props
}: ApolloProps & React.ComponentProps<typeof Page>) {
  const apolloProps = { apolloUrl, apolloState, token }
  let client = apolloClient
  if (!client && typeof window !== 'undefined') {
    // Do not share cached account data across login or logout.
    if (!browserClient || browserToken !== token) {
      browserClient = createClient(apolloProps)
      browserToken = token
    }
    client = browserClient
  }
  return (
    <ApolloProvider client={client ?? createClient(apolloProps)}>
      <Page {...props} token={token ?? undefined} />
    </ApolloProvider>
  )
}

SerenityApp.getInitialProps = async (context: AppContext) => {
  const props = await App.getInitialProps(context)
  const providers = await Page.getInitialProps(context)
  const nextData: unknown =
    typeof window === 'undefined' ? undefined : Reflect.get(window, '__NEXT_DATA__')
  const browserUrl =
    nextData &&
    typeof nextData === 'object' &&
    'props' in nextData &&
    nextData.props &&
    typeof nextData.props === 'object' &&
    'apolloUrl' in nextData.props
      ? nextData.props.apolloUrl
      : undefined
  const apolloUrl =
    typeof browserUrl === 'string'
      ? browserUrl
      : (process.env.PUBLIC_GATEWAY_URL ??
        (process.env.NODE_ENV === 'production' ? '/graphql' : 'http://localhost:4000/'))
  const initial = { ...props, ...providers, apolloUrl }
  if (typeof window !== 'undefined' || context.ctx.res?.writableEnded) return initial

  const serverUrl = resolveServerGatewayUrl(apolloUrl, process.env.INTERNAL_GATEWAY_URL)
  const client = createClient({ ...initial, apolloUrl: serverUrl }, context.ctx.req?.headers.cookie)
  await prerenderStatic({
    tree: <context.AppTree {...initial} apolloClient={client} />,
    context: { client },
    renderFunction: renderToString,
  })
  return { ...initial, apolloState: client.extract() }
}

export default SerenityApp
