import type { ApolloClient }       from '@apollo/client'
import type { ClientOptions }      from '@serenity/api/serenity/public/client'
import type { AppContext }         from 'next/app'
import type { AppProps }           from 'next/app'

import { ApolloProvider }          from '@apollo/client/react'
import { prerenderStatic }         from '@apollo/client/react/ssr'
import { renderToString }          from 'react-dom/server'
import App                         from 'next/app'
import React                       from 'react'
import dynamic                     from 'next/dynamic.js'

import { ChatProvider }            from '@ui/chat'
import { ThemeProvider }           from '@ui/theme'
import { createClient }            from '@serenity/api/serenity/public/client'
import { injectGlobalStyles }      from '@ui/theme'

import { resolveServerGatewayUrl } from '../config.js'
import { publicConfig }            from '../config.js'
import { useNavigation }           from '../navigation/hook/hook.js'
import { withEmotion }             from '../providers/index.js'
import { withIntl }                from '../providers/index.js'
import { withUser }                from '../providers/index.js'

const Chat = dynamic(async () => (await import('@collaboration/client/discussion/chat')).Chat, {
  ssr: false,
})

type ApolloProps = ClientOptions &
  ReturnType<typeof publicConfig> & {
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
const Page = withUser()<React.ComponentProps<typeof LocalizedPage>>(LocalizedPage)

let browserClient: ReturnType<typeof createClient> | undefined
let browserUser: string | null | undefined

function SerenityApp({
  apolloClient,
  apolloUrl,
  credentials,
  apolloState,
  links,
  ...props
}: ApolloProps & React.ComponentProps<typeof Page>) {
  const menu = useNavigation(links, props.router.asPath)
  const apolloProps = { apolloUrl, apolloState, credentials }
  let client = apolloClient
  if (!client && typeof window !== 'undefined') {
    if (!browserClient || browserUser !== props.user) {
      browserClient?.stop()
      browserClient = createClient(apolloProps)
      browserUser = props.user
    }
    client = browserClient
  }
  return (
    <ApolloProvider client={client ?? createClient(apolloProps)}>
      <Page
        {...props}
        pageProps={{
          ...props.pageProps,
          hitsOrigin: links.hits,
          navigation: { ...menu, chat: <Chat /> },
        }}
      />
    </ApolloProvider>
  )
}

function browserConfig(): ReturnType<typeof publicConfig> {
  const { apolloUrl, links, credentials } = Reflect.get(window, '__NEXT_DATA__').props
  return { apolloUrl, links, credentials }
}

SerenityApp.getInitialProps = async (context: AppContext) => {
  const props = await App.getInitialProps(context)
  const providers = await Page.getInitialProps(context)
  const config = typeof window === 'undefined' ? publicConfig(process.env) : browserConfig()
  const initial = { ...props, ...providers, ...config }
  if (typeof window !== 'undefined' || context.ctx.res?.writableEnded) return initial

  const serverUrl = resolveServerGatewayUrl(config.apolloUrl, process.env.INTERNAL_GATEWAY_URL)
  const client = createClient({ ...initial, apolloUrl: serverUrl }, context.ctx.req?.headers.cookie)
  await prerenderStatic({
    tree: <context.AppTree {...initial} apolloClient={client} />,
    context: { client },
    renderFunction: renderToString,
  })
  return { ...initial, apolloState: client.extract() }
}

export default SerenityApp
