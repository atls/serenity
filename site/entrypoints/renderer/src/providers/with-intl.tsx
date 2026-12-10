import type { AppContext } from 'next/app'

import { LocaleProvider }  from '@atls/react-locale'
import { LocaleStore }     from '@atls/react-locale'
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
    load = (locale: string) => ({}),
  }: Options) =>
  <P extends object>(
    WrapperComponent: React.ComponentType<P & Props> & {
      getInitialProps?: (context: AppContext) => Promise<object>
    }
  ) =>
    class WithIntl extends Component<P & Props, State> {
      store: LocaleStore

      static async getInitialProps(context: AppContext) {
        let props = {}

        const { req, res } = context.ctx

        if (WrapperComponent.getInitialProps) {
          props = await WrapperComponent.getInitialProps(context)
        }

        if (!(process as any).browser) {
          let locale = defaultLocale

          if (!req || !('acceptsLanguages' in req) || typeof req.acceptsLanguages !== 'function') {
            return {
              ...props,
              locale: defaultLocale,
              messages: {},
            }
          }

          const acceptLang =
            typeof req.acceptsLanguages === 'function' &&
            req.acceptsLanguages(defaultLocale, ...supportedLocales)

          if (typeof acceptLang === 'string' && supportedLocales.includes(acceptLang)) {
            locale = acceptLang
          }

          const cookies = new Cookies(req.headers?.cookie)

          if (cookies.get('locale')) {
            if (supportedLocales.includes(cookies.get('locale'))) {
              locale = cookies.get('locale')
            }
          } else if (
            res &&
            !res.headersSent &&
            'cookie' in res &&
            typeof res.cookie === 'function'
          ) {
            res.cookie('locale', locale)
          }

          const messages = load ? await load(locale) : {}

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

      constructor(props: P & Props) {
        super(props)

        this.state = {
          locale: props.locale,
          messages: props.messages,
        }

        this.store = new LocaleStore(props.locale, supportedLocales)
      }

      onChange = async (locale: string) => {
        const messages = load ? await load(locale) : {}

        const cookies = new Cookies()
        cookies.set('locale', locale)

        this.setState({ locale, messages })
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
            <IntlProvider locale={locale} messages={messages} defaultLocale={defaultLocale}>
              <WrapperComponent {...this.props} locale={locale} />
            </IntlProvider>
          </LocaleProvider>
        )
      }
    }
