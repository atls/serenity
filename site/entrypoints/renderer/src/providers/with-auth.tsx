import type { AppContext } from 'next/app'

import { AuthProvider }    from '@atls/react-auth'
import { Component }       from 'react'
/* eslint-disable no-underscore-dangle */
import React               from 'react'

type Props = {
  token?: string
}

export const withAuth = () =>
  <P extends object>(
    WrapperComponent: React.ComponentType<P & Props> & {
      getInitialProps?: (context: AppContext) => Promise<object>
    }
  ) =>
    class WithAuth extends Component<P & Props> {
      static async getInitialProps(context: AppContext) {
        let props = {}

        const {
          ctx: { req },
        } = context

        if (WrapperComponent.getInitialProps) {
          props = await WrapperComponent.getInitialProps(context)
        }

        let token = null

        if (req?.headers.authorization && process.env.NODE_ENV !== 'production') {
          token = req.headers.authorization
        } else if (typeof window !== 'undefined') {
          const value: unknown = window.__NEXT_DATA__.props.token
          token = typeof value === 'string' ? value : null
        }

        return {
          ...props,
          token,
        }
      }

      render() {
        const { token } = this.props

        return (
          <AuthProvider value={token}>
            <WrapperComponent {...this.props} token={token} />
          </AuthProvider>
        )
      }
    }
