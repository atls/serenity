import { Type } from '@mikro-orm/core'

export class StringListType extends Type<string[] | null, string | null> {
  override convertToDatabaseValue(items: string[] | null): string | null {
    return items == null ? null : items.join(',')
  }

  override convertToJSValue(value: string | null): string[] | null {
    if (value == null) return null
    return value === '' ? [] : value.split(',')
  }

  override getColumnType(): string {
    return 'text'
  }
}
