import type { orders } from './model/orders.js'

import { createIntl }  from 'react-intl/server'

import { Results }     from './fragments/results/fragment.js'

export function OrdersPage({
  data,
  site,
  retry,
}: {
  data: ReturnType<typeof orders>
  site: string
  retry: string
}) {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  return <Results intl={intl} data={data} retry={retry} site={site} />
}
