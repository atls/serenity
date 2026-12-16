import type { ClientGrpc }         from '@nestjs/microservices'

import { Injectable }              from '@nestjs/common'
import { BadRequestException }     from '@nestjs/common'
import { OnModuleInit }            from '@nestjs/common'
import { Args }                    from '@nestjs/graphql'
import { Context }                 from '@nestjs/graphql'
import { Mutation }                from '@nestjs/graphql'
import { Client }                  from '@nestjs/microservices'
import { status }                  from '@grpc/grpc-js'
import { catchError }              from 'rxjs'

import { clientOptions }           from '@protos/collaboration'
import { collaboration }           from '@protos/interfaces'

import { CompleteProjectInput }    from '../inputs/index.js'
import { CreateProjectInput }      from '../inputs/index.js'
import { PublishProjectInput }     from '../inputs/index.js'
import { UpdateProjectInput }      from '../inputs/index.js'
import { CompleteProjectResponse } from '../types/index.js'
import { CreateProjectResponse }   from '../types/index.js'
import { PublishProjectResponse }  from '../types/index.js'
import { UpdateProjectResponse }   from '../types/index.js'

const invalidDraft = (error: unknown): never => {
  if (error instanceof Error && 'code' in error && error.code === status.INVALID_ARGUMENT)
    throw new BadRequestException('Invalid project details')
  throw error
}

@Injectable()
export class ProjectMutations implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  @Mutation((returns) => CreateProjectResponse)
  createProject(
    @Args('input')
    input: CreateProjectInput,
    @Context('user') customerId: string
  ) {
    return this.collaborationService
      .createProject({ ...input, customerId })
      .pipe(catchError(invalidDraft))
  }

  @Mutation((returns) => UpdateProjectResponse)
  updateProject(
    @Args('input')
    input: UpdateProjectInput,
    @Context('user') customerId: string
  ) {
    return this.collaborationService
      .updateProject({ ...input, customerId })
      .pipe(catchError(invalidDraft))
  }

  @Mutation((returns) => PublishProjectResponse)
  publishProject(
    @Args('input')
    input: PublishProjectInput,
    @Context('user') customerId: string
  ) {
    return this.collaborationService
      .publishProject({ ...input, customerId })
      .pipe(catchError(invalidDraft))
  }

  @Mutation((returns) => CompleteProjectResponse)
  completeProject(
    @Args('input')
    input: CompleteProjectInput,
    @Context('user') customerId: string
  ) {
    return this.collaborationService.completeProject({ ...input, customerId })
  }

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }
}
