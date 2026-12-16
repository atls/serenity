import type { Relation } from '../relations.js'
export abstract class Relations {
  abstract readonly configured: boolean

  abstract synchronize(relations: Array<Relation>): Promise<void>
}
