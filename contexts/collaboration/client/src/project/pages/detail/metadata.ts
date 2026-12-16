import messages from './locales/messages.js'

export function metadata(title: string) {
  return {
    title: title || messages.title.defaultMessage,
    description: messages.description.defaultMessage,
  }
}
