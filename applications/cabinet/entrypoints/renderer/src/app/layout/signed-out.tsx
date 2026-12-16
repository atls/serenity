import { Signature } from '@serenity/ui/brand'

import { signedOut } from './styles.css.js'

export function SignedOut({ login }: { login: string }) {
  return (
    <main className={signedOut}>
      <Signature />
      <h1>Вы вышли из кабинета</h1>
      <a href={login}>Войти в аккаунт</a>
    </main>
  )
}
