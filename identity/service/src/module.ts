import { Module }          from '@nestjs/common'

import { ReadUsers }       from '@identity/application'
import { KratosDirectory } from '@identity/kratos'

import { UsersController } from './controllers/index.js'

@Module({
  providers: [
    KratosDirectory,
    {
      provide: ReadUsers,
      inject: [KratosDirectory],
      useFactory: (directory: KratosDirectory) => new ReadUsers(directory),
    },
  ],
  controllers: [UsersController],
})
export class ServiceModule {}
