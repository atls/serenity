import { Inject }             from '@nestjs/common'
import { Controller }         from '@nestjs/common'
import { GrpcMethod }         from '@nestjs/microservices'

import { FileQueriesService } from '@files/application'

@Controller()
export class FileQueriesController {
  constructor(@Inject(FileQueriesService) private readonly fileService: FileQueriesService) {}

  @GrpcMethod('FilesService', 'getFiles')
  getFiles({ filters }: { filters?: { id?: string[] } }) {
    return this.fileService.findAll(filters)
  }
}
