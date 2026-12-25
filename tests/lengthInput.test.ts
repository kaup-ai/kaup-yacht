import assert from 'node:assert/strict'
import test from 'node:test'
import { displayLengthInput, parseLengthInput } from '../shared/utils/lengthInput.ts'
import { boatFilters, filterQuery, matchingBoats } from '../shared/utils/boatSearch.ts'

test('length entry distinguishes an empty bound from an invalid one', () => {
  for (const input of [
    '-1',
    '1e3',
    '9,5.2',
    '1 000',
    'Infinity',
    '10000',
    '0.0000001',
    '12m',
    '.',
  ]) {
    assert.equal(parseLengthInput(input, 'm'), null)
  }
  assert.equal(parseLengthInput(' ', 'ft'), '')
  assert.equal(parseLengthInput('0', 'm'), '0')
  assert.equal(parseLengthInput('.5', 'm'), '0.5')
  assert.equal(parseLengthInput(' 10,75 ', 'm'), '10.75')
  assert.equal(parseLengthInput('40.', 'ft'), '12.192')
  assert.equal(parseLengthInput('99999', 'ft'), null)
})

test('feet are converted once and catalogue filters use inclusive metric boundaries', () => {
  const min = parseLengthInput('40,5', 'ft')
  assert.equal(min, '12.3444')
  assert.equal(displayLengthInput(min!, 'ft'), '40.5')
  const draft = boatFilters({ min_length: min, max_length: '28' })
  const next = boatFilters(filterQuery(draft))
  assert.deepEqual(draft, next)
  assert.equal(next.min, '12.3444')
  const boats = matchingBoats(next)
  assert.ok(boats.some((p) => p.id === 'ow-s90'))
  assert.ok(
    boats.every(
      (p) =>
        p.parameters.length != null && p.parameters.length >= 12.3444 && p.parameters.length <= 28,
    ),
  )
})
