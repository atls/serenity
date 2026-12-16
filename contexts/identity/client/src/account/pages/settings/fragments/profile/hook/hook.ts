import type { SubmitEvent }    from 'react'

import type { ProfileActions } from '../../../model/actions.js'

import { useEffect }           from 'react'
import { useState }            from 'react'
import { useRef }              from 'react'

import { uploadPhoto }         from '../api/upload.js'

export function useProfile(actions: ProfileActions, professional: boolean) {
  const [file, setFile] = useState<File>()
  const [preview, setPreview] = useState<string>()
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<
    'error' | 'incomplete' | 'invalid' | 'partial' | 'saved' | null
  >(null)
  const picker = useRef<HTMLInputElement>(null)
  const uploaded = useRef<{ file: File; id: string } | null>(null)
  useEffect(() => {
    if (!file) {
      setPreview(undefined)
      return undefined
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => {
      URL.revokeObjectURL(url)
    }
  }, [file])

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
      if (file && file !== uploaded.current?.file) {
        const id = await uploadPhoto(file, actions.upload)
        if (!id) {
          setStatus('error')
          return
        }
        uploaded.current = { file, id }
      }
      const details = { firstName, lastName, phone: field('phone'), address: field('address') }
      const uploadId = file ? uploaded.current?.id : undefined
      const saved = professional
        ? await actions.save({ ...details, website: field('website') }, uploadId, data)
        : await actions.save(details, uploadId)
      if (saved === 'incomplete') {
        setStatus('incomplete')
        return
      }
      if (!saved) {
        setStatus('error')
        return
      }
      uploaded.current = null
      setFile(undefined)
      if (picker.current) picker.current.value = ''
      setStatus(saved === 'partial' ? 'partial' : 'saved')
    } finally {
      setPending(false)
    }
  }

  const choose = (selected: File) => {
    setFile(selected)
    uploaded.current = null
  }
  return {
    picker,
    choose,
    preview,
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
