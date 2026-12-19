import { Loader }       from '@atls/nestjs-dataloader'
import { Injectable }   from '@nestjs/common'
import { Context }      from '@nestjs/graphql'
import { ResolveField } from '@nestjs/graphql'
import { Resolver }     from '@nestjs/graphql'
import { Root }         from '@nestjs/graphql'

import { MemberLoader } from '../dataloaders/index.js'
import { UserLoader }   from '../dataloaders/index.js'
import { Message }      from '../types/index.js'

@Injectable()
@Resolver(() => Message)
export class MessageResolver {
  @ResolveField()
  isMine(@Root() { authorId }: { authorId?: string }, @Context('user') user: string | null) {
    return Boolean(user && user === authorId)
  }

  @ResolveField()
  async author(
    @Root() { authorId }: { authorId: string },
    @Loader(UserLoader.name)
    userLoader: ReturnType<UserLoader['generateDataLoader']>
  ) {
    const user = await userLoader.load(authorId)

    return user?.profile
  }

  @ResolveField()
  async member(
    @Root() { authorId }: { authorId: string },
    @Loader(MemberLoader.name)
    memberLoader: ReturnType<MemberLoader['generateDataLoader']>
  ) {
    if (!authorId) {
      return null
    }

    return memberLoader.load(authorId)
  }
}
