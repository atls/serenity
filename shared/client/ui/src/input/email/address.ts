export function splitAddress(value: string) {
  const at = value.indexOf('@')
  if (at < 0) return { mailbox: value, domain: '' }
  return { mailbox: value.slice(0, at), domain: value.slice(at + 1) }
}
export function editAddress(value: string, part: 'domain' | 'mailbox', input: string) {
  if (input.includes('@')) return input
  const address = splitAddress(value)
  address[part] = input
  if (!address.mailbox && !address.domain) return ''
  return `${address.mailbox}@${address.domain}`
}
