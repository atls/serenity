'use client'

import type { CSSProperties } from 'react'
import type { SubmitEvent }   from 'react'

import type { Photo }         from '../../../../../image/features/attachments/index.js'
import type { EditorProps }   from '../../model/editor.js'

import { useState }           from 'react'
import { useRef }             from 'react'
import { useIntl }            from 'react-intl'
import React                  from 'react'

import { Button }             from '@serenity/ui/button'
import { Input }              from '@serenity/ui/input'

import * as styles            from './styles.css.js'
import { Photos }             from '../../../../../image/features/attachments/index.js'
import { Questions }          from './questions.js'
import { uploadImages }       from '../../../../../image/features/attachments/index.js'
import { messages }           from '../../locales/messages.js'
import { validBudget }        from '../../model/budget.js'
import { maxBudget }          from '../../model/budget.js'
import { forCategory }        from '../../model/worksheet.js'
import { restore }            from '../../model/worksheet.js'
import { serialize }          from '../../model/worksheet.js'

const icons: CSSProperties & Record<`--draft-${string}`, string> = {
  '--draft-arrow': `url("${new URL('./assets/arrow.svg', import.meta.url).pathname}")`,
  '--draft-attachment': `url("${new URL('./assets/attachment.svg', import.meta.url).pathname}")`,
  '--draft-checked': `url("${new URL('./assets/checked.svg', import.meta.url).pathname}")`,
  '--draft-selected': `url("${new URL('./assets/selected.svg', import.meta.url).pathname}")`,
  '--draft-option': `url("${new URL('./assets/option.svg', import.meta.url).pathname}")`,
  '--draft-handle': `url("${new URL('./assets/handle.svg', import.meta.url).pathname}")`,
}

function field(form: FormData, key: string) {
  const value = form.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export function Editor({ draft, groups, actions, contact }: EditorProps) {
  const intl = useIntl()
  const [groupId, setGroupId] = useState('')
  const [categoryId, setCategoryId] = useState(draft?.category.id ?? '')
  const [answers, setAnswers] = useState(() => {
    const saved = restore(draft?.worksheet || '{}')
    return draft && !saved.type ? forCategory(draft.category.name) : saved
  })
  const [photos, setPhotos] = useState<Array<Photo>>(draft?.photos ?? [])
  const [budget, setBudget] = useState(String(draft?.budget ?? 0))
  const [status, setStatus] = useState<
    'badImage' | 'error' | 'invalid' | 'pending' | 'publishError' | 'publishing' | 'saved' | null
  >(null)
  const [dirty, setDirty] = useState(false)
  const [published, setPublished] = useState<string>()
  const publishing = status === 'publishing'
  const pending = status === 'pending' || publishing
  const publish = async () => {
    if (!actions.publish || pending || dirty || !draft) return
    setStatus('publishing')
    const url = await actions.publish()
    if (url) setPublished(url)
    else setStatus('publishError')
  }
  const uploaded = useRef(new WeakMap<File, string>())
  const group = groups.find((item) => item.id === groupId)

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    const form = new FormData(event.currentTarget)
    const name = field(form, 'name')
    const address = field(form, 'address')
    if (!categoryId || !name || !address || !budget || !validBudget(Number(budget))) {
      setStatus('invalid')
      return
    }
    setStatus('pending')
    try {
      const ids = await uploadImages(photos, actions, uploaded.current)
      const id = await actions.save({
        name,
        address,
        categoryId,
        budget: Number(budget),
        description: field(form, 'description'),
        beginningOfWork: 'soon',
        legalEntitiesOnly: form.has('business'),
        photos: ids,
        worksheet: serialize(answers),
      })
      if (!id) {
        setStatus('error')
        return
      }
      if (!draft) {
        window.location.replace(`/projects/${encodeURIComponent(id)}/edit`)
        return
      }
      setDirty(false)
      setStatus('saved')
    } catch {
      setStatus('error')
    }
  }

  if (published)
    return (
      <section className={styles.card}>
        <h2 role='status'>{intl.formatMessage(messages.published)}</h2>
        <a href={published}>{intl.formatMessage(messages.open)}</a>
        <a href='/projects'>{intl.formatMessage(messages.myOrders)}</a>
      </section>
    )
  return (
    <form
      className={styles.editor}
      style={icons}
      onChangeCapture={() => {
        if (!pending) {
          setStatus(null)
          setDirty(true)
        }
      }}
      onSubmit={(event) => {
        submit(event).catch(() => {
          setStatus('error')
        })
      }}
    >
      <fieldset disabled={pending} className={styles.content}>
        <section className={styles.card}>
          <h2>{intl.formatMessage(messages.category)}</h2>
          {draft ? (
            <>
              <strong>{draft.category.name}</strong>
              <p>{intl.formatMessage(messages.readOnly)}</p>
            </>
          ) : (
            <>
              <div className={styles.fields}>
                <label className={styles.label} htmlFor='draft-group'>
                  {intl.formatMessage(messages.group)}
                  <select
                    id='draft-group'
                    value={groupId}
                    onChange={(event) => {
                      setGroupId(event.target.value)
                      setCategoryId('')
                      setAnswers({})
                    }}
                  >
                    <option value=''>{intl.formatMessage(messages.choose)}</option>
                    {groups.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.label} htmlFor='draft-service'>
                  {intl.formatMessage(messages.service)}
                  <select
                    id='draft-service'
                    disabled={!group}
                    value={categoryId}
                    onChange={(event) => {
                      const category = group?.children.find(
                        (item) => item.id === event.target.value
                      )
                      setCategoryId(category?.id ?? '')
                      setAnswers(forCategory(category?.name ?? ''))
                    }}
                  >
                    <option value=''>{intl.formatMessage(messages.choose)}</option>
                    {group?.children.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {!groups.length && <p role='alert'>{intl.formatMessage(messages.empty)}</p>}
            </>
          )}
          <label className={styles.label} htmlFor='draft-name'>
            {intl.formatMessage(messages.name)}
            <Input
              id='draft-name'
              name='name'
              required
              defaultValue={draft?.name}
              placeholder={intl.formatMessage(messages.name)}
            />
          </label>
        </section>
        <section className={styles.card}>
          <h2>{intl.formatMessage(messages.questions)}</h2>
          <Questions answers={answers} change={setAnswers} />
          <label className={styles.label} htmlFor='draft-comment'>
            {intl.formatMessage(messages.comment)}
            <textarea
              id='draft-comment'
              name='description'
              rows={4}
              defaultValue={draft?.description ?? ''}
            />
          </label>
          <Photos
            label={intl.formatMessage(messages.image)}
            className={styles.attachments}
            photos={photos}
            change={(items) => {
              setDirty(true)
              setPhotos(items)
              setStatus(null)
            }}
            invalid={() => {
              setStatus('badImage')
            }}
          />
        </section>
        <section className={styles.card}>
          <h2>{intl.formatMessage(messages.details)}</h2>
          <label className={styles.label} htmlFor='draft-address'>
            {intl.formatMessage(messages.address)}
            <Input
              id='draft-address'
              name='address'
              required
              defaultValue={draft?.address.formatted ?? ''}
              placeholder={intl.formatMessage(messages.address)}
            />
          </label>
          <div className={styles.fields}>
            <label className={styles.label} htmlFor='draft-when'>
              {intl.formatMessage(messages.when)}
              <select id='draft-when' defaultValue='soon'>
                <option value='soon'>{intl.formatMessage(messages.soon)}</option>
              </select>
            </label>
            <div className={styles.label}>
              <label htmlFor='draft-budget'>{intl.formatMessage(messages.budget)}</label>
              <Input
                id='draft-budget'
                aria-label={intl.formatMessage(messages.budget)}
                min='0'
                max={maxBudget}
                step='1'
                required
                type='number'
                name='budget'
                value={budget}
                placeholder='ATLS Coin'
                onChange={(event) => {
                  setBudget(event.currentTarget.value)
                }}
              />
              <input
                aria-label='ATLS Coin'
                type='range'
                min='0'
                max='600000'
                value={Number(budget)}
                onChange={(event) => {
                  setBudget(event.currentTarget.value)
                }}
              />
            </div>
          </div>
          <div className={styles.fields}>
            <label className={styles.label} htmlFor='draft-contact'>
              {intl.formatMessage(messages.contact)}
              <Input
                id='draft-contact'
                readOnly
                value={contact.name}
                placeholder={intl.formatMessage(messages.contact)}
              />
            </label>
            <label className={styles.label} htmlFor='draft-phone'>
              {intl.formatMessage(messages.phone)}
              <Input
                id='draft-phone'
                readOnly
                value={contact.phone}
                placeholder={intl.formatMessage(messages.phone)}
              />
            </label>
          </div>
          <a href='/settings' target='_blank' rel='noreferrer'>
            {intl.formatMessage(messages.profile)}
          </a>
          <label className={styles.option} htmlFor='draft-business'>
            <input
              id='draft-business'
              type='checkbox'
              name='business'
              defaultChecked={draft?.legalEntitiesOnly}
            />
            {intl.formatMessage(messages.business)}
          </label>
        </section>
      </fieldset>
      <aside className={styles.aside}>
        <p>{intl.formatMessage(messages.note)}</p>
        <Button
          fullWidth
          selected={Boolean(draft)}
          type='submit'
          disabled={pending || (!draft && !groups.length)}
        >
          {intl.formatMessage(status === 'pending' ? messages.pending : messages.save)}
        </Button>
        {draft && actions.publish && (
          <>
            <Button
              type='button'
              fullWidth
              disabled={pending || dirty}
              onClick={() => {
                publish().catch(() => {
                  setStatus('publishError')
                })
              }}
            >
              {intl.formatMessage(publishing ? messages.publishing : messages.publish)}
            </Button>
            {dirty && <p>{intl.formatMessage(messages.unsaved)}</p>}
          </>
        )}
        {status && !pending && (
          <p role={status === 'saved' ? 'status' : 'alert'}>
            {intl.formatMessage(messages[status])}
          </p>
        )}
      </aside>
    </form>
  )
}
