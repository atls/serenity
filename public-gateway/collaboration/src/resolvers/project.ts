import type { collaboration } from '@protos/interfaces'

import { Loader }             from '@atls/nestjs-dataloader'
import { Injectable }         from '@nestjs/common'
import { Context }            from '@nestjs/graphql'
import { ResolveField }       from '@nestjs/graphql'
import { Resolver }           from '@nestjs/graphql'
import { Root }               from '@nestjs/graphql'

import { CategoryLoader }     from '../dataloaders/index.js'
import { CounterLoader }      from '../dataloaders/index.js'
import { FilesLoader }        from '../dataloaders/index.js'
import { ReplyLoader }        from '../dataloaders/index.js'
import { Project }            from '../types/index.js'

@Injectable()
@Resolver(() => Project)
export class ProjectResolver {
  @ResolveField()
  publicationDate(@Root() { publicationDate }: collaboration.Project) {
    return publicationDate == null ? null : new Date(publicationDate)
  }

  @ResolveField()
  async category(
    @Root() { categoryId }: collaboration.Project,
    @Loader(CategoryLoader.name)
    categoryLoader: ReturnType<CategoryLoader['generateDataLoader']>
  ) {
    if (!categoryId) {
      return null
    }

    return categoryLoader.load(categoryId)
  }

  @ResolveField()
  owner(@Root() { customerId }: collaboration.Project) {
    return { customerId }
  }

  @ResolveField()
  async photos(
    @Root() { photos }: collaboration.Project,
    @Loader(FilesLoader.name)
    filesLoader: ReturnType<FilesLoader['generateDataLoader']>
  ) {
    if (!(photos && photos.length > 0)) {
      return []
    }

    return filesLoader.loadMany(photos)
  }

  @ResolveField()
  async replies(
    @Root() { id, customerId }: collaboration.Project,
    @Context('user') user: string | null,
    @Loader(ReplyLoader.name)
    replyLoader: ReturnType<ReplyLoader['generateDataLoader']>
  ) {
    return id && user && customerId === user ? replyLoader.load({ id, user }) : []
  }

  @ResolveField()
  async views(
    @Root() { id }: { id: string },
    @Loader(CounterLoader.name)
    counterLoader: ReturnType<CounterLoader['generateDataLoader']>
  ) {
    const counter = await counterLoader.load(id)

    return typeof counter === 'number' ? counter : (counter?.value ?? 0)
  }
}
