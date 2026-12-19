import { SearchInput }      from '@atls-ui-parts/input'
import { useEffect }        from 'react'
import { useEffectEvent }   from 'react'
import { useState }         from 'react'
import React                from 'react'

import { Button }           from '@serenity/ui/button'
import { Condition }        from '@ui/condition'
import { ArrowForwardIcon } from '@ui/icons'
import { quiet }            from '@serenity/ui/button'
import { appearance }       from '@serenity/ui/input'

import { container }        from './styles.css.js'
import { shapes }           from './styles.css.js'
import { submitButton }     from './styles.css.js'

const searchDelay = 500

interface SearchProps {
  defaultValue?: string
  onSearch?: (value: string) => void
  onSubmit?: (value: string) => void
  placeholder: string
  size?: keyof typeof shapes
}

export const Search = ({
  size = 'normal',
  defaultValue = '',
  placeholder,
  onSearch,
  onSubmit,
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

  return (
    <SearchInput
      aria-label={placeholder}
      placeholder={placeholder}
      appearance={appearance}
      shape={shapes[size]}
      className={container}
      value={value}
      trailingAddon={
        <Condition value={onSubmit}>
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
      onChange={(event) => {
        setValue(event.currentTarget.value)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' && !event.defaultPrevented && !event.nativeEvent.isComposing) {
          onSubmit?.(event.currentTarget.value)
        }
      }}
    />
  )
}
