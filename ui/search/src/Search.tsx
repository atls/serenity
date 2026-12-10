import type { SelectProps as RcSelectProps } from '@rc-component/select'
import type { ComponentType }                from 'react'

import styled                                from '@emotion/styled'
import selectModule                          from '@rc-component/select'
import { useEffect }                         from 'react'
import { useRef }                            from 'react'
import { useState }                          from 'react'
import { switchProp }                        from 'styled-tools'
import React                                 from 'react'

import { ArrowForwardIcon }                  from '@ui/icons'
import { SearchIcon }                        from '@ui/icons'

import { dropdownClassName }                 from './styles.js'
import { selectSizeLarge }                   from './styles.js'
import { selectSizeNormal }                  from './styles.js'
import { selectStyles }                      from './styles.js'

// Node exposes the CommonJS namespace; webpack selects the package's ESM entry.
function resolveSelect(
  entry: ComponentType<RcSelectProps<string>> | { default: ComponentType<RcSelectProps<string>> }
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

const StyledSelect = styled(RcSelect)<{ size?: IconProps['size'] }>(selectStyles, ({ size }) =>
  size === 'normal' ? selectSizeNormal : selectSizeLarge)

interface SearchProps extends Omit<
  RcSelectProps<string>,
  'defaultValue' | 'onSearch' | 'onSelect'
> {
  defaultValue?: string
  label?: string
  onSearch?: (value: string) => void
  onSelect?: (value: string) => void
  onSelectValue?: (value: string) => void
  showArrow?: boolean
  size?: IconProps['size']
}

const doNothing = (): void => undefined

export const Search = ({
  children,
  size = 'normal',
  showArrow = true,
  showSearch = true,
  defaultValue = '',
  onSearch = doNothing,
  onSelect = doNothing,
  onSelectValue,
  ...props
}: SearchProps) => {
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
    timer.current = setTimeout(() => {
      onSearch(query)
    }, 500)
  }

  const onChange = (changedValue: string) => {
    setValue(changedValue)
  }

  const submitValue = () => {
    if (onSelectValue) {
      onSelectValue(value)
    } else {
      onSelect(value)
    }
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key === 'Enter') {
      submitValue()
    }
  }

  return (
    <Container>
      <StyledSelect
        popupClassName={dropdownClassName}
        notFoundContent=''
        defaultActiveFirstOption={false}
        value={value}
        mode='combobox'
        showSearch={
          showSearch && {
            ...(typeof showSearch === 'object' ? showSearch : {}),
            onSearch: fetchData,
          }
        }
        suffix={
          showArrow ? <ArrowForwardIcon width={24} height={24} onClick={submitValue} /> : null
        }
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
