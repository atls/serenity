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
import { resolveServerGatewayUrl } from '@serenity/api/serenity/public/client'
import { injectGlobalStyles }      from '@ui/theme'

import { publicConfig }            from '../config.js'
import { useNavigation }           from '../navigation/hook/hook.js'
import { withAuth }                from '../providers/index.js'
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
const UserPage = withUser()<React.ComponentProps<typeof LocalizedPage>>(LocalizedPage)
const Page = withAuth()<React.ComponentProps<typeof UserPage>>(UserPage)

let browserClient: ReturnType<typeof createClient> | undefined
let browserToken: ApolloProps['token']

function SerenityApp({
  apolloClient,
  apolloUrl,
  credentials,
  apolloState,
  links,
  chatPollInterval,
  token,
  ...props
}: ApolloProps & React.ComponentProps<typeof Page>) {
  const menu = useNavigation(links, props.router.asPath)
  const apolloProps = { apolloUrl, apolloState, token, credentials }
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
        token={token ?? undefined}
        pageProps={{
          ...props.pageProps,
          hitsOrigin: links.hits,
          navigation: { ...menu, chat: <Chat pollInterval={chatPollInterval} /> },
        }}
      />
    </ApolloProvider>
  )
}

function browserConfig(): ReturnType<typeof publicConfig> {
  const { apolloUrl, links, chatPollInterval, credentials } = Reflect.get(
    window,
    '__NEXT_DATA__'
  ).props
  return { apolloUrl, links, chatPollInterval, credentials }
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
