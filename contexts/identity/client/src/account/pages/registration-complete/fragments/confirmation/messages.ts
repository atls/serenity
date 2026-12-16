import { defineMessages } from 'react-intl'

const metadata = { name: '@identity/registration-complete-page' }

export default defineMessages({
  welcome: {
    id: `${metadata.name}.welcome`,
    defaultMessage: 'Добро пожаловать!',
  },
  openProfile: {
    id: `${metadata.name}.open_profile`,
    defaultMessage: 'Открыть профиль',
  },
  backToMain: {
    id: `${metadata.name}.back_to_main`,
    defaultMessage: 'Вернуться на главную',
  },
})
