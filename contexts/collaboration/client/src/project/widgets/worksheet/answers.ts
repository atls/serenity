import type { MessageDescriptor } from 'react-intl'

import { forms }                  from './fields.js'

const record = (data: unknown): data is Record<string, unknown> =>
  data !== null && typeof data === 'object' && !Array.isArray(data)

const known = (type: unknown): type is keyof typeof forms =>
  typeof type === 'string' && Object.hasOwn(forms, type)

function answer(
  key: string,
  value: unknown,
  options: ReadonlyArray<string>,
  label: (id: string) => string
) {
  if (key === 'floorsNumber')
    return typeof value === 'number' && Number.isSafeInteger(value) && value > 0
      ? String(value)
      : ''
  if (key === 'houseArea') return typeof value === 'string' ? value : ''
  if (key === 'floorArea' || key === 'surfaceArea')
    return typeof value === 'string' && value.trim() ? [value, label('squareMeter')].join(' ') : ''
  if (!record(value)) return ''
  if (key === 'ceilingType') {
    return [value.group, value.type]
      .flatMap((id) =>
        typeof id === 'string' && ['stretch', 'stretchFabric', 'stretchCoatingPVC'].includes(id)
          ? [label(id)]
          : [])
      .join(', ')
  }
  if (key === 'size')
    return ['length', 'width']
      .flatMap((id) => {
        const field = value[id]
        return typeof field === 'string' && field.trim() ? [`${label(id)}: ${field}`] : []
      })
      .join(', ')
  if (key === 'houseType' || key === 'foundationType' || key === 'roofingType') {
    return value.id && typeof value.name === 'string' ? value.name : ''
  }
  return options
    .filter((option) => value[option] === true)
    .map(label)
    .join(', ')
}

export function answers(
  source: string | undefined,
  format: (descriptor: MessageDescriptor) => string
) {
  if (!source) return []
  let data: unknown
  try {
    data = JSON.parse(source)
  } catch {
    return []
  }
  if (!record(data) || !known(data.type)) return []
  const { messages, fields } = forms[data.type]
  const labels: Record<string, MessageDescriptor> = messages
  const label = (id: string) => format(labels[id])
  return fields.flatMap(([key, ...options]) => {
    const text = answer(key, data[key], options, label)
    return text ? [{ key, title: label(key), text }] : []
  })
}
