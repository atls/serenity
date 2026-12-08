import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  selected: {
    id: `${metadata.name}.selected`,
    defaultMessage: 'Исполнитель выбран',
  },
  notSelected: {
    id: `${metadata.name}.not_selected`,
    defaultMessage: 'Исполнитель не выбран',
  },
  notYouSelected: {
    id: `${metadata.name}.not_you_selected`,
    defaultMessage: 'Заказчик выбрал другого исполнителя',
  },
  replyCount: {
    id: `${metadata.name}.reply_count`,
    defaultMessage: `{сount, plural,
      one { отклик}
      few { отклика}
      many { откликов}
      other { откликов}
    }`,
  },
  views: {
    id: `${metadata.name}.views`,
    defaultMessage: `{сount, plural,
      one { просмотр}
      few { просмотра}
      many { просмотров}
      other { просмотров}
    }`,
  },
  draft: {
    id: `${metadata.name}.draft`,
    defaultMessage: 'Черновик',
  },
  published: {
    id: `${metadata.name}.published`,
    defaultMessage: 'Открытый',
  },
  performed: {
    id: `${metadata.name}.performed`,
    defaultMessage: 'В работе',
  },
  completed: {
    id: `${metadata.name}.completed`,
    defaultMessage: 'Завершенный',
  },
})
