'use server'

import { revalidatePath }          from 'next/cache'

import { AddCabinetWorkDocument }  from '@serenity/api/serenity/public'
import { EditCabinetWorkDocument } from '@serenity/api/serenity/public'

import { session }                 from '../session.js'
import { works }                   from './works.js'

export async function save(owner: string, id: string | null, name: string, images: Array<string>) {
  const { client, member } = await session('/portfolio')
  if (member.id !== owner || member.profile?.type !== 'specialist') return false
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    !Array.isArray(images) ||
    !images.length ||
    images.some((image) => typeof image !== 'string' || !image)
  )
    return false
  const input = { name: name.trim(), images }
  if (id === null) {
    const { data } = await client.mutate({ mutation: AddCabinetWorkDocument, variables: { input } })
    if (!data?.createPortfolio.result?.id) return false
  } else {
    if (!id || !(await works(client, owner, id))?.some((item) => item.id === id)) return false
    const { data } = await client.mutate({
      mutation: EditCabinetWorkDocument,
      variables: { input: { ...input, id } },
    })
    if (data?.updatePortfolio.result?.id !== id) return false
  }
  revalidatePath('/portfolio')
  return true
}
