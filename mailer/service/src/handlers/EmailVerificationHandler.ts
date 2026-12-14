import { Controller }        from '@nestjs/common'
import { EventPattern }      from '@nestjs/microservices'

import { UserRegistered }    from '@identity/domain/src/events/UserRegistered.js'
import { SendingRepository } from '@mailer/db'
import { Renderer }          from '@mailer/renderer'
import { Transport }         from '@mailer/transport'

@Controller()
export class EmailVerificationHandler {
  constructor(
    private readonly sendingRepository: SendingRepository,
    private transport: Transport,
    private renderer: Renderer
  ) {}

  @EventPattern(UserRegistered.NAME)
  async handle({ email }: UserRegistered): Promise<void> {
    const sending = await this.sendingRepository.save({
      template: 'email-verification',
      email: email.address,
      payload: { email },
    })

    const { subject, html, text } = await this.renderer.render('email-verification', {
      email,
      sendingId: sending.id,
    })

    await this.transport.send(email.address, subject, html, text)
  }
}
