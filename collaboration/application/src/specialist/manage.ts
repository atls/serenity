import { Inject }                   from '@nestjs/common'
import { Injectable }               from '@nestjs/common'

import { Company }                  from '@collaboration/domain'
import { FormOfWork }               from '@collaboration/domain'
import { PrivatePerson }            from '@collaboration/domain'
import { Specialisation }           from '@collaboration/domain'
import { SpecialistRepository }     from '@collaboration/persistence'

import { ChangeAccountTypeCommand } from './commands/change-account-type.js'
import { UpdateSpecialistCommand }  from './commands/update.js'

@Injectable()
export class ManageSpecialists {
  constructor(
    @Inject(SpecialistRepository)
    private readonly specialistRepository: SpecialistRepository
  ) {}

  async update(command: UpdateSpecialistCommand) {
    const specialist = await this.specialistRepository.getById(command.id)

    const interaction =
      command.formOfWork === FormOfWork.company
        ? new Company(command.companyName, command.numberOfEmployees)
        : new PrivatePerson()

    specialist.update(
      interaction,
      new Specialisation(command.mainSpecialisation, command.additionalSpecialisation),
      command.description
    )

    await this.specialistRepository.save(specialist)

    return specialist
  }

  async changeAccountType(command: ChangeAccountTypeCommand) {
    const specialist = await this.specialistRepository.getById(command.specialistId)

    specialist.changeAccountType(command.type)

    await this.specialistRepository.save(specialist)

    return specialist
  }
}
