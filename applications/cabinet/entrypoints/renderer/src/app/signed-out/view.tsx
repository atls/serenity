import { Signature } from '@serenity/ui/brand'
import { Main }      from '@serenity/ui/layout'
import { Link }      from '@serenity/ui/link'
import { Title }     from '@serenity/ui/text'

import { getIntl }   from '../intl.js'
import { messages }  from './locales/messages.js'
import { content }   from './styles.css.js'
import { heading }   from './styles.css.js'

export function SignedOut({ login }: { login: string }) {
  const intl = getIntl()
  return (
    <Main display='grid' className={content}>
      <Signature />
      <Title className={heading}>{intl.formatMessage(messages.title)}</Title>
      <Link href={login}>{intl.formatMessage(messages.login)}</Link>
    </Main>
  )
}
