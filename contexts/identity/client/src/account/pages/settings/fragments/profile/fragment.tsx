'use client'

import type { ProfileActions } from '../../model/actions.js'
import type { Member }         from '../../model/member.js'

import { Button }              from '@serenity/ui/button'
import { Input }               from '@serenity/ui/input'

import * as styles             from './styles.css.js'
import { useProfile }          from './hook/hook.js'

const feedback = {
  saved: 'Изменения сохранены',
  error: 'Не удалось сохранить. Повторите попытку.',
  invalid: 'Укажите имя и фамилию',
}

export function Profile({ member, actions }: { member: Member; actions: ProfileActions }) {
  const { profile } = member
  const { picker, choose, preview, submit, status, pending, clear } = useProfile(actions)
  const photo = preview || profile?.photo?.url
  return (
    <form onChange={clear} onSubmit={submit}>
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
          <div className={styles.label}>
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
              if (selected) choose(selected)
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
