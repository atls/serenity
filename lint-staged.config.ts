export default {
  '*.{yml,yaml,json,graphql,gql,md}': 'yarn format',
  '*.{js,mjs,cjs,jsx,ts,tsx}': ['yarn format', 'yarn lint'],
  '*.{ts,tsx}': () => 'yarn typecheck',
  '*.{test,spec}.{ts,tsx}': 'yarn test',
}
