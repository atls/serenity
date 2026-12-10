import { Loader }        from '@atls/nestjs-dataloader'
import { Injectable }    from '@nestjs/common'
import { ResolveField }  from '@nestjs/graphql'
import { Resolver }      from '@nestjs/graphql'
import { Root }          from '@nestjs/graphql'
import DataLoader        from 'dataloader'

import { collaboration } from '@protos/interfaces'

import { ProjectLoader } from '../dataloaders/index.js'
import { Reply }         from '../types/index.js'

@Injectable()
@Resolver(() => Reply)
export class ReplyResolver {
  @ResolveField()
  async project(
    @Root() { projectId }: collaboration.Reply,
    @Loader(ProjectLoader.name)
    projectLoader: DataLoader<any, any>
  ) {
    return projectLoader.load(projectId)
  }
}
