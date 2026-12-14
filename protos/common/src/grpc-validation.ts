import type { RpcExceptionFilter } from '@nestjs/common'
import type { ValidationError }    from '@nestjs/common'

import type { FieldErrors }        from './errors/invalid-grpc-fields.error.js'

import { Catch }                   from '@nestjs/common'
import { ValidationPipe }          from '@nestjs/common'
import { of }                      from 'rxjs'

import { InvalidGrpcFieldsError }  from './errors/invalid-grpc-fields.error.js'

export { InvalidGrpcFieldsError } from './errors/invalid-grpc-fields.error.js'

const fieldErrors = (errors: Array<ValidationError>): FieldErrors =>
  Object.fromEntries(
    errors.map(({ property, constraints, children }) => [
      property,
      children?.length ? fieldErrors(children) : (Object.values(constraints ?? {})[0] ?? ''),
    ])
  )

export const grpcFieldValidation = new ValidationPipe({
  transform: true,
  exceptionFactory: (errors: Array<ValidationError>) =>
    new InvalidGrpcFieldsError(fieldErrors(errors)),
})

@Catch(InvalidGrpcFieldsError)
export class GrpcFieldValidationFilter implements RpcExceptionFilter<InvalidGrpcFieldsError> {
  catch(error: InvalidGrpcFieldsError) {
    return of({ errors: error.fieldErrors })
  }
}
