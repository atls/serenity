import type { portfolio } from '@protos/interfaces'

import { Loader }         from '@atls/nestjs-dataloader'
import { Injectable }     from '@nestjs/common'
import { ResolveField }   from '@nestjs/graphql'
import { Resolver }       from '@nestjs/graphql'
import { Root }           from '@nestjs/graphql'

import { ImageLoader }    from '../dataloaders/index.js'
import { Portfolio }      from '../types/index.js'

@Injectable()
@Resolver(() => Portfolio)
export class PortfolioResolver {
  @ResolveField()
  async images(
    @Root() { images }: portfolio.Portfolio,
    @Loader(ImageLoader.name)
    imageLoader: ReturnType<ImageLoader['generateDataLoader']>
  ) {
    if (!(images && images.length > 0)) {
      return []
    }

    return imageLoader.loadMany(images)
  }
}
