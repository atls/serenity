import { HomePage }         from '@catalog/client/home'
import { metadata as home } from '@catalog/client/home'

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

export default HomePage
