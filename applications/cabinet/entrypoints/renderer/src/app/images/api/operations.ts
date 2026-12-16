import type { session }                from '../../session.js'

import { ConfirmCabinetPhotoDocument } from '@serenity/api/serenity/public'
import { CabinetPhotoUploadDocument }  from '@serenity/api/serenity/public'

type Client = Awaited<ReturnType<typeof session>>['client']

export async function upload(client: Client, name: string, type: string) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(type)) throw new Error('Invalid image')
  const { data } = await client.mutate({
    mutation: CabinetPhotoUploadDocument,
    variables: { input: { name, type } },
  })
  if (!data?.createUpload.result) throw new Error('Upload unavailable')
  return data.createUpload.result
}

export async function confirm(client: Client, id: string) {
  const { data } = await client.mutate({
    mutation: ConfirmCabinetPhotoDocument,
    variables: { input: { id } },
  })
  return data?.confirmUpload.result.id === id
}
