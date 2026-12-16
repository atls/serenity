import { notFound }            from 'next/navigation'
import { cache }               from 'react'

import { SpecialistPage }      from '@collaboration/client/specialist/detail'
import { SpecialistsDocument } from '@serenity/api/serenity/public'
import { metadata as detail }  from '@collaboration/client/specialist/detail'

import { Storefront }          from '../../storefront.js'
import { storefront }          from '../../request.js'

type Params = { params: Promise<{ id: string }> }

const loadSpecialist = cache(async (id: string) => {
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)) notFound()

  const { client, context, props } = await storefront()
  const { data } = await client.query({
    query: SpecialistsDocument,
    variables: { filters: { id: [id] } },
    context,
  })
  if (!data) throw new Error('Empty specialist response')
  const specialist = data.specialists.rows.find((row) => row.id === id.toLowerCase())
  if (!specialist) notFound()

  return { specialist, props }
})

export async function generateMetadata({ params }: Params) {
  const { id } = await params
  const { specialist } = await loadSpecialist(id)
  const {
    interaction,
    profile: { personalInformation },
  } = specialist
  return detail(
    interaction?.formOfWork === 'company' && interaction.name
      ? interaction.name
      : `${personalInformation.firstName} ${personalInformation.lastName}`.trim()
  )
}

export default async function Page({ params }: Params) {
  const { id } = await params
  const { specialist, props } = await loadSpecialist(id)
  return (
    <Storefront {...props()}>
      <SpecialistPage specialist={specialist} />
    </Storefront>
  )
}
