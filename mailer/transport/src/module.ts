import type * as AwsSdk from 'aws-sdk'

import { Module }       from '@nestjs/common'

import { Transport }    from './Transport.js'

type AwsSdkModule = Pick<typeof AwsSdk, 'SES'>

type AwsSdkImport = AwsSdkModule & {
  default?: AwsSdkModule
}

const getAwsSdk = async (): Promise<AwsSdkModule> => {
  const awsSdk = (await import('aws-sdk')) as AwsSdkImport

  return awsSdk.default || awsSdk
}

const getMailhogOptions = () => ({
  host: process.env.MAILER_SMTP_HOST || 'mailhog',
  port: Number(process.env.MAILER_SMTP_PORT || 1025),
  secure: false,
  auth: {
    user: 'user',
    pass: 'pass',
  },
})

const getSesOptions = async () => {
  const { SES } = await getAwsSdk()

  return {
    SES: new SES({
      apiVersion: '2010-12-01',
      region: process.env.SES_REGION,
      accessKeyId: process.env.SES_KEY,
      secretAccessKey: process.env.SES_SECRET,
    }),
  }
}

const getTransportOptions = async () => {
  const mode =
    process.env.MAILER_TRANSPORT || (process.env.NODE_ENV === 'production' ? 'ses' : 'smtp')

  if (mode === 'smtp') return getMailhogOptions()
  if (mode === 'ses') return getSesOptions()

  throw new Error('MAILER_TRANSPORT must be smtp or ses')
}

const transport = {
  provide: Transport,
  useFactory: async () =>
    new Transport(process.env.SENDER || 'no-reply@example.com', await getTransportOptions()),
}

@Module({
  providers: [transport],
  exports: [transport],
})
export class TransportModule {}
