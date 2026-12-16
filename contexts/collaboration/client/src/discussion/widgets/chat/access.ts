import { createContext } from 'react'

export const ChatLogin = createContext<(() => void) | null>(null)

export function canChat(type?: string, plan?: string) {
  return type === 'customer' || plan === 'pro'
}
