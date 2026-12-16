import { RpcException } from '@nestjs/microservices'

export class AccessDeniedError extends RpcException {
  constructor() {
    super({ code: 7, message: 'Permission denied' })
  }
}
