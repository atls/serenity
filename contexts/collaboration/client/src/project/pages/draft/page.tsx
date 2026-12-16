'use client'

import type { EditorProps } from './model/editor.js'

import { IntlProvider }     from 'react-intl'

import { Editor }           from './fragments/editor/fragment.js'

export function DraftPage(props: EditorProps) {
  return (
    <IntlProvider locale='ru' defaultLocale='ru'>
      <Editor {...props} />
    </IntlProvider>
  )
}
