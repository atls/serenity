import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  selection: {
    id: `${metadata.name}.selection`,
    defaultMessage: 'Выбор исполнителя',
  },
  selectionDescription: {
    id: `${metadata.name}.selection_description`,
    defaultMessage:
      'Нажимая кнопку «Назначить исполнителем» вы подтверждаете свое согласие на сотрудничество с Викторией. По итогу работы можно будет оставить свой отзыв.',
  },
  cancel: {
    id: `${metadata.name}.cancel`,
    defaultMessage: 'Отмена',
  },
  assign: {
    id: `${metadata.name}.assign`,
    defaultMessage: 'Назначить исполнителем',
  },
})
