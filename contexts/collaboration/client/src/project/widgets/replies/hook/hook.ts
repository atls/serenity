import type { Reply }                  from '../model/reply.js'
import type { ReplyAuthor }            from '../model/reply.js'

import { useMutation }                 from '@apollo/client/react'
import { useCallback }                 from 'react'
import { useEffect }                   from 'react'
import { useReducer }                  from 'react'
import { useState }                    from 'react'

import { AddProjectReplyDocument }     from '@serenity/api/serenity/public'
import { AddReplyMessageDocument }     from '@serenity/api/serenity/public'
import { ChangeReplyStatusDocument }   from '@serenity/api/serenity/public'
import { ChooseSpecialistDocument }    from '@serenity/api/serenity/public'
import { ConfirmProjectReplyDocument } from '@serenity/api/serenity/public'
import { RejectProjectReplyDocument }  from '@serenity/api/serenity/public'

import { initialState }                from '../model/reducer.js'
import { reducer }                     from '../model/reducer.js'

const memberQueries = ['ChatDiscussions', 'ProjectReplies']

export const useReplies = (projectId: string, replies?: Array<Reply>, onUpdate?: () => void) => {
  const [state, dispatch] = useReducer(reducer, { ...initialState, replies: replies ?? [] })
  const [visible, setVisible] = useState(false)
  const [replyChooseData, setReplyChooseData] = useState<
    (ReplyAuthor & { id: string }) | undefined
  >()

  useEffect(() => {
    if (replies) dispatch({ type: 'LOAD', replies })
  }, [replies])

  const [onSaveMessage, { data: messageData, loading, error: replyError, reset: resetReply }] =
    useMutation(AddProjectReplyDocument, {
      onCompleted: ({ addProjectReply }) => {
        if (addProjectReply.result) onUpdate?.()
      },
      variables: {
        input: {
          projectId,
          message: state.message,
        },
      },
    })

  const [commentErrors, setCommentErrors] = useState<Record<string, boolean>>({})
  const onChangeMessage = useCallback(
    (value: string) => {
      if (replyError || messageData) resetReply()
      dispatch({ type: 'MESSAGE', value })
    },
    [resetReply, replyError, messageData]
  )
  const onChangeComment = useCallback((value: string, id: string) => {
    dispatch({ type: 'COMMENT', id, value })
    setCommentErrors((previous) => ({ ...previous, [id]: false }))
  }, [])
  const [saveComment] = useMutation(AddReplyMessageDocument)

  const onSaveComment = async (id: string) => {
    const sent = state.comments[id] ?? ''
    try {
      const { data } = await saveComment({ variables: { input: { replyId: id, message: sent } } })
      const result = data?.addReplyMessage.result
      setCommentErrors((previous) => ({ ...previous, [id]: !result }))
      if (result) dispatch({ type: 'COMMENT_SAVED', id, sent, result })
    } catch (error) {
      setCommentErrors((previous) => ({ ...previous, [id]: true }))
      window.reportError(error)
    }
  }

  const [changeStatus, { data: changed, error: statusError }] = useMutation(
    ChangeReplyStatusDocument,
    {
      onCompleted: ({ changeReplyStatus }) => {
        if (changeReplyStatus.result) onUpdate?.()
      },
    }
  )

  const [
    chooseSpecialist,
    { data: chooseData, loading: choosing, error: selectionError, reset: resetSelection },
  ] = useMutation(ChooseSpecialistDocument, {
    refetchQueries: memberQueries,
    onCompleted: (response) => {
      if (response.chooseSpecialist.result) onUpdate?.()
    },
  })

  const onChangeStatus = (
    value: string,
    status: string,
    replyData: ReplyAuthor & { id: string }
  ) => {
    if (status === 'published') {
      if (value === 'chosen') {
        resetSelection()
        setReplyChooseData(replyData)
        setVisible(true)
      } else {
        changeStatus({
          variables: {
            input: {
              replyId: replyData.id,
              status: value,
            },
          },
        }).catch((error: unknown) => {
          window.reportError(error)
        })
      }
    }
  }

  const onChooseSpecialist = () => {
    if (!replyChooseData) return
    const variables = { input: { replyId: replyChooseData.id } }
    chooseSpecialist({ variables }).catch((error: unknown) => {
      window.reportError(error)
    })
  }

  const closeChooseSpecialist = () => {
    setVisible(false)
  }

  const [onAcceptProject, acceptance] = useMutation(ConfirmProjectReplyDocument, {
    variables: {
      input: {
        projectId,
      },
    },
    refetchQueries: memberQueries,
    onCompleted: ({ confirmProjectReply }) => {
      if (confirmProjectReply.result) onUpdate?.()
    },
  })

  const [onRejectProject, rejection] = useMutation(RejectProjectReplyDocument, {
    variables: {
      input: {
        projectId,
      },
    },
    refetchQueries: memberQueries,
    onCompleted: ({ rejectProjectReply }) => {
      if (rejectProjectReply.result) onUpdate?.()
    },
  })

  const responseMessage = messageData?.addProjectReply
  const responseChoose = chooseData?.chooseSpecialist

  useEffect(() => {
    if (responseChoose?.result) closeChooseSpecialist()
  }, [responseChoose])

  useEffect(() => {
    if (responseMessage?.result) {
      dispatch({
        type: 'LOAD',
        replies: [responseMessage.result],
      })
    }
  }, [responseMessage])

  return {
    ...state,
    replyFailed: Boolean(replyError || (responseMessage && !responseMessage.result)),
    commentErrors,
    choosing,
    selectionFailed: Boolean(selectionError || (responseChoose && !responseChoose.result)),
    statusFailed: Boolean(
      statusError ||
      (changed && !changed.changeReplyStatus.result) ||
      acceptance.error ||
      (acceptance.data && !acceptance.data.confirmProjectReply.result) ||
      rejection.error ||
      (rejection.data && !rejection.data.rejectProjectReply.result)
    ),
    loading,
    onChangeMessage,
    onChangeComment,
    onSaveMessage,
    onSaveComment,
    onChangeStatus,
    visible,
    replyChooseData,
    onChooseSpecialist,
    closeChooseSpecialist,
    onAcceptProject,
    onRejectProject,
  }
}
