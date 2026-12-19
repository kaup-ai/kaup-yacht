import type {
  AttachmentMeta,
  BuyerInquiryRecord,
  InboxFilterState,
  Inquiry,
  InquiryListState,
} from '../types/catalog.ts'

export interface RfqFormInput {
  category_id?: string
  subcategory_id?: string
  company?: string
  buyer_country?: string
  quantity?: number | string
  expected_delivery?: string
  incoterms?: string
  message?: string
}

export function validateRfqForm(input: RfqFormInput): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const key of [
    'category_id',
    'subcategory_id',
    'company',
    'buyer_country',
    'message',
  ] as const) {
    if (!String(input[key] ?? '').trim()) errors[key] = 'required'
  }
  if (input.quantity === undefined || input.quantity === null || input.quantity === '') {
    errors.quantity = 'required'
  } else {
    const quantity = Number(input.quantity)
    if (!Number.isFinite(quantity) || quantity <= 0) errors.quantity = 'validNumber'
  }
  return errors
}

export function viewRfq(inquiry: Inquiry): Inquiry {
  return inquiry.status === 'submitted' ? { ...inquiry, status: 'viewed' } : inquiry
}

export function replyRfq(
  inquiry: Inquiry,
  message: string,
  attachments: AttachmentMeta[] = [],
  now: string = new Date().toISOString(),
): Inquiry {
  if (!message.trim()) throw Error('empty reply')
  return {
    ...inquiry,
    status: 'replied',
    reply: {
      message: message.trim(),
      attachments,
      created_at: now,
    },
  }
}

export function selectBuyerRfqs<T extends BuyerInquiryRecord>(
  records: T[],
  user: { role?: string; id?: string } | null | undefined,
  state: InquiryListState = {},
): T[] {
  if (user?.role !== 'buyer' || typeof user.id !== 'string' || !user.id.trim()) return []
  return records
    .filter(
      (record) => record.buyer?.id === user.id && (!state.status || record.status === state.status),
    )
    .sort(
      (left, right) =>
        (state.sort === 'oldest' ? 1 : -1) *
        (Date.parse(left.created_at) - Date.parse(right.created_at)),
    )
}

export function filterInboxRfqs(records: Inquiry[], state: InboxFilterState = {}): Inquiry[] {
  const sort = state.sort ?? 'newest'
  return records
    .filter(
      (record) =>
        (!state.status || record.status === state.status) &&
        (!state.from || record.created_at.slice(0, 10) >= state.from) &&
        (!state.to || record.created_at.slice(0, 10) <= state.to),
    )
    .sort(
      (left, right) =>
        (sort === 'newest' ? -1 : 1) * (Date.parse(left.created_at) - Date.parse(right.created_at)),
    )
}

export function unreadInquiryCount(records: Inquiry[]): number {
  return records.filter((record) => record.status === 'submitted').length
}

export function repliedInquiryCount(records: Inquiry[]): number {
  return records.filter((record) => record.status === 'replied').length
}

export interface CreateInquiryOptions {
  id?: string
  userId: string
  productId?: string | null
  form: RfqFormInput
  attachments?: AttachmentMeta[]
  now?: string
}

export function createInquiry(options: CreateInquiryOptions): Inquiry {
  const { form } = options
  return {
    id: options.id || 'rfq-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
    product_id: options.productId ?? null,
    category_id: String(form.category_id || ''),
    subcategory_id: String(form.subcategory_id || ''),
    buyer: {
      company: String(form.company || '').trim(),
      country: String(form.buyer_country || '').trim(),
      type: 'buyer',
      id: options.userId,
    },
    quantity: Number(form.quantity),
    expected_delivery: form.expected_delivery || undefined,
    incoterms: form.incoterms || 'FOB',
    message: String(form.message || '').trim(),
    attachments: options.attachments || [],
    status: 'submitted',
    created_at: options.now || new Date().toISOString(),
  }
}
