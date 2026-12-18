'use client'

import React             from 'react'

import { About }         from './fragments/about/fragment.js'
import { Feedback }      from './fragments/feedback/fragment.js'
import { Portfolio }     from './fragments/portfolio/fragment.js'
import { Profile }       from './fragments/profile.js'
import { Summary }       from './fragments/summary/fragment.js'
import { useSpecialist } from './hook/hook.js'

export function SpecialistPage({ id, loginUrl }: { id: string; loginUrl: string }) {
  const item = useSpecialist(id)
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
