import type { IntlShape } from 'react-intl/server'
export function budget(intl: IntlShape, value: number) {
  return value > 0
    ? intl.formatNumber(value, {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 2,
        minimumFractionDigits: 0,
      })
    : intl.formatMessage({ id: 'project.budget.agreement', defaultMessage: 'По договорённости' })
}
