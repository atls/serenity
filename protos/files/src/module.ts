import { Module }         from '@nestjs/common'
import { ClientsModule }  from '@nestjs/microservices'

import { ImageOwnership } from './images.js'
import { filesClient }    from './images.js'
import { clientOptions }  from './index.js'

export { ImageOwnership } from './images.js'

@Module({
  imports: [ClientsModule.register([{ name: filesClient, ...clientOptions }])],
  providers: [ImageOwnership],
  exports: [ImageOwnership],
})
export class ImageOwnershipModule {}
