import type { Category } from '@catalog/domain'

import { Injectable }    from '@nestjs/common'

@Injectable()
export class DomainEventPublisher {
  async publish(_event: ReturnType<Category['pullDomainEvents']>[number]): Promise<void> {
    return Promise.resolve()
  }
}
