import { metadata as draft } from '@collaboration/client/project/draft'

import { Editor }            from '../../draft.js'
export const metadata = draft(true)
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <Editor id={id} />
}
