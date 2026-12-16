import { Inject }             from '@nestjs/common'
import { Controller }         from '@nestjs/common'
import { GrpcMethod }         from '@nestjs/microservices'

import { FileQueriesService } from '@files/application'

@Controller()
export class FileQueriesController {
  constructor(@Inject(FileQueriesService) private readonly fileService: FileQueriesService) {}

  @GrpcMethod('FilesService', 'getFiles')
  async getFiles({ filters }: { filters?: { id?: Array<string> } }) {
    return this.fileService.findAll(filters)
  }

  @GrpcMethod('FilesService', 'ownsImages')
  async ownsImages({ ownerId, ids }: { ownerId: string; ids: Array<string> }) {
    return { allowed: await this.fileService.ownsImages(ownerId, ids) }
  }
}
