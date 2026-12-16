'use client'

import type { ProfileActions } from '../../model/actions.js'
import type { Member }         from '../../model/member.js'

import { Avatar }              from '@serenity/ui/avatar'
import { Button }              from '@serenity/ui/button'
import { Input }               from '@serenity/ui/input'
import { Box }                 from '@serenity/ui/layout'
import { Grid }                from '@serenity/ui/layout'
import { Text }                from '@serenity/ui/text'
import { Title }               from '@serenity/ui/text'

import * as styles             from './styles.css.js'
import { useProfile }          from './hook/hook.js'

const feedback = {
  saved: 'Изменения сохранены',
  error: 'Не удалось сохранить. Повторите попытку.',
  invalid: 'Укажите имя и фамилию',
}

export function Profile({ member, actions }: { member: Member; actions: ProfileActions }) {
  const { profile } = member
  const { submit, status, pending, clear } = useProfile(actions)
  const photo = profile?.photo?.url
  return (
    <form onChange={clear} onSubmit={submit}>
      <fieldset disabled={pending} className={styles.card}>
        <Title level={2} className={styles.title}>
          Данные
        </Title>
        <Grid className={styles.fields}>
          <Grid className={styles.label}>
            <Text id='label-firstName'>Имя</Text>
            <Input
              aria-labelledby='label-firstName'
              id='profile-firstName'
              name='firstName'
              required
              autoComplete='given-name'
              placeholder='Введите'
              defaultValue={profile?.personalInformation.firstName}
            />
          </Grid>
          <Grid className={styles.label}>
            <Text id='label-lastName'>Фамилия</Text>
            <Input
              aria-labelledby='label-lastName'
              id='profile-lastName'
              name='lastName'
              required
              autoComplete='family-name'
              placeholder='Введите'
              defaultValue={profile?.personalInformation.lastName}
            />
          </Grid>
          <Grid className={styles.label}>
            <Text id='label-phone'>Номер телефона</Text>
            <Input
              aria-labelledby='label-phone'
              id='profile-phone'
              name='phone'
              type='tel'
              autoComplete='tel'
              placeholder='+7 (___) ___-__-__'
              defaultValue={profile?.contactInformation?.phone?.number ?? ''}
            />
          </Grid>
          <Grid className={styles.label}>
            <Text id='label-address'>Ваш город</Text>
            <Input
              aria-labelledby='label-address'
              id='profile-address'
              name='address'
              autoComplete='address-level2'
              placeholder='Введите'
              defaultValue={profile?.address?.formatted ?? ''}
            />
          </Grid>
        </Grid>
      </fieldset>
      <fieldset disabled={pending} className={styles.picture}>
        <Title level={2} className={styles.title}>
          Ваше фото
        </Title>
        <Box className={styles.row}>
          <Avatar
            alt='Фотография профиля'
            src={photo ?? undefined}
            name={profile?.personalInformation.firstName}
            size='var(--profile-photo-size)'
            className={styles.avatar}
          />
        </Box>
      </fieldset>
      <Box className={styles.actions}>
        <Button type='submit' disabled={pending}>
          {pending ? 'Сохраняем…' : 'Сохранить изменения'}
        </Button>
        <Text role='status' className={status === 'saved' ? styles.success : styles.error}>
          {status && feedback[status]}
        </Text>
      </Box>
    </form>
  )
}
