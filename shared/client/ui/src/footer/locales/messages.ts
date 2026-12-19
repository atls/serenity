import { defineMessages } from 'react-intl/server'
const scope = 'footer'
export const messages = defineMessages({
  vk: { id: 'footer.vk', defaultMessage: 'ВКонтакте' },
  max: { id: 'footer.max', defaultMessage: 'MAX' },
  telegram: { id: 'footer.telegram', defaultMessage: 'Telegram' },
  threads: { id: 'footer.threads', defaultMessage: 'Threads' },
  rules: { id: `${scope}.rules`, defaultMessage: 'Правила' },
  offer: { id: `${scope}.offer`, defaultMessage: 'Оферта' },
  privacy: { id: `${scope}.privacy`, defaultMessage: 'Конфиденциальность' },
  consent: { id: `${scope}.consent`, defaultMessage: 'Согласие' },
  credit: { id: `${scope}.credit`, defaultMessage: 'Made by Atlantis with ⚡ & ♥' },
  version: { id: `${scope}.version`, defaultMessage: 'Версия {version}' },
  links: { id: `${scope}.links`, defaultMessage: 'Документы' },
})
