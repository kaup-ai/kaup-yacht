import assert from 'node:assert/strict'
import test from 'node:test'
import {
  addFileReferences,
  reviseListDraft,
  updateSuggestion,
  validFileReference,
} from '../shared/utils/inquiryDraft.ts'
const prior = { en: 'Please check S90, photo 32.', zh: '请核对 S90 的第 32 张图。' }

test('model changes remove intact old photo text and preserve the buyer’s own requests', () => {
  assert.equal(updateSuggestion(prior.en, prior), '')
  assert.equal(updateSuggestion(prior.zh + '\n请报运费。', prior), '请报运费。')
  assert.equal(updateSuggestion('Need drawings.\n' + prior.en, prior), 'Need drawings.')
  assert.equal(
    updateSuggestion(prior.en + ' Also drawings.', prior, 'Please confirm the beam.'),
    'Please confirm the beam. Also drawings.',
  )
})
test('never rewrite a buyer-authored comparison or an edited question', () => {
  for (const text of [
    'Compare S90 and S60.',
    'Please check S90, photo 12.',
    'I wrote: ' + prior.en + ' (earlier).',
    '',
  ]) {
    assert.equal(updateSuggestion(text, prior, 'New'), text)
  }
  assert.equal(updateSuggestion('Buyer', undefined), 'Buyer')
})
test('additional reference selections preserve prior choices and reject an invalid batch intact', () => {
  const a = { name: 'GA 1.pdf', size: 234, type: 'application/pdf' }
  const b = { ...a, name: 'GA 2.pdf' }
  const current = [a]
  assert.deepEqual(addFileReferences(current, [b, a, b]), [a, b])
  assert.deepEqual(addFileReferences(current, []), current)
  assert.equal(addFileReferences(current, [b, { ...a, name: 'data/other' }]), null)
  assert.equal(
    addFileReferences(
      current,
      Array.from({ length: 5 }, (_, i) => ({ ...a, name: i + '.pdf' })),
    ),
    null,
  )
  assert.deepEqual(current, [a])
  for (const bad of [{ name: '' }, { size: -1 }, { type: 'pdf\n' }, { name: '1'.repeat(256) }]) {
    assert.equal(validFileReference({ ...a, ...bad }), false)
  }
})

const list = {
  models: ['s60', 's90'],
  asks: ['rfqPrice', 'rfqLead'],
  message: '',
  autoQuestion: undefined as typeof prior | undefined,
  reviewList: false,
  destination: '',
  attachments: [] as string[],
}
const inquiry = {
  ...list,
  destination: 'Sydney',
  message: 'Please include the drawings.',
  asks: ['rfqPrice', 'rfqFreight'],
  attachments: ['layout.pdf'],
}
test('editing a shortlist keeps the buyer’s own notes and shipping choices', () => {
  const updated = reviseListDraft(inquiry, { ...list, models: ['s90'] })
  assert.deepEqual(updated, { ...inquiry, models: ['s90'], reviewList: true })
  assert.deepEqual(inquiry.models, ['s60', 's90'])
})
test('starting a separate list does not transfer destinations or file references', () => {
  const other = { ...list, models: ['qw320'] }
  assert.deepEqual(reviseListDraft(inquiry, other), other)
  assert.deepEqual(reviseListDraft(inquiry, { ...list, models: [] }), { ...list, models: [] })
})
test('shortlist changes replace only intact model questions and preserve custom topics', () => {
  const current = { ...inquiry, message: prior.en + '\nPlease send drawings.', autoQuestion: prior }
  const nextQuestion = { zh: '请确认 S60 的吃水。', en: 'Please confirm the S60 draft.' }
  const next = {
    ...list,
    models: ['s60'],
    autoQuestion: nextQuestion,
    message: nextQuestion.zh,
    asks: ['rfqSpecs', 'rfqDoc'],
  }
  const revised = reviseListDraft(current, next)
  assert.equal(revised.message, nextQuestion.zh + '\nPlease send drawings.')
  assert.deepEqual(revised.asks, current.asks)
  assert.equal(reviseListDraft(revised, list).message, 'Please send drawings.')
  const modified = { ...current, message: 'Please check my S90 fittings.' }
  assert.equal(reviseListDraft(modified, next).message, modified.message)
  assert.equal(reviseListDraft(list, next).message, nextQuestion.zh)
})
