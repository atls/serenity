import { createContext } from 'react'

import { messages }      from './locales/messages.js'
const actions = {
  login: messages.login,
  registration: messages.create,
  settings: messages.save,
  recovery: messages.send,
}
export function navigation(kind: keyof typeof actions, returnTo?: string) {
  const query = returnTo ? `?${new URLSearchParams({ return_to: returnTo })}` : ''
  return {
    kind,
    submit: actions[kind],
    login: `/login${query}`,
    registration: `/registration${query}`,
    recovery: `/recovery${query}`,
  }
}
export const Destinations = createContext(navigation('login'))
