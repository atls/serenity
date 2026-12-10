import { useRouter }   from 'next/router.js'
import { useCallback } from 'react'
import { useIntl }     from 'react-intl'
import React           from 'react'

import { Main }        from './Main.js'
import { useData }     from './useData.js'

const MainFragment = () => {
  const intl = useIntl()
  const data = useData()
  const router = useRouter()

  const onSelectOption = useCallback(
    (value: string) => {
      router.push(value ? `/specialists?catId=${value}` : '/specialists')
    },
    [router]
  )

  const onSelectValue = useCallback(
    (value: string) => {
      router.push(value ? `/specialists?q=${value}` : '/specialists')
    },
    [router]
  )

  return (
    <Main intl={intl} data={data} onSelectOption={onSelectOption} onSelectValue={onSelectValue} />
  )
}

export default MainFragment
