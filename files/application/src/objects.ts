import type { File }    from '@files/domain'

import type { Storage } from './ports/storage.js'

import { extname }      from 'node:path'

export const objectKey = ({ id, name }: Pick<File, 'id' | 'name'>) => id + extname(name)

export function unsigned(url: string) {
  const location = new URL(url)
  location.search = ''
  return location.href
}

export async function readable(storage: Storage, file: File) {
  const url = await storage.signedUrl(objectKey(file), { expiresIn: '15m' })
  return { ...file, url: unsigned(url) === file.url ? url : file.url }
}
