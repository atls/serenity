const role = (value: unknown) => (value === 'customer' || value === 'specialist' ? value : '')

export const profileRole = (profile: unknown, traits: unknown) => {
  const saved =
    profile && typeof profile === 'object' && 'type' in profile ? role(profile.type) : ''
  if (saved) return saved
  return traits && typeof traits === 'object' && 'role' in traits ? role(traits.role) : ''
}
