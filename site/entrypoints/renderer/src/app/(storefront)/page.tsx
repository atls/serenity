import { HomePage }           from '@catalog/client/home'
import { CategoriesDocument } from '@serenity/api/serenity/public'
import { metadata as home }   from '@catalog/client/home'
import { queryOptions }       from '@site/renderer-entrypoint/request'
import { storefront }         from '@site/renderer-entrypoint/request'

export function generateMetadata() {
  const name = process.env.SERENITY_BRAND_NAME || 'Serenity'
  const title = home.title.replace('Serenity', name)
  const description = process.env.SERENITY_DESCRIPTION || home.description.replace('Serenity', name)
  const image = process.env.SERENITY_OG_IMAGE
  return {
    title,
    description,
    icons: process.env.SERENITY_ICON_URL,
    openGraph: { title, description, images: image ? [image] : [] },
  }
}

export default async function Page() {
  const { client } = await storefront()
  const { data } = await client.query({ query: CategoriesDocument, ...queryOptions() })
  return <HomePage categories={data?.categories.rows ?? []} />
}
