import { IsUUID }    from 'class-validator'
import { MinLength } from 'class-validator'

export class UpdatePortfolioCommand {
  @IsUUID('4')
  id: string

  @IsUUID('4')
  userId: string

  @MinLength(1)
  name: string

  images: Array<string>
}
