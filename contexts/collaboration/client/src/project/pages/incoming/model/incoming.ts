import type { IncomingRepliesQuery } from '@serenity/api/serenity/public'

import { displayName }               from '../../../../specialist/entities/profile/name.js'

export function incoming(owner: string, id: string, data: IncomingRepliesQuery | undefined) {
  if (!owner || data?.me?.id !== owner) return null
  const project = data.me.projects.find((row) => row.id === id && row.status !== 'draft')
  if (!project) return null
  const seen = new Set<string>()
  const replies = project.replies.flatMap(({ id: replyId, status, discussion }) => {
    if (seen.has(replyId)) return []
    seen.add(replyId)
    const { recipient, messages } = discussion
    const { profile, member, portfolio } = recipient
    const name = profile ? displayName({ profile, interaction: member?.interaction ?? null }) : ''
    return [
      {
        id: replyId,
        status,
        proposal: messages.at(0)?.content,
        author: {
          id: recipient.id,
          name,
          photo: profile?.photo?.url ?? null,
          works: portfolio.length,
        },
      },
    ]
  })
  return { id: project.id, name: project.name, status: project.status, replies }
}
