import type { UiText } from '@ory/kratos-client'

export interface FieldMessagesProps {
  messages?: ReadonlyArray<{ id: UiText['id'] | string; type: UiText['type']; text: UiText['text'] }>
}
