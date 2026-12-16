import type { OrderAccess }              from '../permissions/order-access.js'
import type { Categories }               from '../ports/categories.js'
import type { Specialists }              from '../ports/specialists.js'
import type { ChangeAccountTypeCommand } from './commands/change-account-type.js'
import type { UpdateSpecialistCommand }  from './commands/update.js'

import { Company }                       from '@collaboration/domain'
import { FormOfWork }                    from '@collaboration/domain'
import { InvalidSpecialisationError }    from '@collaboration/domain'
import { PrivatePerson }                 from '@collaboration/domain'
import { Specialisation }                from '@collaboration/domain'

import { requireAccess }                 from '../permissions/order-access.js'

export class ManageSpecialists {
  constructor(
    private readonly access: OrderAccess,
    private readonly categories: Categories,
    private readonly specialists: Specialists
  ) {}

  async update(command: UpdateSpecialistCommand) {
    const { id, mainSpecialisation: main, additionalSpecialisation: additional } = command
    requireAccess(await this.access.role(id, 'specialist'))
    if (!main.length || !(await this.categories.contains(main)))
      throw new InvalidSpecialisationError('mainSpecialisation')
    if (additional.length && !(await this.categories.contains(additional)))
      throw new InvalidSpecialisationError('additionalSpecialisation')
    const interaction =
      command.formOfWork === FormOfWork.company
        ? Company.register(command.companyName, command.numberOfEmployees)
        : new PrivatePerson()
    const specialist = await this.specialists.getById(id)
    specialist.update(interaction, new Specialisation(main, additional), command.description)
    await this.specialists.save(specialist)
    return specialist
  }

  async changeAccountType({ specialistId, type }: ChangeAccountTypeCommand) {
    requireAccess(await this.access.role(specialistId, 'specialist'))
    const specialist = await this.specialists.getById(specialistId)
    specialist.changeAccountType(type)
    await this.specialists.save(specialist)
    return specialist
  }
}
