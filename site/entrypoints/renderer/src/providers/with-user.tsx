import type { AppContext }    from 'next/app'
import type { ComponentType } from 'react'
import type { Provider }      from 'react'

import { UserProvider }       from '@atls/react-user'
import React                  from 'react'

import { resolveSessionUser } from '@identity/kratos-adapter/session'

type Props = {
  user?: string | null
}

const SessionUserProvider = UserProvider as Provider<Props['user']>

const currentUser = async ({ req }: AppContext['ctx']) => {
  if (req) {
    const user = await resolveSessionUser(req.headers.cookie)
    if (user || process.env.NODE_ENV === 'production') return user
    return 'sessionUserId' in req && typeof req.sessionUserId === 'string'
      ? req.sessionUserId
      : null
  }

  if (typeof window === 'undefined') return null
  const value: unknown = Reflect.get(window, '__NEXT_DATA__').props.user
  return typeof value === 'string' ? value : null
}

export const withUser = () =>
  <P extends object>(
    WrapperComponent: ComponentType<P & Props> & {
      getInitialProps?: (context: AppContext) => Promise<object>
    }
  ) => {
    const WithUser = (props: P & Props) => {
      const { user } = props
      return (
        <SessionUserProvider value={user}>
          <WrapperComponent {...props} />
        </SessionUserProvider>
      )
    }

    WithUser.getInitialProps = async (context: AppContext) => ({
      ...(await WrapperComponent.getInitialProps?.(context)),
      user: await currentUser(context.ctx),
    })

    return WithUser
  }
