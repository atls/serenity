import { MikroORMConfig }              from '@atls/nestjs-mikro-orm-config'
import { MikroORM }                    from '@mikro-orm/core'
import { MikroOrmModule }              from '@mikro-orm/nestjs'
import { PostgreSqlDriver }            from '@mikro-orm/postgresql'
import { Module }                      from '@nestjs/common'
import { NestFactory }                 from '@nestjs/core'
import { ClientsModule }               from '@nestjs/microservices'
import { Transport }                   from '@nestjs/microservices'

import { SEARCH_EVENTS_CLIENT }        from './events/index.js'
import { ProjectPublication }          from './events/index.js'
import { DomainEventPublisher }        from './events/index.js'
import { SpecialistRepository }        from './repositories/index.js'
import { CustomerRepository }          from './repositories/index.js'
import { ProjectRepository }           from './repositories/index.js'
import { MessageRepository }           from './repositories/index.js'
import { DiscussionRepository }        from './repositories/index.js'
import { ReplyRepository }             from './repositories/index.js'
import { ReviewRepository }            from './repositories/index.js'
import { ChatRepository }              from './repositories/index.js'
import { collaborationDatabaseConfig } from './config.js'
import { accountSchema }               from './entities/Account.js'
import { addressSchema }               from './entities/Address.js'
import { chatSchema }                  from './entities/Chat.js'
import { customerSchema }              from './entities/customer.js'
import { discussionSchema }            from './entities/Discussion.js'
import { interactionSchema }           from './entities/Interaction.js'
import { messageSchema }               from './entities/Message.js'
import { projectIdSchema }             from './entities/project-id.js'
import { projectSchema }               from './entities/project.js'
import { replySchema }                 from './entities/Reply.js'
import { reviewSchema }                from './entities/Review.js'
import { specialisationSchema }        from './entities/Specialisation.js'
import { specialistSchema }            from './entities/specialist.js'

const busUrl =
  process.env.BUS_URL || 'amqp://local:password@rabbitmq:5672/?heartbeat=30&frameMax=8192'

const database = MikroOrmModule.forRootAsync({
  driver: PostgreSqlDriver,
  imports: [collaborationDatabaseConfig],
  inject: [MikroORMConfig],
  useFactory: (config: MikroORMConfig) => {
    const options = config.createMikroOrmOptions()
    return {
      ...options,
      ensureDatabase: false,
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
})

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
    database,
  ],
  providers: [
    SpecialistRepository,
    CustomerRepository,
    ProjectRepository,
    MessageRepository,
    DiscussionRepository,
    ReplyRepository,
    ReviewRepository,
    ChatRepository,
    DomainEventPublisher,
    ProjectPublication,
  ],
  exports: [
    SpecialistRepository,
    CustomerRepository,
    ProjectRepository,
    MessageRepository,
    DiscussionRepository,
    ReplyRepository,
    ReviewRepository,
    ChatRepository,
  ],
})
export class PersistenceModule {
  static async migrate(): Promise<void> {
    const context = await NestFactory.createApplicationContext(database, { abortOnError: false })
    try {
      await context.get(MikroORM).migrator.up()
    } finally {
      await context.close()
    }
  }
}
