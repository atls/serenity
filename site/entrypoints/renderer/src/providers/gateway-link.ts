import { HttpLink } from '@apollo/client'

export const createGatewayLink = (
  options: Pick<HttpLink.Options, 'fetch' | 'headers' | 'uri'>,
  environment = process.env.NODE_ENV
) =>
  new HttpLink({
    ...options,
    credentials: environment === 'production' ? 'include' : 'same-origin',
  })
