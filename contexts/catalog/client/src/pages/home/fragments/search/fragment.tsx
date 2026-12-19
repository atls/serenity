'use client'

import { useIntl }             from 'react-intl'
import React                   from 'react'

import { Box }                 from '@serenity/ui/layout'
import { Search }              from '@serenity/ui/search'
import { Title }               from '@serenity/ui/text'

import { useSpecialistSearch } from './hook/hook.js'
import { hero }                from './styles.css.js'
import { headline }            from './styles.css.js'
import messages                from './locales/messages.js'

export function SearchFragment() {
  const intl = useIntl()
  const submitQuery = useSpecialistSearch()
  return (
    <Box className={hero} flexDirection='column'>
      <Title className={headline}>{intl.formatMessage(messages.collected)}</Title>
      <Search
        placeholder={intl.formatMessage(messages.looking)}
        size='large'
        onSubmit={submitQuery}
      />
    </Box>
  )
}
