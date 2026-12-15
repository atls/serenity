import type { OnModuleInit }           from '@nestjs/common'

import { MikroORMConfig }              from '@atls/nestjs-mikro-orm-config'
import { MikroORM }                    from '@mikro-orm/core'
import { MikroOrmModule }              from '@mikro-orm/nestjs'
import { PostgreSqlDriver }            from '@mikro-orm/postgresql'
import { Inject }                      from '@nestjs/common'
import { Module }                      from '@nestjs/common'
import { ClientsModule }               from '@nestjs/microservices'
import { Transport }                   from '@nestjs/microservices'

import { migrate }                     from '@serenity/postgres-migrations'

import { SEARCH_EVENTS_CLIENT }        from './events/index.js'
import { DomainEventPublisher }        from './events/index.js'
import { SpecialistEntityRepository }  from './repositories/index.js'
import { CustomerEntityRepository }    from './repositories/index.js'
import { ProjectEntityRepository }     from './repositories/index.js'
import { MessageEntityRepository }     from './repositories/index.js'
import { DiscussionEntityRepository }  from './repositories/index.js'
import { ReplyEntityRepository }       from './repositories/index.js'
import { ReviewEntityRepository }      from './repositories/index.js'
import { ChatEntityRepository }        from './repositories/index.js'
import { collaborationDatabaseConfig } from './config.js'
import { accountSchema }               from './entities/Account.js'
import { addressSchema }               from './entities/Address.js'
import { chatSchema }                  from './entities/Chat.js'
import { customerSchema }              from './entities/Customer.js'
import { discussionSchema }            from './entities/Discussion.js'
import { interactionSchema }           from './entities/Interaction.js'
import { messageSchema }               from './entities/Message.js'
import { projectSchema }               from './entities/Project.js'
import { projectIdSchema }             from './entities/ProjectId.js'
import { replySchema }                 from './entities/Reply.js'
import { reviewSchema }                from './entities/Review.js'
import { specialisationSchema }        from './entities/Specialisation.js'
import { specialistSchema }            from './entities/Specialist.js'

const busUrl =
  process.env.BUS_URL || 'amqp://local:password@rabbitmq:5672/?heartbeat=30&frameMax=8192'

@Module({
  imports: [
    ClientsModule.register([
      {
        name: SEARCH_EVENTS_CLIENT,
        transport: Transport.RMQ,
        options: {
          urls: [busUrl],
          queue: process.env.SEARCH_EVENTS_QUEUE || 'search',
        },
      },
    ]),
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      imports: [collaborationDatabaseConfig],
      inject: [MikroORMConfig],
      useFactory: (config: MikroORMConfig) => {
        const options = config.createMikroOrmOptions()
        return {
          ...options,
          forceUndefined: false,
          entities: [
            customerSchema,
            projectSchema,
            messageSchema,
            discussionSchema,
            replySchema,
            reviewSchema,
            chatSchema,
            projectIdSchema,
            specialistSchema,
            accountSchema,
            addressSchema,
            interactionSchema,
            specialisationSchema,
          ],
          registerRequestContext: false,
          migrations: { ...options.migrations, snapshot: false },
        }
      },
    }),
  ],
  providers: [
    SpecialistEntityRepository,
    CustomerEntityRepository,
    ProjectEntityRepository,
    MessageEntityRepository,
    DiscussionEntityRepository,
    ReplyEntityRepository,
    ReviewEntityRepository,
    ChatEntityRepository,
    DomainEventPublisher,
  ],
  exports: [
    SpecialistEntityRepository,
    CustomerEntityRepository,
    ProjectEntityRepository,
    MessageEntityRepository,
    DiscussionEntityRepository,
    ReplyEntityRepository,
    ReviewEntityRepository,
    ChatEntityRepository,
  ],
})
export class PersistenceModule implements OnModuleInit {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async onModuleInit(): Promise<void> {
    await migrate(this.orm)
  }
}
