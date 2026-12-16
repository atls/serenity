export interface Images {
  owns: (ownerId: string, ids: Array<string>) => Promise<boolean>
}
