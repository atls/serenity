import { defineMessage } from 'react-intl'

const scope = 'project.results'

export default {
  range: defineMessage<{ from: number; to: number; total: number }>({
    id: `${scope}.range`,
    defaultMessage: '{from}–{to} из {total}',
  }),
  empty: {
    id: 'project.results.empty',
    defaultMessage: 'Заказов не найдено. Измените запрос или выберите другую специализацию.',
  },
  orders: {
    id: `${scope}.orders`,
    defaultMessage: 'Заказы',
  },
  search: {
    id: `${scope}.search`,
    defaultMessage: 'Поиск заказов',
  },
}
