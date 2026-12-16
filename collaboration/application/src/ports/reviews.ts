import type { Review } from '@collaboration/domain'

export interface Reviews {
  save: (review: Review) => Promise<void>
}
