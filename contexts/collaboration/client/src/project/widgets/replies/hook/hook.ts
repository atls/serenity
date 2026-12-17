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

const memberQueries = ['Me', 'ChatDiscussions', 'ProjectReplies']

export const useReplies = (projectId: string, replies?: Array<Reply>) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [visible, setVisible] = useState(false)
  const [replyChooseData, setReplyChooseData] = useState<
    (ReplyAuthor & { id: string }) | undefined
  >()

  useEffect(() => {
    if (replies) dispatch({ type: 'LOAD', replies })
  }, [replies])

  const onChangeMessage = useCallback((value: string) => {
    dispatch({ type: 'MESSAGE', value })
  }, [])

  const onChangeComment = useCallback((value: string, id: string) => {
    dispatch({ type: 'COMMENT', id, value })
  }, [])

  const [onSaveMessage, { data: messageData, loading }] = useMutation(AddProjectReplyDocument, {
    variables: {
      input: {
        projectId,
        message: state.message,
      },
    },
  })

  const [saveComment, { data: commentData }] = useMutation(AddReplyMessageDocument)

  const onSaveComment = async (id: string) => {
    const sent = state.comments[id] ?? ''
    const { data } = await saveComment({
      variables: {
        input: {
          replyId: id,
          message: sent,
        },
      },
    })
    const result = data?.addReplyMessage.result
    if (result) dispatch({ type: 'COMMENT_SAVED', id, sent, result })
  }

  const [changeStatus] = useMutation(ChangeReplyStatusDocument)

  const onChangeStatus = (
    value: string,
    status: string,
    replyData: ReplyAuthor & { id: string }
  ) => {
    if (status === 'draft' || status === 'published') {
      if (value === 'chosen') {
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

  const [chooseSpecialist, { data: chooseData }] = useMutation(ChooseSpecialistDocument, {
    refetchQueries: memberQueries,
  })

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

  const [onAcceptProject] = useMutation(ConfirmProjectReplyDocument, {
    variables: {
      input: {
        projectId,
      },
    },
    refetchQueries: [...memberQueries, 'Projects'],
  })

  const [onRejectProject] = useMutation(RejectProjectReplyDocument, {
    variables: {
      input: {
        projectId,
      },
    },
    refetchQueries: memberQueries,
  })

  const responseMessage = messageData?.addProjectReply
  const responseComment = commentData?.addReplyMessage
  const responseChoose = chooseData?.chooseSpecialist

  useEffect(() => {
    closeChooseSpecialist()
  }, [responseChoose])

  useEffect(() => {
    if (responseMessage?.result) {
      dispatch({
        type: 'LOAD',
        replies: [responseMessage.result],
      })
    }
  }, [responseMessage])

  const errors = responseComment?.errors

  return {
    ...state,
    errors,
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
