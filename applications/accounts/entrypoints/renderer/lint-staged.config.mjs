import project from '../../../../lint-staged.config.ts'

export default {
  ...project,
  '*.{ts,tsx}': () => 'yarn workspace @identity/renderer-entrypoint typecheck',
}
