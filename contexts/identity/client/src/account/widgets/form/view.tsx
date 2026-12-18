import type { OryNodeButtonProps }        from '@ory/elements-react'
import type { OryNodeInputProps }         from '@ory/elements-react'
import type { OryNodeLabelProps }         from '@ory/elements-react'
import type { OryFlowComponentOverrides } from '@ory/elements-react'
import type { PropsWithChildren }         from 'react'

import { createContext }                  from 'react'
import { useContext }                     from 'react'
import { useIntl }                        from 'react-intl'
import React                              from 'react'

import { Button }                         from '@serenity/ui/button'
import { Input }                          from '@serenity/ui/input'
import { Link }                           from '@serenity/ui/link'
import { Condition }                      from '@ui/condition'
import { card }                           from '@serenity/ui/access'
import { heading }                        from '@serenity/ui/access'
import { badge }                          from '@serenity/ui/access'

import { Email }                          from './email.js'
import { Destinations }                   from './navigation.js'
import { Password }                       from './password/view.js'
import { messages }                       from './locales/messages.js'
import { links }                          from './navigation.js'
import { fields }                         from './styles.css.js'
import { group }                          from './styles.css.js'
import { actions }                        from './styles.css.js'
import { primary }                        from './styles.css.js'
import { outline }                        from './styles.css.js'
import { notify }                         from './styles.css.js'
import { alternate }                      from './styles.css.js'
type Kind = 'login' | 'recovery' | 'registration' | 'settings'
const Flow = createContext<Kind>('login')
export function AccountCard({
  kind,
  title,
  returnTo,
  children,
}: PropsWithChildren<{ kind: Kind; title: string; returnTo?: string }>) {
  const intl = useIntl()
  const paths = links(returnTo)
  return (
    <Destinations.Provider value={paths}>
      <Flow.Provider value={kind}>
        <section className={card}>
          <Condition match={kind === 'login'}>
            <span aria-hidden className={badge} />
          </Condition>
          <h1 className={heading}>
            {kind === 'login' ? intl.formatMessage(messages.login) : title}
          </h1>
          <div className={fields}>{children}</div>
          <Condition match={kind === 'registration' || kind === 'recovery'}>
            <div className={alternate}>
              <Link href={paths.login}>
                {intl.formatMessage(kind === 'registration' ? messages.registered : messages.login)}
              </Link>
            </div>
          </Condition>
        </section>
      </Flow.Provider>
    </Destinations.Provider>
  )
}
function Field({ inputProps }: OryNodeInputProps) {
  const kind = useContext(Flow)
  const intl = useIntl()
  const { type, name } = inputProps
  if (type === 'password')
    return (
      <Password
        inputProps={inputProps}
        login={kind === 'login'}
        confirm={kind === 'registration'}
      />
    )
  if (type === 'hidden') return <input {...inputProps} />
  const email = name === 'traits.email' || name === 'email'
  if (email && kind === 'registration') return <Email inputProps={inputProps} />
  const label = email ? intl.formatMessage(messages.email) : intl.formatMessage(messages.identifier)
  return (
    <Input
      {...inputProps}
      type={email ? 'email' : 'text'}
      placeholder={label}
      value={inputProps.value ?? ''}
    />
  )
}
function Submit({ buttonProps, isSubmitting }: OryNodeButtonProps) {
  const intl = useIntl()
  const kind = useContext(Flow)
  const paths = useContext(Destinations)
  const label = intl.formatMessage(
    {
      login: messages.login,
      registration: messages.create,
      settings: messages.save,
      recovery: messages.send,
    }[kind]
  )
  return (
    <div className={actions}>
      <Condition match={kind === 'login'}>
        <Link className={outline} variant='standalone' href={paths.registration}>
          {intl.formatMessage(messages.register)}
        </Link>
      </Condition>
      <Button
        {...buttonProps}
        shape={primary}
        fullWidth={kind !== 'login'}
        disabled={buttonProps.disabled || isSubmitting}
      >
        {label}
      </Button>
    </div>
  )
}
function Label({ node, children }: OryNodeLabelProps) {
  return (
    <>
      {children}
      {node.messages.map((message) => (
        <span key={message.id} className={notify} role='alert'>
          {message.text}
        </span>
      ))}
    </>
  )
}
const Content = ({ children }: PropsWithChildren) => <div className={group}>{children}</div>
const Empty = () => null
export const components: OryFlowComponentOverrides = {
  Card: { Root: Content, Content, Header: Empty, Footer: Empty, Logo: Empty },
  Form: { Group: Content },
  Node: { Input: Field, Button: Submit, Label },
}
