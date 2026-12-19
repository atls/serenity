import type { SelectProps as RcSelectProps } from '@rc-component/select'
import type { ComponentType }                from 'react'

import { SearchInput }                       from '@atls-ui-parts/input'
import selectModule                          from '@rc-component/select'
import { useEffect }                         from 'react'
import { useEffectEvent }                    from 'react'
import { useState }                          from 'react'
import React                                 from 'react'

import { Button }                            from '@serenity/ui/button'
import { Condition }                         from '@ui/condition'
import { ArrowForwardIcon }                  from '@ui/icons'

import { quiet }                             from '../button/appearance.js'
import { appearance }                        from '../input/appearance.js'
import { container }                         from './styles.css.js'
import { dropdownClassName }                 from './styles.css.js'
import { shapes }                            from './styles.css.js'
import { submitButton }                      from './styles.css.js'

function resolveSelect(
  entry: ComponentType<RcSelectProps<string>> | { default: ComponentType<RcSelectProps<string>> }
) {
  return 'default' in entry ? entry.default : entry
}

const RcSelect = resolveSelect(selectModule)
const searchDelay = 500

interface SearchProps {
  autoFocus?: boolean
  children?: React.ReactNode
  defaultValue?: string
  onSearch?: (value: string) => void
  onSelect?: (value: string) => void
  onSelectValue?: (value: string) => void
  placeholder: string
  size?: keyof typeof shapes
}

export const Search = ({
  children,
  size = 'normal',
  defaultValue = '',
  autoFocus,
  placeholder,
  onSearch,
  onSelect,
  onSelectValue,
}: SearchProps) => {
  const [value, setValue] = useState(defaultValue)
  const [submitted, setSubmitted] = useState(defaultValue)
  const [previous, setPrevious] = useState(defaultValue)

  if (previous !== defaultValue) {
    setPrevious(defaultValue)
    if (defaultValue !== submitted) {
      setSubmitted(defaultValue)
      setValue(defaultValue)
    }
  }

  const liveSearch = Boolean(onSearch)
  const search = useEffectEvent((text: string) => {
    setSubmitted(text)
    onSearch?.(text)
  })

  useEffect(() => {
    if (!liveSearch || value === submitted) return undefined

    const timer = setTimeout(() => {
      search(value)
    }, searchDelay)
    return () => {
      clearTimeout(timer)
    }
  }, [value, submitted, liveSearch])

  const inputProps = {
    'aria-label': placeholder,
    placeholder,
    appearance,
    shape: shapes[size],
  }

  if (!children) {
    return (
      <SearchInput
        {...inputProps}
        className={container}
        value={value}
        onChange={(event) => {
          setValue(event.currentTarget.value)
        }}
      />
    )
  }

  const field = (
    <SearchInput
      {...inputProps}
      trailingAddon={
        <Condition value={onSelectValue}>
          {(submit) => (
            <Button
              appearance={quiet}
              type='button'
              shape={submitButton}
              aria-label={placeholder}
              onClick={() => {
                submit(value)
              }}
            >
              <ArrowForwardIcon color='currentColor' width={24} height={24} />
            </Button>
          )}
        </Condition>
      }
    />
  )

  return (
    <RcSelect
      className={container}
      popupClassName={dropdownClassName}
      components={{ input: field }}
      notFoundContent={null}
      autoFocus={autoFocus}
      defaultActiveFirstOption={false}
      value={value}
      mode='combobox'
      listHeight={150}
      showSearch={{ filterOption: true, optionFilterProp: 'label' }}
      onSelect={onSelect}
      onChange={setValue}
      onKeyDown={(event) => {
        if (
          event.key === 'Enter' &&
          !event.defaultPrevented &&
          !event.nativeEvent.isComposing &&
          event.target instanceof HTMLInputElement
        ) {
          onSelectValue?.(value)
        }
      }}
    >
      {children}
    </RcSelect>
  )
}
