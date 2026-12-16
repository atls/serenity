import { Module }          from '@nestjs/common'

import { UploadMutations } from './mutations/upload.js'

export * from './types/index.js'

@Module({
  providers: [UploadMutations],
})
export class FilesModule {}
