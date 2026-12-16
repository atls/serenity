import type { TypedDocumentNode } from '@apollo/client'
import type { ActiveChat }        from '@ui/chat'
import type { Discussion }        from '@ui/chat'

import { useMutation }            from '@apollo/client/react'
import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'
import { useCallback }            from 'react'
import { useEffect }              from 'react'
import { useReducer }             from 'react'

import { initialState }           from './chat.reducer.js'
import { reducer }                from './chat.reducer.js'

export const query: TypedDocumentNode<{ me: { discussions: Array<Discussion> } | null }> = gql`
  query ChatDiscussions {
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

const REFETCH_TIMEOUT = 10 * 1000

export const useChat = () => {
  const { data } = useQuery(query, {
    pollInterval: REFETCH_TIMEOUT,
  })

  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (data?.me === null) {
      dispatch({ type: 'SIGN_OUT' })
    } else if (data?.me) {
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
    if (loading || !Object.hasOwn(state.messages, recipientId)) return

    const message = state.messages[recipientId]
    if (!message.trim()) return

    saveMessage({
      variables: { input: { recipientId, message } },
      refetchQueries: ['Me', 'ChatDiscussions', 'ProjectReplies'],
      onCompleted: (response) => {
        if (response.addDiscussionMessage?.result?.id) {
          dispatch({ type: 'MESSAGE_SENT', id: recipientId, value: message })
        }
      },
    }).catch((error: unknown) => {
      window.reportError(error)
    })
  }

  const responseMessage = messageData?.addDiscussionMessage

  const errors = responseMessage?.errors || {}

  return {
    discussions: state.discussions,
    messages: state.messages,
    loading,
    errors,
    onChangeMessage,
    onSave,
    onAddChat,
  }
}
