import { defineMessages } from 'react-intl'

const metadata = { name: '@identity/registration-profile-page' }

export default defineMessages({
  yourData: {
    id: `${metadata.name}.your_data`,
    defaultMessage: 'Ваши данные',
  },
  specialist: {
    id: `${metadata.name}.specialist`,
    defaultMessage: 'Я исполнитель',
  },
  customer: {
    id: `${metadata.name}.customer`,
    defaultMessage: 'Я заказчик',
  },
  firstName: {
    id: `${metadata.name}.first_name`,
    defaultMessage: 'Имя',
  },
  lastName: {
    id: `${metadata.name}.last_name`,
    defaultMessage: 'Фамилия',
  },
  save: {
    id: `${metadata.name}.save`,
    defaultMessage: 'Сохранить',
  },
})
