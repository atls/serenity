import { Injectable }        from '@nestjs/common'

import { Sending }           from '@mailer/db'
import { SendingRepository } from '@mailer/db'

@Injectable()
export class MailerService {
  constructor(private readonly sendingRepository: SendingRepository) {}

  async findSending(id: string): Promise<Sending> {
    return this.sendingRepository.findOne(id)
  }
}
