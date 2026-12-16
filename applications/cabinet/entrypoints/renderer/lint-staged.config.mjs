import project from '../../../../lint-staged.config.ts'

export default {
  ...project,
  '*.{ts,tsx}': () => 'yarn workspace @cabinet/renderer-entrypoint typecheck',
}
