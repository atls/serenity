import { Field }      from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'

import { PageInfo }   from '@public-gateway/types'

import { Project }    from './Project.js'

@ObjectType()
export class ProjectsList {
  @Field((type) => [Project])
  rows: Array<Project>

  @Field((type) => PageInfo)
  pageInfo: PageInfo
}
