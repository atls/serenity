import assert          from 'node:assert/strict'
import { it }          from 'node:test'

import { displayName } from '../../name.js'
it('identifies companies by their trading name, falling back to the available personal name', () => {
  const profile = { personalInformation: { firstName: 'Alice' } }
  assert.equal(
    displayName({ profile, interaction: { formOfWork: 'company', name: 'Studio' } }),
    'Studio'
  )
  assert.equal(displayName({ profile, interaction: { formOfWork: 'company', name: ' ' } }), 'Alice')
  assert.equal(displayName({}), '')
})
