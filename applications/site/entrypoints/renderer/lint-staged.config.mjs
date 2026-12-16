import project from '../../../../lint-staged.config.ts'

export default {
  ...project,
  '*.{ts,tsx}': () => 'yarn workspace @site/renderer-entrypoint typecheck',
}
