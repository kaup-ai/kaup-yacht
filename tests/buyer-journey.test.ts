import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, stat, readdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import {
  fleet,
  boatFor,
  coverOf,
  galleryOf,
  roleOf,
  titleOf,
  restoreItems,
  isSeries,
  dimension,
  boatTypes,
  suggestions,
} from '../shared/utils/fleet.ts'
import { boatFilters, matchingBoats, matchingGuides } from '../shared/utils/boatSearch.ts'
import { questions, summaryOf } from '../shared/data/modelNotes.ts'
import { reading } from '../shared/data/reader.ts'
import { knowledgeTopics } from '../shared/data/knowledge.ts'
import { products } from '../shared/data/products.ts'
import { reviewedModels } from '../shared/data/review.ts'
import { photoId, photoReference } from '../shared/utils/photoReference.ts'
import { parseQuote } from '../server/utils/parseQuote.ts'
import { storeQuote } from '../server/utils/storeQuote.ts'

test('public fleet, question bank, all images and comparison families agree', () => {
  assert.equal(fleet.length, 43)
  const origins = fleet.map((b) => products.find((p) => p.id === b.id)?.supplier.supplierSlug)
  assert.equal(new Set(origins).size, 5)
  assert.ok(fleet.every((b) => !('supplier' in b) && !('sourceKey' in b)))
  assert.equal(fleet.filter(isSeries).length, 11)
  assert.equal(Object.keys(questions).length, 32)
  assert.equal(products.length - fleet.length, 12)
  for (const id of ['haifa-qw520', 'haifa-qw720', 'haifa-qw1400', 'p05', 'unknown'])
    assert.equal(boatFor(id), undefined)
  for (const p of fleet) {
    assert.ok(boatTypes.some((t) => t.id === roleOf(p)))
    assert.equal(boatFor(p.slug)?.id, p.id)
    assert.ok(galleryOf(p).length >= 2, p.id)
    assert.ok(galleryOf(p).every((file) => p.media.includes(file) && existsSync('public' + file)))
    assert.ok(suggestions(p).every((q) => q.id !== p.id && q.category_id === 'boats'))
    if (!isSeries(p))
      for (const lang of ['en', 'zh'] as const) {
        assert.ok(questions[p.id]?.[lang].length, p.id)
        assert.ok(summaryOf(p, lang).length > 30, p.id)
      }
  }
  assert.equal(new Set(fleet.map((p) => readFileSync('public' + coverOf(p), 'base64'))).size, 43)
  for (const id of reviewedModels) assert.ok(boatFor(id) && questions[id], id)
  assert.equal(roleOf(boatFor('poseidon-passenger')!), 'passenger')
  assert.equal(dimension(3.048, 'ft'), '≈ 10.0 ft')
})
test('search supports bilingual model codes and does not turn a missing dimension into zero', () => {
  const ids = (query: Record<string, string>) => matchingBoats(boatFilters(query)).map((b) => b.id)
  for (const q of ['QW 620', 'qw-620', 'ＱＷ６２０', '擎威 QW620'])
    assert.equal(ids({ q })[0], 'haifa-qw620', q)
  assert.equal(ids({ q: 'HD F40B' })[0], 'grandsea-hd-f40b')
  assert.equal(ids({ q: 'S 90' })[0], 'ow-s90')
  assert.equal(ids({ q: 'DZ1600' }).length, 2)
  assert.equal(ids({ q: 'W420E' }).length, 2)
  assert.equal(ids({ q: 'Poseidon', max_length: '20' }).length, 0)
  assert.equal(ids({ models: '1' }).length, 32)
  assert.equal(ids({ yard: 'haifa', subcategory: 'motorboat' }).length, 2)
  assert.deepEqual(ids({ min_length: '8', max_length: '5' }), [])
  assert.ok(matchingGuides('AL-1800W').length)
  assert.equal(ids({ q: 'QW720' }).length, 0)
  assert.equal(ids({ q: 'Gospel' }).length, 0)
})
test('every guide has real, available images, paired model links and the exact same inquiry as its template', () => {
  for (const topic of knowledgeTopics) {
    const detail = reading[topic.slug]!
    assert.ok(existsSync('public' + detail.cover), detail.cover)
    assert.ok(detail.ids.every((id) => boatFor(id)))
    for (const lang of ['en', 'zh'] as const) {
      const text = readFileSync('content/knowledge/' + topic.slug + '.' + lang + '.md', 'utf8')
      assert.equal(text.match(/^> (.+)/m)?.[1], detail.template[lang], topic.slug)
      assert.doesNotMatch(
        text,
        /USD|(?:¥|\$|￥)\s*\d|86,700|87,200|演示目录|Demo equipment|Gospel|QW720|QW1400|QW520/,
      )
      for (const [, locale, section, key] of text.matchAll(
        /\]\(\/(zh\/)?(products|knowledge)\/([\w-]+)\)/g,
      )) {
        assert.equal(locale === 'zh/', lang === 'zh', topic.slug)
        assert.ok(
          section === 'products' ? boatFor(key) : knowledgeTopics.some((k) => k.slug === key),
          key,
        )
      }
    }
  }
})
const base = {
  requestId: randomUUID(),
  category: 'boats',
  model: 'ow-s60',
  type: 'yacht',
  company: 'Example Boats',
  email: 'test@example.test',
  country: 'SG',
  language: 'en',
  quantity: 1,
  asks: ['rfqPrice', 'rfqLead'],
}
test('a photo inquiry always resolves to the selected vessel and a buyer-visible image', () => {
  const seen = new Set<string>()
  for (const boat of fleet) {
    const links = galleryOf(boat)
    for (const [i, path] of links.entries()) {
      const id = photoId(path)
      assert.ok(!seen.has(id), id)
      seen.add(id)
      const photo = photoReference(boat, id)!
      assert.equal(photo.index, i)
      assert.equal(photo.src, path)
      for (const language of ['en', 'zh'] as const) {
        const message = photo.question[language]
        assert.ok(message.includes(id) && message.includes(photo.label[language]))
        const inquiry = parseQuote({
          ...base,
          language,
          message,
          model: boat.id,
          type: roleOf(boat),
          photo: id,
          photoPath: 'not-trusted',
        })
        assert.equal(inquiry.photo, id)
        assert.equal(inquiry.photoPath, path)
      }
    }
  }
  assert.equal(seen.size, 247)
  for (const photo of [
    [],
    null,
    '',
    'ow-s90-32',
    '../ow-s60-01',
    '/images/yachts/ow-s60-01.webp',
    'https://example.test/a',
    'ow-s60-88',
  ]) {
    assert.throws(() => parseQuote({ ...base, photo }))
  }
  for (const model of ['ow-53', 'ow-x62']) {
    assert.throws(() => parseQuote({ ...base, model, photo: model + '-01' }))
  }
  const id = photoId(galleryOf(boatFor('ow-s60')!)[0]!)
  assert.throws(() => parseQuote({ ...base, photo: id, guide: knowledgeTopics[0]?.slug }))
  assert.throws(() =>
    parseQuote({
      ...base,
      photo: id,
      model: '',
      type: '',
      items: [{ model: 'ow-s60', quantity: 1 }],
    }),
  )
})

test('quick quotes are allowed only for a valid model or a valid list, with quantities checked', () => {
  for (const boat of fleet) {
    const single = parseQuote({ ...base, model: boat.id, type: roleOf(boat) })
    const owner = products.find((p) => p.id === boat.id)!.supplier.supplierSlug
    assert.equal(single.supplier, owner)
    assert.equal(single.items[0]?.supplier, owner)
    assert.equal(single.items[0]?.title, titleOf(boat, 'en'))
    assert.equal(single.items[0]?.titleZh, boat.i18n.zh.title)
  }
  const list = [
    { model: 'ow-s90', quantity: 2 },
    { model: 'haifa-qw620', quantity: 4 },
  ]
  assert.equal(parseQuote({ ...base, model: '', type: '', items: list }).quantity, 6)
  assert.equal(
    parseQuote({
      ...base,
      model: '',
      type: '',
      category: 'equipment',
      message: 'Help with my display',
    }).unit,
    'set',
  )
  for (const diff of [
    { company: ' ' },
    { company: 'x\nY' },
    { email: 'a@@test.org' },
    { country: 'XX' },
    { quantity: 1.5 },
    { quantity: 0 },
    { quantity: 10000 },
    { category: 'services' },
    { type: 'motorboat' },
    { model: 'p05' },
    { model: '' },
    { message: ' ', asks: [] },
    { website: 'spam' },
    { guide: 'fake' },
    { supplier: 'haifa' },
    { asks: ['rfqLead', 'rfqLead'] },
    { requestId: '../x' },
    { items: list },
    { model: '', type: '', items: [...list, ...list] },
    { model: '', type: '', items: [{ model: 'haifa-qw720', quantity: 1 }] },
    { attachments: [{ name: '../leak', size: 0 }] },
    { date: '2024-01-01' },
    { date: '2031-02-29' },
    { language: 'de' },
    { message: 'a'.repeat(2401) },
  ]) {
    assert.throws(() => parseQuote({ ...base, ...diff }), JSON.stringify(diff).slice(0, 80))
  }
  assert.deepEqual(restoreItems([...list, ...list, { model: 'bad', quantity: 1 }]), list)
  assert.equal(restoreItems(fleet.map((p) => ({ model: p.id, quantity: 1 }))).length, 6)
})
test('a simultaneous retry writes one confidential record, never overwrites a different payload', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ky-local-test-'))
  try {
    const quote = parseQuote(base)
    assert.deepEqual(await Promise.all([storeQuote(dir, quote), storeQuote(dir, quote)]), [
      base.requestId,
      base.requestId,
    ])
    assert.equal(await storeQuote(dir, { ...quote, company: 'Changed' }), null)
    assert.deepEqual(await readdir(dir), [base.requestId + '.json'])
    const file = join(dir, base.requestId + '.json')
    assert.equal(JSON.parse(await readFile(file, 'utf8')).company, base.company)
    assert.equal((await stat(file)).mode & 0o077, 0)
    await assert.rejects(storeQuote('./public', quote))
  } finally {
    await rm(dir, { force: true, recursive: true })
  }
})
