import { defineMessage }  from 'react-intl'
import { defineMessages } from 'react-intl'

const labels = defineMessages({
  selected: {
    id: `@fragments/project-short.selected`,
    defaultMessage: 'Исполнитель выбран',
  },
  notSelected: {
    id: `@fragments/project-short.not_selected`,
    defaultMessage: 'Исполнитель не выбран',
  },
  notYouSelected: {
    id: `@fragments/project-short.not_you_selected`,
    defaultMessage: 'Заказчик выбрал другого исполнителя',
  },
  draft: {
    id: `@fragments/project-short.draft`,
    defaultMessage: 'Черновик',
  },
  published: {
    id: `@fragments/project-short.published`,
    defaultMessage: 'Открытый',
  },
  performed: {
    id: `@fragments/project-short.performed`,
    defaultMessage: 'В работе',
  },
  completed: {
    id: `@fragments/project-short.completed`,
    defaultMessage: 'Завершенный',
  },
})

export default {
  ...labels,
  replyCount: defineMessage<{ сount: number }>({
    id: `@fragments/project-short.reply_count`,
    defaultMessage: `{сount, plural,
      one { отклик}
      few { отклика}
      many { откликов}
      other { откликов}
    }`,
  }),
  views: defineMessage<{ сount: number }>({
    id: `@fragments/project-short.views`,
    defaultMessage: `{сount, plural,
      one { просмотр}
      few { просмотра}
      many { просмотров}
      other { просмотров}
    }`,
  }),
}

export { labels }
