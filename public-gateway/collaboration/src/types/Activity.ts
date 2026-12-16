import { Field }      from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Activity {
  @Field(() => Date, { nullable: true })
  last?: Date
}
