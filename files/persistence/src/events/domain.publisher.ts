import type { File }  from '@files/domain'

import { Injectable } from '@nestjs/common'

@Injectable()
export class DomainEventPublisher {
  async publish(_event: ReturnType<File['pullDomainEvents']>[number]): Promise<void> {
    return Promise.resolve()
  }
}
