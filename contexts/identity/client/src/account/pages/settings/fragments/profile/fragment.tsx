'use client'

import type { ProfileActions } from '../../model/actions.js'
import type { Member }         from '../../model/member.js'

import { useIntl }             from 'react-intl'

import { Avatar }              from '@serenity/ui/avatar'
import { Button }              from '@serenity/ui/button'
import { Input }               from '@serenity/ui/input'
import { Box }                 from '@serenity/ui/layout'
import { Grid }                from '@serenity/ui/layout'
import { Text }                from '@serenity/ui/text'
import { Title }               from '@serenity/ui/text'

import * as styles             from './styles.css.js'
import { useProfile }          from './hook/hook.js'
import { messages }            from './locales/messages.js'

export function Profile({ member, actions }: { member: Member; actions: ProfileActions }) {
  const intl = useIntl()
  const { profile } = member
  const { submit, status, pending, clear } = useProfile(actions)
  const photo = profile?.photo?.url
  return (
    <form onChange={clear} onSubmit={submit}>
      <fieldset disabled={pending} className={styles.card}>
        <Title level={2} className={styles.title}>
          {intl.formatMessage(messages.data)}
        </Title>
        <Grid className={styles.fields}>
          <Grid className={styles.label}>
            <Text id='label-firstName'>{intl.formatMessage(messages.firstName)}</Text>
            <Input
              aria-labelledby='label-firstName'
              id='profile-firstName'
              name='firstName'
              required
              autoComplete='given-name'
              placeholder={intl.formatMessage(messages.placeholder)}
              defaultValue={profile?.personalInformation.firstName}
            />
          </Grid>
          <Grid className={styles.label}>
            <Text id='label-lastName'>{intl.formatMessage(messages.lastName)}</Text>
            <Input
              aria-labelledby='label-lastName'
              id='profile-lastName'
              name='lastName'
              required
              autoComplete='family-name'
              placeholder={intl.formatMessage(messages.placeholder)}
              defaultValue={profile?.personalInformation.lastName}
            />
          </Grid>
          <Grid className={styles.label}>
            <Text id='label-phone'>{intl.formatMessage(messages.phone)}</Text>
            <Input
              aria-labelledby='label-phone'
              id='profile-phone'
              name='phone'
              type='tel'
              autoComplete='tel'
              placeholder={intl.formatMessage(messages.phonePlaceholder)}
              defaultValue={profile?.contactInformation?.phone?.number ?? ''}
            />
          </Grid>
          <Grid className={styles.label}>
            <Text id='label-address'>{intl.formatMessage(messages.address)}</Text>
            <Input
              aria-labelledby='label-address'
              id='profile-address'
              name='address'
              autoComplete='address-level2'
              placeholder={intl.formatMessage(messages.placeholder)}
              defaultValue={profile?.address?.formatted ?? ''}
            />
          </Grid>
        </Grid>
      </fieldset>
      <fieldset disabled={pending} className={styles.picture}>
        <Title level={2} className={styles.title}>
          {intl.formatMessage(messages.picture)}
        </Title>
        <Box className={styles.row}>
          <Avatar
            alt={intl.formatMessage(messages.alt)}
            src={photo ?? undefined}
            name={profile?.personalInformation.firstName}
            size='var(--profile-photo-size)'
            className={styles.avatar}
          />
        </Box>
      </fieldset>
      <Box className={styles.actions}>
        <Button type='submit' disabled={pending}>
          {intl.formatMessage(pending ? messages.saving : messages.save)}
        </Button>
        <Text role='status' className={status === 'saved' ? styles.success : styles.error}>
          {status && intl.formatMessage(messages[status])}
        </Text>
      </Box>
    </form>
  )
}
