import { Module }          from '@nestjs/common'

import { UploadMutations } from './mutations/UploadMutations.js'

export * from './types/index.js'

@Module({
  providers: [UploadMutations],
})
export class FilesModule {}
