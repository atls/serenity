import type { NormalizedCacheObject } from '@apollo/client/core/index.js'
import type { AppContext }            from 'next/app'
import type { AppProps }              from 'next/app'

import { ApolloClient }               from '@apollo/client/core/index.js'
import { HttpLink }                   from '@apollo/client/core/index.js'
import { InMemoryCache }              from '@apollo/client/core/index.js'
import { ApolloProvider }             from '@apollo/client/react/index.js'
import { getDataFromTree }            from '@apollo/client/react/ssr/index.js'
import App                            from 'next/app'
import React                          from 'react'

import { ChatProvider }               from '@ui/chat'
import { ThemeProvider }              from '@ui/theme'
import { injectGlobalStyles }         from '@ui/theme'

import { withAuth }                   from '../providers/index.js'
import { withEmotion }                from '../providers/index.js'
import { withIntl }                   from '../providers/index.js'
import { withUser }                   from '../providers/index.js'

interface ApolloProps {
  apolloUrl: string
  apolloState?: NormalizedCacheObject
  apolloClient?: ApolloClient<NormalizedCacheObject>
  token?: string | null
}

function createClient({ apolloUrl, apolloState, token }: ApolloProps) {
  const cache = new InMemoryCache()
  if (apolloState) cache.restore(apolloState)
  return new ApolloClient({
    cache,
    ssrMode: typeof window === 'undefined',
    link: new HttpLink({
      uri: apolloUrl,
      credentials: 'same-origin',
      headers: token ? { authorization: token } : {},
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
      : (process.env.PUBLIC_GATEWAY_URL ?? 'https://public-gateway.local.serenity.atls.tech')
  const initial = { ...props, ...providers, apolloUrl }
  if (typeof window !== 'undefined' || context.ctx.res?.writableEnded) return initial

  const client = createClient(initial)
  await getDataFromTree(<context.AppTree {...initial} apolloClient={client} />)
  return { ...initial, apolloState: client.extract() }
}

export default SerenityApp
