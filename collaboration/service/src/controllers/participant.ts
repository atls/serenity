import type { Metadata } from '@grpc/grpc-js'

export const participant = (metadata: Metadata) => {
  const ids = metadata.get('serenity-participant')
  return ids.length === 1 && typeof ids[0] === 'string' ? ids[0] : undefined
}
