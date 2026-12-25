export type LocaleCode = 'en' | 'zh'

export type LocalizedText = Record<LocaleCode, string>

export type CategoryId = 'boats' | 'equipment' | 'coatings' | 'services'

export type CategoryFieldType = 'enum' | 'number' | 'text' | 'url' | 'textarea'

export interface SelectOption {
  value: string
  label: LocalizedText
}

export interface CategoryField {
  key: string
  label: LocalizedText
  type: CategoryFieldType
  options: SelectOption[]
  required: boolean
}

export interface Subcategory {
  id: string
  name: LocalizedText
}

export interface FaqEntry {
  question: LocalizedText
  answer: LocalizedText
}

export interface Category {
  id: CategoryId
  slug: CategoryId
  number: string
  name: LocalizedText
  description: LocalizedText
  subcategories: Subcategory[]
  fields: CategoryField[]
  summary: LocalizedText
  introduction: LocalizedText
  selectionNotes: LocalizedText[]
  applications: LocalizedText[]
  faq: FaqEntry[]
  image: string
  detailImage: string
}

export interface ProductLocalizedContent {
  title: string
  description: string
}

export interface ProductI18n {
  zh: ProductLocalizedContent
  en: ProductLocalizedContent
}

export interface ProductSpec {
  key: LocalizedText | string
  value: string | LocalizedText | null
}

export interface ProductParameters {
  boat_type?: string | null
  material?: string | null
  length?: number | null
  power?: string | null
  speed?: number | null
  specs?: ProductSpec[]
  compatible?: string | null
  brand?: string | null
  model?: string | null
  service_type?: string | null
  region?: string | null
  content?: LocalizedText
  [key: string]: string | number | null | LocalizedText | ProductSpec[] | undefined
}

export interface Certification {
  type: string
  number: string
  image?: string
}

export interface ComplianceInfo {
  afs?: string
  voc?: string
  msds?: string
  un_number?: string
  hazard_class?: string
  transport?: string
  [key: string]: string | undefined
}

export interface TradeInfo {
  moq: number
  unit: string
  lead_time: number
  incoterms: string[]
  price_min: number
  price_max: number
  currency: string
}

export interface SupplierSnapshot {
  id: string
  supplierSlug: string
  name: LocalizedText
  country: string
  verified: boolean | null
  products_count: number
}

export type ProductStatus = 'published' | 'draft'

export interface Product {
  id: string
  slug: string
  category_id: CategoryId
  subcategory_id: string
  i18n: ProductI18n
  media: string[]
  parameters: ProductParameters
  certifications: Certification[]
  compliance: ComplianceInfo
  supplier: SupplierSnapshot
  trade?: TradeInfo
  updated_at: string
  status: ProductStatus
}

export type Boat = Pick<
  Product,
  'id' | 'slug' | 'category_id' | 'subcategory_id' | 'i18n' | 'parameters' | 'media' | 'updated_at'
> & { series: boolean }

export interface NumericRange {
  min?: number | string
  max?: number | string
}

export type ProductParamFilter = string[] | NumericRange

export interface ProductFilter {
  category?: string
  subcategory?: string
  q?: string
  cert?: string[]
  params?: Record<string, ProductParamFilter>
}

export type ProductSort = 'updated' | 'relevance' | 'price'

export type InquiryStatus = 'submitted' | 'viewed' | 'replied'

export interface AttachmentMeta {
  name: string
  size: number
  type?: string
}

export interface InquiryReply {
  message: string
  attachments: AttachmentMeta[]
  created_at: string
}

export interface InquiryBuyer {
  id?: string
  company: string
  country: string
  type?: string
}

export interface Inquiry {
  id: string
  product_id?: string | null
  category_id?: string
  subcategory_id?: string
  buyer: InquiryBuyer
  quantity: number
  target_country?: string
  expected_delivery?: string
  incoterms?: string
  message: string
  attachments: AttachmentMeta[]
  status: InquiryStatus
  created_at: string
  reply?: InquiryReply
}

export interface BuyerInquiryRecord {
  id: string
  buyer?: InquiryBuyer
  status: InquiryStatus
  created_at: string
}

export interface InquiryListState {
  status?: string
  sort?: 'newest' | 'oldest'
}

export interface InboxFilterState {
  status?: string
  from?: string
  to?: string
  sort?: 'newest' | 'oldest'
}

export type Role = 'buyer' | 'supplier'

export type VerificationStatus = 'pending' | 'verified' | 'rejected'

export interface AccountIntro {
  zh?: string
  en?: string
}

export interface AccountProfile {
  id?: string
  role?: Role
  company?: string
  company_en?: string
  country?: string
  contact?: string
  city?: string
  email?: string
  phone?: string
  website?: string
  business_type?: string
  verification_status?: VerificationStatus
  name?: string
  position?: string
  founded?: string
  employees?: string
  password_hash?: string
  intro?: AccountIntro
  main_categories?: string[]
  photos?: string[]
  certifications?: Certification[]
  profile_revision?: string
  created_at?: string
  [key: string]: unknown
}

export interface SessionUser {
  id?: string
  role?: Role
  name?: string
  company?: string
  email?: string
  [key: string]: unknown
}

export interface PermissionPolicy {
  role: Role | 'guest'
  buy: boolean
  sell: boolean
}

export interface DraftSupplierSnapshot extends SupplierSnapshot {
  profile?: AccountProfile
}

export interface ProductDraft {
  id: string
  category_id: CategoryId
  subcategory_id: string
  i18n: ProductI18n
  media: string[]
  parameters: ProductParameters
  compliance: ComplianceInfo
  certifications: Certification[]
  supplier_id: string
  supplier: DraftSupplierSnapshot
  trade?: TradeInfo
  updated_at: string
  status: ProductStatus
  profile_revision?: string
}

export interface Supplier {
  slug: string
  sourceId: string
  name: LocalizedText
  country: string | null
  city: string | null
  description: LocalizedText | null
  businessType: LocalizedText | null
  primaryCategories: CategoryId[]
  processes: LocalizedText[]
  qualitySystems: string[]
  inspection: LocalizedText[]
  precisionCapability: LocalizedText | null
  markets: LocalizedText[]
  leadTime: string | null
  verified: boolean | null
  demo: boolean
  source: 'brochure' | 'demo'
  image: string
}

export interface KnowledgeTopic {
  slug: string
  order: number
  title: LocalizedText
  description: LocalizedText
  categorySlug: CategoryId
}

interface Publication {
  slug: string
  title: LocalizedText
  summary: LocalizedText
  date: string
  image: string
  source: string
  sourceName: string
  guide: string
  questions: LocalizedText[]
  request: LocalizedText
  category: CategoryId
}
export interface Briefing extends Publication {
  topic: LocalizedText
  report: LocalizedText
  heading: LocalizedText
  analysis: LocalizedText
  show?: string
}
export interface Show extends Publication {
  end: string
  location: LocalizedText
  city: LocalizedText
  country: string
  timeZone: string
  focus: LocalizedText
  plan: LocalizedText
  address: string
  region: 'europe' | 'asia' | 'americas'
}

export interface ApplicationScenario {
  slug: string
  name: LocalizedText
  description: LocalizedText
  icon: string
  image: string
}

export type StoreError = 'unavailable' | 'invalid' | 'quota'

export type StoreResult<T> = { ok: true; value: T } | { ok: false; error: StoreError }

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}
