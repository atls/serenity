import type { replies } from './model/replies.js'

import { createIntl }   from 'react-intl/server'

import { Results }      from './fragments/results/fragment.js'

export function MyRepliesPage({
  data,
  site,
  retry,
}: {
  data: ReturnType<typeof replies>
  site: string
  retry: string
}) {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  return <Results intl={intl} data={data} retry={retry} site={site} />
}
