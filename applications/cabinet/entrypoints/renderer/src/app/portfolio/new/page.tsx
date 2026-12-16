import { metadata as portfolio } from '@collaboration/client/specialist/portfolio'

import { Editor }                from '../editor.js'

export const metadata = portfolio('create')

export default function NewWork() {
  return <Editor />
}
