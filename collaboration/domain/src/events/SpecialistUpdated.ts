import type { Company }        from '../model/index.js'
import type { PrivatePerson }  from '../model/index.js'
import type { Specialisation } from '../model/index.js'

export class SpecialistUpdated {
  static readonly NAME = 'collaboration/specialist-updated'

  $name = SpecialistUpdated.NAME

  $version = 0

  constructor(
    readonly specialistId: string,
    readonly interaction: Company | PrivatePerson,
    readonly specialisation: Specialisation,
    readonly description?: string
  ) {}
}
