import assert          from 'node:assert/strict'
import { it }          from 'node:test'

import { validBudget } from '../../budget.js'

it('accepts only whole non-negative budgets that round trip through the project int32 field', () => {
  for (const value of [0, 1, 2147483647]) assert.ok(validBudget(value))
  for (const value of [-1, 1.5, 2147483648, Infinity, NaN]) assert.equal(validBudget(value), false)
})
