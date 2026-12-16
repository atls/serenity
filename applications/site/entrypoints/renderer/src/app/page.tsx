import { HomePage }           from '@catalog/client/home'
import { CategoriesDocument } from '@serenity/api/serenity/public'
import { metadata as home }   from '@catalog/client/home'

import { Storefront }         from './storefront.js'
import { storefront }         from './request.js'

export const metadata = home

export default async function Page() {
  const { client, context, props } = await storefront()
  await client.query({ query: CategoriesDocument, context })
  return (
    <Storefront {...props()} footer={false}>
      <HomePage />
    </Storefront>
  )
}
