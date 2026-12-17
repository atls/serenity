import { Module }       from '@nestjs/common'

import { KratosModule } from '@identity/kratos'

import { ReadUsers }    from './users/read.js'

@Module({
  imports: [KratosModule],
  providers: [ReadUsers],
  exports: [ReadUsers],
})
export class ApplicationModule {}
