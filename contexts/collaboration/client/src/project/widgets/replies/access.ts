import { createContext } from 'react'

export const ReplyAccess = createContext<{
  onLogin: () => void
  onRegistration: () => void
} | null>(null)
