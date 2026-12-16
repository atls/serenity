import { Field }     from '@nestjs/graphql'
import { InputType } from '@nestjs/graphql'

@InputType()
export class UpdateProfileInput {
  @Field({ nullable: true })
  firstName?: string

  @Field({ nullable: true })
  lastName?: string

  @Field({ nullable: true })
  phone: string

  @Field({ nullable: true })
  photoId: string

  @Field({ nullable: true })
  address: string

  @Field({ nullable: true })
  website: string
}
