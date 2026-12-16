import type { SubmitEvent }    from 'react'

import type { ProfileActions } from '../../../model/actions.js'

import { useState }            from 'react'

export function useProfile(actions: ProfileActions) {
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<'error' | 'invalid' | 'saved' | null>(null)
  const save = async (data: FormData) => {
    const field = (key: string) => {
      const entry = data.get(key)
      return typeof entry === 'string' ? entry.trim() : ''
    }
    const firstName = field('firstName')
    const lastName = field('lastName')
    if (!firstName || !lastName) {
      setStatus('invalid')
      return
    }
    setPending(true)
    setStatus(null)
    try {
      const saved = await actions.save({
        firstName,
        lastName,
        phone: field('phone'),
        address: field('address'),
      })
      if (!saved) {
        setStatus('error')
        return
      }
      setStatus('saved')
    } finally {
      setPending(false)
    }
  }

  return {
    submit: (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (pending) return
      save(new FormData(event.currentTarget)).catch(() => {
        setStatus('error')
      })
    },
    status,
    pending,
    clear: () => {
      setStatus(null)
    },
  }
}
