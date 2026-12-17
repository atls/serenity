import { Module }       from '@nestjs/common'

import { KratosClient } from './client.js'

@Module({
  providers: [KratosClient],
  exports: [KratosClient],
})
export class KratosModule {}
