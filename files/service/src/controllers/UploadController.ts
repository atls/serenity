import { Inject }               from '@nestjs/common'
import { Controller }           from '@nestjs/common'
import { UsePipes }             from '@nestjs/common'
import { ValidationPipe }       from '@nestjs/common'
import { GrpcMethod }           from '@nestjs/microservices'
import { RpcException }         from '@nestjs/microservices'
import { status }               from '@grpc/grpc-js'

import { ConfirmUploadCommand } from '@files/application'
import { CreateUploadCommand }  from '@files/application'
import { UploadService }        from '@files/application'

const uploadValidation = new ValidationPipe({
  transform: true,
  exceptionFactory: () =>
    new RpcException({
      code: status.INVALID_ARGUMENT,
      message: 'Invalid upload request',
    }),
})

@Controller()
export class UploadController {
  constructor(@Inject(UploadService) private readonly uploadService: UploadService) {}

  @GrpcMethod('FilesService', 'createUpload')
  @UsePipes(uploadValidation)
  async createUpload(request: CreateUploadCommand) {
    const result = await this.uploadService.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('FilesService', 'confirmUpload')
  @UsePipes(uploadValidation)
  async confirmUpload(request: ConfirmUploadCommand) {
    const result = await this.uploadService.confirm(request)
    if (!result)
      throw new RpcException({ code: status.PERMISSION_DENIED, message: 'Permission denied' })
    return { result }
  }
}
