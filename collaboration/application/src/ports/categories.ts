export abstract class Categories {
  abstract contains(ids: Array<string>): Promise<boolean>
}
