import { Loader }             from '@atls/nestjs-dataloader'
import { Injectable }         from '@nestjs/common'
import { ForbiddenException } from '@nestjs/common'
import { Context }            from '@nestjs/graphql'
import { ResolveField }       from '@nestjs/graphql'
import { Resolver }           from '@nestjs/graphql'
import { Root }               from '@nestjs/graphql'

import { UserLoader }         from '../dataloaders/index.js'
import { Discussion }         from '../types/index.js'

@Injectable()
@Resolver(() => Discussion)
export class DiscussionResolver {
  @ResolveField()
  async recipient(
    @Root() { customerId, specialistId }: { customerId: string; specialistId: string },
    @Loader(UserLoader.name)
    userLoader: ReturnType<UserLoader['generateDataLoader']>,
    @Context('user') userId: string | null
  ) {
    if (!userId || (userId !== customerId && userId !== specialistId))
      throw new ForbiddenException()
    const recipient = await userLoader.load(userId === customerId ? specialistId : customerId)
    if (!recipient) return null
    const { id, profile } = recipient
    return {
      id,
      profile: profile && {
        type: profile.type,
        photo: profile.photo,
        personalInformation: profile.personalInformation,
      },
    }
  }
}
