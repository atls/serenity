import { MapValidationErrorsInterceptor } from '@atls/nestjs-map-errors-interceptor'
import { Inject }                         from '@nestjs/common'
import { Controller }                     from '@nestjs/common'
import { UseInterceptors }                from '@nestjs/common'
import { UsePipes }                       from '@nestjs/common'
import { ValidationPipe }                 from '@nestjs/common'
import { GrpcMethod }                     from '@nestjs/microservices'

import { ConfirmUploadCommand }           from '@files/application'
import { CreateUploadCommand }            from '@files/application'
import { UploadService }                  from '@files/application'

@Controller()
@UseInterceptors(MapValidationErrorsInterceptor)
export class UploadController {
  constructor(@Inject(UploadService) private readonly uploadService: UploadService) {}

  @GrpcMethod('FilesService', 'createUpload')
  @UsePipes(new ValidationPipe({ transform: true }))
  async createUpload(request: CreateUploadCommand) {
    const result = await this.uploadService.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('FilesService', 'confirmUpload')
  @UsePipes(new ValidationPipe({ transform: true }))
  async confirmUpload(request: ConfirmUploadCommand) {
    const result = await this.uploadService.confirm(request)

    return {
      result,
    }
  }
}
