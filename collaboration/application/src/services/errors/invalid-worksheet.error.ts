import { RpcException } from '@nestjs/microservices'

export class InvalidWorksheetError extends RpcException {
  constructor() {
    super({ code: 3, message: 'Invalid worksheet' })
  }
}
