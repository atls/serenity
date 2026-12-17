import type { NestMiddleware }         from '@nestjs/common'
import type { IncomingMessage }        from 'node:http'

import { OathkeeperDecisionService }   from '@atls/nestjs-oathkeeper'
import { ServiceUnavailableException } from '@nestjs/common'
import { Optional }                    from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'

import { resolveSessionUser }          from '@identity/kratos/session'

export interface SessionRequest extends IncomingMessage {
  sessionUserId?: string | null
}

@Injectable()
export class SessionMiddleware implements NestMiddleware {
  constructor(@Optional() private readonly decisions?: OathkeeperDecisionService) {}

  async use(req: SessionRequest, _res: unknown, next: () => void) {
    const { authorization, cookie } = req.headers
    try {
      req.sessionUserId = await resolveSessionUser(cookie)
    } catch {
      throw new ServiceUnavailableException()
    }

    if (
      this.decisions &&
      !req.sessionUserId &&
      process.env.NODE_ENV !== 'production' &&
      authorization
    ) {
      const decision = await this.decisions
        .decide({
          headers: { authorization },
          method: req.method ?? 'POST',
          uri: req.url ?? '/',
        })
        .catch(() => null)
      if (decision?.allowed && decision.user) req.sessionUserId = decision.user
    }
    next()
  }
}
