import { IsUUID } from 'class-validator'

export class ConfirmUploadCommand {
  @IsUUID('4')
  ownerId: string

  @IsUUID('4')
  id: string
}
