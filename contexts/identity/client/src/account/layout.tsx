import type { ReactNode }       from 'react'

import { useIntl }              from 'react-intl'
import React                    from 'react'

import { Condition }            from '@ui/condition'
import { ForwardArrowLeftIcon } from '@ui/icons'
import { LogoIcon }             from '@ui/icons'
import { Box }                  from '@ui/layout'
import { Column }               from '@ui/layout'
import { Layout }               from '@ui/layout'
import { Link }                 from '@ui/link'
import { Text }                 from '@ui/text'

export function AccountLayout({ back, children }: { back?: string; children: ReactNode }) {
  return (
    <Box bg='stardust' minHeight='100vh'>
      <Column>
        <Layout flexGrow={1} alignItems='center' px={[32, 44]} pt={12}>
          <Condition match={Boolean(back)}>
            <Link href={back}>
              <ForwardArrowLeftIcon width={18} height={18} />
            </Link>
          </Condition>
        </Layout>
        <Layout justifyContent='center'>
          <LogoIcon height='60px' width='156px' />
        </Layout>
        <Layout flexGrow={2} />
        <Layout justifyContent='center'>{children}</Layout>
        <Layout flexGrow={3} />
      </Column>
    </Box>
  )
}

export function LogoutError() {
  const intl = useIntl()
  return (
    <AccountLayout>
      <Text>
        {intl.formatMessage({
          id: 'account.logout.unavailable',
          defaultMessage: 'Не удалось выйти. Вернитесь на сайт и повторите попытку.',
        })}
      </Text>
    </AccountLayout>
  )
}
