import { Field }      from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'

import { Category }   from '@public-gateway/catalog'

@ObjectType()
export class Specialisation {
  @Field((type) => [Category], { nullable: true })
  main: Array<Category>

  @Field((type) => [Category], { nullable: true })
  additional: Array<Category>
}
