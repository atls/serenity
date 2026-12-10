import { randomUUID } from 'node:crypto'

import { MinLength }  from 'class-validator'

export class CreateCategoryGroupCommand {
  @MinLength(1)
  name: string

  id: string = randomUUID()
}
