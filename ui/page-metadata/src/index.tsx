import type { ComponentType } from 'react'
import type { ReactNode }     from 'react'

import React                  from 'react'
import headModule             from 'next/head.js'

function resolveHead(
  entry:
    ComponentType<{ children: ReactNode }> | { default: ComponentType<{ children: ReactNode }> }
) {
  return 'default' in entry ? entry.default : entry
}
const Head = resolveHead(headModule)

export function PageMetadata({ title, description }: { title: string; description: string }) {
  return (
    <Head>
      <title>{`${title} | ${title}`}</title>
      <meta key='description' name='description' content={description} />
      <meta key='og:title' property='og:title' content={title} />
      <meta key='og:description' property='og:description' content={description} />
      <meta key='og:type' property='og:type' content='website' />
      <meta key='twitter:card' name='twitter:card' content='summary' />
      <meta key='twitter:title' name='twitter:title' content={title} />
      <meta key='twitter:description' name='twitter:description' content={description} />
    </Head>
  )
}
