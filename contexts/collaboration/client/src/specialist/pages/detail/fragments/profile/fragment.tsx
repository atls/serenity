'use client'

import type { SpecialistsQuery } from '@serenity/api/serenity/public'

import { useIntl }               from 'react-intl'
import React                     from 'react'

import { SpecialistsDetail }     from './view.js'
import { useContact }            from '../../../../../discussion/widgets/chat/index.js'
import { displayName }           from '../../../../entities/profile/index.js'
import messages                  from './messages.js'

export function Profile({
  specialist,
}: {
  specialist: SpecialistsQuery['specialists']['rows'][number]
}) {
  const intl = useIntl()
  const { contact, owner } = useContact()
  const name = displayName(specialist) || intl.formatMessage(messages.fallback)
  const photo = specialist.profile.photo?.url
  const onContact =
    contact && owner !== specialist.id
      ? () => {
          contact({ name, id: specialist.id, photo: photo ?? null })
        }
      : undefined
  return <SpecialistsDetail specialist={specialist} name={name} onContact={onContact} />
}
