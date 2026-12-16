import type { CabinetPhotoUploadMutation } from '@serenity/api/serenity/public'

export type Photo = File | { id: string; url: string }
export interface UploadActions {
  upload: (
    name: string,
    type: string
  ) => Promise<NonNullable<CabinetPhotoUploadMutation['createUpload']['result']>>
  confirm: (id: string) => Promise<boolean>
}
export async function uploadImages(
  photos: ReadonlyArray<Photo>,
  actions: UploadActions,
  confirmed: WeakMap<File, string>
) {
  const attach = async (photo: Photo) => {
    if ('id' in photo) return photo.id
    const cached = confirmed.get(photo)
    if (cached) return cached
    const { url, id } = await actions.upload(photo.name, photo.type)
    const response = await fetch(url, {
      method: 'PUT',
      body: photo,
      headers: { 'Content-Type': photo.type },
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(60000),
    })
    if (!response.ok || !(await actions.confirm(id))) throw new Error('Upload failed')
    confirmed.set(photo, id)
    return id
  }

  const results = await Promise.allSettled(photos.map(attach))
  return results.map((result) => {
    if (result.status === 'rejected') throw new Error('Upload failed')
    return result.value
  })
}
