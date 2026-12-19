import { Field }          from '@nestjs/graphql'
import { ObjectType }     from '@nestjs/graphql'

import { Profile }        from '@public-gateway/identity'
import { Portfolio }      from '@public-gateway/portfolio'

import { Interaction }    from './Interaction.js'
import { Review }         from './Review.js'
import { Specialisation } from './Specialisation.js'

@ObjectType()
export class Specialist {
  @Field()
  id: string

  @Field()
  rating: number

  @Field()
  reviewCount: number

  @Field()
  completedProjects: number

  @Field({ nullable: true })
  interaction: Interaction

  @Field({ nullable: true })
  specialisation: Specialisation

  @Field({ nullable: true })
  description: string

  @Field(() => Profile, { nullable: true })
  profile?: Profile | null

  @Field((type) => [Portfolio])
  portfolio: Array<Portfolio>

  @Field((type) => [Review])
  reviews: Array<Review>
}
