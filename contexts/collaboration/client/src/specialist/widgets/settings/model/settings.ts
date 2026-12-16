import type { UpdateSpecialistInput } from '@serenity/api/serenity/public'

export function specialistSettings(
  form: FormData,
  existing: boolean
): UpdateSpecialistInput | null | undefined {
  const field = (name: string) => {
    const value = form.get(name)
    return typeof value === 'string' ? value.trim() : ''
  }
  const ids = (name: string) =>
    form
      .getAll(name)
      .filter((value): value is string => typeof value === 'string' && value.length > 0)
  const formOfWork = field('formOfWork')
  const description = field('description')
  const mainSpecialisation = ids('mainSpecialisation')
  const additionalSpecialisation = ids('additionalSpecialisation')
  if (
    !existing &&
    !description &&
    !mainSpecialisation.length &&
    !additionalSpecialisation.length &&
    formOfWork === 'person'
  )
    return undefined
  const selected = [...mainSpecialisation, ...additionalSpecialisation]
  if (!mainSpecialisation.length || new Set(selected).size !== selected.length) return null
  const details = { formOfWork, description, mainSpecialisation, additionalSpecialisation }
  if (formOfWork === 'person') return details
  if (formOfWork !== 'company') return null
  const companyName = field('companyName')
  const numberOfEmployees = field('numberOfEmployees')
  if (!companyName || !numberOfEmployees) return null
  return { ...details, companyName, numberOfEmployees }
}
