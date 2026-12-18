import { createContext } from 'react'
export function links(returnTo?: string) {
  const query = returnTo ? `?${new URLSearchParams({ return_to: returnTo })}` : ''
  return {
    login: `/login${query}`,
    registration: `/registration${query}`,
    recovery: `/recovery${query}`,
  }
}
export const Destinations = createContext(links())
