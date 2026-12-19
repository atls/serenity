import type { ChatDiscussionsQuery } from '@serenity/api/serenity/public'

import type { Discussion }           from './interfaces.js'

type Conversation = NonNullable<ChatDiscussionsQuery['me']>['discussions'][number]

export const toDiscussion = ({ id, recipient, messages }: Conversation): Discussion => {
  const interaction = recipient.member?.interaction
  const profile = recipient.profile ?? { personalInformation: { firstName: '', lastName: '' } }
  return {
    id,
    recipient: {
      id: recipient.id,
      profile,
      member: interaction?.name
        ? { interaction: { formOfWork: interaction.formOfWork, name: interaction.name } }
        : null,
    },
    messages: messages.map((message) => ({ ...message, sendDate: message.sendDate ?? undefined })),
  }
}
