import { Module }       from '@nestjs/common'

import { KratosModule } from '@identity/kratos'

import * as services    from './services/index.js'

@Module({
  imports: [KratosModule],
  providers: [...Object.values(services)],
  exports: [...Object.values(services)],
})
export class ApplicationModule {}
