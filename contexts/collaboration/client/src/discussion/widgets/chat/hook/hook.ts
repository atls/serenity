import type { ActiveChat }              from '../model/interfaces.js'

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

export const useChat = () => {
  const { data } = useQuery(ChatDiscussionsDocument, { pollInterval: 10_000 })

  const [failed, setFailed] = useState<{ recipientId: string; message: string }>()
  const [state, setState] = useState(initialState)

  useEffect(() => {
    const me = data?.me
    if (me === undefined) return
    const conversations = me === null ? null : me.discussions.map(toDiscussion)
    setState((current) => refreshConversations(current, conversations))
  }, [data?.me])

  const onChangeMessage = useCallback((value: string, id: string) => {
    setFailed((error) => (error?.recipientId === id ? undefined : error))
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

    setFailed(undefined)
    const reject = () => {
      setFailed({ recipientId, message })
    }
    saveMessage({
      variables: { input: { recipientId, message } },
      refetchQueries: ({ data: result }) =>
        result.addDiscussionMessage.result?.id
          ? [MeDocument, ChatDiscussionsDocument, ProjectRepliesDocument]
          : [],
      onCompleted: (response) => {
        if (response.addDiscussionMessage.result?.id) {
          setState((current) => clearSentDraft(current, recipientId, message))
        } else reject()
      },
    }).catch(reject)
  }

  return {
    discussions: state.discussions,
    messages: state.messages,
    loading,
    failed,
    onChangeMessage,
    onSave,
    onAddChat,
  }
}
