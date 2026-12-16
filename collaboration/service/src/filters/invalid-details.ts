import type { RpcExceptionFilter } from '@nestjs/common'

import { Catch }                   from '@nestjs/common'
import { status }                  from '@grpc/grpc-js'
import { throwError }              from 'rxjs'

import { UnknownCategoryError }    from '@collaboration/application'
import { InvalidWorksheetError }   from '@collaboration/domain'

@Catch(InvalidWorksheetError, UnknownCategoryError)
export class InvalidDetailsFilter implements RpcExceptionFilter<
  InvalidWorksheetError | UnknownCategoryError
> {
  catch(error: InvalidWorksheetError | UnknownCategoryError) {
    return throwError(() => ({ code: status.INVALID_ARGUMENT, message: error.message }))
  }
}
