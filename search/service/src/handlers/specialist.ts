import { Inject }            from '@nestjs/common'
import { Controller }        from '@nestjs/common'
import { EventPattern }      from '@nestjs/microservices'

import { SpecialistUpdated } from '@collaboration/domain'

import { SpecialistIndex }   from '../indexing/specialists.js'

@Controller()
export class SpecialistHandler {
  constructor(@Inject(SpecialistIndex) private readonly specialists: SpecialistIndex) {}

  @EventPattern(SpecialistUpdated.NAME)
  async handle(event: SpecialistUpdated): Promise<void> {
    await this.specialists.handle(event.specialistId)
  }
}
