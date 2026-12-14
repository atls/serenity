import type { ApolloDriverConfig } from '@nestjs/apollo'
import type { IncomingMessage }    from 'node:http'

import { join }                    from 'node:path'

import { DataLoaderInterceptor }   from '@atls/nestjs-dataloader'
import { OathkeeperModule }        from '@atls/nestjs-oathkeeper'
import { ApolloDriver }            from '@nestjs/apollo'
import { Module }                  from '@nestjs/common'
import { APP_INTERCEPTOR }         from '@nestjs/core'
import { GraphQLModule }           from '@nestjs/graphql'

import { CatalogModule }           from '@public-gateway/catalog'
import { CollaborationModule }     from '@public-gateway/collaboration'
import { FilesModule }             from '@public-gateway/files'
import { IdentityModule }          from '@public-gateway/identity'
import { PortfolioModule }         from '@public-gateway/portfolio'
import { SearchModule }            from '@public-gateway/search'

import { ActivityMiddleware }      from './middleware/index.js'

const oathkeeperApiUrl =
  process.env.OATHKEEPER_API_URL ||
  process.env.OATHKEEPER_DECISIONS_URL?.replace(/\/decisions\/?$/, '') ||
  'http://serenity-oathkeeper-api:4456'

@Module({
  imports: [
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
      autoSchemaFile: join(__dirname, './schema.gql'),
      path: process.env.GRAPHQL_PATH || '/',
      context: ({ req }: { req: IncomingMessage }) => {
        const user = req.headers['x-user']

        return { user: Array.isArray(user) ? user.join(', ') : user }
      },
    }),
    CollaborationModule,
    PortfolioModule,
    IdentityModule,
    CatalogModule,
    SearchModule,
    FilesModule,
  ],
  providers: [
    ActivityMiddleware,
    {
      provide: APP_INTERCEPTOR,
      useClass: DataLoaderInterceptor,
    },
  ],
})
export class ApplicationModule {}
