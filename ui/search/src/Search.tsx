import type { SelectProps as RcSelectProps } from 'rc-select'
import type { ComponentType }                from 'react'

import styled                                from '@emotion/styled'
import { useEffect }                         from 'react'
import { useRef }                            from 'react'
import { useState }                          from 'react'
import { switchProp }                        from 'styled-tools'
import React                                 from 'react'
import selectModule                          from 'rc-select'

import { ArrowForwardIcon }                  from '@ui/icons'
import { SearchIcon }                        from '@ui/icons'

import { dropdownClassName }                 from './styles.js'
import { selectSizeLarge }                   from './styles.js'
import { selectSizeNormal }                  from './styles.js'
import { selectStyles }                      from './styles.js'

// Node exposes the CommonJS namespace; webpack selects the package's ESM entry.
function resolveSelect(
  entry: ComponentType<RcSelectProps> | { default: ComponentType<RcSelectProps> }
) {
  return 'default' in entry ? entry.default : entry
}
const RcSelect = resolveSelect(selectModule)

interface IconProps {
  size: 'large' | 'normal'
}

const Container = styled.div({
  display: 'flex',
  position: 'relative',
  width: '100%',
})

const iconSize = switchProp('size', () => ({
  normal: {
    '@media (min-width: 40em)': {
      left: 20,
    },
  },
  large: {
    '@media (min-width: 40em)': {
      left: 24,
    },
  },
}))

const StyledSearchIcon = styled.div<IconProps>(
  {
    height: '100%',
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    top: 0,
    left: 16,
  },
  iconSize
)

const StyledSelect = styled(RcSelect as any)<any>(selectStyles, ({ size }) =>
  size === 'normal' ? selectSizeNormal : selectSizeLarge)

const doNothing = () => {
  // do nothing
}

export const Search = ({
  children,
  size = 'normal',
  showArrow = true,
  defaultValue = '',
  onSearch = doNothing,
  onSelect = doNothing,
  onSelectValue,
  ...props
}: any) => {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [value, setValue] = useState(defaultValue)

  useEffect(
    () => () => {
      clearTimeout(timer.current)
    },
    []
  )

  const fetchData = (query: string) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => onSearch(query), 500)
  }

  const onChange = (changedValue: string) => {
    setValue(changedValue)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.keyCode === 13) {
      if (onSelectValue) {
        onSelectValue(value)
      } else {
        onSelect(value)
      }
    }
  }

  return (
    <Container>
      <StyledSelect
        dropdownClassName={dropdownClassName}
        notFoundContent=''
        defaultActiveFirstOption={false}
        value={value}
        showSearch
        mode='combobox'
        suffixIcon={
          showArrow ? (
            <ArrowForwardIcon
              width={24}
              height={24}
              onClick={() => (onSelectValue ? onSelectValue(value) : onSelect(value))}
            />
          ) : null
        }
        onSearch={fetchData}
        onSelect={onSelect}
        onChange={onChange}
        onInputKeyDown={onKeyDown}
        {...props}
      >
        {children}
      </StyledSelect>
      <StyledSearchIcon size={size}>
        <SearchIcon width={size === 'normal' ? 20 : 24} height={size === 'normal' ? 20 : 24} />
      </StyledSearchIcon>
    </Container>
  )
}
