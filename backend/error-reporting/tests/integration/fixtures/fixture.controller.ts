import { BadRequestException } from '@nestjs/common'
import { Controller }          from '@nestjs/common'
import { Get }                 from '@nestjs/common'

export const privateMarker = 'synthetic-cookie-token-password@example.invalid'

@Controller()
export class FixtureController {
  @Get('unexpected')
  unexpected(): never {
    throw new TypeError(privateMarker)
  }

  @Get('invalid')
  invalid(): never {
    throw new BadRequestException(privateMarker)
  }
}
