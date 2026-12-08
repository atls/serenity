import type { Discussion } from '@collaboration/persistence'

export const discussionResult = (row: Discussion) => ({
  id: row.id,
  customerId: row.customerId,
  specialistId: row.specialistId,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
  version: row.version,
  messages: row.messages
    .getItems()
    .map(({
      id,
      version,
      discussionId,
      authorId,
      content,
      createdAt,
      updatedAt,
      sendDate,
      read,
    }) => ({
      id,
      version,
      discussionId,
      authorId,
      content,
      createdAt,
      updatedAt,
      sendDate: sendDate?.getTime() ?? null,
      read,
    })),
})
