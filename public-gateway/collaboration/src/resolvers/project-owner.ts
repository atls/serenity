import { Loader }         from '@atls/nestjs-dataloader'
import { Injectable }     from '@nestjs/common'
import { ResolveField }   from '@nestjs/graphql'
import { Resolver }       from '@nestjs/graphql'
import { Root }           from '@nestjs/graphql'

import { ActivityLoader } from '../dataloaders/index.js'
import { CustomerLoader } from '../dataloaders/index.js'
import { UserLoader }     from '../dataloaders/index.js'
import { ProjectOwner }   from '../types/index.js'

@Injectable()
@Resolver(() => ProjectOwner)
export class ProjectOwnerResolver {
  @ResolveField()
  async profile(
    @Root() { customerId }: { customerId: string },
    @Loader(UserLoader.name)
    userLoader: ReturnType<UserLoader['generateDataLoader']>
  ) {
    const user = customerId ? await userLoader.load(customerId) : undefined

    return user?.profile
  }

  @ResolveField()
  async member(
    @Root() { customerId }: { customerId: string },
    @Loader(CustomerLoader.name)
    customerLoader: ReturnType<CustomerLoader['generateDataLoader']>
  ) {
    if (!customerId) {
      return null
    }

    return customerLoader.load(customerId)
  }

  @ResolveField()
  async activity(
    @Root() { customerId }: { customerId: string },
    @Loader(ActivityLoader.name)
    activityLoader: ReturnType<ActivityLoader['generateDataLoader']>
  ) {
    if (!customerId) {
      return null
    }

    const activity = await activityLoader.load(customerId)
    return activity ? { last: activity.last == null ? null : new Date(activity.last) } : null
  }
}
