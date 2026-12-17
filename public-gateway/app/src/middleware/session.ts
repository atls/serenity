import type { NestMiddleware }         from '@nestjs/common'
import type { IncomingMessage }        from 'node:http'

import { ServiceUnavailableException } from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'

import { resolveSessionUser }          from '@identity/kratos/session'

export interface SessionRequest extends IncomingMessage {
  sessionUserId?: string | null
}

@Injectable()
export class SessionMiddleware implements NestMiddleware {
  async use(req: SessionRequest, _res: unknown, next: () => void) {
    const { cookie } = req.headers
    try {
      req.sessionUserId = await resolveSessionUser(cookie)
    } catch {
      throw new ServiceUnavailableException()
    }

    next()
  }
}
