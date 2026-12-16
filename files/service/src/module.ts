import { Module }            from '@nestjs/common'
import { StorageDisk }       from '@nestjs/storage'

import { Uploads }           from '@files/application'
import { ReadFiles }         from '@files/application'
import { FileRepository }    from '@files/persistence'
import { UploadRepository }  from '@files/persistence'
import { PersistenceModule } from '@files/persistence'

import { FilesController }   from './controllers/index.js'
import { UploadsController } from './controllers/index.js'
import { storage }           from './storage.js'

@Module({
  imports: [PersistenceModule, storage],
  providers: [
    {
      provide: Uploads,
      inject: [UploadRepository, FileRepository, StorageDisk],
      useFactory: (pending: UploadRepository, files: FileRepository, disk: StorageDisk) =>
        new Uploads(pending, files, disk),
    },
    {
      provide: ReadFiles,
      inject: [FileRepository, StorageDisk],
      useFactory: (files: FileRepository, disk: StorageDisk) => new ReadFiles(files, disk),
    },
  ],
  controllers: [FilesController, UploadsController],
})
export class ServiceModule {}
