import assert from 'node:assert/strict'
import test from 'node:test'
import { matchingGuides } from '../shared/utils/boatSearch.ts'
import { reading } from '../shared/data/reader.ts'
import { fleet, referenceCode } from '../shared/utils/fleet.ts'

test('each guide can be found from the model codes used in its examples', () => {
  for (const [slug, article] of Object.entries(reading)) {
    for (const id of article.ids) {
      const boat = fleet.find((b) => b.id === id)
      assert.ok(boat, slug + ' lists a boat outside the catalogue')
      const code = referenceCode(boat)
      assert.ok(
        matchingGuides(code).some((g) => g.slug === slug),
        slug + ' ' + code,
      )
    }
  }
})
test('guide search accepts spacing in model codes and excludes removed examples', () => {
  const list = (q: string) => matchingGuides(q).map((g) => g.slug)
  assert.deepEqual(list('HD F40B'), list('hd-f40b'))
  assert.ok(list('HD F40B').includes('hull-material-frp-aluminum'))
  assert.deepEqual(list(' QW520 '), [])
  assert.deepEqual(list('Gospel'), [])
})
