import { S3ClientModule }     from '@atls/nestjs-s3-client'
import { Module }             from '@nestjs/common'

import { PersistenceModule }  from '@files/persistence'

import { FileStorage }        from './services/file-storage.js'
import { FileQueriesService } from './services/index.js'
import { UploadService }      from './services/index.js'

@Module({
  imports: [PersistenceModule, S3ClientModule.register()],
  providers: [FileStorage, FileQueriesService, UploadService],
  exports: [FileQueriesService, UploadService],
})
export class ApplicationModule {}
