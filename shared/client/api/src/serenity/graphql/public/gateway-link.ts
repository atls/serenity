import { HttpLink } from '@apollo/client'

export const resolveServerGatewayUrl = (publicUrl: string, internalUrl?: string): string => {
  const url = URL.parse(internalUrl || publicUrl)
  if (!url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password)
    throw new Error('Invalid or missing INTERNAL_GATEWAY_URL')
  return url.href
}

export const createGatewayLink = (
  options: Pick<HttpLink.Options, 'fetch' | 'headers' | 'uri'>,
  credentials: RequestCredentials = 'same-origin'
) => new HttpLink({ ...options, credentials })
