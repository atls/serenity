import { createContext } from 'react'

interface Access {
  loginUrl: string
  registrationUrl: string
}
export const AccessContext = createContext<Access | null>(null)
