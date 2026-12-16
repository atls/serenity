import { Inject }     from '@nestjs/common'
import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'

import { ReadFiles }  from '@files/application'

@Controller()
export class FilesController {
  constructor(@Inject(ReadFiles) private readonly files: ReadFiles) {}

  @GrpcMethod('FilesService', 'getFiles')
  async getFiles({ filters }: { filters?: { id?: Array<string> } }) {
    return this.files.findAll(filters)
  }

  @GrpcMethod('FilesService', 'ownsImages')
  async ownsImages({ ownerId, ids }: { ownerId: string; ids: Array<string> }) {
    return { allowed: await this.files.ownsImages(ownerId, ids) }
  }
}
