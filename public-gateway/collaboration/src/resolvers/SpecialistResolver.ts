import { Loader }          from '@atls/nestjs-dataloader'
import { Injectable }      from '@nestjs/common'
import { ResolveField }    from '@nestjs/graphql'
import { Resolver }        from '@nestjs/graphql'
import { Root }            from '@nestjs/graphql'

import { PortfolioLoader } from '../dataloaders/index.js'
import { ReviewLoader }    from '../dataloaders/index.js'
import { UserLoader }      from '../dataloaders/index.js'
import { Specialist }      from '../types/index.js'

@Injectable()
@Resolver(() => Specialist)
export class SpecialistResolver {
  @ResolveField()
  async profile(
    @Root() { id }: { id: string },
    @Loader(UserLoader.name)
    userLoader: ReturnType<UserLoader['generateDataLoader']>
  ) {
    const user = await userLoader.load(id)

    return user?.profile
  }

  @ResolveField()
  async portfolio(
    @Root() { id }: { id: string },
    @Loader(PortfolioLoader.name)
    portfolioLoader: ReturnType<PortfolioLoader['generateDataLoader']>
  ) {
    return portfolioLoader.load(id)
  }

  @ResolveField()
  async reviews(
    @Root() { id }: { id: string },
    @Loader(ReviewLoader.name)
    reviewLoader: ReturnType<ReviewLoader['generateDataLoader']>
  ) {
    return reviewLoader.load(id)
  }
}
