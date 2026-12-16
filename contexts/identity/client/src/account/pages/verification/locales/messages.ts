export const messages = {
  prompt: { id: 'account.verification.prompt', defaultMessage: 'Подтвердите почту' },
  checking: { id: 'account.verification.checking', defaultMessage: 'Проверяем ссылку…' },
  confirmed: { id: 'account.verification.confirmed', defaultMessage: 'Адрес подтверждён.' },
  settings: { id: 'account.verification.settings', defaultMessage: 'Перейти в настройки' },
  sent: {
    id: 'account.verification.sent',
    defaultMessage: 'Проверьте почту и перейдите по ссылке в письме.',
  },
  newAddress: {
    id: 'account.verification.newAddress',
    defaultMessage: 'Если письмо не пришло, укажите адрес ещё раз.',
  },
  email: { id: 'account.verification.email', defaultMessage: 'Ваша почта' },
  resend: { id: 'account.verification.resend', defaultMessage: 'Отправить письмо ещё раз' },
  back: { id: 'account.verification.back', defaultMessage: 'Вернуться в настройки' },
  title: { id: 'account.verification.title', defaultMessage: 'Подтверждение почты | Serenity' },
  description: {
    id: 'account.verification.description',
    defaultMessage: 'Подтвердите адрес почты для входа в Serenity',
  },
} as const
