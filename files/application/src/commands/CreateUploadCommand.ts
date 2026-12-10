import { randomUUID } from 'node:crypto'

import { MinLength }  from 'class-validator'

export class CreateUploadCommand {
  @MinLength(1)
  type: string

  @MinLength(1)
  name: string

  id: string = randomUUID()
}
