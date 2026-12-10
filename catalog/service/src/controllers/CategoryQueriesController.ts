import { Controller }             from '@nestjs/common'
import { Inject }                 from '@nestjs/common'
import { GrpcMethod }             from '@nestjs/microservices'

import { CategoryQueriesService } from '@catalog/application'

@Controller()
export class CategoryQueriesController {
  constructor(
    @Inject(CategoryQueriesService) private readonly categoryService: CategoryQueriesService
  ) {}

  @GrpcMethod('CatalogService', 'getCategories')
  getCategories({ filters }: { filters?: { id?: string[] } }) {
    return this.categoryService.findAll(filters)
  }
}
