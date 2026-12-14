import { FormattedRelativeTime } from 'react-intl'
/* eslint-disable no-else-return */
import React                     from 'react'

const getValueUnit = (diff: number): [number, 'day' | 'hour' | 'minute'] => {
  if (diff <= -86400) {
    return [Math.round(diff / 86400), 'day']
  } else if (diff <= -3600) {
    return [Math.round(diff / 3600), 'hour']
  }

  return [Math.round(diff / 60), 'minute']
}

export const RelativeTime = ({ value: relativeTime }: { value?: Date | number | string }) => {
  if (!relativeTime) {
    return null
  }

  const [value, unit] = getValueUnit((new Date(relativeTime).getTime() - Date.now()) / 1000)

  return <FormattedRelativeTime value={value} unit={unit} />
}
