import '@ui/theme/styles'

import type { ApolloClient }       from '@apollo/client'
import type { ClientOptions }      from '@serenity/api/serenity/public/client'
import type { AppContext }         from 'next/app'
import type { AppProps }           from 'next/app'

import { ApolloProvider }          from '@apollo/client/react'
import { prerenderStatic }         from '@apollo/client/react/ssr'
import { renderToString }          from 'react-dom/server'
import App                         from 'next/app'
import React                       from 'react'

import { ChatProvider }            from '@ui/chat'
import { ThemeProvider }           from '@ui/theme'
import { createClient }            from '@serenity/api/serenity/public/client'
import { resolveServerGatewayUrl } from '@serenity/api/serenity/public/client'
import { injectGlobalStyles }      from '@ui/theme'

import { withAuth }                from '../providers/index.js'
import { withEmotion }             from '../providers/index.js'
import { withIntl }                from '../providers/index.js'
import { withUser }                from '../providers/index.js'

interface ApolloProps extends ClientOptions {
  apolloClient?: ApolloClient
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
