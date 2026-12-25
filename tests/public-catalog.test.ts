import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import {
  fleet,
  boatFor,
  roleOf,
  suggestions,
  galleryOf,
  titleOf,
  typeOfBoat,
  mergeSelection,
  boatTypes,
  isSeries,
} from '../shared/utils/fleet.ts'
import { news, exhibitions } from '../shared/data/editorial.ts'
import { buyingNote } from '../shared/data/buyingNotes.ts'
import { knowledgeTopics } from '../shared/data/knowledge.ts'
import { reviewedModels } from '../shared/data/review.ts'
import { buildSitemapPaths } from '../shared/utils/seo.ts'
import { forBoat } from '../shared/utils/reading.ts'
import { galleryJumps, galleryView } from '../shared/data/gallery.ts'
import {
  boatFilters,
  matchingBoats,
  quoteFromFilters,
  filterBrief,
} from '../shared/utils/boatSearch.ts'
import { comparisonRows, confirmationRequest } from '../shared/utils/comparison.ts'
import { calendarFile } from '../shared/utils/calendar.ts'
import {
  printDate,
  matchStories,
  showStatus,
  displayShows,
  storyPath,
  storyFor,
} from '../shared/utils/publications.ts'

const groups: Record<string, string> = {
  yacht: 'xigang-115 ow-s60 ow-s90 ow-x62 ow-53',
  motorboat: 'haifa-qw320 haifa-qw620',
  fishing:
    'grandsea-hd-p2230 grandsea-hd-p1600 grandsea-hd-p2600 haifa-w230 haifa-w300 haifa-w340a haifa-w370 haifa-w420b haifa-w420e-io haifa-w420e-ob haifa-w450d haifa-dz1600-45 haifa-dz1600-405 haifa-dz2100 haifa-dz2400 poseidon-fishing',
  sportfishing: 'grandsea-hd-f40b grandsea-hd-f57 grandsea-hd-f77',
  workboat:
    'grandsea-hd-190a grandsea-al-1500w grandsea-al-1800w poseidon-fire-rescue poseidon-landing-craft poseidon-wind-om',
  passenger: 'grandsea-hd-2400 poseidon-pontoon poseidon-passenger',
  patrol:
    'grandsea-al-127p grandsea-al-210p grandsea-hd-280p poseidon-border-patrol poseidon-maritime-enforcement poseidon-customs poseidon-fisheries',
  houseboat: 'poseidon-house',
}
const ids = (query: Record<string, string>) =>
  matchingBoats(boatFilters(query))
    .map((b) => b.id)
    .sort()
test('English and Chinese type names share one buyer taxonomy and recommendations', () => {
  assert.deepEqual(Object.keys(groups).sort(), boatTypes.map((b) => b.id).sort())
  assert.equal(Object.values(groups).join(' ').split(' ').length, fleet.length)
  for (const { id, name } of boatTypes) {
    const target = groups[id]!.split(' ').sort()
    assert.deepEqual(ids({ subcategory: id }), target, id)
    for (const q of [name.en, name.zh]) assert.deepEqual(ids({ q }), target, q)
  }
  for (const b of fleet) {
    assert.ok(typeOfBoat(b)?.en && typeOfBoat(b)?.zh)
    assert.ok(
      suggestions(b).every((i) => roleOf(i) === roleOf(b) && b.id !== i.id),
      b.id,
    )
    const guides = forBoat(b)
    assert.equal(new Set(guides.map((g) => g.slug)).size, 3)
  }
})
test('luxury yacht, PWC and jet car cannot bleed into each other on bilingual search', () => {
  for (const q of ['motor yacht', 'yachts', '游艇'])
    assert.deepEqual(ids({ q }), ids({ subcategory: 'yacht' }))
  for (const q of ['摩托艇', 'motorboats'])
    assert.deepEqual(ids({ q }), ids({ subcategory: 'motorboat' }))
  for (const [q, id] of [
    ['豪华游艇', 'xigang-115'],
    ['luxury yacht', 'xigang-115'],
    ['汽车艇', 'haifa-qw620'],
    ['PWC', 'haifa-qw320'],
    ['引航艇', 'grandsea-hd-190a'],
    ['S90', 'ow-s90'],
  ] as const)
    assert.deepEqual(ids({ q }), [id], q)
  assert.equal(titleOf(boatFor('xigang-115')!, 'en'), 'Xigang 115 ft Luxury Yacht')
})
test('public records exclude profiles and commercial terms while retaining real model data', () => {
  for (const b of fleet) {
    assert.equal(b.category_id, 'boats')
    for (const field of [
      'supplier',
      'supplier_id',
      'manufacturer',
      'price',
      'pricing',
      'company',
      'offers',
      'trade_terms',
      'certifications',
      'moq',
    ])
      assert.ok(!Object.hasOwn(b, field), field)
    for (const lang of ['en', 'zh']) {
      const note = buyingNote(b, lang)
      assert.ok(note?.question && note.answer, b.id)
      assert.doesNotMatch(note.answer, /\{v\}|undefined/)
      assert.equal(/[\u4e00-\u9fff]/.test(note.answer + note.question), lang === 'zh', b.id)
    }
  }
  assert.doesNotMatch(
    JSON.stringify(fleet),
    /Weihai Xigang Yacht|Dalian Haifa Shipbuilding|Qingdao Grandsea Boat Co\.|Gospel|QW(?:520|720|1400)/i,
  )
  assert.equal(
    buyingNote({ ...boatFor('xigang-115')!, parameters: { specs: [] } }, 'zh'),
    undefined,
  )
  const paths = buildSitemapPaths()
  assert.ok(!paths.some((p) => p.includes('suppliers')))
  for (const b of fleet) {
    assert.equal(paths.includes('/products/' + b.slug), reviewedModels.has(b.id))
    assert.equal(paths.includes('/zh/products/' + b.slug), reviewedModels.has(b.id))
    if (isSeries(b)) assert.equal(reviewedModels.has(b.id), false)
  }
})
test('photo shortcuts follow file identifiers, including held covers and reordered exterior views', () => {
  for (const [id, number] of [
    ['ow-s90', 32],
    ['ow-s60', 3],
    ['ow-53', 12],
    ['ow-x62', 11],
  ] as const) {
    const images = galleryOf(boatFor(id)!)
    const plans = galleryJumps(id, images).find((v) => v.key === 'plans')!
    assert.ok(images[plans.index]?.endsWith('-' + String(number).padStart(2, '0') + '.webp'), id)
  }
  const order = galleryOf(boatFor('haifa-w420e-ob')!).map(
    (src) => galleryView('haifa-w420e-ob', src)?.key,
  )
  assert.deepEqual(order, ['exterior', 'machinery', 'helm'])
  for (const b of fleet)
    for (const jump of galleryJumps(b.id, galleryOf(b))) {
      assert.equal(galleryView(b.id, galleryOf(b)[jump.index]!)?.key, jump.key)
    }
})
test('quote transfer only contains recognised structured filters and supports two languages', () => {
  const query = quoteFromFilters(
    boatFilters({
      q: 'buyer@example.test',
      email: 'private',
      subcategory: 'yacht',
      p_power: 'diesel,diesel,bogus',
      min_length: '59',
      max_length: 'abc',
      message: 'private',
      models: '1',
    }),
  )
  assert.deepEqual(query, {
    category: 'boats',
    from: 'filters',
    subcategory: 'yacht',
    p_power: 'diesel',
    min_length: '59',
  })
  const brief = filterBrief(query)!
  assert.match(brief.en, /Yachts.*59 m.*Diesel/)
  assert.match(brief.zh, /游艇.*59 m.*柴油/)
  assert.equal(filterBrief({ ...query, category: 'services' }), undefined)
  assert.equal(filterBrief({ from: 'filters', category: 'boats', q: 'anything' }), undefined)
})
test('comparison preserves exact capacity, speed, drive and draft definitions in both languages', () => {
  const boats = [
    'xigang-115',
    'grandsea-hd-2400',
    'grandsea-hd-190a',
    'haifa-qw620',
    'haifa-qw320',
  ].map((id) => boatFor(id)!)
  const english = comparisonRows(boats, 'en', 'm')
  const chinese = comparisonRows(boats, 'zh', 'ft')
  const fields = (list: typeof english, key: string) => list.find((row) => row.key === key)!.cells
  assert.deepEqual(
    fields(english, 'comparePeople').map((c) => c.basis),
    ['Persons on board', 'Seats', 'Complement', 'Seating', undefined],
  )
  assert.equal(fields(english, 'compareSpeed')[0]?.basis, 'Design speed')
  assert.equal(fields(english, 'compareEngines')[1]?.basis, 'Recommended power')
  assert.equal(fields(english, 'compareWidth')[4]?.basis, 'Overall width after conversion')
  assert.equal(fields(chinese, 'compareWidth')[4]?.basis, '改装后全宽')
  assert.match(fields(chinese, 'compareWidth')[4]!.value, /ft$/)
  assert.deepEqual(
    english.map((x) => [x.key, x.different]),
    chinese.map((x) => [x.key, x.different]),
  )
  assert.ok(english.every((row) => row.cells.some((c) => c.value)))
  for (const boat of fleet) {
    assert.ok(comparisonRows([boat, boat], 'en', 'm').every((r) => !r.different))
  }
})
test('missing facts belong to the model that needs clarification, including series', () => {
  const complex = confirmationRequest(
    ['ow-s60', 'ow-s90', 'poseidon-passenger'].map((id) => boatFor(id)!),
  )!
  assert.match(complex.en, /S90 .*passenger and crew/)
  assert.ok(!complex.en.includes('S60'))
  assert.match(complex.zh, /01-4.*具体型号/)
  assert.equal(confirmationRequest([boatFor('ow-s60')!]), undefined)
})
test('article comparisons are atomic, preserve quantities and cannot restore a withdrawn model', () => {
  const before = [{ model: 'ow-s60', quantity: 3 }]
  const after = mergeSelection(before, ['ow-s60', 'ow-s90', 'ow-s90'])
  assert.deepEqual(after, [
    { model: 'ow-s60', quantity: 3 },
    { model: 'ow-s90', quantity: 1 },
  ])
  assert.equal(mergeSelection(before, ['ow-s90', 'haifa-qw520']), undefined)
  assert.equal(
    mergeSelection(
      before,
      fleet.map((x) => x.id),
    ),
    undefined,
  )
  assert.deepEqual(before, [{ model: 'ow-s60', quantity: 3 }])
})
test('news and shows have independent routes, usable local covers and sourced bilingual buyer questions', () => {
  const paths = buildSitemapPaths()
  const entries = [...news, ...exhibitions]
  assert.equal(new Set(entries.map((s) => s.slug)).size, entries.length)
  for (const entry of entries) {
    assert.equal(storyFor(entry.slug), entry)
    assert.match(entry.source, /^https:\/\//)
    assert.ok(existsSync('public' + entry.image))
    assert.ok(knowledgeTopics.some((k) => k.slug === entry.guide))
    for (const l of ['en', 'zh'] as const) {
      assert.ok(entry.request[l].length > 24 && entry.title[l] && entry.questions.length >= 2)
      assert.ok(paths.includes((l === 'en' ? '' : '/zh') + storyPath(entry)))
    }
  }
  assert.ok(matchStories('METSTRADE').some((s) => s.slug === 'metstrade-2027'))
  assert.ok(matchStories('上海').some((s) => s.slug === 'cibs-shanghai-2027'))
  assert.equal(storyFor('not-an-entry'), undefined)
})
test('an all-day show starts and ends on the venue clock and moves behind upcoming events', () => {
  const boot = exhibitions.find((s) => s.slug === 'boot-duesseldorf-2027')!
  assert.equal(showStatus(boot, Date.parse('2027-01-22T22:59Z')), 'next')
  assert.equal(showStatus(boot, Date.parse('2027-01-22T23:00Z')), 'current')
  assert.equal(showStatus(boot, Date.parse('2027-01-31T22:59Z')), 'current')
  assert.equal(showStatus(boot, Date.parse('2027-01-31T23:00Z')), 'past')
  assert.equal(displayShows(Date.parse('2027-02-10T12:00Z')).at(-1)?.slug, boot.slug)
  assert.equal(printDate(boot.date, 'en', boot.end), '23–31 Jan 2027')
  assert.equal(printDate(boot.date, 'zh', boot.end), '2027年1月23–31日')
  assert.equal(printDate('2027-12-31', 'en', '2028-01-02'), '31 Dec 2027 – 2 Jan 2028')
})
test('downloaded calendars have an exclusive end date, stable UID and 75-byte UTF-8 folds', () => {
  for (const s of exhibitions) {
    const next = new Date(Date.parse(s.end + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10)
    for (const lang of ['en', 'zh'] as const) {
      const file = calendarFile(s, lang)
      assert.ok(file.split('\r\n').every((l) => Buffer.byteLength(l) <= 75))
      assert.ok(!file.replaceAll('\r\n', '').includes('\n'))
      const flat = file.replaceAll('\r\n ', '')
      assert.ok(flat.includes('UID:' + s.slug + '@'))
      assert.ok(flat.includes('DTSTART;VALUE=DATE:' + s.date.replaceAll('-', '')))
      assert.ok(flat.includes('DTEND;VALUE=DATE:' + next.replaceAll('-', '')))
      assert.ok(flat.includes('URL:' + s.source))
      assert.ok(flat.endsWith('END:VEVENT\r\nEND:VCALENDAR\r\n'))
    }
  }
})
