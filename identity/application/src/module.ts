import { Module }               from '@nestjs/common'

import { KratosAdapterModule }  from '@identity/kratos-adapter'
import { ImageOwnershipModule } from '@protos/files/images'

import * as services            from './services/index.js'

@Module({
  imports: [ImageOwnershipModule, KratosAdapterModule.register()],
  providers: [...Object.values(services)],
  exports: [...Object.values(services)],
})
export class ApplicationModule {}
