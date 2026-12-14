import { Module }           from '@nestjs/common'

import { DbModule }         from '@mailer/db'

import { MailerController } from './controllers/index.js'
import { MailerService }    from './services/index.js'

@Module({
  imports: [DbModule],
  providers: [MailerService],
  controllers: [MailerController],
})
export class ApiModule {}
