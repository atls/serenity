import { notFound }              from 'next/navigation'

import { PortfolioPage }         from '@collaboration/client/specialist/portfolio'
import { metadata as portfolio } from '@collaboration/client/specialist/portfolio'

import { CabinetLayout }         from '../layout/view.js'
import { session }               from '../session.js'
import { links }                 from '../session.js'
import { works }                 from './works.js'

export const metadata = portfolio('title')

export default async function Portfolio() {
  const { client, member } = await session('/portfolio')
  if (member.profile?.type !== 'specialist') notFound()
  const items = await works(client, member.id)
  return (
    <CabinetLayout portfolio member={member} links={links()}>
      <PortfolioPage works={items} />
    </CabinetLayout>
  )
}
