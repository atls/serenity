import type { OnModuleDestroy }  from '@nestjs/common'

import { GetObjectCommand }      from '@atls/nestjs-s3-client'
import { HeadObjectCommand }     from '@atls/nestjs-s3-client'
import { PutObjectCommand }      from '@atls/nestjs-s3-client'
import { S3Client }              from '@atls/nestjs-s3-client'
import { S3ClientConfigFactory } from '@atls/nestjs-s3-client'
import { Inject }                from '@nestjs/common'
import { Injectable }            from '@nestjs/common'
import { getSignedUrl }          from '@atls/nestjs-s3-client'

@Injectable()
export class FileStorage implements OnModuleDestroy {
  private readonly client: S3Client

  constructor(@Inject(S3ClientConfigFactory) factory: S3ClientConfigFactory) {
    this.client = new S3Client({
      ...factory.createS3ClientOptions(),
      requestChecksumCalculation: 'WHEN_REQUIRED',
    })
  }

  onModuleDestroy() {
    this.client.destroy()
  }

  async createUpload(key: string, contentType: string) {
    const bucket = this.bucket()
    this.objectUrl(key)
    const command = new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType })
    const url = await getSignedUrl(this.client, command, {
      expiresIn: 900,
      signableHeaders: new Set(['content-type']),
    })
    return { url, fields: [] }
  }

  async confirmUpload(key: string, contentType: string) {
    const response = await this.client.send(
      new HeadObjectCommand({ Bucket: this.bucket(), Key: key }),
      { abortSignal: AbortSignal.timeout(10_000) }
    )
    if (response.ContentType !== contentType)
      throw new Error('Uploaded object content type does not match')
  }

  async readUrl(key: string, storedUrl: string) {
    if (!process.env.S3_ENDPOINT || storedUrl !== this.objectUrl(key)) return storedUrl
    return getSignedUrl(this.client, new GetObjectCommand({ Bucket: this.bucket(), Key: key }), {
      expiresIn: 900,
    })
  }

  objectUrl(key: string) {
    const endpoint = process.env.S3_ENDPOINT
    if (!endpoint || !process.env.S3_REGION)
      throw new Error('S3_ENDPOINT and S3_REGION are required')
    const url = new URL(endpoint)
    if (
      (url.protocol !== 'https:' &&
        (process.env.NODE_ENV === 'production' || url.protocol !== 'http:')) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    )
      throw new Error('S3_ENDPOINT must be a plain HTTPS endpoint in production')
    url.pathname = `${url.pathname.replace(/\/$/, '')}/${encodeURIComponent(this.bucket())}/${encodeURIComponent(key)}`
    return url.href
  }

  private bucket() {
    const bucket = process.env.FILES_BUCKET
    if (!bucket) throw new Error('FILES_BUCKET is required')
    return bucket
  }
}
