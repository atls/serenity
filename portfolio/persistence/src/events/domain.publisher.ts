import type { Portfolio } from '@portfolio/domain'

import { Injectable }     from '@nestjs/common'

@Injectable()
export class DomainEventPublisher {
  async publish(_event: ReturnType<Portfolio['pullDomainEvents']>[number]): Promise<void> {
    return Promise.resolve()
  }
}
