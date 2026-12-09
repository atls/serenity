import type { Request }    from 'express'
import type { Response }   from 'express'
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

const hasLanguageNegotiation = (
  req: AppContext['ctx']['req']
): req is NonNullable<AppContext['ctx']['req']> & Pick<Request, 'acceptsLanguages'> =>
  !!req && 'acceptsLanguages' in req && typeof req.acceptsLanguages === 'function'

const canSetCookie = (
  res: AppContext['ctx']['res']
): res is NonNullable<AppContext['ctx']['res']> & Pick<Response, 'cookie'> =>
  !!res && !res.headersSent && 'cookie' in res && typeof res.cookie === 'function'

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

          if (!hasLanguageNegotiation(req)) {
            return {
              ...props,
              locale: defaultLocale,
              messages: {},
            }
          }

          const acceptLang = req.acceptsLanguages(defaultLocale, ...supportedLocales)

          if (typeof acceptLang === 'string' && supportedLocales.includes(acceptLang)) {
            locale = acceptLang
          }

          const cookies = new Cookies(req.headers.cookie)
          const cookieLocale: unknown = cookies.get('locale')

          if (typeof cookieLocale === 'string' && cookieLocale) {
            if (supportedLocales.includes(cookieLocale)) locale = cookieLocale
          } else if (canSetCookie(res)) {
            res.cookie('locale', locale)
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

      onChange = async (locale: string) => {
        const messages = await load(locale)

        const cookies = new Cookies()
        cookies.set('locale', locale)

        this.setState({ locale, messages })
      }

      onLocaleChange = (locale: string) => {
        this.onChange(locale).catch((error: unknown) => {
          window.reportError(error)
        })
      }

      componentDidMount() {
        this.store.addChangeListener(this.onLocaleChange)
      }

      componentWillUnmount() {
        this.store.removeChangeListener(this.onLocaleChange)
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
