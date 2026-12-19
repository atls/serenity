const scope = 'specialist.results'

export default {
  unnamed: { id: 'specialist.unnamed', defaultMessage: 'Специалист' },
  specialists: {
    id: `${scope}.specialists`,
    defaultMessage: 'Специалисты',
  },
  profile: {
    id: 'specialist.results.profile',
    defaultMessage: 'Профиль: {name}',
  },
  write: {
    id: 'specialist.results.write',
    defaultMessage: 'Написать: {name}',
  },
  unavailable: {
    id: 'specialist.results.unavailable',
    defaultMessage: 'Переписка недоступна для текущего профиля',
  },
  contact: {
    id: `${scope}.contact`,
    defaultMessage: 'Связаться',
  },
  search: {
    id: `${scope}.search`,
    defaultMessage: 'Поиск специалиста',
  },
}
