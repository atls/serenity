import { Loader }           from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { ResolveField }     from '@nestjs/graphql'
import { Resolver }         from '@nestjs/graphql'
import { Root }             from '@nestjs/graphql'
import DataLoader           from 'dataloader'

import { Category }         from '@public-gateway/catalog'
import { collaboration }    from '@protos/interfaces'

import { CategoriesLoader } from '../dataloaders/index.js'
import { Specialisation }   from '../types/index.js'

@Injectable()
@Resolver(() => Specialisation)
export class SpecialisationResolver {
  @ResolveField()
  async main(
    @Root() { main }: collaboration.Specialisation,
    @Loader(CategoriesLoader.name)
    categoriesLoader: DataLoader<any, Category>
  ) {
    if (!(main && main.length > 0)) {
      return []
    }

    return categoriesLoader.loadMany(main)
  }

  @ResolveField()
  async additional(
    @Root() { additional }: collaboration.Specialisation,
    @Loader(CategoriesLoader.name)
    categoriesLoader: DataLoader<any, Category>
  ) {
    if (!(additional && additional.length > 0)) {
      return []
    }

    return categoriesLoader.loadMany(additional)
  }
}
