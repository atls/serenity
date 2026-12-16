import type { TypesenseModuleOptions } from '@atls/nestjs-typesense'

import { TypesenseConfigurationError } from '@atls/nestjs-typesense'

export class SearchCollections {
  readonly projects: string = 'projects'

  readonly specialists: string = 'specialists'
}

export const collections = new SearchCollections()

export const options = (
  env: Record<string, string | undefined>,
  names: SearchCollections = collections
): TypesenseModuleOptions => {
  const { TYPESENSE_API_KEY: apiKey, TYPESENSE_URL: url } = env
  if (!apiKey || !url)
    throw new TypesenseConfigurationError('Search requires TYPESENSE_URL and TYPESENSE_API_KEY')
  return {
    client: {
      apiKey,
      nodes: [{ url }],
      numRetries: 0,
      logLevel: 'silent',
      connectionTimeoutSeconds: 2,
    },
    mode: 'verify',
    collections: [
      {
        name: names.projects,
        fields: [
          { name: 'name', type: 'string', locale: 'ru' },
          { name: 'description', type: 'string', locale: 'ru', optional: true },
          { name: 'category', type: 'string', locale: 'ru' },
          { name: 'categoryId', type: 'string', facet: true },
          { name: 'status', type: 'string', facet: true },
        ],
      },
      {
        name: names.specialists,
        fields: [
          { name: 'description', type: 'string', locale: 'ru', optional: true },
          { name: 'specialisation', type: 'string[]', locale: 'ru' },
          { name: 'specialisationId', type: 'string[]', facet: true },
        ],
      },
    ],
  }
}
