export const orderResultByKey = <Row extends { id?: string | null }, Fallback = undefined>(
  keys: readonly string[],
  rows: readonly Row[] | null | undefined,
  key: 'id' = 'id',
  defaultValue?: Fallback
): Array<Row | Fallback | undefined> => {
  const rowsByKey = new Map<string, Row>()

  for (const row of rows ?? []) {
    const id = row[key]
    if (id != null) rowsByKey.set(id, row)
  }

  return keys.map((id) => rowsByKey.get(id) ?? defaultValue)
}
