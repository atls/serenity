import { populate }   from './catalog/populate.js'
import { demoTarget } from './target.js'

try {
  if (process.argv.length > 2) throw new Error('Usage: yarn demo:catalog')
  const endpoint = demoTarget(process.env)
  const result = await populate(endpoint)
  process.stdout.write(`${JSON.stringify(result)}\n`)
} catch (error) {
  const reason =
    error instanceof Error && error.constructor === Error
      ? error.message
      : 'Demo catalog request failed'
  process.stderr.write(`${reason}\n`)
  process.exitCode = 1
}
