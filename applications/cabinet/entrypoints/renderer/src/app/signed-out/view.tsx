import { Signature } from '@serenity/ui/brand'
import { Main }      from '@serenity/ui/layout'
import { Link }      from '@serenity/ui/link'
import { Title }     from '@serenity/ui/text'

import { content }   from './styles.css.js'
import { heading }   from './styles.css.js'

export function SignedOut({ login }: { login: string }) {
  return (
    <Main display='grid' className={content}>
      <Signature />
      <Title className={heading}>Вы вышли из кабинета</Title>
      <Link href={login}>Войти в аккаунт</Link>
    </Main>
  )
}
