import type { ActiveChat } from '@ui/chat'
import type { Discussion } from '@ui/chat'

interface ChatState {
  messages: Record<string, string>
  discussions: Array<Discussion>
  localRecipients: ReadonlySet<string>
}
type ChatAction =

    | { type: 'ADD'; chat: ActiveChat & { id: string } }
    | { type: 'CHANGE_MESSAGES'; id: string; value: string }
    | { type: 'LOAD'; discussions: Array<Discussion> }
    | { type: 'MESSAGE_SENT'; id: string; value: string }
    | { type: 'SIGN_OUT' }

export const initialState: ChatState = { messages: {}, discussions: [], localRecipients: new Set() }

export const reducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'SIGN_OUT':
      return initialState
    case 'ADD': {
      const { chat } = action
      if (Object.hasOwn(state.messages, chat.id)) return state
      return {
        localRecipients: new Set([...state.localRecipients, chat.id]),
        messages: { ...state.messages, [chat.id]: '' },
        discussions: [
          ...state.discussions,
          {
            id: chat.id,
            recipient: {
              id: chat.id,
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
    case 'CHANGE_MESSAGES':
      return { ...state, messages: { ...state.messages, [action.id]: action.value } }
    case 'MESSAGE_SENT':
      if (state.messages[action.id] !== action.value) return state
      return { ...state, messages: { ...state.messages, [action.id]: '' } }
    case 'LOAD': {
      const byRecipient = new Map(action.discussions.map((item) => [item.recipient.id, item]))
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
    default:
      return state
  }
}
