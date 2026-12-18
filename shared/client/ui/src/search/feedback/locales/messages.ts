import { defineMessages } from 'react-intl'
export const messages = defineMessages({
  loading: { id: 'search.loading', defaultMessage: 'Ищем результаты…' },
  error: { id: 'search.error', defaultMessage: 'Не удалось загрузить результаты' },
  retry: { id: 'search.retry', defaultMessage: 'Повторить' },
  empty: { id: 'search.empty', defaultMessage: 'Ничего не нашли' },
  hint: { id: 'search.hint', defaultMessage: 'Попробуйте другие условия поиска' },
  reset: { id: 'search.reset', defaultMessage: 'Сбросить фильтры' },
})
