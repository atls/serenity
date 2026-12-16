import type { Role } from '../relations.js'
export abstract class Roles {
  abstract read(ids?: Array<string>): Promise<Map<string, Role>>
}
