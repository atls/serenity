import type { CallHandler }      from '@nestjs/common'
import type { ExecutionContext } from '@nestjs/common'
import type { NestInterceptor }  from '@nestjs/common'
import type { GqlContextType }   from '@nestjs/graphql'

import { Injectable }            from '@nestjs/common'
import { ForbiddenException }    from '@nestjs/common'
import { status }                from '@grpc/grpc-js'
import { catchError }            from 'rxjs'

@Injectable()
export class GrpcPermissionInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<unknown>) {
    if (context.getType<GqlContextType>() !== 'graphql') return next.handle()
    return next.handle().pipe(
      catchError((error: unknown): never => {
        if (error instanceof Error && 'code' in error && error.code === status.PERMISSION_DENIED)
          throw new ForbiddenException()
        throw error
      })
    )
  }
}
