import type { SendMailOptions } from 'nodemailer'

import { Injectable }           from '@nestjs/common'

@Injectable()
export class Transport {
  constructor(
    private readonly sender: string,
    private readonly sendMail: (options: SendMailOptions) => Promise<void>
  ) {}

  async send(to: string, subject: string, html: string, text: string): Promise<void> {
    await this.sendMail({
      to,
      subject,
      from: this.sender,
      text: text || '<empty>',
      html,
    })
  }
}
