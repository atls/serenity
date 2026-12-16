import { StorageModule } from '@nestjs/storage'
import { S3Disk }        from '@nestjs/storage'

export function bucket(env: Readonly<Record<string, string | undefined>>) {
  const {
    S3_ENDPOINT: endpoint,
    S3_REGION: region,
    FILES_BUCKET: name,
    AWS_ACCESS_KEY_ID: accessKeyId,
    AWS_SECRET_ACCESS_KEY: secretAccessKey,
    AWS_SESSION_TOKEN: sessionToken,
  } = env
  if (!endpoint || !region || !name)
    throw new Error('S3_ENDPOINT, S3_REGION and FILES_BUCKET are required')
  const url = new URL(endpoint)
  if (
    url.hash ||
    (url.protocol !== 'https:' && (env.NODE_ENV === 'production' || url.protocol !== 'http:'))
  )
    throw new Error('S3_ENDPOINT must be a plain HTTPS endpoint in production')
  if (!accessKeyId || !secretAccessKey) throw new Error('S3 credentials are required')
  return new S3Disk({
    endpoint: url,
    bucket: name,
    region,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey, sessionToken },
  })
}

export const storage = StorageModule.forRootAsync({
  useFactory: () => ({ default: 'files', disks: { files: bucket(process.env) } }),
})
