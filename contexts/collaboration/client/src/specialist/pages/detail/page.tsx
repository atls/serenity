'use client'

import { useContext }    from 'react'
import React             from 'react'

import { AccessContext } from '@collaboration/client/access'

import { About }         from './fragments/about/fragment.js'
import { Feedback }      from './fragments/feedback/fragment.js'
import { Portfolio }     from './fragments/portfolio/fragment.js'
import { Profile }       from './fragments/profile.js'
import { Summary }       from './fragments/summary/fragment.js'
import { useSpecialist } from './hook/hook.js'

export function SpecialistPage({ id }: { id: string }) {
  const loginUrl = useContext(AccessContext)?.loginUrl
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
