import { Field }      from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Activity {
  lastActivity?: Date

  @Field(() => Date, { nullable: true })
  get last(): Date | undefined {
    return this.lastActivity
  }

  set last(value) {
    if (value) {
      this.lastActivity = new Date(value)
    }
  }
}
