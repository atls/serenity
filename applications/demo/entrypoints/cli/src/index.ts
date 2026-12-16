import { parseArgs }    from 'node:util'

import { CatalogError } from '@catalog/cli'
import { catalog }      from '@catalog/cli'

import { TargetError }  from './errors/target.js'
import { demoTarget }   from './target.js'

const commands = [catalog]

async function main(args: Array<string>) {
  const [name, ...options] = args
  const command = commands.find((item) => item.name === name)
  const usage = command?.usage ?? commands.map((item) => item.usage).join('\n')
  if (!command) {
    process.stderr.write(`${usage}\n`)
    return 2
  }
  try {
    const { values } = parseArgs({
      args: options,
      options: { help: { type: 'boolean', short: 'h' } },
    })
    if (values.help) {
      process.stdout.write(`${usage}\n`)
      return 0
    }
  } catch {
    process.stderr.write(`${usage}\n`)
    return 2
  }
  try {
    const result = await command.run({ endpoint: () => demoTarget(process.env) })
    process.stdout.write(`${JSON.stringify(result)}\n`)
    return 0
  } catch (error) {
    const reason =
      error instanceof CatalogError || error instanceof TargetError
        ? error.message
        : 'Demo command failed'
    process.stderr.write(`${reason}\n`)
    return 1
  }
}

process.exitCode = await main(process.argv.slice(2))
