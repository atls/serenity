import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { displayName }     from '@collaboration/client/specialist/name'
import { specialistTitle } from '@collaboration/client/specialist/title'

it('provides the same public title for a card and its metadata without inventing a person', () => {
  assert.equal(specialistTitle({ profile: null }), 'Специалист')
  assert.equal(
    specialistTitle({ interaction: { formOfWork: 'company', name: ' Studio ' } }),
    'Studio'
  )
  assert.equal(
    specialistTitle({
      profile: { personalInformation: { firstName: 'Анна', lastName: 'Орлова' } },
    }),
    'Анна Орлова'
  )
})

it('identifies companies by their trading name, falling back to the available personal name', () => {
  const profile = { personalInformation: { firstName: 'Alice' } }
  assert.equal(
    displayName({ profile, interaction: { formOfWork: 'company', name: 'Studio' } }),
    'Studio'
  )
  assert.equal(displayName({ profile, interaction: { formOfWork: 'company', name: ' ' } }), 'Alice')
  assert.equal(displayName({}), '')
})
