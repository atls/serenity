import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin')
const { withExtractIntlMessages } = require('@atls/next-config-with-extract-intl-messages')
const withPlugins = require('next-compose-plugins')

const withWorkspaces = (() => {
  try {
    require.resolve('pnpapi')

    return require('@atls/next-config-with-pnp-workspaces').withWorkspaces
  } catch {
    return (config) => config
  }
})()

const nextConfig = {
  transpilePackages: [
    '@atls-ui-parts/input',
    '@atls-ui-parts/layout',
    '@atls-ui-parts/link',
    '@atls-ui-parts/text',
    '@atls-ui-parts/button',
    '@atls-ui-parts/theme',
    '@atls-ui-parts/icons',
    '@atls-ui/theme',
  ],
  outputFileTracingRoot: fileURLToPath(new URL('../../../../', import.meta.url)),
  experimental: {
    externalDir: true,
    optimizePackageImports: ['@atls-ui-parts/theme', '@atls-ui-parts/icons'],
    workerThreads: true,
  },
  async rewrites() {
    return [
      {
        source: '/kratos/:path*',
        destination: `${(process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433').replace(/\/$/, '')}/:path*`,
      },
    ]
  },
  webpack: (config, { webpack }) => {
    config.module.rules.push({
      test: /ScienceGothic-\d+\.ttf$/i,
      type: 'asset',
      parser: { dataUrlCondition: { maxSize: 256 * 1024 } },
    })
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^\.\.?\/.*\.js$/, (resource) => {
        const request = resource.request.slice(0, -3)

        for (const extension of ['.tsx', '.ts', '.jsx']) {
          if (existsSync(join(resource.context, `${request}${extension}`))) {
            resource.request = `${request}${extension}`
            break
          }
        }
      })
    )

    return config
  },
}

export default withPlugins(
  [withWorkspaces, withExtractIntlMessages, createVanillaExtractPlugin()],
  nextConfig
)
