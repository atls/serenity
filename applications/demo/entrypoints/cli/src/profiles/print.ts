import { manifest } from './manifest.js'
import { usage }    from './manifest.js'

try {
  const entries = await manifest(process.argv.slice(2))
  process.stdout.write(`${JSON.stringify(entries)}\n`)
} catch (error) {
  const reason =
    error instanceof TypeError && error.message === usage
      ? usage
      : 'Unable to read demo profile assets'
  process.stderr.write(`${reason}\n`)
  process.exitCode = 1
}
