import type { Relation } from '../relations.js'
export abstract class Relations {
  abstract readonly configured: boolean

  abstract allows(
    namespace: Relation['namespace'],
    object: string,
    relation: string,
    user: string
  ): Promise<boolean>

  abstract include(relations: Array<Relation>): Promise<void>

  abstract replace(relations: Array<Relation>): Promise<void>

  abstract synchronize(relations: Array<Relation>): Promise<void>
}
