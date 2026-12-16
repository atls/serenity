import { randomUUID } from 'node:crypto'

import { MinLength }  from 'class-validator'
import { IsUUID }     from 'class-validator'

export class CreateUploadCommand {
  @IsUUID('4')
  ownerId: string

  @MinLength(1)
  type: string

  @MinLength(1)
  name: string

  id: string = randomUUID()
}
