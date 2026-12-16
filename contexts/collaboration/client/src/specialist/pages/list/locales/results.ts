import { defineMessages } from 'react-intl/server'

export default defineMessages({
  fallback: { id: 'specialist.fallback', defaultMessage: 'Специалист' },
  empty: { id: 'specialists.empty', defaultMessage: 'Специалисты не найдены' },
  loading: { id: 'specialists.loading', defaultMessage: 'Ищем специалистов…' },
  failed: { id: 'specialists.failed', defaultMessage: 'Не удалось загрузить специалистов' },
  retry: { id: 'specialists.retry', defaultMessage: 'Повторить' },
  specialists: {
    id: `@site/specialists-fragment.specialists`,
    defaultMessage: 'Специалисты',
  },
  contact: {
    id: `@site/specialists-fragment.contact`,
    defaultMessage: 'Связаться',
  },
  search: {
    id: `@site/specialists-fragment.search`,
    defaultMessage: 'Поиск специалиста',
  },
})
