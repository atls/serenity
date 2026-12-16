import { Module }               from '@nestjs/common'

import { ReadUsers }            from '@identity/application'
import { CreateProfile }        from '@identity/application'
import { UpdateProfile }        from '@identity/application'
import { KratosDirectory }      from '@identity/kratos'
import { ImageOwnership }       from '@protos/files/images'
import { ImageOwnershipModule } from '@protos/files/images'

import { UsersController }      from './controllers/index.js'
import { ProfileController }    from './controllers/index.js'

@Module({
  imports: [ImageOwnershipModule],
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
      inject: [KratosDirectory, ImageOwnership],
      useFactory: (directory: KratosDirectory, images: ImageOwnership) =>
        new UpdateProfile(directory, images),
    },
  ],
  controllers: [UsersController, ProfileController],
})
export class ServiceModule {}
