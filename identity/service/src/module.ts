import { Module }            from '@nestjs/common'

import { ApplicationModule } from '@identity/application'

import { UsersController }   from './controllers/users.js'

@Module({
  imports: [ApplicationModule],
  controllers: [UsersController],
})
export class ServiceModule {}
