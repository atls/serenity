import type { SubmitEvent }   from 'react'

import type { UploadActions } from '../../../../../../image/features/attachments/index.js'
import type { Photo }         from '../../../../../../image/features/attachments/index.js'
import type { Work }          from '../../../model/work.js'

import { useState }           from 'react'
import { useRef }             from 'react'

import { uploadImages }       from '../../../../../../image/features/attachments/index.js'

export interface EditorProps {
  work?: Work
  actions: UploadActions & { save: (name: string, images: Array<string>) => Promise<boolean> }
}

export function useEditor({ work, actions }: EditorProps) {
  const [name, setName] = useState(work?.name ?? '')
  const [photos, setPhotos] = useState<Array<Photo>>(work?.images ?? [])
  const [status, setStatus] = useState<
    'badImage' | 'error' | 'invalid' | 'nameRequired' | 'pending' | null
  >(null)
  const pending = status === 'pending'
  const uploaded = useRef(new WeakMap<File, string>())
  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    if (!name.trim()) {
      setStatus('nameRequired')
      return
    }
    if (!photos.length) {
      setStatus('invalid')
      return
    }
    setStatus('pending')
    const images = await uploadImages(photos, actions, uploaded.current)
    if (!(await actions.save(name.trim(), images))) {
      setStatus('error')
      return
    }
    window.location.replace('/portfolio')
  }
  return { name, setName, photos, setPhotos, pending, status, setStatus, submit }
}
