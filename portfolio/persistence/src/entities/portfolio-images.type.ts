import { Type } from '@mikro-orm/core'

export class PortfolioImagesType extends Type<Array<string> | null, string | null> {
  override convertToDatabaseValue(images: Array<string> | null): string | null {
    return images == null ? null : images.join(',')
  }

  override convertToJSValue(value: string | null): Array<string> | null {
    if (value == null) return null
    return value === '' ? [] : value.split(',')
  }

  override getColumnType(): string {
    return 'text'
  }
}
