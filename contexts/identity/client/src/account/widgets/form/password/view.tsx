import type { OryNodeInputProps } from '@ory/elements-react'
import type { CSSProperties }     from 'react'

import { useContext }             from 'react'
import { useState }               from 'react'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { Button }                 from '@serenity/ui/button'
import { Input }                  from '@serenity/ui/input'
import { Link }                   from '@serenity/ui/link'
import { Condition }              from '@ui/condition'

import { Destinations }           from '../navigation.js'
import { messages }               from '../locales/messages.js'
import { recover }                from '../styles.css.js'
import { notify }                 from '../styles.css.js'
import { strength }               from './strength.js'
import { outline }                from './styles.css.js'
import { beam }                   from './styles.css.js'
import { wrapper }                from './styles.css.js'
import { flash }                  from './styles.css.js'
import { sparks }                 from './styles.css.js'
import { toggle }                 from './styles.css.js'
import { status }                 from './styles.css.js'
import { eye }                    from './styles.css.js'

const particles = Array.from(
  { length: 22 },
  (_, index) =>
    ({
      '--angle': `${index * 137.5}deg`,
      '--travel': `${14 + ((index * 17) % 34)}px`,
      '--size': `${2 + ((index * 3) % 7)}px`,
    }) as CSSProperties
)
function Reveal({ visible, change }: { visible: boolean; change: () => void }) {
  const intl = useIntl()
  return (
    <Button
      type='button'
      shape={toggle}
      aria-pressed={visible}
      aria-label={intl.formatMessage(visible ? messages.hide : messages.show)}
      onClick={change}
    >
      <span className={eye} />
    </Button>
  )
}
export function Password({
  inputProps,
  login,
  confirm,
}: {
  inputProps: OryNodeInputProps['inputProps']
  login: boolean
  confirm: boolean
}) {
  const intl = useIntl()
  const [visible, setVisible] = useState(false)
  const [second, setSecond] = useState(false)
  const [repeat, setRepeat] = useState('')
  const value = String(inputProps.value ?? '')
  const level = login ? null : strength(value)
  const mismatch = repeat.length > 0 && repeat !== value
  const paths = useContext(Destinations)
  const addon = login ? (
    <Link className={recover} href={paths.recovery}>
      {intl.formatMessage(messages.recovery)}
    </Link>
  ) : (
    <Reveal
      visible={visible}
      change={() => {
        setVisible(!visible)
      }}
    />
  )
  return (
    <>
      <div className={wrapper}>
        <Input
          {...inputProps}
          value={value}
          type={visible ? 'text' : 'password'}
          placeholder={intl.formatMessage(messages.password)}
          trailingAddon={login ? undefined : addon}
          inputStyle={login ? { paddingRight: 112 } : undefined}
        />
        <Condition match={login}>{addon}</Condition>
        {level && (
          <span className={outline} data-level={level}>
            <Condition match={level === 'strong'}>
              <span className={beam} />
            </Condition>
          </span>
        )}
        <Condition match={level === 'strong'}>
          <span className={flash} aria-hidden />
          <span className={sparks} aria-hidden>
            {particles.map((style) => (
              <i key={style['--angle' as keyof CSSProperties]} style={style} />
            ))}
          </span>
        </Condition>
        <span role='status' className={status}>
          {level && intl.formatMessage(messages[level])}
        </span>
      </div>
      <Condition match={confirm}>
        <Input
          ref={(node) => {
            node?.setCustomValidity(mismatch ? intl.formatMessage(messages.mismatch) : '')
          }}
          type={second ? 'text' : 'password'}
          required
          autoComplete='new-password'
          placeholder={intl.formatMessage(messages.confirm)}
          value={repeat}
          aria-invalid={mismatch}
          trailingAddon={
            <Reveal
              visible={second}
              change={() => {
                setSecond(!second)
              }}
            />
          }
          onChange={(event) => {
            setRepeat(event.target.value)
          }}
        />
        <Condition match={mismatch}>
          <span role='alert' className={notify}>
            {intl.formatMessage(messages.mismatch)}
          </span>
        </Condition>
      </Condition>
    </>
  )
}
