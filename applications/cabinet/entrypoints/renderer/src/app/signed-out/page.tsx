import { SignedOut } from './view.js'
import { links }     from '../navigation.js'

export const dynamic = 'force-dynamic'

export default function Exit() {
  return <SignedOut login={links().login} />
}
