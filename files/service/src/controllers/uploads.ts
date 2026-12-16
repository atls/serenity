import { Inject }         from '@nestjs/common'
import { Controller }     from '@nestjs/common'
import { UsePipes }       from '@nestjs/common'
import { ValidationPipe } from '@nestjs/common'
import { GrpcMethod }     from '@nestjs/microservices'
import { RpcException }   from '@nestjs/microservices'
import { status }         from '@grpc/grpc-js'

import { Uploads }        from '@files/application'

import { ConfirmUpload }  from '../requests/confirm-upload.js'
import { CreateUpload }   from '../requests/create-upload.js'

const uploadValidation = new ValidationPipe({
  transform: true,
  exceptionFactory: () =>
    new RpcException({
      code: status.INVALID_ARGUMENT,
      message: 'Invalid upload request',
    }),
})

@Controller()
export class UploadsController {
  constructor(@Inject(Uploads) private readonly uploads: Uploads) {}

  @GrpcMethod('FilesService', 'createUpload')
  @UsePipes(uploadValidation)
  async createUpload(request: CreateUpload) {
    const result = await this.uploads.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('FilesService', 'confirmUpload')
  @UsePipes(uploadValidation)
  async confirmUpload(request: ConfirmUpload) {
    const result = await this.uploads.confirm(request)
    if (!result)
      throw new RpcException({ code: status.PERMISSION_DENIED, message: 'Permission denied' })
    return { result }
  }
}
