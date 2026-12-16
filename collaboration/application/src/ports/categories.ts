export interface Categories {
  contains: (ids: Array<string>) => Promise<boolean>
}
