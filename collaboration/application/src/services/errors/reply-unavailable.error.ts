import { RpcException } from '@nestjs/microservices'

export class ReplyUnavailableError extends RpcException {
  constructor() {
    super({ code: 14, message: 'Reply is not yet available' })
  }
}
