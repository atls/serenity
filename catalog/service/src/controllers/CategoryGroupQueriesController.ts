import { Controller }                  from '@nestjs/common'
import { Inject }                      from '@nestjs/common'
import { GrpcMethod }                  from '@nestjs/microservices'

import { CategoryGroupQueriesService } from '@catalog/application'

@Controller()
export class CategoryGroupQueriesController {
  constructor(
    @Inject(CategoryGroupQueriesService)
    private readonly categoryGroupService: CategoryGroupQueriesService
  ) {}

  @GrpcMethod('CatalogService', 'getCategoryGroups')
  getCategoryGroups({ filters }: { filters?: { search?: string } }) {
    return this.categoryGroupService.findAll(filters)
  }
}
