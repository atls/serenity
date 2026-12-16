export interface FieldErrors {
  [field: string]: FieldErrors | string
}

export class InvalidGrpcFieldsError extends Error {
  constructor(readonly fieldErrors: FieldErrors) {
    super('Request validation failed')
  }
}
