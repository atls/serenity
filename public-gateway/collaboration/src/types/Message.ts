import { Field }            from '@nestjs/graphql'
import { ObjectType }       from '@nestjs/graphql'

import { Profile }          from '@public-gateway/identity'

import { SpecialistMember } from './SpecialistMember.js'

@ObjectType()
export class Message {
  @Field()
  id: string

  @Field()
  content: string

  @Field()
  isMine: boolean

  @Field(() => Profile, { nullable: true })
  author?: Profile | null

  @Field((type) => SpecialistMember, { nullable: true })
  member: SpecialistMember

  @Field()
  read: boolean

  sendAt?: Date

  @Field(() => Date, { nullable: true })
  get sendDate(): Date | undefined {
    return this.sendAt
  }

  set sendDate(value) {
    if (value) {
      this.sendAt = new Date(value)
    }
  }
}
