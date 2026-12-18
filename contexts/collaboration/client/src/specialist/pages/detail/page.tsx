'use client'

import { useQuery }            from '@apollo/client/react'
import React                   from 'react'

import { SpecialistsDocument } from '@serenity/api/serenity/public'

import { About }               from './fragments/about/fragment.js'
import { Feedback }            from './fragments/feedback/fragment.js'
import { Portfolio }           from './fragments/portfolio/fragment.js'
import { Profile }             from './fragments/profile.js'
import { Summary }             from './fragments/summary/fragment.js'

export function SpecialistPage({ id, loginUrl }: { id: string; loginUrl: string }) {
  const { data } = useQuery(SpecialistsDocument, { variables: { filters: { id: [id] } } })
  const item = data?.specialists.rows.find((row) => row.id === id)
  if (!item) return null
  return (
    <>
      <Summary item={item} loginUrl={loginUrl} />
      <Profile>
        <About item={item} />
        <Portfolio works={item.portfolio} />
        <Feedback item={item} />
      </Profile>
    </>
  )
}
