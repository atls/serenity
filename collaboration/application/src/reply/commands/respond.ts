import { IsNotEmpty } from 'class-validator'
import { IsUUID }     from 'class-validator'

export class SelectionResponse {
  @IsNotEmpty()
  projectId: string

  @IsUUID('4')
  specialistId: string
}
