const scope = 'project.list'

export default {
  title: {
    id: `${scope}.title`,
    defaultMessage: 'Заказы',
  },

  description: {
    id: `${scope}.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
  heading: { id: 'project.results.orders', defaultMessage: 'Заказы' },
  search: { id: 'project.results.search', defaultMessage: 'Поиск заказов' },
  filterTitle: {
    id: `${scope}.filter_title`,
    defaultMessage: 'Специализации',
  },
} as const
