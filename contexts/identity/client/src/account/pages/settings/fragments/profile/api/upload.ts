import type { ProfileActions } from '../../../model/actions.js'

export async function uploadPhoto(file: File, upload: ProfileActions['upload']) {
  const { url, id } = await upload(file.name, file.type)
  const response = await fetch(url, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type },
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(60000),
  })
  return response.ok ? id : undefined
}
