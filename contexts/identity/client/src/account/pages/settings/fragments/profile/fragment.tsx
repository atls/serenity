'use client'

import type { ReactNode }      from 'react'
import type { SubmitEvent }    from 'react'

import type { ProfileActions } from '../../model/actions.js'
import type { Member }         from '../../model/member.js'

import { useEffect }           from 'react'
import { useState }            from 'react'
import { useRef }              from 'react'

import { Button }              from '@serenity/ui/button'
import { Input }               from '@serenity/ui/input'

import * as styles             from './styles.css.js'

const feedback = {
  saved: 'Изменения сохранены',
  error: 'Не удалось сохранить. Повторите попытку.',
  invalid: 'Укажите имя и фамилию',
  partial:
    'Личные данные сохранены. Не удалось сохранить профессиональные данные. Повторите попытку.',
  incomplete: 'Выберите основную специализацию и проверьте данные о работе.',
}

export function ProfileFragment({
  member,
  actions,
  children,
}: {
  member: Member
  actions: ProfileActions
  children?: ReactNode
}) {
  const { profile } = member
  const [file, setFile] = useState<File>()
  const [preview, setPreview] = useState<string>()
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<keyof typeof feedback | null>(null)
  const picker = useRef<HTMLInputElement>(null)
  const uploaded = useRef<{ file: File; id: string } | null>(null)
  useEffect(() => {
    if (!file) {
      setPreview(undefined)
      return undefined
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => {
      URL.revokeObjectURL(url)
    }
  }, [file])

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const field = (key: string) => {
      const entry = data.get(key)
      return typeof entry === 'string' ? entry.trim() : ''
    }
    const firstName = field('firstName')
    const lastName = field('lastName')
    if (!firstName || !lastName) {
      setStatus('invalid')
      return
    }
    setPending(true)
    setStatus(null)
    try {
      if (file && file !== uploaded.current?.file) {
        const { url, id } = await actions.upload(file.name, file.type)
        const response = await fetch(url, {
          method: 'PUT',
          body: file,
          headers: { 'Content-Type': file.type },
          credentials: 'omit',
          redirect: 'error',
          signal: AbortSignal.timeout(60000),
        })
        if (!response.ok) {
          setStatus('error')
          return
        }
        uploaded.current = { file, id }
      }
      const details = { firstName, lastName, phone: field('phone'), address: field('address') }
      const uploadId = file ? uploaded.current?.id : undefined
      const saved = children
        ? await actions.save({ ...details, website: field('website') }, uploadId, data)
        : await actions.save(details, uploadId)
      if (saved === 'incomplete') {
        setStatus('incomplete')
        return
      }
      if (!saved) {
        setStatus('error')
        return
      }
      uploaded.current = null
      setFile(undefined)
      if (picker.current) picker.current.value = ''
      setStatus(saved === 'partial' ? 'partial' : 'saved')
    } catch {
      setStatus('error')
    } finally {
      setPending(false)
    }
  }
  const photo = preview || profile?.photo?.url
  return (
    <form
      onChangeCapture={() => {
        setStatus(null)
      }}
      onSubmit={(event) => {
        submit(event).catch(() => {
          setStatus('error')
        })
      }}
    >
      <fieldset disabled={pending} className={styles.card}>
        <h2 className={styles.title}>Данные</h2>
        <div className={styles.fields}>
          <div className={styles.label}>
            <span id='label-firstName'>Имя</span>
            <Input
              aria-labelledby='label-firstName'
              id='profile-firstName'
              name='firstName'
              required
              autoComplete='given-name'
              placeholder='Введите'
              defaultValue={profile?.personalInformation.firstName}
            />
          </div>
          <div className={styles.label}>
            <span id='label-lastName'>Фамилия</span>
            <Input
              aria-labelledby='label-lastName'
              id='profile-lastName'
              name='lastName'
              required
              autoComplete='family-name'
              placeholder='Введите'
              defaultValue={profile?.personalInformation.lastName}
            />
          </div>
          <div className={styles.label}>
            <span id='label-phone'>Номер телефона</span>
            <Input
              aria-labelledby='label-phone'
              id='profile-phone'
              name='phone'
              type='tel'
              autoComplete='tel'
              placeholder='+7 (___) ___-__-__'
              defaultValue={profile?.contactInformation?.phone?.number ?? ''}
            />
          </div>
          {children && (
            <div className={styles.label}>
              <span id='label-website'>Сайт</span>
              <Input
                aria-labelledby='label-website'
                type='url'
                id='profile-website'
                name='website'
                autoComplete='url'
                placeholder='https://'
                defaultValue={profile?.website ?? ''}
              />
            </div>
          )}
          <div className={children ? styles.address : styles.label}>
            <span id='label-address'>Ваш город</span>
            <Input
              aria-labelledby='label-address'
              id='profile-address'
              name='address'
              autoComplete='address-level2'
              placeholder='Введите'
              defaultValue={profile?.address?.formatted ?? ''}
            />
          </div>
        </div>
      </fieldset>
      {children && (
        <fieldset className={styles.additional} disabled={pending}>
          {children}
        </fieldset>
      )}
      <fieldset disabled={pending} className={styles.picture}>
        <h2 className={styles.title}>Ваше фото</h2>
        <div className={styles.row}>
          <span
            role='img'
            aria-label='Фотография профиля'
            className={styles.avatar}
            style={photo ? { backgroundImage: `url("${photo}")` } : undefined}
          >
            {!photo && profile?.personalInformation.firstName.slice(0, 1)}
          </span>
          <input
            ref={picker}
            type='file'
            hidden
            accept='image/png,image/jpeg,image/webp'
            onChange={(event) => {
              const selected = event.currentTarget.files?.[0]
              if (selected) {
                setFile(selected)
                uploaded.current = null
              }
            }}
          />
          <Button type='button' onClick={() => picker.current?.click()}>
            {photo ? 'Заменить фото' : 'Добавить фото'}
          </Button>
        </div>
      </fieldset>
      <div className={styles.actions}>
        <Button type='submit' disabled={pending}>
          {pending ? 'Сохраняем…' : 'Сохранить изменения'}
        </Button>
        <span role='status' className={status === 'saved' ? styles.success : styles.error}>
          {status && feedback[status]}
        </span>
      </div>
    </form>
  )
}
