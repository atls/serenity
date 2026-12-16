import grpc from '@grpc/grpc-js'

export const participant = (id: string) => {
  const metadata = new grpc.Metadata()
  metadata.set('serenity-participant', id)
  return metadata
}
