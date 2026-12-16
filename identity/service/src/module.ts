import { Module }            from '@nestjs/common'

import { ReadUsers }         from '@identity/application'
import { CreateProfile }     from '@identity/application'
import { UpdateProfile }     from '@identity/application'
import { KratosDirectory }   from '@identity/kratos'

import { UsersController }   from './controllers/index.js'
import { ProfileController } from './controllers/index.js'

@Module({
  providers: [
    KratosDirectory,
    {
      provide: ReadUsers,
      inject: [KratosDirectory],
      useFactory: (directory: KratosDirectory) => new ReadUsers(directory),
    },
    {
      provide: CreateProfile,
      inject: [KratosDirectory],
      useFactory: (directory: KratosDirectory) => new CreateProfile(directory),
    },
    {
      provide: UpdateProfile,
      inject: [KratosDirectory],
      useFactory: (directory: KratosDirectory) => new UpdateProfile(directory),
    },
  ],
  controllers: [UsersController, ProfileController],
})
export class ServiceModule {}
