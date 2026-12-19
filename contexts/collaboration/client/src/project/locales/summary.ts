import { defineMessage }  from 'react-intl/server'
import { defineMessages } from 'react-intl/server'

const scope = 'project.summary'

const labels = defineMessages({
  selected: {
    id: `${scope}.selected`,
    defaultMessage: 'Исполнитель выбран',
  },
  notSelected: {
    id: `${scope}.not_selected`,
    defaultMessage: 'Исполнитель не выбран',
  },
  notYouSelected: {
    id: `${scope}.not_you_selected`,
    defaultMessage: 'Заказчик выбрал другого исполнителя',
  },
  draft: {
    id: `${scope}.draft`,
    defaultMessage: 'Черновик',
  },
  published: {
    id: `${scope}.published`,
    defaultMessage: 'Открытый',
  },
  performed: {
    id: `${scope}.performed`,
    defaultMessage: 'В работе',
  },
  completed: {
    id: `${scope}.completed`,
    defaultMessage: 'Завершенный',
  },
})

export default {
  ...labels,
  replyCount: defineMessage<{ count: number }>({
    id: `${scope}.reply_count`,
    defaultMessage: `{count, plural,
      one { отклик}
      few { отклика}
      many { откликов}
      other { откликов}
    }`,
  }),
  views: defineMessage<{ count: number }>({
    id: `${scope}.views`,
    defaultMessage: `{count, plural,
      one { просмотр}
      few { просмотра}
      many { просмотров}
      other { просмотров}
    }`,
  }),
}

export { labels }
