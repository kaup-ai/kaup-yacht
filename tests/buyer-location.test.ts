import test from 'node:test'
import assert from 'node:assert/strict'
import { countryCodes, buyerCountry } from '../shared/utils/buyerCountry.ts'

test('country defaults accept supported ISO regions only', () => {
  assert.equal(new Set(countryCodes).size, 249)
  assert.equal(buyerCountry(' sg '), 'SG')
  assert.equal(buyerCountry('CN'), 'CN')
  for (const value of [undefined, '', 'ZZ', 'XX', 'example', 'en-US', 'SG,DE', null, 123])
    assert.equal(buyerCountry(value), '')
})
