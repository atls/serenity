import { Controller }             from '@nestjs/common'
import { GrpcMethod }             from '@nestjs/microservices'

import { ProfileCommandsService } from '@identity/application'

@Controller()
export class ProfileCommandsController {
  constructor(private readonly profiles: ProfileCommandsService) {}

  @GrpcMethod('IdentityService', 'createProfile')
  async createProfile(request: Parameters<ProfileCommandsService['createProfile']>[0]) {
    return this.profiles.createProfile(request)
  }

  @GrpcMethod('IdentityService', 'updateProfile')
  async updateProfile(request: Parameters<ProfileCommandsService['updateProfile']>[0]) {
    return this.profiles.updateProfile(request)
  }
}
