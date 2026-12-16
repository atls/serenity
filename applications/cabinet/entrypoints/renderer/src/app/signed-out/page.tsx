import { SignedOut } from '../layout/signed-out.js'
import { links }     from '../session.js'

export const dynamic = 'force-dynamic'

export default function Exit() {
  return <SignedOut login={links().login} />
}
