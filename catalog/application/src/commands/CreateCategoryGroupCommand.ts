import { randomUUID } from 'node:crypto'

import { MinLength }  from 'class-validator'

export class CreateCategoryGroupCommand {
  id: string = randomUUID()

  @MinLength(1)
  name: string
}
