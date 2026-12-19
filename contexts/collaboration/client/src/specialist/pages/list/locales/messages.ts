const scope = 'specialist.list'

export default {
  title: {
    id: `${scope}.title`,
    defaultMessage: 'Специалисты',
  },

  description: {
    id: `${scope}.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
  heading: { id: 'specialist.results.specialists', defaultMessage: 'Специалисты' },
  search: { id: 'specialist.results.search', defaultMessage: 'Поиск специалиста' },
  filterTitle: {
    id: `${scope}.filter_title`,
    defaultMessage: 'Разделы',
  },
} as const
