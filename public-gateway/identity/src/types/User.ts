import { Field }            from '@nestjs/graphql'
import { ObjectType }       from '@nestjs/graphql'

import { Discussion }       from '@public-gateway/collaboration'
import { Project }          from '@public-gateway/collaboration'
import { Reply }            from '@public-gateway/collaboration'
import { SpecialistMember } from '@public-gateway/collaboration'
import { Portfolio }        from '@public-gateway/portfolio'

import { Email }            from './Email.js'
import { Profile }          from './Profile.js'

@ObjectType()
export class User {
  @Field()
  id: string

  @Field((type) => Email)
  email: Email

  @Field((type) => Profile, { nullable: true })
  profile: Profile

  @Field((type) => [Portfolio])
  portfolio: Array<Portfolio>

  @Field((type) => SpecialistMember, { nullable: true })
  member?: SpecialistMember | null

  @Field((type) => [Project])
  projects: Array<Project>

  @Field((type) => [Reply])
  replies: Array<Reply>

  @Field((type) => [Discussion])
  discussions: Array<Discussion>
}
