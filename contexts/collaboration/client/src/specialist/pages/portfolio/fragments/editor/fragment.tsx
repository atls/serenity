'use client'

import type { SubmitEvent }   from 'react'

import type { UploadActions } from '../../../../../image/features/attachments/index.js'
import type { Photo }         from '../../../../../image/features/attachments/index.js'
import type { Work }          from '../../model/work.js'

import { useState }           from 'react'
import { useRef }             from 'react'
import { useIntl }            from 'react-intl'
import React                  from 'react'

import { Button }             from '@serenity/ui/button'
import { Input }              from '@serenity/ui/input'

import * as styles            from './styles.css.js'
import { Photos }             from '../../../../../image/features/attachments/index.js'
import { uploadImages }       from '../../../../../image/features/attachments/index.js'
import { messages }           from '../../locales/messages.js'

export interface EditorProps {
  work?: Work
  actions: UploadActions & { save: (name: string, images: Array<string>) => Promise<boolean> }
}

export function Editor({ work, actions }: EditorProps) {
  const intl = useIntl()
  const [name, setName] = useState(work?.name ?? '')
  const [photos, setPhotos] = useState<Array<Photo>>(work?.images ?? [])
  const [status, setStatus] = useState<
    'badImage' | 'error' | 'invalid' | 'nameRequired' | 'pending' | null
  >(null)
  const pending = status === 'pending'
  const submitLabel = work ? messages.save : messages.add
  const uploaded = useRef(new WeakMap<File, string>())
  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    if (!name.trim()) {
      setStatus('nameRequired')
      return
    }
    if (!photos.length) {
      setStatus('invalid')
      return
    }
    setStatus('pending')
    const images = await uploadImages(photos, actions, uploaded.current)
    if (!(await actions.save(name.trim(), images))) {
      setStatus('error')
      return
    }
    window.location.replace('/portfolio')
  }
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
