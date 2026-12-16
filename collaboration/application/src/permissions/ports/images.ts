export abstract class Images {
  abstract owns(ownerId: string, ids: Array<string>): Promise<boolean>
}
