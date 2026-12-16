'use client'

import type { EditorProps } from './hook/hook.js'

import { useIntl }          from 'react-intl'
import React                from 'react'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'

import * as styles          from './styles.css.js'
import { Photos }           from '../../../../../image/features/attachments/index.js'
import { messages }         from '../../locales/messages.js'
import { useEditor }        from './hook/hook.js'

export function Editor({ work, actions }: EditorProps) {
  const intl = useIntl()
  const { name, setName, photos, setPhotos, pending, status, setStatus, submit } = useEditor({
    work,
    actions,
  })
  const submitLabel = work ? messages.save : messages.add
  return (
    <>
      <h1 className={styles.title}>{intl.formatMessage(work ? messages.edit : messages.create)}</h1>
      <form
        className={styles.form}
        onChangeCapture={() => {
          if (!pending) setStatus(null)
        }}
        onSubmit={(event) => {
          submit(event).catch(() => {
            setStatus('error')
          })
        }}
      >
        <fieldset className={styles.content} disabled={pending}>
          <section className={styles.card}>
            <h2 id='work-title'>{intl.formatMessage(messages.label)}</h2>
            <Input
              name='name'
              aria-labelledby='work-title'
              placeholder={intl.formatMessage(messages.placeholder)}
              required
              value={name}
              onChange={(event) => {
                setName(event.currentTarget.value)
              }}
            />
          </section>
          <section className={styles.card}>
            <h2>{intl.formatMessage(messages.images)}</h2>
            <p>{intl.formatMessage(messages.imagesHint)}</p>
            <Photos
              className={styles.thumbnails}
              photos={photos}
              label={intl.formatMessage(messages.pick)}
              change={(items) => {
                setPhotos(items)
                setStatus(null)
              }}
              invalid={() => {
                setStatus('badImage')
              }}
            />
          </section>
        </fieldset>
        <aside className={styles.aside}>
          <p>{intl.formatMessage(messages.note)}</p>
          <Button fullWidth disabled={pending} type='submit'>
            {intl.formatMessage(pending ? messages.pending : submitLabel)}
          </Button>
          {status && !pending && <span role='alert'>{intl.formatMessage(messages[status])}</span>}
          <a href='/portfolio'>{intl.formatMessage(messages.cancel)}</a>
        </aside>
      </form>
    </>
  )
}
