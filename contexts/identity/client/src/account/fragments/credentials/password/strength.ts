// Visual feedback only. Kratos makes the acceptance decision on submit.
export function strength(value: string) {
  if (!value) return null
  if (value.length < 8) return 'weak'
  const groups = [/\p{Lu}/u, /\p{Ll}/u, /\d/u, /[^\p{L}\d]/u].filter((rule) =>
    rule.test(value)).length
  if (value.length >= 12 && groups >= 3 && new Set(value).size >= 6) return 'strong'
  return 'medium'
}
