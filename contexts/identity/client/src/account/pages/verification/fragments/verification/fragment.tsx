import { FlowNode }         from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { useFlow }          from '@atls/next-identity-integration'
import { useSubmit }        from '@atls/next-identity-integration'
import React                from 'react'

import { Signature }        from '@serenity/ui/brand'
import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'
import { ThemeSwitch }      from '@serenity/ui/theme-switch'

import * as styles          from './styles.css.js'

export function VerificationFragment() {
  const { flow, loading } = useFlow()
  const { onSubmit, submitting } = useSubmit()
  const verified = flow?.state === 'passed_challenge'
  const error = flow?.ui.messages?.some((message) => message.type === 'error')
  const sent = flow?.state === 'sent_email'
  return (
    <main className={styles.page} data-serenity-surface>
      <header className={styles.header}>
        <Signature />
        <div className={styles.theme}>
          <ThemeSwitch />
        </div>
      </header>
      <section className={styles.card}>
        <h1 className={styles.title}>{verified ? 'Почта подтверждена' : 'Подтвердите почту'}</h1>
        {loading && <p role='status'>Проверяем ссылку…</p>}
        {verified && (
          <p role='status'>
            Адрес подтверждён. <a href='/profile/settings'>Перейти в настройки</a>
          </p>
        )}
        {!loading && !verified && (
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault()
              if (!submitting && flow) onSubmit({ method: 'link' })
            }}
          >
            {error && <p role='alert'>Ссылка недействительна или устарела. Запросите новую.</p>}
            {sent ? (
              <p role='status'>Проверьте почту и перейдите по ссылке в письме.</p>
            ) : (
              <p>Если письмо не пришло, укажите адрес ещё раз.</p>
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
            <FlowNodeMessages name='email'>
              {(notices) => (
                <div role='alert'>
                  {notices.some((notice) => notice.type === 'error') && 'Проверьте адрес почты'}
                </div>
              )}
            </FlowNodeMessages>
            <Button fullWidth type='submit' disabled={!flow || submitting}>
              Отправить письмо ещё раз
            </Button>
            <a href='/profile/settings'>Вернуться в настройки</a>
          </form>
        )}
      </section>
    </main>
  )
}
