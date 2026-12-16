'use server'

import { ConfirmCabinetPhotoDocument } from '@serenity/api/serenity/public'
import { CabinetPhotoUploadDocument }  from '@serenity/api/serenity/public'

import { session }                     from './session.js'

type Role = 'customer' | 'specialist'
async function account(owner: string, role: Role) {
  const { client, member } = await session()
  if (member.id !== owner || member.profile?.type !== role) throw new Error('Access denied')
  return client
}

export async function upload(owner: string, role: Role, name: string, type: string) {
  const client = await account(owner, role)
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(type)) throw new Error('Invalid image')
  const { data } = await client.mutate({
    mutation: CabinetPhotoUploadDocument,
    variables: { input: { name, type } },
  })
  if (!data?.createUpload.result) throw new Error('Upload unavailable')
  return data.createUpload.result
}

export async function confirm(owner: string, role: Role, id: string) {
  const client = await account(owner, role)
  const { data } = await client.mutate({
    mutation: ConfirmCabinetPhotoDocument,
    variables: { input: { id } },
  })
  return data?.confirmUpload.result.id === id
}
