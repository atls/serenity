import type { Request } from 'express'

import { Controller }   from '@nestjs/common'
import { Inject }       from '@nestjs/common'
import { Get }          from '@nestjs/common'
import { Header }       from '@nestjs/common'
import { Req }          from '@nestjs/common'

import { TrackService } from '@hits/commands'

@Controller()
export class TrackController {
  constructor(@Inject(TrackService) private readonly trackService: TrackService) {}

  @Get('/track/:id.js')
  @Header('Content-Type', 'application/javascript')
  @Header('Cache-Control', 'no-cache, no-store, must-revalidate')
  @Header('Pragma', 'none')
  @Header('Expires', '0')
  async trackJs(@Req() request: Request) {
    return this.track(request)
  }

  @Get('/track')
  async track(@Req() request: Request) {
    const resource = request.query.resource
    const subject: unknown = request.cookies['connect.sid']

    if (typeof subject === 'string' && typeof resource === 'string' && resource) {
      await this.trackService.view(subject, resource)
    }

    return `'${Date.now()}'`
  }
}
