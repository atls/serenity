import { IsUUID }     from 'class-validator'
import { IsNotEmpty } from 'class-validator'

export class PublishProjectCommand {
  @IsUUID('4')
  customerId: string

  @IsNotEmpty()
  projectId: string
}
