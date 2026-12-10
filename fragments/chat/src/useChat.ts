import type { TypedDocumentNode } from '@apollo/client'
import type { ActiveChat }        from '@ui/chat'
import type { Discussion }        from '@ui/chat'

import { useMutation }            from '@apollo/client/react'
import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'
import { useCallback }            from 'react'
import { useEffect }              from 'react'
import { useReducer }             from 'react'

export const query: TypedDocumentNode<{ me?: { discussions: Array<Discussion> } }> = gql`
  query Me {
    me {
      discussions {
        id
        recipient {
          id
          profile {
            photo {
              url
            }
            personalInformation {
              firstName
              lastName
            }
          }
          member {
            interaction {
              formOfWork
              name
            }
          }
        }
        messages {
          id
          content
          read
          sendDate
          member {
            id
          }
        }
      }
    }
  }
`

const mutation: TypedDocumentNode<{
  addDiscussionMessage?: { errors?: Record<string, string>; result?: { id: string } }
}> = gql`
  mutation AddDiscussionMessage($input: AddDiscussionMessageInput!) {
    addDiscussionMessage(input: $input) {
      result {
        id
      }
    }
  }
`

interface ChatState {
  messages: Record<string, string>
  discussions: Array<Discussion>
}
type ChatAction =

    | { type: 'ADD'; chat: ActiveChat & { id: string } }
    | { type: 'CHANGE_MESSAGES'; id: string; value: string }
    | { type: 'LOAD'; discussions: Array<Discussion> }

const initialState: ChatState = { messages: {}, discussions: [] }

const reducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'ADD': {
      const { chat } = action
      if (Object.hasOwn(state.messages, chat.id)) return state
      return {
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
    case 'LOAD': {
      const discussions = Array.from(
        new Map(action.discussions.map((item) => [item.recipient.id, item])).values()
      )
      const messages = Object.fromEntries(
        discussions.map(({ recipient }) => [recipient.id, state.messages[recipient.id] ?? ''])
      )
      return { discussions, messages }
    }
    default:
      return state
  }
}

const REFETCH_TIMEOUT = 10 * 1000

export const useChat = () => {
  const { data } = useQuery(query, {
    pollInterval: REFETCH_TIMEOUT,
  })

  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (data?.me) {
      dispatch({ type: 'LOAD', discussions: data.me.discussions })
    }
  }, [data?.me])

  const onChangeMessage = useCallback((value: string, id: string) => {
    dispatch({ type: 'CHANGE_MESSAGES', id, value })
  }, [])

  const onAddChat = useCallback((chat: ActiveChat) => {
    if (chat.id) dispatch({ type: 'ADD', chat: { ...chat, id: chat.id } })
  }, [])

  const [saveMessage, { data: messageData, loading }] = useMutation(mutation)

  const onSave = (recipientId: string) => {
    saveMessage({
      variables: {
        input: {
          recipientId,
          message: state.messages[recipientId],
        },
      },
      refetchQueries: ['Me'],
    })
  }

  const responseMessage = messageData?.addDiscussionMessage

  const errors = responseMessage?.errors || {}

  return {
    ...state,
    loading,
    errors,
    onChangeMessage,
    onSave,
    onAddChat,
  }
}
