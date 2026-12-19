import type { Specialist } from '@collaboration/client/specialist/detail/model'
import type { ReactNode }  from 'react'

import React               from 'react'

import { About }           from './fragments/about/fragment.js'
import { Feedback }        from './fragments/feedback/fragment.js'
import { Portfolio }       from './fragments/portfolio/fragment.js'
import { Profile }         from './fragments/profile.js'
import { Summary }         from './fragments/summary/fragment.js'

export function SpecialistPage({ item, contact }: { item: Specialist; contact?: ReactNode }) {
  return (
    <>
      <Summary item={item} contact={contact} />
      <Profile>
        <About item={item} />
        <Portfolio works={item.portfolio} />
        <Feedback item={item} />
      </Profile>
    </>
  )
}
