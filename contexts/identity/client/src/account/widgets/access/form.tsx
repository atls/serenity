import type { ReactNode } from 'react'

import React              from 'react'

import { fields }         from './styles.css.js'

interface AccessFormProps {
  children: ReactNode
  pending: boolean
  noValidate?: boolean
  onSubmit: (form: HTMLFormElement) => void
}

export function AccessForm({ children, pending, noValidate, onSubmit }: AccessFormProps) {
  return (
    <form
      className={fields}
      aria-busy={pending}
      noValidate={noValidate}
      onSubmit={(event) => {
        event.preventDefault()
        if (!pending) onSubmit(event.currentTarget)
      }}
    >
      {children}
    </form>
  )
}
