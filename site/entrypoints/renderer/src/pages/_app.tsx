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

import { navigation }              from '../navigation/handlers.js'
import { destinations }            from '../navigation/links.js'
import { withAuth }                from '../providers/index.js'
import { withEmotion }             from '../providers/index.js'
import { withIntl }                from '../providers/index.js'
import { withUser }                from '../providers/index.js'

interface ApolloProps extends ClientOptions {
  apolloClient?: ApolloClient
  links: ReturnType<typeof destinations>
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
  links,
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
      <Page
        {...props}
        pageProps={{ ...props.pageProps, navigation: navigation(links) }}
        token={token ?? undefined}
      />
    </ApolloProvider>
  )
}

function browserConfig(): Pick<ApolloProps, 'apolloUrl' | 'links'> {
  const { apolloUrl, links } = Reflect.get(window, '__NEXT_DATA__').props
  return { apolloUrl, links }
}

SerenityApp.getInitialProps = async (context: AppContext) => {
  const props = await App.getInitialProps(context)
  const providers = await Page.getInitialProps(context)
  const { apolloUrl, links } =
    typeof window === 'undefined'
      ? {
          apolloUrl: process.env.PUBLIC_GATEWAY_URL || '/graphql',
          links: destinations(process.env),
        }
      : browserConfig()
  const initial = { ...props, ...providers, apolloUrl, links }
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
