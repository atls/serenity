import { ZxcvbnFactory }   from '@zxcvbn-ts/core'
import { adjacencyGraphs } from '@zxcvbn-ts/language-common'
import { dictionary }      from '@zxcvbn-ts/language-common'

const estimator = new ZxcvbnFactory({ graphs: adjacencyGraphs, dictionary })
const levels = ['weak', 'weak', 'medium', 'medium', 'strong'] as const

export function strength(value: string) {
  if (!value) return null
  return levels[estimator.check(value).score]
}
