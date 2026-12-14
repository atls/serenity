import { Controller }                from '@nestjs/common'
import { Inject }                    from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { CategoryService }           from '@catalog/application'
import { CreateCategoryCommand }     from '@catalog/application'
import { DeleteCategoryCommand }     from '@catalog/application'
import { UpdateCategoryCommand }     from '@catalog/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class CategoryController {
  constructor(@Inject(CategoryService) private readonly categoryService: CategoryService) {}

  @GrpcMethod('CatalogService', 'createCategory')
  @UsePipes(grpcFieldValidation)
  async createCategory(request: CreateCategoryCommand) {
    const result = await this.categoryService.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('CatalogService', 'updateCategory')
  @UsePipes(grpcFieldValidation)
  async updateCategory(request: UpdateCategoryCommand) {
    const result = await this.categoryService.update(request)

    return {
      result,
    }
  }

  @GrpcMethod('CatalogService', 'deleteCategory')
  @UsePipes(grpcFieldValidation)
  async deleteCategory(request: DeleteCategoryCommand) {
    const result = await this.categoryService.delete(request)

    return {
      result,
    }
  }
}
