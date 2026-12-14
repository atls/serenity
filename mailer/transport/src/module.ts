import { Module }          from '@nestjs/common'
import { createTransport } from 'nodemailer'

import { Transport }       from './Transport.js'
import { createSesSender } from './ses.sender.js'
import { getSmtpOptions }  from './smtp.options.js'

const createConfiguredTransport = async (): Promise<Transport> => {
  const mode = process.env.MAILER_TRANSPORT || 'smtp'

  if (mode === 'smtp') {
    const { sender, options } = getSmtpOptions(process.env)
    const smtp = createTransport(options)
    return new Transport(sender, async (message) => {
      await smtp.sendMail(message)
    })
  }

  if (mode === 'ses') {
    const sender = process.env.SENDER || 'no-reply@example.com'
    const { SESClient } = await import('@aws-sdk/client-ses')
    const accessKeyId = process.env.SES_KEY
    const secretAccessKey = process.env.SES_SECRET
    const credentials =
      accessKeyId && secretAccessKey ? { accessKeyId, secretAccessKey } : undefined
    const ses = new SESClient({ region: process.env.SES_REGION, credentials })
    return new Transport(sender, createSesSender(ses))
  }

  throw new Error('MAILER_TRANSPORT must be smtp or ses')
}

const transport = {
  provide: Transport,
  useFactory: createConfiguredTransport,
}

@Module({
  providers: [transport],
  exports: [transport],
})
export class TransportModule {}
