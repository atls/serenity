import { Controller }    from '@nestjs/common'
import { GrpcMethod }    from '@nestjs/microservices'

import { MailerService } from '../services/index.js'

@Controller()
export class MailerController {
  constructor(private readonly mailerService: MailerService) {}

  @GrpcMethod('MailerService', 'getSending')
  async getSending({ id }: { id: string }) {
    const sending = await this.mailerService.findSending(id)

    return {
      ...sending,
      payload: JSON.stringify(sending.payload || {}),
    }
  }
}
