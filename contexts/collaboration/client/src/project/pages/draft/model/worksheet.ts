const services = new Map([
  ['Сварочные работы', 'welding'],
  ['Укладка напольных покрытий', 'floors'],
  ['Поклейка обоев', 'wallpapering'],
  ['Монтаж потолков', 'ceilings'],
  ['Строительство домов', 'home-building'],
] as const)

export type Answer = Partial<Record<string, boolean | string>> | number | string
export type Answers = Partial<Record<string, Answer>>

export function forCategory(name: string): Answers {
  for (const [label, type] of services) if (label === name) return { type }
  return {}
}

export function restore(source: string): Answers {
  const data: unknown = JSON.parse(source)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid worksheet')
  if (!Object.keys(data).length) return {}
  if (!('type' in data) || ![...services.values()].some((value) => data.type === value))
    throw new Error('Unknown worksheet')
  const result: Answers = {}
  for (const [key, value] of Object.entries(data)) {
    if (
      ['type', 'floorArea', 'surfaceArea', 'houseArea'].includes(key) &&
      typeof value === 'string'
    )
      result[key] = value
    else if (
      key === 'floorsNumber' &&
      typeof value === 'number' &&
      Number.isSafeInteger(value) &&
      value > 0
    )
      result[key] = value
    else if (value && typeof value === 'object' && !Array.isArray(value)) {
      const text = ['houseType', 'foundationType', 'roofingType', 'ceilingType', 'size'].includes(
        key
      )
      const group: Record<string, boolean | string> = {}
      for (const [field, item] of Object.entries(value)) {
        if (typeof item === 'string' && text) group[field] = item
        else if (typeof item === 'boolean' && !text) group[field] = item
        else throw new Error('Invalid worksheet answer')
      }
      result[key] = group
    } else throw new Error('Invalid worksheet field')
  }
  return result
}

export function serialize(answers: Answers) {
  return JSON.stringify(answers)
}
