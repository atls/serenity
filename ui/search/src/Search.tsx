import { useEffect, useRef, useState }         from 'react'
import { switchProp }       from 'styled-tools'
import selectModule from 'rc-select'
import React                from 'react'

import { ArrowForwardIcon } from '@ui/icons'
import { SearchIcon }       from '@ui/icons'
import styled               from '@emotion/styled'

import { dropdownClassName } from './styles.js'
import { selectSizeLarge }  from './styles.js'
import { selectSizeNormal } from './styles.js'
import { selectStyles }     from './styles.js'

// Node exposes the CommonJS namespace; webpack selects the package's ESM entry.
const entry: typeof selectModule | { default: typeof selectModule } = selectModule
const RcSelect = 'default' in entry ? (entry as { default: typeof selectModule }).default : entry

interface IconProps {
  size: 'normal' | 'large'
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

  useEffect(() => () => clearTimeout(timer.current), [])

  const fetchData = (query: string) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => onSearch(query), 500)
  }

  const onChange = (changValue) => setValue(changValue)

  const onKeyDown = (e) => {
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
        onSearch={fetchData}
        onSelect={onSelect}
        onChange={onChange}
        suffixIcon={showArrow ? (
          <ArrowForwardIcon
            width={24}
            height={24}
            onClick={() => (onSelectValue ? onSelectValue(value) : onSelect(value))}
          />
        ) : null}
        notFoundContent=''
        defaultActiveFirstOption={false}
        value={value}
        onInputKeyDown={onKeyDown}
        showSearch
        mode='combobox'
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
