import { IsUUID } from 'class-validator'

export class ConfirmUpload {
  @IsUUID('4')
  ownerId: string

  @IsUUID('4')
  id: string
}
