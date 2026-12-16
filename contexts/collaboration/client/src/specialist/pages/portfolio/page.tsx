'use client'

import type { EditorProps } from './fragments/editor/hook/hook.js'
import type { Work }        from './model/work.js'

import { IntlProvider }     from 'react-intl'

import { Editor }           from './fragments/editor/fragment.js'
import { Gallery }          from './fragments/gallery/fragment.js'
import { Loading }          from './fragments/gallery/fragment.js'

type Props = EditorProps | { loading: true } | { works: Array<Work> | null }

export function PortfolioPage(props: Props) {
  let content
  if ('loading' in props) content = <Loading />
  else if ('works' in props) {
    const { works } = props
    content = <Gallery works={works} />
  } else content = <Editor {...props} />
  return (
    <IntlProvider locale='ru' defaultLocale='ru'>
      {content}
    </IntlProvider>
  )
}
