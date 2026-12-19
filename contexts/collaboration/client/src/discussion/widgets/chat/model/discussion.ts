import type { ChatDiscussionsQuery } from '@serenity/api/serenity/public'

import type { Discussion }           from './interfaces.js'

type Conversation = NonNullable<ChatDiscussionsQuery['me']>['discussions'][number]

export const toDiscussion = ({ id, recipient, messages }: Conversation): Discussion => {
  const profile = recipient.profile ?? { personalInformation: { firstName: '', lastName: '' } }
  return {
    id,
    recipient: {
      id: recipient.id,
      profile,
      member: recipient.member,
    },
    messages: messages.map((message) => ({ ...message, sendDate: message.sendDate ?? undefined })),
  }
}
