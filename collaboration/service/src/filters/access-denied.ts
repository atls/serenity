import type { RpcExceptionFilter } from '@nestjs/common'

import { Catch }                   from '@nestjs/common'
import { status }                  from '@grpc/grpc-js'
import { throwError }              from 'rxjs'

import { AccessDeniedError }       from '@collaboration/application/permissions'

@Catch(AccessDeniedError)
export class AccessDeniedFilter implements RpcExceptionFilter<AccessDeniedError> {
  catch(error: AccessDeniedError) {
    return throwError(() => ({ code: status.PERMISSION_DENIED, message: error.message }))
  }
}
