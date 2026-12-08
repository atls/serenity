import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { withExtractIntlMessages } = require('@atls/next-config-with-extract-intl-messages')
const withPlugins = require('next-compose-plugins')
const withImages = require('next-images')
const withFonts = require('next-fonts')

const withWorkspaces = (() => {
  try {
    require.resolve('pnpapi')

    return require('@atls/next-config-with-pnp-workspaces').withWorkspaces
  } catch {
    return (config) => config
  }
})()

const nextConfig = {
  output: 'standalone',
  outputFileTracingRoot: join(import.meta.dirname, '../../..'),
  experimental: {
    externalDir: true,
    workerThreads: true,
  },
  async rewrites() {
    return [
      {
        source: '/kratos/:path*',
        destination: 'http://kratos:4433/:path*',
      },
    ]
  },
  webpack: (config, { webpack }) => {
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
  [withExtractIntlMessages, withWorkspaces, withImages, withFonts],
  nextConfig
)
