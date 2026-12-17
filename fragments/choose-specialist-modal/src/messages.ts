import { defineMessages } from 'react-intl'

const scope = 'project.selection'

export default defineMessages({
  selection: {
    id: `${scope}.selection`,
    defaultMessage: 'Выбор исполнителя',
  },
  selectionDescription: {
    id: `${scope}.selection_description`,
    defaultMessage:
      'Нажимая кнопку «Назначить исполнителем» вы подтверждаете свое согласие на сотрудничество с Викторией. По итогу работы можно будет оставить свой отзыв.',
  },
  cancel: {
    id: `${scope}.cancel`,
    defaultMessage: 'Отмена',
  },
  assign: {
    id: `${scope}.assign`,
    defaultMessage: 'Назначить исполнителем',
  },
})
