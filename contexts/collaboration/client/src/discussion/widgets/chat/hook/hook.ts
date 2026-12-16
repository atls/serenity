import type { ActiveChat }              from '@ui/chat'

import { useMutation }                  from '@apollo/client/react'
import { useQuery }                     from '@apollo/client/react'
import { useCallback }                  from 'react'
import { useEffect }                    from 'react'
import { useState }                     from 'react'

import { MeDocument }                   from '@serenity/api/serenity/public'
import { ProjectRepliesDocument }       from '@serenity/api/serenity/public'
import { ChatDiscussionsDocument }      from '@serenity/api/serenity/public'
import { AddDiscussionMessageDocument } from '@serenity/api/serenity/public'

import { toDiscussion }                 from '../model/discussion.js'
import { initialState }                 from '../model/state.js'
import { openConversation }             from '../model/state.js'
import { refreshConversations }         from '../model/state.js'
import { clearSentDraft }               from '../model/state.js'
import { editDraft }                    from '../model/state.js'

const REFETCH_TIMEOUT = 10 * 1000

export const useChat = () => {
  const { data } = useQuery(ChatDiscussionsDocument, {
    pollInterval: REFETCH_TIMEOUT,
  })

  const [state, setState] = useState(initialState)

  useEffect(() => {
    const me = data?.me
    if (me === undefined) return
    const conversations = me === null ? null : me.discussions.map(toDiscussion)
    setState((current) => refreshConversations(current, conversations))
  }, [data?.me])

  const onChangeMessage = useCallback((value: string, id: string) => {
    setState((current) => editDraft(current, id, value))
  }, [])

  const onAddChat = useCallback((chat: ActiveChat) => {
    setState((current) => openConversation(current, chat))
  }, [])

  const [saveMessage, { loading }] = useMutation(AddDiscussionMessageDocument)

  const onSave = (recipientId: string) => {
    if (loading || !Object.hasOwn(state.messages, recipientId)) return

    const message = state.messages[recipientId]
    if (!message.trim()) return

    saveMessage({
      variables: { input: { recipientId, message } },
      refetchQueries: [MeDocument, ChatDiscussionsDocument, ProjectRepliesDocument],
      onCompleted: (response) => {
        if (response.addDiscussionMessage.result?.id) {
          setState((current) => clearSentDraft(current, recipientId, message))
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
