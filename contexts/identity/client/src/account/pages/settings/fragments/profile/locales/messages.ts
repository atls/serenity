import { defineMessages } from 'react-intl'

export const messages = defineMessages({
  saved: { id: 'cabinet.profile.saved', defaultMessage: 'Изменения сохранены' },
  error: {
    id: 'cabinet.profile.error',
    defaultMessage: 'Не удалось сохранить. Повторите попытку.',
  },
  invalid: { id: 'cabinet.profile.invalid', defaultMessage: 'Укажите имя и фамилию' },
  data: { id: 'cabinet.profile.data', defaultMessage: 'Данные' },
  firstName: { id: 'cabinet.profile.firstName', defaultMessage: 'Имя' },
  lastName: { id: 'cabinet.profile.lastName', defaultMessage: 'Фамилия' },
  phone: { id: 'cabinet.profile.phone', defaultMessage: 'Номер телефона' },
  address: { id: 'cabinet.profile.address', defaultMessage: 'Ваш город' },
  placeholder: { id: 'cabinet.profile.placeholder', defaultMessage: 'Введите' },
  phonePlaceholder: {
    id: 'cabinet.profile.phonePlaceholder',
    defaultMessage: '+7 (___) ___-__-__',
  },
  picture: { id: 'cabinet.profile.picture', defaultMessage: 'Ваше фото' },
  alt: { id: 'cabinet.profile.alt', defaultMessage: 'Фотография профиля' },
  saving: { id: 'cabinet.profile.saving', defaultMessage: 'Сохраняем…' },
  save: { id: 'cabinet.profile.save', defaultMessage: 'Сохранить изменения' },
})
