export const sessionCookie = (header: string | null) => {
  const values = header
    ?.split(';')
    .map((part) => part.trim())
    .filter((part) => part.startsWith('ory_kratos_session='))
  return values?.length === 1 && values[0] !== 'ory_kratos_session=' ? values[0] : undefined
}
