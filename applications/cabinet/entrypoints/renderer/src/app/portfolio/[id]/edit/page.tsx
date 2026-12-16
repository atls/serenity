import { metadata as portfolio } from '@collaboration/client/specialist/portfolio'

import { Editor }                from '../../editor.js'

export const metadata = portfolio('edit')

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <Editor id={id} />
}
