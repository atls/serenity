'use client'

import { useQuery }            from '@apollo/client/react'
import { useIntl }             from 'react-intl'
import React                   from 'react'

import { SpecialistsDocument } from '@serenity/api/serenity/public'

import { SpecialistsDetail }   from './view.js'
export function SpecialistPage({ id, loginUrl }: { id: string; loginUrl: string }) {
  const intl = useIntl()
  const { data } = useQuery(SpecialistsDocument, { variables: { filters: { id: [id] } } })
  const item = data?.specialists.rows.find((row) => row.id === id)
  return item ? <SpecialistsDetail intl={intl} item={item} loginUrl={loginUrl} /> : null
}
