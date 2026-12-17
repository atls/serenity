const scope = 'account'

export default {
  notFound: {
    id: `${scope}.not_found`,
    defaultMessage: 'Email не найден',
  },
  invalidPassword: {
    id: `${scope}.invalid_password`,
    defaultMessage: 'Неверный пароль',
  },
  minLength: {
    id: `${scope}.min_length`,
    defaultMessage: 'Минимально $constraint1 символа',
  },
  invalidEmail: {
    id: `${scope}.invalid_email`,
    defaultMessage: 'Невалидный Email',
  },
  emailAlreadyExists: {
    id: `${scope}.email_already_exists`,
    defaultMessage: 'Email уже существует',
  },
  emailNotExists: {
    id: `${scope}.email_not_exists`,
    defaultMessage: 'Email не найден',
  },
  doNotMatch: {
    id: `${scope}.do_not_match`,
    defaultMessage: 'Пароли не совпадают',
  },
  invalidPhone: {
    id: `${scope}.invalid_phone`,
    defaultMessage: 'Невалидный номер',
  },
}
