import type { ApolloDriverConfig }   from '@nestjs/apollo'
import type { MiddlewareConsumer }   from '@nestjs/common'
import type { NestModule }           from '@nestjs/common'

import type { SessionRequest }       from './middleware/index.js'

import { DataLoaderInterceptor }     from '@atls/nestjs-dataloader'
import { OathkeeperModule }          from '@atls/nestjs-oathkeeper'
import { ApolloDriver }              from '@nestjs/apollo'
import { Module }                    from '@nestjs/common'
import { APP_GUARD }                 from '@nestjs/core'
import { APP_INTERCEPTOR }           from '@nestjs/core'
import { GraphQLModule }             from '@nestjs/graphql'
import { ClientsModule }             from '@nestjs/microservices'

import { CatalogModule }             from '@public-gateway/catalog'
import { CollaborationModule }       from '@public-gateway/collaboration'
import { FilesModule }               from '@public-gateway/files'
import { IdentityModule }            from '@public-gateway/identity'
import { PortfolioModule }           from '@public-gateway/portfolio'
import { SearchModule }              from '@public-gateway/search'
import { clientOptions }             from '@protos/hits'

import { SessionGuard }              from './guards/session.guard.js'
import { GrpcPermissionInterceptor } from './interceptors/grpc-permission.interceptor.js'
import { ActivityMiddleware }        from './middleware/index.js'
import { SessionMiddleware }         from './middleware/index.js'

const oathkeeperApiUrl =
  process.env.OATHKEEPER_API_URL ||
  process.env.OATHKEEPER_DECISIONS_URL?.replace(/\/decisions\/?$/, '') ||
  'http://serenity-oathkeeper-api:4456'

@Module({
  imports: [
    ClientsModule.register([{ name: 'HitsService', ...clientOptions }]),
    OathkeeperModule.register({
      urls: {
        api: oathkeeperApiUrl,
      },
      decision: {
        forwardedHost: 'serenity.aunited.dev',
      },
      middleware: {
        mode: 'enrich',
      },
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      introspection: true,
      graphiql: true,
      autoSchemaFile: true,
      path: process.env.GRAPHQL_PATH || '/',
      context: ({ req }: { req: SessionRequest }) => ({ user: req.sessionUserId }),
    }),
    CollaborationModule,
    PortfolioModule,
    IdentityModule,
    CatalogModule,
    SearchModule,
    FilesModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: SessionGuard },
    { provide: APP_INTERCEPTOR, useClass: GrpcPermissionInterceptor },
    {
      provide: APP_INTERCEPTOR,
      useClass: DataLoaderInterceptor,
    },
  ],
})
export class ApplicationModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(SessionMiddleware, ActivityMiddleware).forRoutes('{*path}')
  }
}
