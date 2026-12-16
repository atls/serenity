import type { MiddlewareContext } from '@nestjs/graphql'
import type { NextFn }            from '@nestjs/graphql'

import { ForbiddenException }     from '@nestjs/common'

export const ownerOnly = async (
  { source, context }: MiddlewareContext<{ id: string }, { user?: string | null }>,
  next: NextFn<unknown>
) => {
  if (!context.user || source.id !== context.user) throw new ForbiddenException()
  return next()
}
