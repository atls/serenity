import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin')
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
    '@atls-ui-parts/button',
    '@atls-ui-parts/layout',
    '@atls-ui-parts/text',
    '@atls-ui-parts/link',
    '@atls-ui-parts/theme',
    '@atls-ui-parts/icons',
    '@atls-ui/theme',
  ],
  outputFileTracingRoot: fileURLToPath(new URL('../../../', import.meta.url)),
  experimental: {
    externalDir: true,
    optimizePackageImports: ['@atls-ui-parts/theme', '@atls-ui-parts/icons'],
    workerThreads: true,
  },
  async rewrites() {
    if (!process.env.KRATOS_PUBLIC_URL) return []
    const proxy = process.env.OATHKEEPER_PROXY_URL
    return [
      ...(proxy
        ? [
            {
              source: '/self-service/settings',
              destination: new URL('/self-service/settings', proxy).href,
            },
          ]
        : []),
      {
        source: '/self-service/:path*',
        destination: `${process.env.KRATOS_PUBLIC_URL.replace(/\/$/, '')}/self-service/:path*`,
      },
    ]
  },
  webpack: (config, { webpack }) => {
    config.module.rules.push({
      test: /ScienceGothic-\d+\.ttf$/iu,
      type: 'asset',
      parser: { dataUrlCondition: { maxSize: 256 * 1024 } },
    })
    config.module.rules.push({
      test: /\.(?:png|svg|woff2)$/iu,
      issuer: /\.css\.ts$/,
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

export default withPlugins([withWorkspaces, createVanillaExtractPlugin()], nextConfig)
