import { useFlow }  from '@atls/next-identity-integration'
import { useValue } from '@atls/next-identity-integration'
import { useState } from 'react'

const isRole = (value: unknown) => value === 'specialist' || value === 'customer'

export const useRoleChoice = () => {
  const { flow } = useFlow()
  const [value, setValue] = useValue('traits.role')
  const [attempted, setAttempted] = useState(false)
  const identity = flow && 'identity' in flow ? flow.identity : undefined
  const metadata: unknown = identity?.metadata_public
  const profile: unknown =
    metadata && typeof metadata === 'object' && 'profile' in metadata ? metadata.profile : null
  const traits: unknown = identity?.traits
  const existing =
    (profile && typeof profile === 'object' && 'type' in profile && isRole(profile.type)) ||
    (traits && typeof traits === 'object' && 'role' in traits && isRole(traits.role))
  const selected = isRole(value) ? value : undefined
  const validate = () => {
    if (existing || selected) return true
    setAttempted(true)
    return false
  }
  return {
    selected,
    choose: setValue,
    invalid: attempted && !selected,
    required: Boolean(flow) && !existing,
    validate,
  }
}
