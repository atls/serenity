import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const withPlugins = require('next-compose-plugins')
const withImages = require('next-images')

const withWorkspaces = (() => {
  try {
    require.resolve('pnpapi')

    return require('@atls/next-config-with-pnp-workspaces').withWorkspaces
  } catch {
    return (config) => config
  }
})()

const nextConfig = {
  outputFileTracingRoot: fileURLToPath(new URL('../../../', import.meta.url)),
  experimental: {
    externalDir: true,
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

export default withPlugins([withWorkspaces, withImages], nextConfig)
