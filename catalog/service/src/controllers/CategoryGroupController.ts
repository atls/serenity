import { Controller }                 from '@nestjs/common'
import { Inject }                     from '@nestjs/common'
import { UseFilters }                 from '@nestjs/common'
import { UsePipes }                   from '@nestjs/common'
import { GrpcMethod }                 from '@nestjs/microservices'

import { CategoryGroupService }       from '@catalog/application'
import { CreateCategoryGroupCommand } from '@catalog/application'
import { DeleteCategoryGroupCommand } from '@catalog/application'
import { UpdateCategoryGroupCommand } from '@catalog/application'
import { GrpcFieldValidationFilter }  from '@protos/common/grpc-validation'
import { grpcFieldValidation }        from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class CategoryGroupController {
  constructor(
    @Inject(CategoryGroupService) private readonly categoryGroupService: CategoryGroupService
  ) {}

  @GrpcMethod('CatalogService', 'createCategoryGroup')
  @UsePipes(grpcFieldValidation)
  async createCategoryGroup(request: CreateCategoryGroupCommand) {
    const result = await this.categoryGroupService.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('CatalogService', 'updateCategoryGroup')
  @UsePipes(grpcFieldValidation)
  async updateCategoryGroup(request: UpdateCategoryGroupCommand) {
    const result = await this.categoryGroupService.update(request)

    return {
      result,
    }
  }

  @GrpcMethod('CatalogService', 'deleteCategoryGroup')
  @UsePipes(grpcFieldValidation)
  async deleteCategoryGroup(request: DeleteCategoryGroupCommand) {
    const result = await this.categoryGroupService.delete(request)

    return {
      result,
    }
  }
}
