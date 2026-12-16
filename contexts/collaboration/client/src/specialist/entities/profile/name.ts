import type { PublicSpecialistFragment } from '@serenity/api/serenity/public'

export function displayName({
  profile,
  interaction,
}: Pick<PublicSpecialistFragment, 'interaction' | 'profile'>) {
  if (interaction?.formOfWork === 'company' && interaction.name?.trim())
    return interaction.name.trim()
  const { firstName, lastName } = profile.personalInformation
  return [firstName.trim(), lastName.trim()].filter(Boolean).join(' ')
}
