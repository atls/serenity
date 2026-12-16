import type { Profiles }  from '@identity/application'
import type { Identity }  from '@ory/kratos-client'
import type { JsonPatch } from '@ory/kratos-client'

type Profile = Awaited<ReturnType<Profiles['load']>>
type Changes = Parameters<Profile['save']>[0]
const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value)

export function patch(
  identity: Identity,
  changes: Changes,
  role: Profile['account']['profile']['type']
): Array<JsonPatch> {
  const metadata: unknown = identity.metadata_public
  const values = { ...changes }
  const profile = record(metadata) ? metadata.profile : undefined
  if (role && (!record(profile) || profile.type !== role)) values.type = role
  if (!record(metadata))
    return [{ op: 'add', path: '/metadata_public', value: { profile: values } }]
  if (!record(profile)) return [{ op: 'add', path: '/metadata_public/profile', value: values }]
  const result: Array<JsonPatch> = []
  for (const [field, value] of Object.entries(values)) {
    const path = `/metadata_public/profile/${field}`
    if (record(profile[field]) && record(value)) {
      for (const [key, item] of Object.entries(value))
        result.push({ op: 'add', path: `${path}/${key}`, value: item })
    } else result.push({ op: 'add', path, value })
  }
  return result
}
