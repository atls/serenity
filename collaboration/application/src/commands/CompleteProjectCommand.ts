import { IsInt }      from 'class-validator'
import { IsUUID }     from 'class-validator'
import { IsNotEmpty } from 'class-validator'
import { Max }        from 'class-validator'
import { Min }        from 'class-validator'

export class CompleteProjectCommand {
  @IsUUID('4')
  customerId: string

  @IsNotEmpty()
  projectId: string

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number

  @IsNotEmpty()
  comment: string
}
