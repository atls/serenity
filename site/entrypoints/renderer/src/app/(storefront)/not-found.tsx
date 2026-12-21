'use client'

import { useIntl } from 'react-intl'

import { Box }     from '@serenity/ui/layout'
import { Link }    from '@serenity/ui/link'
import { Title }   from '@serenity/ui/text'

export default function NotFound() {
  const intl = useIntl()
  return (
    <Box flexDirection='column' alignItems='center' justifyContent='center' gap='g24' flexGrow={1}>
      <Title>
        {intl.formatMessage({
          id: 'storefront.notFound.title',
          defaultMessage: 'Страница не найдена',
        })}
      </Title>
      <Link href='/'>
        {intl.formatMessage({ id: 'storefront.notFound.home', defaultMessage: 'На главную' })}
      </Link>
    </Box>
  )
}
