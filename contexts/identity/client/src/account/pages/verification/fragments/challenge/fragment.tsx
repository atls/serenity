import { FlowNode }    from '@atls/next-identity-integration'
import { useFlowNode } from '@atls/next-identity-integration'
import { useFlow }     from '@atls/next-identity-integration'
import { useSubmit }   from '@atls/next-identity-integration'
import React           from 'react'

import { Signature }   from '@serenity/ui/brand'
import { Button }      from '@serenity/ui/button'
import { Input }       from '@serenity/ui/input'
import { Box }         from '@serenity/ui/layout'
import { Header }      from '@serenity/ui/layout'
import { Main }        from '@serenity/ui/layout'
import { Section }     from '@serenity/ui/layout'
import { Link }        from '@serenity/ui/link'
import { Paragraph }   from '@serenity/ui/text'
import { Title }       from '@serenity/ui/text'
import { ThemeSwitch } from '@serenity/ui/theme-switch'
import { typography }  from '@ui/theme/tokens'

import * as styles     from './styles.css.js'

export function Challenge() {
  const { flow, loading } = useFlow()
  const { onSubmit, submitting } = useSubmit()
  const email = useFlowNode('email')
  const verified = flow?.state === 'passed_challenge'
  const error = flow?.ui.messages?.some((message) => message.type === 'error')
  const sent = flow?.state === 'sent_email'
  return (
    <Main display='grid' className={styles.page} data-serenity-surface>
      <Header className={styles.header}>
        <Signature />
        <Box className={styles.theme}>
          <ThemeSwitch />
        </Box>
      </Header>
      <Section display='block' className={styles.card}>
        <Title className={styles.title} style={typography.heading.lg}>
          {verified ? 'Почта подтверждена' : 'Подтвердите почту'}
        </Title>
        {loading && (
          <Paragraph style={typography.body.md} className={styles.notice} role='status'>
            Проверяем ссылку…
          </Paragraph>
        )}
        {verified && (
          <Paragraph style={typography.body.md} className={styles.notice} role='status'>
            Адрес подтверждён.{' '}
            <Link className={styles.action} href='/profile/settings'>
              Перейти в настройки
            </Link>
          </Paragraph>
        )}
        {!loading && !verified && (
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault()
              if (!submitting && flow && email) onSubmit({ method: 'link' })
            }}
          >
            {error && (
              <Paragraph style={typography.body.md} className={styles.notice} role='alert'>
                Ссылка недействительна или устарела. Запросите новую.
              </Paragraph>
            )}
            {sent ? (
              <Paragraph style={typography.body.md} className={styles.notice} role='status'>
                Проверьте почту и перейдите по ссылке в письме.
              </Paragraph>
            ) : (
              <Paragraph style={typography.body.md} className={styles.notice}>
                Если письмо не пришло, укажите адрес ещё раз.
              </Paragraph>
            )}
            <FlowNode name='email'>
              {({ attributes }, value, change) => (
                <Input
                  {...attributes}
                  required
                  autoComplete='email'
                  type='email'
                  value={value}
                  placeholder='Ваша почта'
                  onChange={(event) => {
                    change(event.currentTarget.value)
                  }}
                />
              )}
            </FlowNode>
            {email?.messages.some((notice) => notice.type === 'error') && (
              <Paragraph style={typography.body.md} className={styles.notice} role='alert'>
                Проверьте адрес почты
              </Paragraph>
            )}
            <Button fullWidth type='submit' disabled={!flow || !email || submitting}>
              Отправить письмо ещё раз
            </Button>
            <Link className={styles.action} href='/profile/settings'>
              Вернуться в настройки
            </Link>
          </form>
        )}
      </Section>
    </Main>
  )
}
