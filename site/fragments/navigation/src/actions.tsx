import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Button }         from '@serenity/ui/button'

import messages           from './locales/messages.js'

export interface AccountActionsProps {
  type?: string
  intl: IntlShape
  onLogout: () => void
  onOpenSettings: () => void
  onOpenPortfolio: () => void
  onOpenSubscription: () => void
  onOpenMyProjects: () => void
  onOpenNewMyProjects: () => void
  onOpenMyReplies: () => void
}

export function AccountActions({
  intl,
  type,
  onLogout,
  onOpenSettings,
  onOpenPortfolio,
  onOpenSubscription,
  onOpenMyProjects,
  onOpenNewMyProjects,
  onOpenMyReplies,
}: AccountActionsProps) {
  return (
    <>
      {type === 'customer' && (
        <>
          <Button selected onClick={onOpenMyProjects}>
            {intl.formatMessage(messages.myProjects)}
          </Button>
          <Button selected onClick={onOpenNewMyProjects}>
            {intl.formatMessage(messages.newMyProjects)}
          </Button>
        </>
      )}
      {type === 'specialist' && (
        <>
          <Button selected onClick={onOpenMyReplies}>
            {intl.formatMessage(messages.myReplies)}
          </Button>
          <Button selected onClick={onOpenPortfolio}>
            {intl.formatMessage(messages.portfolio)}
          </Button>
          <Button selected onClick={onOpenSubscription}>
            {intl.formatMessage(messages.subscription)}
          </Button>
        </>
      )}
      <Button selected onClick={onOpenSettings}>
        {intl.formatMessage(messages.settings)}
      </Button>
      <Button selected onClick={onLogout}>
        {intl.formatMessage(messages.logout)}
      </Button>
    </>
  )
}
