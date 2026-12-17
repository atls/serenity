import type { NestMiddleware }         from '@nestjs/common'
import type { IncomingMessage }        from 'node:http'

import { ServiceUnavailableException } from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'

import { resolveSession }              from '@identity/kratos/session'

export interface SessionRequest extends IncomingMessage {
  sessionUserId?: string | null
  sessionEmail?: { address: string; verified: boolean } | null
}

@Injectable()
export class SessionMiddleware implements NestMiddleware {
  async use(req: SessionRequest, _res: unknown, next: () => void) {
    const { cookie } = req.headers
    try {
      const session = await resolveSession(cookie)
      req.sessionUserId = session?.id ?? null
      req.sessionEmail = session?.email ?? null
    } catch {
      throw new ServiceUnavailableException()
    }

    next()
  }
}
