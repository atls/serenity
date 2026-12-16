import type { CanActivate }        from '@nestjs/common'
import type { ExecutionContext }   from '@nestjs/common'
import type { GqlContextType }     from '@nestjs/graphql'
import type { GraphQLResolveInfo } from 'graphql'

import { Injectable }              from '@nestjs/common'
import { UnauthorizedException }   from '@nestjs/common'
import { GqlExecutionContext }     from '@nestjs/graphql'

@Injectable()
export class SessionGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    if (context.getType<GqlContextType>() !== 'graphql') return true

    const gql = GqlExecutionContext.create(context)
    const { parentType, schema } = gql.getInfo<GraphQLResolveInfo>()
    const { user } = gql.getContext<{ user?: string | null }>()
    if (parentType === schema.getMutationType() && !user) throw new UnauthorizedException()
    return true
  }
}
