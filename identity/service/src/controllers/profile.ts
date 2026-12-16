import { Controller }    from '@nestjs/common'
import { GrpcMethod }    from '@nestjs/microservices'

import { CreateProfile } from '@identity/application'
import { UpdateProfile } from '@identity/application'

@Controller()
export class ProfileController {
  constructor(
    private readonly create: CreateProfile,
    private readonly update: UpdateProfile
  ) {}

  @GrpcMethod('IdentityService', 'createProfile')
  async createProfile(request: Parameters<CreateProfile['execute']>[0]) {
    return this.create.execute(request)
  }

  @GrpcMethod('IdentityService', 'updateProfile')
  async updateProfile(request: Parameters<UpdateProfile['execute']>[0]) {
    return this.update.execute(request)
  }
}
