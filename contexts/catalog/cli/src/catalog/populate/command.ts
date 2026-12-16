import { populate } from './execute.js'

export const catalog = {
  name: 'catalog',
  usage: 'yarn demo:catalog [--help]',
  run: async ({ endpoint }: { endpoint: () => URL }) => populate(endpoint()),
}
