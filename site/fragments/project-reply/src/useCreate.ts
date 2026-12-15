import type { TypedDocumentNode } from '@apollo/client'

import type { Reply }             from './reply.interfaces.js'
import type { ReplyAuthor }       from './reply.interfaces.js'
import type { ReplyMessage }      from './reply.interfaces.js'

import { useMutation }            from '@apollo/client/react'
import { gql }                    from 'graphql-tag'
import { useCallback }            from 'react'
import { useEffect }              from 'react'
import { useReducer }             from 'react'
import { useState }               from 'react'

import { initialState }           from './reply.reducer.js'
import { reducer }                from './reply.reducer.js'

const memberQueries = ['Me', 'ChatDiscussions', 'ProjectReplies']

const messageMutation: TypedDocumentNode<{
  addProjectReply?: { result?: Reply }
}> = gql`
  mutation AddProjectReply($input: AddProjectReplyInput!) {
    addProjectReply(input: $input) {
      result {
        id
        discussion {
          id
          messages {
            id
            content
            author {
              photo {
                url
              }
              personalInformation {
                firstName
                lastName
              }
            }
          }
        }
      }
    }
  }
`

const commentMutation: TypedDocumentNode<{
  addReplyMessage?: { result?: ReplyMessage; errors?: { message?: string } }
}> = gql`
  mutation AddReplyMessage($input: AddReplyMessageInput!) {
    addReplyMessage(input: $input) {
      result {
        id
        content
        author {
          photo {
            url
          }
          personalInformation {
            firstName
            lastName
          }
        }
      }
      errors {
        message
      }
    }
  }
`

const statusMutation = gql`
  mutation ChangeReplyStatus($input: ChangeReplyStatusInput!) {
    changeReplyStatus(input: $input) {
      result {
        id
        status
      }
    }
  }
`

const chooseMutation: TypedDocumentNode<{
  chooseSpecialist?: { result?: { id: string } }
}> = gql`
  mutation ChooseSpecialist($input: ChooseSpecialistInput!) {
    chooseSpecialist(input: $input) {
      result {
        id
        status
      }
    }
  }
`

const acceptMutation = gql`
  mutation ConfirmProjectReply($input: ConfirmProjectReplyInput!) {
    confirmProjectReply(input: $input) {
      result {
        id
        status
      }
    }
  }
`

const rejectMutation = gql`
  mutation RejectProjectReply($input: RejectProjectReplyInput!) {
    rejectProjectReply(input: $input) {
      result {
        id
        status
      }
    }
  }
`

export const useCreate = (projectId: string, replies?: Array<Reply>) => {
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

  const [onSaveMessage, { data: messageData, loading }] = useMutation(messageMutation, {
    variables: {
      input: {
        projectId,
        message: state.message,
      },
    },
  })

  const [saveComment, { data: commentData }] = useMutation(commentMutation)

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
    const result = data?.addReplyMessage?.result
    if (result) dispatch({ type: 'COMMENT_SAVED', id, sent, result })
  }

  const [changeStatus] = useMutation(statusMutation)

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

  const [chooseSpecialist, { data: chooseData }] = useMutation(chooseMutation, {
    variables: {
      input: {
        replyId: replyChooseData?.id,
      },
    },
    refetchQueries: memberQueries,
  })

  const onChooseSpecialist = () => {
    chooseSpecialist().catch((error: unknown) => {
      window.reportError(error)
    })
  }

  const closeChooseSpecialist = () => {
    setVisible(false)
  }

  const [onAcceptProject] = useMutation(acceptMutation, {
    variables: {
      input: {
        projectId,
      },
    },
    refetchQueries: [...memberQueries, 'Projects'],
  })

  const [onRejectProject] = useMutation(rejectMutation, {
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

  const errors = responseComment?.errors ?? {}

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
