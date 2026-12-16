import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { Company }                    from '@collaboration/domain'
import { FormOfWork }                 from '@collaboration/domain'
import { PrivatePerson }              from '@collaboration/domain'
import { Specialisation }             from '@collaboration/domain'
import { SpecialistEntityRepository } from '@collaboration/persistence'
import { InvalidGrpcFieldsError }     from '@protos/common/grpc-validation'

import { ChangeAccountTypeCommand }   from '../commands/index.js'
import { UpdateSpecialistCommand }    from '../commands/index.js'
import { OrderAccess }                from '../permissions/order-access.js'
import { CategoryLookup }             from './CategoryLookup.js'
import { requireAccess }              from '../permissions/order-access.js'

@Injectable()
export class SpecialistService {
  constructor(
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(CategoryLookup) private readonly categories: CategoryLookup,
    @Inject(SpecialistEntityRepository)
    private readonly specialistRepository: SpecialistEntityRepository
  ) {}

  async update(command: UpdateSpecialistCommand) {
    requireAccess(await this.access.role(command.id, 'specialist'))
    if (
      !command.mainSpecialisation.length ||
      !(await this.categories.contains(command.mainSpecialisation))
    ) {
      throw new InvalidGrpcFieldsError({ mainSpecialisation: 'Choose valid categories' })
    }
    if (
      command.additionalSpecialisation.length &&
      !(await this.categories.contains(command.additionalSpecialisation))
    ) {
      throw new InvalidGrpcFieldsError({ additionalSpecialisation: 'Choose valid categories' })
    }
    if (
      command.formOfWork === FormOfWork.company &&
      (!command.companyName?.trim() || !command.numberOfEmployees?.trim())
    ) {
      throw new InvalidGrpcFieldsError({ formOfWork: 'Enter company name and team size' })
    }
    const specialist = await this.specialistRepository.getById(command.id)

    const interaction =
      command.formOfWork === FormOfWork.company
        ? new Company(command.companyName?.trim() ?? '', command.numberOfEmployees?.trim() ?? '')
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
    requireAccess(await this.access.role(command.specialistId, 'specialist'))
    const specialist = await this.specialistRepository.getById(command.specialistId)

    specialist.changeAccountType(command.type)

    await this.specialistRepository.save(specialist)

    return specialist
  }
}
