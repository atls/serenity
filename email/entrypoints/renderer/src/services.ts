import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import grpc from '@grpc/grpc-js'
import { loadSync } from '@grpc/proto-loader'

interface Sending {
  id: string
  template: string
  payload: string
}

const protoPath = join(dirname(fileURLToPath(import.meta.resolve('@protos/mailer'))), '../mailer.proto')
const definitions = grpc.loadPackageDefinition(loadSync(protoPath, { arrays: true }))
const namespace = definitions.mailer
if (!namespace || !('MailerService' in namespace) || typeof namespace.MailerService !== 'function') {
  throw new Error('Missing MailerService in mailer.proto')
}
const client = new namespace.MailerService('mailer-service:50051', grpc.credentials.createInsecure())

export function getSending(id: string): Promise<Sending> {
  return new Promise((resolve, reject) => {
    client.getSending({ id }, (error: grpc.ServiceError | null, sending: Sending) => {
      if (error) reject(error)
      else resolve(sending)
    })
  })
}
