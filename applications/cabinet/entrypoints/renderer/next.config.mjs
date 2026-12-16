import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin')
const { withWorkspaces } = require('@atls/next-config-with-pnp-workspaces')
const withStyles = createVanillaExtractPlugin()

export default withStyles(
  withWorkspaces({
    outputFileTracingRoot: fileURLToPath(new URL('../../../../', import.meta.url)),
    transpilePackages: [
      '@atls-ui-parts/avatar',
      '@atls-ui-parts/button',
      '@atls-ui-parts/layout',
      '@atls-ui-parts/link',
      '@atls-ui-parts/text',
      '@atls-ui-parts/input',
      '@atls-ui-parts/theme',
      '@atls-ui-parts/icons',
      '@atls-ui/theme',
    ],
    webpack(config) {
      // Keep Hyperion font URLs intact when Vanilla Extract restores cached styles.
      config.module.rules.push({
        test: /ScienceGothic-\d+\.ttf$/i,
        type: 'asset',
        parser: { dataUrlCondition: { maxSize: 256 * 1024 } },
      })
      config.resolve.extensionAlias = {
        ...config.resolve.extensionAlias,
        '.js': ['.ts', '.tsx', '.js'],
      }
      return config
    },
  })
)
