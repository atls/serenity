import { Field }          from '@nestjs/graphql'
import { ObjectType }     from '@nestjs/graphql'

import { Category }       from '@public-gateway/catalog'
import { File }           from '@public-gateway/files'

import { ProjectAddress } from './ProjectAddress.js'
import { ProjectOwner }   from './ProjectOwner.js'
import { Reply }          from './Reply.js'

@ObjectType()
export class Project {
  @Field()
  id: string

  @Field()
  name: string

  @Field((type) => Category)
  category: Category

  @Field({ nullable: true })
  description: string

  @Field((type) => [File])
  photos: Array<File>

  @Field((type) => ProjectAddress)
  address: ProjectAddress

  @Field()
  beginningOfWork: string

  @Field()
  budget: number

  @Field()
  legalEntitiesOnly: boolean

  @Field()
  isOwner: boolean

  @Field((type) => ProjectOwner)
  owner: ProjectOwner

  @Field()
  worksheet: string

  @Field((type) => [Reply])
  replies: Array<Reply>

  @Field()
  status: string

  @Field()
  views: number

  @Field()
  replyCount: number

  publishedAt?: Date

  @Field(() => Date, { nullable: true })
  get publicationDate(): Date | undefined {
    return this.publishedAt
  }

  set publicationDate(value) {
    if (value) {
      this.publishedAt = new Date(value)
    }
  }
}
