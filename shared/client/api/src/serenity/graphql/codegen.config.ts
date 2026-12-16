import type { CodegenConfig } from '@graphql-codegen/cli'

import { createRequire }      from 'node:module'
import { join }               from 'node:path'
import { matchesGlob }        from 'node:path'
import { relative }           from 'node:path'
import { fileURLToPath }      from 'node:url'

const api = fileURLToPath(new URL('../../../', import.meta.url))
const root = join(api, '../../..')
type Locator = { name: string; reference: string }
const pnp: {
  getDependencyTreeRoots: () => Array<Locator>
  getPackageInformation: (locator: Locator) => { packageLocation: string }
} = createRequire(import.meta.url)('pnpapi')

const workspaces = pnp
  .getDependencyTreeRoots()
  .map((locator) => pnp.getPackageInformation(locator).packageLocation)

export function gatewayConfig(
  gateway: 'private' | 'public',
  directory: string,
  modules = workspaces,
  sourceRoot = root
): CodegenConfig {
  const documents = modules.flatMap((workspace) => {
    const source = join(workspace, 'src')
    const operations = join(source, '**/api/serenity', gateway, '**/*.{graphql,gql}')
    const path = relative(sourceRoot, workspace)
    const browser =
      matchesGlob(path, '{site,fragments,identity,ui}/**') ||
      matchesGlob(path, 'applications/*/entrypoints/renderer') ||
      matchesGlob(path, 'contexts/*/client') ||
      matchesGlob(path, 'shared/client/*')
    if (browser && gateway === 'public') {
      return [operations, join(source, '**/*.{ts,tsx}')]
    }

    return [operations]
  })

  return {
    cwd: api,
    schema: join(root, `${gateway}-gateway/app/schema.gql`),
    documents: [
      ...documents,
      `!${join(sourceRoot, '**/{__tests__,tests,generated}/**')}`,
      `!${join(sourceRoot, '**/*.{spec,test}.{ts,tsx,graphql,gql}')}`,
    ],
    ignoreNoDocuments: gateway === 'private',
    config: {
      noRequire: true,
      useTypeImports: true,
      strictScalars: true,
      scalars: { DateTime: 'string' },
    },
    generates: {
      [join(directory, 'generated/sdk.ts')]: {
        plugins: ['typescript-operations', 'typed-document-node'],
      },
    },
  }
}
