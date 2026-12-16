import { InvalidWorksheetError } from './errors/invalid-worksheet.error.js'

const record = (input: unknown): input is Record<string, unknown> =>
  input !== null && typeof input === 'object' && !Array.isArray(input)

const text = (value: unknown) => typeof value === 'string'
const options = (value: unknown) =>
  record(value) && Object.values(value).every((item) => typeof item === 'boolean')
const fields = (...names: Array<string>) =>
  (value: unknown) =>
    record(value) &&
    Object.entries(value).every(([name, item]) => names.includes(name) && text(item))
const material = fields('id', 'name')
const forms = {
  welding: {
    needToWeld: options,
    whereToWeld: options,
    task: options,
    projectStage: options,
    requireAdditionally: options,
  },
  floors: {
    floorArea: text,
    typeOfFlooring: options,
    foundationPreparation: options,
    additionalWork: options,
  },
  wallpapering: {
    surfaceArea: text,
    wallpaperType: options,
    preparingWalls: options,
    additionalWork: options,
  },
  ceilings: {
    ceilingType: fields('group', 'type'),
    size: fields('length', 'width'),
    task: options,
    mounting: options,
    installEngineeringSystems: options,
    installationRoom: options,
    projectStage: options,
    requireAdditionally: options,
  },
  'home-building': {
    houseType: material,
    foundationType: material,
    roofingType: material,
    houseArea: text,
    projectStage: options,
    requireAdditionally: options,
  },
}

const known = (name: unknown): name is keyof typeof forms =>
  typeof name === 'string' && Object.hasOwn(forms, name)

export const worksheet = (source: string) => {
  let data: unknown
  try {
    data = JSON.parse(source)
  } catch {
    throw new InvalidWorksheetError()
  }
  if (!record(data)) throw new InvalidWorksheetError()
  if (!Object.keys(data).length) return '{}'
  const { type, ...input } = data
  if (!known(type)) throw new InvalidWorksheetError()
  const form = forms[type]
  const result: Record<string, unknown> = { type }
  if (type === 'home-building' && Object.hasOwn(input, 'floorsNumber')) {
    const count = input.floorsNumber
    if (typeof count !== 'number' || !Number.isSafeInteger(count) || count < 1)
      throw new InvalidWorksheetError()
    result.floorsNumber = count
    delete input.floorsNumber
  }
  if (Object.keys(input).some((field) => !Object.hasOwn(form, field)))
    throw new InvalidWorksheetError()
  for (const [field, valid] of Object.entries(form)) {
    const empty = valid === text ? '' : {}
    const value = Object.hasOwn(input, field) ? input[field] : empty
    if (!valid(value)) throw new InvalidWorksheetError()
    result[field] = value
  }
  return JSON.stringify(result)
}
