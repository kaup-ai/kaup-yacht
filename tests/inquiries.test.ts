import assert from 'node:assert/strict'
import test from 'node:test'
import type { BuyerInquiryRecord, Inquiry } from '../shared/types/catalog.ts'
import {
  createInquiry,
  filterInboxRfqs,
  repliedInquiryCount,
  replyRfq,
  selectBuyerRfqs,
  unreadInquiryCount,
  validateRfqForm,
  viewRfq,
} from '../shared/utils/inquiries.ts'

const buyer = { id: 'buyer-a', role: 'buyer' }

const records: BuyerInquiryRecord[] = [
  {
    id: 'old',
    buyer: { id: 'buyer-a', company: 'A', country: 'DE' },
    status: 'submitted',
    created_at: '2026-10-01T00:00:00Z',
  },
  {
    id: 'reply',
    buyer: { id: 'buyer-a', company: 'A', country: 'DE' },
    status: 'replied',
    created_at: '2026-10-09T00:00:00Z',
  },
  {
    id: 'view',
    buyer: { id: 'buyer-a', company: 'A', country: 'DE' },
    status: 'viewed',
    created_at: '2026-10-08T00:00:00Z',
  },
  {
    id: 'other',
    buyer: { id: 'buyer-b', company: 'B', country: 'DE' },
    status: 'replied',
    created_at: '2026-10-09T00:00:00Z',
  },
  {
    id: 'legacy',
    buyer: { company: 'Legacy', country: 'DE' },
    status: 'submitted',
    created_at: '2026-10-09T00:00:00Z',
  },
]

test('buyer list isolates owner and excludes legacy inquiries without a buyer id', () => {
  assert.deepEqual(
    selectBuyerRfqs(records, buyer).map((record) => record.id),
    ['reply', 'view', 'old'],
  )
})

test('guest, supplier and empty buyer ids cannot read buyer inquiries', () => {
  for (const user of [
    null,
    { role: 'supplier', id: 'buyer-a' },
    { role: 'buyer' },
    { role: 'buyer', id: '' },
  ]) {
    assert.deepEqual(selectBuyerRfqs(records, user), [])
  }
})

test('buyer status filter and oldest sort do not rewrite shared records', () => {
  const before = JSON.stringify(records)
  assert.deepEqual(
    selectBuyerRfqs(records, buyer, { status: 'replied' }).map((record) => record.id),
    ['reply'],
  )
  assert.deepEqual(
    selectBuyerRfqs(records, buyer, { sort: 'oldest' }).map((record) => record.id),
    ['old', 'view', 'reply'],
  )
  assert.equal(JSON.stringify(records), before)
})

test('legacy optional fields are not required for buyer tracking', () => {
  const row: BuyerInquiryRecord = {
    id: 'missing-fields',
    buyer: { id: 'buyer-a', company: 'A', country: 'DE' },
    status: 'submitted',
    created_at: '2026-10-09T00:00:00Z',
  }
  assert.equal(selectBuyerRfqs([row], buyer)[0], row)
  assert.deepEqual(selectBuyerRfqs([row], { role: 'buyer', id: 'buyer-b' }), [])
})

function inquiry(overrides: Partial<Inquiry> = {}): Inquiry {
  return {
    id: 'rfq-1',
    category_id: 'boats',
    subcategory_id: 'yacht',
    buyer: { id: 'buyer-a', company: 'Bluewater', country: 'Germany', type: 'buyer' },
    quantity: 2,
    message: 'Please confirm specifications.',
    attachments: [],
    status: 'submitted',
    created_at: '2026-10-08T10:00:00Z',
    ...overrides,
  }
}

test('viewing an inquiry only moves submitted to viewed and never downgrades replied', () => {
  assert.equal(viewRfq(inquiry()).status, 'viewed')
  const replied = inquiry({
    status: 'replied',
    reply: { message: 'Quoted', attachments: [], created_at: '2026-10-08T11:00:00Z' },
  })
  assert.equal(viewRfq(replied).status, 'replied')
})

test('reply persists trimmed text, attachments and timestamp; blank replies are rejected', () => {
  const result = replyRfq(
    inquiry({ status: 'viewed' }),
    '  Quotation attached  ',
    [{ name: 'quote.pdf', size: 1024, type: 'application/pdf' }],
    '2026-10-08T12:00:00Z',
  )
  assert.equal(result.status, 'replied')
  assert.equal(result.reply?.message, 'Quotation attached')
  assert.equal(result.reply?.attachments.length, 1)
  assert.equal(result.reply?.created_at, '2026-10-08T12:00:00Z')
  assert.throws(() => replyRfq(inquiry(), '   ', []))
})

test('RFQ form validation requires taxonomy, buyer details, positive quantity and message', () => {
  assert.deepEqual(validateRfqForm({}), {
    category_id: 'required',
    subcategory_id: 'required',
    company: 'required',
    buyer_country: 'required',
    quantity: 'required',
    message: 'required',
  })
  assert.equal(
    validateRfqForm({
      category_id: 'boats',
      subcategory_id: 'yacht',
      company: 'Bluewater',
      buyer_country: 'Germany',
      quantity: 0,
      message: 'Need a quote',
    }).quantity,
    'validNumber',
  )
  assert.deepEqual(
    validateRfqForm({
      category_id: 'boats',
      subcategory_id: 'yacht',
      company: 'Bluewater',
      buyer_country: 'Germany',
      quantity: '3',
      message: 'Need a quote',
    }),
    {},
  )
})

test('createInquiry keeps taxonomy, product context and buyer id without target country', () => {
  const created = createInquiry({
    id: 'rfq-taxonomy',
    userId: 'buyer-a',
    productId: 'ow-s60',
    form: {
      category_id: 'boats',
      subcategory_id: 'yacht',
      company: ' Demo Buyer ',
      buyer_country: ' Germany ',
      quantity: '2',
      message: ' Demo request ',
    },
    now: '2026-10-08T10:00:00Z',
  })
  assert.equal(created.id, 'rfq-taxonomy')
  assert.equal(created.product_id, 'ow-s60')
  assert.equal(created.category_id, 'boats')
  assert.equal(created.subcategory_id, 'yacht')
  assert.equal(created.buyer.id, 'buyer-a')
  assert.equal(created.buyer.company, 'Demo Buyer')
  assert.equal(created.quantity, 2)
  assert.equal(created.status, 'submitted')
  assert.equal(created.target_country, undefined)
  assert.equal(created.expected_delivery, undefined)
})

test('supplier inbox filtering, sorting and unread/replied counts', () => {
  const list = [
    inquiry({ id: 's1', status: 'submitted', created_at: '2026-10-01T08:00:00Z' }),
    inquiry({ id: 'v1', status: 'viewed', created_at: '2026-10-03T08:00:00Z' }),
    inquiry({ id: 'r1', status: 'replied', created_at: '2026-10-02T08:00:00Z' }),
  ]
  const snapshot = JSON.stringify(list)
  assert.deepEqual(
    filterInboxRfqs(list, {}).map((row) => row.id),
    ['v1', 'r1', 's1'],
  )
  assert.deepEqual(
    filterInboxRfqs(list, { status: 'replied', sort: 'oldest' }).map((row) => row.id),
    ['r1'],
  )
  assert.deepEqual(
    filterInboxRfqs(list, { from: '2026-10-02', to: '2026-10-03' }).map((row) => row.id),
    ['v1', 'r1'],
  )
  assert.equal(unreadInquiryCount(list), 1)
  assert.equal(repliedInquiryCount(list), 1)
  assert.equal(JSON.stringify(list), snapshot)
})
