import type { SESClient }       from '@aws-sdk/client-ses'
import type { SendMailOptions } from 'nodemailer'

import { SendRawEmailCommand }  from '@aws-sdk/client-ses'
import { createTransport }      from 'nodemailer'

export const createSesSender = (ses: Pick<SESClient, 'send'>) => {
  const composer = createTransport({
    streamTransport: true,
    buffer: true,
    newline: 'windows',
  })

  return async (options: SendMailOptions): Promise<void> => {
    const { envelope, message } = await composer.sendMail(options)
    if (!envelope.from || !Buffer.isBuffer(message)) {
      throw new Error('Missing sender or buffered MIME message')
    }

    await ses.send(
      new SendRawEmailCommand({
        Source: envelope.from,
        Destinations: envelope.to,
        RawMessage: { Data: message },
      })
    )
  }
}
