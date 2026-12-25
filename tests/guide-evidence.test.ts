import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'
import { products } from '../shared/data/products.ts'
import { knowledgeTopics } from '../shared/data/knowledge.ts'
import { guideImage } from '../app/utils/guideImage.ts'

test('article images, internal references and inquiry templates stay available in both languages', () => {
  for (const topic of knowledgeTopics) {
    assert.ok(existsSync('public' + guideImage(topic.slug)))
    for (const lang of ['zh', 'en']) {
      const body = readFileSync('content/knowledge/' + topic.slug + '.' + lang + '.md', 'utf8')
      for (const [, slug] of body.matchAll(/\]\(\/(?:zh\/)?products\/([\w-]+)\)/g)) {
        assert.ok(
          products.some((p) => p.slug === slug),
          slug,
        )
      }
      if ([1, 3, 4, 5, 6].includes(topic.order)) assert.match(body, /^> /m)
    }
  }
})
test('flag W420E brochure changes before reusing the comparison table', () => {
  for (const [slug, expected] of Object.entries({
    'haifa-w420e-io': ['11.25 m', '0.40 m', '7.4 t'],
    'haifa-w420e-ob': ['11.31 m', '0.45 m', '8.6 t'],
  })) {
    const product = products.find((p) => p.slug === slug)!
    assert.equal(product.parameters.length, 12.86)
    const specs = product.parameters.specs as { key: { zh: string }; value: unknown }[]
    assert.deepEqual(
      ['水线长', '吃水', '排水量', '船宽', '主机功率'].map(
        (name) => specs.find((s) => s.key.zh === name)?.value,
      ),
      [...expected, '3.27 m', '16 kW'],
    )
  }
})
