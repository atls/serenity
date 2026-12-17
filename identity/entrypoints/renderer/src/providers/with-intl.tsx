import type { AppContext } from 'next/app'

import { LocaleProvider }  from '@atls/react-locale'
import { LocaleStore }     from '@atls/react-locale'
import { OryLocales }      from '@ory/elements-react'
import { Component }       from 'react'
import { IntlProvider }    from 'react-intl'
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/sort-comp */
import React               from 'react'
import Cookies             from 'universal-cookie'

const DEFAULT_LOCALE = 'ru'

type State = { locale: string; messages: Record<string, string> }
type Props = State

type Options = {
  default?: string
  supported?: Array<string>
  load?: (locale: string) => Promise<State['messages']> | State['messages']
}

export const withIntl = ({
    default: defaultLocale = DEFAULT_LOCALE,
    supported: supportedLocales = [],
    load = () => ({}),
  }: Options) =>
  <P extends object>(
    WrapperComponent: React.ComponentType<P & Props> & {
      getInitialProps?: (context: AppContext) => Promise<object>
    }
  ) =>
    class WithIntl extends Component<P & Props, State> {
      store: LocaleStore

      constructor(props: P & Props) {
        super(props)

        this.state = {
          locale: props.locale,
          messages: props.messages,
        }

        this.store = new LocaleStore(props.locale, supportedLocales)
      }

      static async getInitialProps(context: AppContext) {
        let props = {}

        const { req, res } = context.ctx

        if (WrapperComponent.getInitialProps) {
          props = await WrapperComponent.getInitialProps(context)
        }

        if (typeof window === 'undefined') {
          let locale = defaultLocale

          if (!req) {
            return {
              ...props,
              locale: defaultLocale,
              messages: {},
            }
          }

          const acceptsLanguages: unknown = Reflect.get(req, 'acceptsLanguages')
          if (typeof acceptsLanguages !== 'function') {
            return { ...props, locale: defaultLocale, messages: {} }
          }
          const acceptLang: unknown = Reflect.apply(acceptsLanguages, req, [
            defaultLocale,
            ...supportedLocales,
          ])

          if (typeof acceptLang === 'string' && supportedLocales.includes(acceptLang)) {
            locale = acceptLang
          }

          const cookies = new Cookies(req.headers.cookie)

          const savedLocale: unknown = cookies.get('locale')
          if (typeof savedLocale === 'string' && savedLocale) {
            if (supportedLocales.includes(savedLocale)) locale = savedLocale
          } else if (res && !res.headersSent) {
            const setCookie: unknown = Reflect.get(res, 'cookie')
            if (typeof setCookie === 'function') Reflect.apply(setCookie, res, ['locale', locale])
          }

          const messages = await load(locale)

          return {
            ...props,
            locale,
            messages,
          }
        }

        return {
          ...props,
          locale: window.__NEXT_DATA__.props.locale,
          messages: window.__NEXT_DATA__.props.messages,
        }
      }

      onChange = (locale: string) => {
        Promise.resolve(load(locale))
          .then((messages) => {
            const cookies = new Cookies()
            cookies.set('locale', locale)
            this.setState({ locale, messages })
          })
          .catch(() => undefined)
      }

      componentDidMount() {
        this.store.addChangeListener(this.onChange)
      }

      componentWillUnmount() {
        this.store.removeChangeListener(this.onChange)
      }

      render() {
        const { locale, messages } = this.state
        return (
          <LocaleProvider value={this.store}>
            <IntlProvider
              locale={locale}
              messages={{ ...OryLocales[locale], ...messages }}
              defaultLocale={defaultLocale}
            >
              <WrapperComponent {...this.props} locale={locale} />
            </IntlProvider>
          </LocaleProvider>
        )
      }
    }
