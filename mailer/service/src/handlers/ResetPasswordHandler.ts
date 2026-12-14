import { Controller }             from '@nestjs/common'
import { EventPattern }           from '@nestjs/microservices'

import { ResetPasswordRequested } from '@identity/domain/src/events/ResetPasswordRequested.js'
import { SendingRepository }      from '@mailer/db'
import { Renderer }               from '@mailer/renderer'
import { Transport }              from '@mailer/transport'

@Controller()
export class ResetPasswordHandler {
  constructor(
    private readonly sendingRepository: SendingRepository,
    private transport: Transport,
    private renderer: Renderer
  ) {}

  @EventPattern(ResetPasswordRequested.NAME)
  async handle({ email, resetToken }: ResetPasswordRequested): Promise<void> {
    const sending = await this.sendingRepository.save({
      template: 'reset-password',
      email: email.address,
      payload: { email, resetToken },
    })

    const { subject, html, text } = await this.renderer.render('reset-password', {
      email,
      resetToken,
      sendingId: sending.id,
    })

    await this.transport.send(email.address, subject, html, text)
  }
}
