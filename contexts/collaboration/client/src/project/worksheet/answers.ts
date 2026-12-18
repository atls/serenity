import type { MessageDescriptor } from 'react-intl'

import { formats }                from './formats.js'
import { answer }                 from './values.js'
import { record }                 from './values.js'
const known = (name: unknown): name is keyof typeof formats =>
  typeof name === 'string' && Object.hasOwn(formats, name)
export function answers(
  source: string | undefined,
  format: (descriptor: MessageDescriptor) => string
): Array<{ key: string; title: string; text: string }> {
  if (!source) return []
  let data: unknown
  try {
    data = JSON.parse(source)
  } catch {
    return []
  }
  if (!record(data) || !known(data.type)) return []
  const { messages, fields } = formats[data.type]
  const labels: Record<string, MessageDescriptor> = messages
  const label = (id: string) => format(labels[id])
  return fields.flatMap(([key, ...options]) => {
    const text = answer(key, data[key], options, label)
    return text ? [{ key, title: label(key), text }] : []
  })
}
