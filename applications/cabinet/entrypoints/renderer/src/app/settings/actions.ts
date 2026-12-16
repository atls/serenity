'use server'

import type { ProfileActions }         from '@identity/client/account/settings'

import { revalidatePath }              from 'next/cache'

import { CabinetPhotoUploadDocument }  from '@serenity/api/serenity/public'
import { ConfirmCabinetPhotoDocument } from '@serenity/api/serenity/public'
import { SaveCabinetProfileDocument }  from '@serenity/api/serenity/public'

import { session }                     from '../session.js'

export async function upload(owner: string, name: string, type: string) {
  const { client, member } = await session()
  if (member.id !== owner || !['image/png', 'image/jpeg', 'image/webp'].includes(type))
    throw new Error('Invalid upload')
  const { data } = await client.mutate({
    mutation: CabinetPhotoUploadDocument,
    variables: { input: { name, type } },
  })
  if (!data?.createUpload.result) throw new Error('Upload not available')
  return data.createUpload.result
}

export async function save(
  owner: string,
  details: Parameters<ProfileActions['save']>[0],
  uploadId?: string
) {
  const { client, member } = await session()
  if (member.id !== owner) return false
  const { firstName, lastName, address, phone } = details
  if (!firstName.trim() || !lastName.trim()) return false
  if (uploadId) {
    const { data } = await client.mutate({
      mutation: ConfirmCabinetPhotoDocument,
      variables: { input: { id: uploadId } },
    })
    if (data?.confirmUpload.result.id !== uploadId) return false
  }
  const result = await client.mutate({
    mutation: SaveCabinetProfileDocument,
    variables: {
      input: { firstName, lastName, address, phone, ...(uploadId ? { photoId: uploadId } : {}) },
    },
  })
  if (!result.data?.updateProfile.result) return false
  revalidatePath('/settings')
  return true
}
