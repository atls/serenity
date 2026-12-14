export const orderResultByKey = <Row extends { id?: string | null }, Fallback = undefined>(
  keys: ReadonlyArray<string>,
  rows: ReadonlyArray<Row> | null | undefined,
  key: 'id' = 'id',
  defaultValue?: Fallback
): Array<Fallback | Row | undefined> => {
  const rowsByKey = new Map<string, Row>()

  for (const row of rows ?? []) {
    const id = row[key]
    if (id != null) rowsByKey.set(id, row)
  }

  return keys.map((id) => rowsByKey.get(id) ?? defaultValue)
}
