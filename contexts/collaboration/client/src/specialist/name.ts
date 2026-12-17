interface Specialist {
  interaction?: { formOfWork?: string | null; name?: string | null } | null
  profile?: {
    personalInformation?: { firstName?: string | null; lastName?: string | null } | null
  } | null
}

export function displayName({ interaction, profile }: Specialist) {
  if (interaction?.formOfWork === 'company' && interaction.name?.trim())
    return interaction.name.trim()
  const person = profile?.personalInformation
  return [person?.firstName, person?.lastName].filter(Boolean).join(' ').trim()
}
