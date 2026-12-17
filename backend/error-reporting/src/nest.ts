import type { CallHandler }       from '@nestjs/common'
import type { ExecutionContext }  from '@nestjs/common'
import type { NestInterceptor }   from '@nestjs/common'

import { HttpException }          from '@nestjs/common'
import { tap }                    from 'rxjs'

import { InvalidGrpcFieldsError } from '@protos/common/invalid-grpc-fields'

import { reportServerError }      from './server.js'

const expectedRpcCodes = new Set([1, 3, 5, 6, 7, 8, 9, 10, 11, 12, 16])

const hasRpcResponse = (error: object): error is { getError: () => unknown } =>
  'getError' in error && typeof error.getError === 'function'

const isExpectedFailure = (error: unknown): boolean => {
  if (error instanceof InvalidGrpcFieldsError) return true
  if (error instanceof HttpException) return error.getStatus() < 500
  if (typeof error !== 'object' || error === null) return false

  const response = hasRpcResponse(error) ? error.getError() : error

  return (
    typeof response === 'object' &&
    response !== null &&
    'code' in response &&
    typeof response.code === 'number' &&
    expectedRpcCodes.has(response.code)
  )
}

export class ErrorReportingInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler<unknown>) {
    return next.handle().pipe(
      tap({
        error: (error: unknown) => {
          if (!isExpectedFailure(error)) reportServerError(error)
        },
      })
    )
  }
}
