import { randomUUID } from 'node:crypto'

import { IsUUID }     from 'class-validator'
import { MinLength }  from 'class-validator'

export class CreateCategoryCommand {
  id: string = randomUUID()

  @MinLength(1)
  name: string

  @IsUUID('4')
  groupId: string
}
