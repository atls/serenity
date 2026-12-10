import { randomUUID } from 'node:crypto'

import { IsUUID }     from 'class-validator'
import { MinLength }  from 'class-validator'

export class CreatePortfolioCommand {
  id: string = randomUUID()

  @IsUUID('4')
  userId: string

  @MinLength(1)
  name: string

  images: Array<string>
}
