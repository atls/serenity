import { Loader }         from '@atls/nestjs-dataloader'
import { Injectable }     from '@nestjs/common'
import { ResolveField }   from '@nestjs/graphql'
import { Resolver }       from '@nestjs/graphql'
import { Root }           from '@nestjs/graphql'
import DataLoader         from 'dataloader'

import { ActivityLoader } from '../dataloaders/index.js'
import { CustomerLoader } from '../dataloaders/index.js'
import { UserLoader }     from '../dataloaders/index.js'
import { ProjectOwner }   from '../types/index.js'

@Injectable()
@Resolver(() => ProjectOwner)
export class ProjectOwnerResolver {
  @ResolveField()
  async profile(
    @Root() { customerId }: any,
    @Loader(UserLoader.name)
    userLoader: DataLoader<any, any>
  ) {
    const user = await userLoader.load(customerId)

    return user.profile
  }

  @ResolveField()
  async member(
    @Root() { customerId }: any,
    @Loader(CustomerLoader.name)
    customerLoader: DataLoader<any, any>
  ) {
    if (!customerId) {
      return null
    }

    return customerLoader.load(customerId)
  }

  @ResolveField()
  async activity(
    @Root() { customerId }: any,
    @Loader(ActivityLoader.name)
    activityLoader: DataLoader<any, any>
  ) {
    if (!customerId) {
      return null
    }

    return activityLoader.load(customerId)
  }
}
