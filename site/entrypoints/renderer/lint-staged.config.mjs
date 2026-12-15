import project from '../../../package.json' with { type: 'json' }

export default {
  ...project['lint-staged'],
  '*.{ts,tsx}': () => 'yarn workspace @site/renderer-entrypoint typecheck',
}
