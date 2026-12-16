import { eslintconfig } from '@atls/raijin/eslint'

import manifest from './package.json' with { type: 'json' }

export default [
  ...eslintconfig,
  { settings: { n: { version: manifest.engines.node } } },
  {
    files: ['testing/dom/hyperion.ts', 'testing/dom/navigation.ts'],
    rules: {
      'n/no-unsupported-features/node-builtins': ['error', { ignores: ['module.registerHooks'] }],
    },
  },
]
