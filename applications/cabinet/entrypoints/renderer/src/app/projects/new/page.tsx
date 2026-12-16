import { metadata as draft } from '@collaboration/client/project/draft'

import { Editor }            from '../draft.js'
export const metadata = draft(false)
export default function Create() {
  return <Editor />
}
