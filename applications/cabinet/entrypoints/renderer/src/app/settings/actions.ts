'use server'

import type { ProfileActions }        from '@identity/client/account/settings'

import { revalidatePath }             from 'next/cache'

import { SaveCabinetProfileDocument } from '@serenity/api/serenity/public'

import { session }                    from '../session.js'

export async function save(owner: string, details: Parameters<ProfileActions['save']>[0]) {
  const { client, member } = await session()
  if (member.id !== owner) return false
  const { firstName, lastName, address, phone } = details
  if (!firstName.trim() || !lastName.trim()) return false
  const result = await client.mutate({
    mutation: SaveCabinetProfileDocument,
    variables: {
      input: { firstName, lastName, address, phone },
    },
  })
  if (!result.data?.updateProfile.result) return false
  revalidatePath('/settings')
  return true
}
