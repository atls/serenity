import type { Reply, ReplyMessage } from './reply.interfaces.js'

interface ReplyState {
  comments: Record<string, string>
  message: string
  replies: Reply[]
}
type ReplyAction =
  | { type: 'LOAD'; replies: Reply[] }
  | { type: 'MESSAGE'; value: string }
  | { type: 'COMMENT'; id: string; value: string }
  | { type: 'COMMENT_SAVED'; id: string; sent: string; result: ReplyMessage }

export const initialState: ReplyState = { comments: {}, message: '', replies: [] }

export const reducer = (state: ReplyState, action: ReplyAction): ReplyState => {
  switch (action.type) {
    case 'LOAD':
      return { ...state, replies: action.replies }
    case 'MESSAGE':
      return { ...state, message: action.value }
    case 'COMMENT':
      return { ...state, comments: { ...state.comments, [action.id]: action.value } }
    case 'COMMENT_SAVED':
      return {
        ...state,
        comments: { ...state.comments, [action.id]: state.comments[action.id] === action.sent ? '' : state.comments[action.id] },
        replies: state.replies.map((reply) => reply.id === action.id && !reply.discussion.messages.some(({ id }) => id === action.result.id)
          ? { ...reply, discussion: { ...reply.discussion, messages: [...reply.discussion.messages, action.result] } }
          : reply),
      }
  }
}
