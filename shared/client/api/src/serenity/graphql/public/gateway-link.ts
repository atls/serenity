import { HttpLink } from '@apollo/client'

const defaultInternalGatewayUrl = 'http://public-gateway:3000/'

export const resolveServerGatewayUrl = (publicUrl: string, internalUrl?: string): string => {
  if (internalUrl) return new URL(internalUrl).href
  if (URL.canParse(publicUrl)) return publicUrl

  return defaultInternalGatewayUrl
}

export const createGatewayLink = (
  options: Pick<HttpLink.Options, 'fetch' | 'headers' | 'uri'>,
  environment = process.env.NODE_ENV
) =>
  new HttpLink({
    ...options,
    credentials:
      environment === 'production' || options.uri === 'http://localhost:4000/'
        ? 'include'
        : 'same-origin',
  })
