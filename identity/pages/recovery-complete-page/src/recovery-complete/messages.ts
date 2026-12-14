import { defineMessages } from 'react-intl'

import metadata from '../../package.json' with { type: 'json' }

export default defineMessages({
  resetPassword: {
    id: `${metadata.name}.reset_password`,
    defaultMessage: 'Восстановление пароля',
  },
  description: {
    id: `${metadata.name}.description`,
    defaultMessage:
      'Вам на почту была отправлена ссылка на восстановление пароля. Пройдите по ней чтобы завершить восстановление. Или вернитесь на главную',
  },
  backToMain: {
    id: `${metadata.name}.back_to_main`,
    defaultMessage: 'Вернуться на главную',
  },
})
