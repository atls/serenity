import type { ClientUnaryCall } from '@grpc/grpc-js'
import type { ServiceError }    from '@grpc/grpc-js'

import { dirname }              from 'node:path'
import { join }                 from 'node:path'
import { fileURLToPath }        from 'node:url'

import { load }                 from '@grpc/proto-loader'
import grpc                     from '@grpc/grpc-js'

interface Sending {
  id: string
  template: string
  payload: string
}

const protoPath = join(
  dirname(fileURLToPath(import.meta.resolve('@protos/mailer'))),
  '../mailer.proto'
)
type GetSending = (
  request: { id: string },
  callback: (error: ServiceError | null, sending: Sending) => void
) => ClientUnaryCall

const loadGetSending = async (): Promise<GetSending> => {
  const definitions: Partial<grpc.GrpcObject> = grpc.loadPackageDefinition(
    await load(protoPath, { arrays: true })
  )
  const namespace = definitions.mailer
  if (
    !namespace ||
    !('MailerService' in namespace) ||
    typeof namespace.MailerService !== 'function'
  ) {
    throw new Error('Missing MailerService in mailer.proto')
  }
  const client = new namespace.MailerService(
    process.env.MAILER_SERVICE_URL || 'mailer-service:50051',
    grpc.credentials.createInsecure()
  )
  const method: unknown = client.getSending
  if (typeof method !== 'function') {
    throw new Error('Missing getSending in MailerService')
  }
  return (method as GetSending).bind(client)
}

let requestSending: Promise<GetSending> | undefined

export async function getSending(id: string): Promise<Sending> {
  requestSending ??= loadGetSending()
  const request = await requestSending
  return new Promise((resolve, reject) => {
    request({ id }, (error, sending) => {
      if (error) reject(error)
      else resolve(sending)
    })
  })
}
