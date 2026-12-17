import type { Identity } from '@ory/kratos-client'

import { Configuration } from '@ory/kratos-client'
import { IdentityApi }   from '@ory/kratos-client'

import { legacyProfile } from './profile.js'

const pageSize = 100

function pages(endpoint: string) {
  const client = new IdentityApi(new Configuration({ basePath: endpoint.replace(/\/$/u, '') }))
  const seen = new Set<string>()
  let pageToken: string | undefined
  let done = false
  const next = async (): Promise<IteratorResult<Array<Identity>>> => {
    if (done) return { done: true, value: undefined }
    const response = await client.listIdentities(
      { pageSize, pageToken },
      { timeout: 10000, maxRedirects: 0 }
    )
    const { link } = response.headers
    const continuation =
      typeof link === 'string' ? /<([^>]+)>;\s*rel="next"/u.exec(link)?.[1] : undefined
    if (continuation) {
      const token = new URL(continuation, endpoint).searchParams.get('page_token')
      if (!token || seen.has(token)) throw new Error('Invalid Kratos page token')
      seen.add(token)
      pageToken = token
    } else done = true
    return { done: false, value: response.data }
  }
  return { [Symbol.asyncIterator]: () => ({ next }) }
}

export async function* legacyProfiles() {
  const endpoint = process.env.KRATOS_ADMIN_URL
  if (!endpoint) throw new Error('Missing KRATOS_ADMIN_URL')
  for await (const batch of pages(endpoint)) {
    for (const identity of batch) {
      const row = legacyProfile(identity)
      if (row) yield row
    }
  }
}
