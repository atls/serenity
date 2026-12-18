import React    from 'react'

import { Text } from '@serenity/ui/text'

import { icon } from './styles.css.js'

const resources = {
  vk: new URL('./assets/vk.svg', import.meta.url),
  max: new URL('./assets/max.svg', import.meta.url),
  telegram: new URL('./assets/telegram.svg', import.meta.url),
  threads: new URL('./assets/threads.svg', import.meta.url),
}

export function SocialIcon({ name }: { name: keyof typeof resources }) {
  return (
    <Text aria-hidden className={icon} style={{ maskImage: `url("${resources[name].href}")` }} />
  )
}
