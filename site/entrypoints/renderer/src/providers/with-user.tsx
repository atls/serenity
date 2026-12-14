import type { AppContext }      from 'next/app'
import type { IncomingMessage } from 'node:http'

import { UserProvider }         from '@atls/react-user'
import { Component }            from 'react'
/* eslint-disable no-underscore-dangle */
import React                    from 'react'

type Props = {
  user?: string
}

const getHeader = (req: IncomingMessage, name: string): string | null => {
  const value = req.headers[name]
  return (Array.isArray(value) ? value[0] : value) || null
}

const requestUser = async (url: string, cookie: string): Promise<string | null> => {
  try {
    const response = await fetch(url, {
      headers: {
        accept: 'application/json',
        cookie,
      },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    })

    if (!response.ok) {
      return null
    }

    const payload: unknown = await response.json()
    if (payload && typeof payload === 'object' && 'identity' in payload) {
      const { identity } = payload
      if (
        identity &&
        typeof identity === 'object' &&
        'id' in identity &&
        typeof identity.id === 'string' &&
        identity.id
      ) {
        return identity.id
      }
    }
  } catch {
    return null
  }

  return null
}

const resolveUserFromKratos = async (cookie: string): Promise<string | null> => {
  const primary = new URL('/sessions/whoami', process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433')
  return requestUser(primary.href, cookie)
}

const SessionUserProvider = UserProvider as React.Provider<string | null | undefined>

export const withUser = () =>
  <P extends object>(
    WrapperComponent: React.ComponentType<P & Props> & {
      getInitialProps?: (context: AppContext) => Promise<object>
    }
  ) =>
    class WithUser extends Component<P & Props> {
      static async getInitialProps(context: AppContext) {
        let props = {}

        const {
          ctx: { req },
        } = context

        if (WrapperComponent.getInitialProps) {
          props = await WrapperComponent.getInitialProps(context)
        }

        let user = null

        if (req) {
          if (process.env.NODE_ENV !== 'production') user = getHeader(req, 'x-user')

          if (!user) {
            const cookie = getHeader(req, 'cookie')

            if (cookie) {
              user = await resolveUserFromKratos(cookie)
            }
          }
        } else if (typeof window !== 'undefined') {
          const value: unknown = window.__NEXT_DATA__.props.user
          user = typeof value === 'string' ? value : null
        }

        return {
          ...props,
          user,
        }
      }

      render() {
        const { user } = this.props

        return (
          <SessionUserProvider value={user}>
            <WrapperComponent {...this.props} user={user} />
          </SessionUserProvider>
        )
      }
    }
