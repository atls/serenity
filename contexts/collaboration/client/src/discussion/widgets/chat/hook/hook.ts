import type { ActiveChat }              from '@ui/chat'

import { useMutation }                  from '@apollo/client/react'
import { useQuery }                     from '@apollo/client/react'
import { useCallback }                  from 'react'
import { useEffect }                    from 'react'
import { useReducer }                   from 'react'

import { ChatDiscussionsDocument }      from '@serenity/api/serenity/public'
import { AddDiscussionMessageDocument } from '@serenity/api/serenity/public'

import { toDiscussion }                 from '../model/discussion.js'
import { initialState }                 from '../model/reducer.js'
import { reducer }                      from '../model/reducer.js'

const REFETCH_TIMEOUT = 10 * 1000

export const useChat = () => {
  const { data } = useQuery(ChatDiscussionsDocument, {
    pollInterval: REFETCH_TIMEOUT,
  })

  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (data?.me === null) {
      dispatch({ type: 'SIGN_OUT' })
    } else if (data?.me) {
      dispatch({ type: 'LOAD', discussions: data.me.discussions.map(toDiscussion) })
    }
  }, [data?.me])

  const onChangeMessage = useCallback((value: string, id: string) => {
    dispatch({ type: 'CHANGE_MESSAGES', id, value })
  }, [])

  const onAddChat = useCallback((chat: ActiveChat) => {
    if (chat.id) dispatch({ type: 'ADD', chat: { ...chat, id: chat.id } })
  }, [])

  const [saveMessage, { loading }] = useMutation(AddDiscussionMessageDocument)

  const onSave = (recipientId: string) => {
    if (loading || !Object.hasOwn(state.messages, recipientId)) return

    const message = state.messages[recipientId]
    if (!message.trim()) return

    saveMessage({
      variables: { input: { recipientId, message } },
      refetchQueries: ['Me', 'ChatDiscussions', 'ProjectReplies'],
      onCompleted: (response) => {
        if (response.addDiscussionMessage.result?.id) {
          dispatch({ type: 'MESSAGE_SENT', id: recipientId, value: message })
        }
      },
    }).catch((error: unknown) => {
      window.reportError(error)
    })
  }

  return {
    discussions: state.discussions,
    messages: state.messages,
    loading,
    onChangeMessage,
    onSave,
    onAddChat,
  }
}
