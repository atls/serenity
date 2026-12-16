const messages = {
  profileSettings: {
    id: `@identity/settings-fragment.profile_settings`,
    defaultMessage: 'Редактирование профиля',
  },
  enterNewEmail: {
    id: `@identity/settings-fragment.enter_new_email`,
    defaultMessage: 'Введите новую почту',
  },
  confirmPassword: {
    id: `@identity/settings-fragment.confirm_password`,
    defaultMessage: 'Подтвердите пароль',
  },
  save: {
    id: `@identity/settings-fragment.save`,
    defaultMessage: 'Сохранить',
  },
  verify: { id: 'account.security.verify', defaultMessage: 'Подтвердить почту' },
  saved: { id: 'account.security.saved', defaultMessage: 'Пароль изменён.' },
  login: { id: 'account.security.login', defaultMessage: 'Войти с новым паролем' },
  password: { id: 'account.security.password', defaultMessage: 'Новый пароль' },
  intro: {
    id: 'account.security.intro',
    defaultMessage: 'Придумайте новый пароль для входа в аккаунт.',
  },
  mismatch: { id: 'account.security.mismatch', defaultMessage: 'Пароли не совпадают' },
  error: {
    id: 'account.security.error',
    defaultMessage:
      'Не удалось изменить пароль. Проверьте пароль или <recovery>запросите новую ссылку</recovery>.',
  },
  savePassword: { id: 'account.security.savePassword', defaultMessage: 'Сохранить пароль' },
  description: {
    id: `@identity/settings-page.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
} as const

export default messages
