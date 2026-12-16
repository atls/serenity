'use server'

import type { ProfileActions }           from '@identity/client/account/settings'

import { revalidatePath }                from 'next/cache'

import { SaveCabinetSpecialistDocument } from '@serenity/api/serenity/public'
import { CabinetPhotoUploadDocument }    from '@serenity/api/serenity/public'
import { ConfirmCabinetPhotoDocument }   from '@serenity/api/serenity/public'
import { SaveCabinetProfileDocument }    from '@serenity/api/serenity/public'
import { specialistSettings }            from '@collaboration/client/specialist/settings'

import { session }                       from '../session.js'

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

type Details = Parameters<ProfileActions['save']>[0]
type Client = Awaited<ReturnType<typeof session>>['client']

async function saveProfile(client: Client, details: Details, uploadId?: string) {
  const { firstName, lastName, address, phone, website } = details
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
      input: {
        firstName,
        lastName,
        address,
        phone,
        website,
        ...(uploadId ? { photoId: uploadId } : {}),
      },
    },
  })
  return Boolean(result.data?.updateProfile.result)
}

export async function save(owner: string, details: Details, uploadId?: string) {
  const { client, member } = await session()
  if (member.id !== owner || !(await saveProfile(client, details, uploadId))) return false
  revalidatePath('/settings')
  return true
}

export async function saveProfessional(
  owner: string,
  existing: boolean,
  details: Details,
  uploadId?: string,
  form?: FormData
): ReturnType<ProfileActions['save']> {
  const { client, member } = await session()
  if (member.id !== owner || member.profile?.type !== 'specialist' || !form) return false
  const input = specialistSettings(form, existing)
  if (input === null) return 'incomplete'
  if (!(await saveProfile(client, details, uploadId))) return false
  revalidatePath('/settings')
  if (!input) return true
  try {
    const { data } = await client.mutate({
      mutation: SaveCabinetSpecialistDocument,
      variables: { input },
    })
    return data?.updateSpecialist.result?.id === owner ? true : 'partial'
  } catch {
    return 'partial'
  }
}
