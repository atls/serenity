import { IsEnum }          from 'class-validator'
import { IsNotEmpty }      from 'class-validator'
import { IsUUID }          from 'class-validator'
import { Min }             from 'class-validator'

import { BeginningOfWork } from '@collaboration/domain'

export class UpdateProjectCommand {
  @IsNotEmpty()
  id: string

  @IsUUID('4')
  customerId: string

  @IsNotEmpty()
  name: string

  @IsNotEmpty()
  address: string

  @IsEnum(BeginningOfWork)
  beginningOfWork: BeginningOfWork

  @Min(0)
  budget: number

  description: string

  photos: Array<string>

  legalEntitiesOnly: boolean

  worksheet: string
}
