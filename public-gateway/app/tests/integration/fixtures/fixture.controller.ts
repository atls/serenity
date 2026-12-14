import { Controller } from '@nestjs/common'
import { Post }       from '@nestjs/common'

@Controller('graphql')
export class FixtureController {
  @Post()
  response() {
    return { data: {} }
  }
}
