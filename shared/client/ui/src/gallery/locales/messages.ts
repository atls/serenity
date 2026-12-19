import { defineMessage } from 'react-intl'
export const messages = {
  previous: defineMessage({ id: 'gallery.previous', defaultMessage: 'Предыдущее фото' }),
  next: defineMessage({ id: 'gallery.next', defaultMessage: 'Следующее фото' }),
  close: defineMessage({ id: 'gallery.close', defaultMessage: 'Закрыть фото' }),
  photo: defineMessage<{ index: number }>({ id: 'gallery.photo', defaultMessage: 'Фото {index}' }),
  position: defineMessage<{ index: number; name: string; total: number }>({
    id: 'gallery.position',
    defaultMessage: '{name}, {index} из {total}',
  }),
}
