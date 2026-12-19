import type { ActiveChat } from './interfaces.js'
import type { Discussion } from './interfaces.js'

interface ChatState {
  messages: Record<string, string>
  discussions: Array<Discussion>
  localRecipients: ReadonlySet<string>
}

export const initialState: ChatState = { messages: {}, discussions: [], localRecipients: new Set() }

export function openConversation(state: ChatState, chat: ActiveChat): ChatState {
  const { id } = chat
  if (!id || Object.hasOwn(state.messages, id)) return state
  return {
    localRecipients: new Set([...state.localRecipients, id]),
    messages: { ...state.messages, [id]: '' },
    discussions: [
      ...state.discussions,
      {
        id,
        recipient: {
          id,
          profile: {
            photo: chat.photo ? { url: chat.photo } : null,
            personalInformation: {
              firstName: chat.firstName ?? chat.name ?? '',
              lastName: chat.lastName ?? '',
            },
          },
        },
        messages: [],
      },
    ],
  }
}

export function editDraft(state: ChatState, id: string, value: string): ChatState {
  return { ...state, messages: { ...state.messages, [id]: value } }
}

export function clearSentDraft(state: ChatState, id: string, sent: string): ChatState {
  return state.messages[id] === sent ? editDraft(state, id, '') : state
}

export function refreshConversations(
  state: ChatState,
  received: Array<Discussion> | null
): ChatState {
  if (received === null) return initialState

  const byRecipient = new Map(received.map((item) => [item.recipient.id, item]))
  const localRecipients = new Set<string>()
  for (const discussion of state.discussions) {
    const { id } = discussion.recipient
    if (state.localRecipients.has(id) && !byRecipient.has(id)) {
      byRecipient.set(id, discussion)
      localRecipients.add(id)
    }
  }
  const discussions = Array.from(byRecipient.values())
  const messages = Object.fromEntries(
    discussions.map(({ recipient }) => [recipient.id, state.messages[recipient.id] ?? ''])
  )
  return { discussions, messages, localRecipients }
}
