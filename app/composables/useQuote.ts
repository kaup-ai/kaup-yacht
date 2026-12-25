import { confirmationRequest } from '#shared/utils/comparison'
import { photoReference } from '#shared/utils/photoReference'
import { storyFor } from '#shared/utils/publications'
import { filterBrief } from '#shared/utils/boatSearch'
import { questions } from '#shared/data/modelNotes'
import { worksheetQuestion } from '#shared/utils/worksheets'
import { reading } from '#shared/data/reader'
import { boatFor, roleOf, fleet, titleOf, validQuantity } from '#shared/utils/fleet'
import { categories } from '#shared/data/buyerCategories'
import { knowledgeTopics } from '#shared/data/knowledge'
import { buyerCountry } from '#shared/utils/buyerCountry'
import { calendarDay, CONTACT_LIMITS, MAX_FILES, validDate, validEmail } from '#shared/utils/quote'
import { reviseListDraft, updateSuggestion, validFileReference } from '#shared/utils/inquiryDraft'
import type { AttachmentMeta } from '#shared/types/catalog'

export function useQuote() {
  const { t, locale } = useI18n()
  const { tr } = useLocalized()
  const { selected, listRound, ready, quantities, setQuantity: updateQuantity } = useSelection()
  const route = useRoute()
  const config = useRuntimeConfig()
  const preview = String(config.public.previewOnly) === 'true'
  const available = preview
    ? config.public.inquiryMode === 'local'
    : config.public.inquiryMode === 'relay'
  const story = computed(() => storyFor(route.query.story))
  const guide = computed(() => knowledgeTopics.find((g) => g.slug === route.query.guide))
  const entry = computed(() => boatFor(route.query.product))
  const requestedPhoto = computed(() => photoReference(entry.value, route.query.photo))
  const isList = computed(() => route.query.list === '1')
  const category = computed(() => categories.find((c) => c.id === route.query.category))
  const invalidContext = computed(() =>
    Boolean(
      (route.query.photo !== undefined &&
        (!requestedPhoto.value || guide.value || story.value || isList.value)) ||
      (route.query.product !== undefined && !entry.value) ||
      (route.query.story !== undefined &&
        (!story.value || entry.value || guide.value || isList.value)) ||
      (isList.value && (entry.value || guide.value || (ready.value && !selected.value.length))),
    ),
  )
  const transfers = useState<Record<string, string[]>>('guide-transfers', () => ({}))
  const fromSheet = computed(() => Boolean(guide.value && route.query.worksheet === '1'))
  const entered = computed(() =>
    fromSheet.value && guide.value ? transfers.value[guide.value.slug] || [] : [],
  )
  const sheetQuestion = computed(() =>
    guide.value && fromSheet.value ? worksheetQuestion(guide.value.slug, entered.value) : undefined,
  )
  const criteria = computed(() =>
    !isList.value && !entry.value && !guide.value ? filterBrief(route.query) : undefined,
  )
  const clarification = computed(() =>
    isList.value && route.query.ask === 'confirm'
      ? confirmationRequest(selected.value.map((s) => s.boat))
      : undefined,
  )
  const withQuestion = computed(() =>
    clarification.value
      ? clarification.value
      : requestedPhoto.value
        ? requestedPhoto.value.question
        : route.query.ask === 'details' && entry.value
          ? questions[entry.value.id]
          : guide.value
            ? (sheetQuestion.value ?? reading[guide.value.slug]?.template)
            : (story.value?.request ?? criteria.value),
  )
  const subtype = computed(
    () => category.value?.subcategories.find((s) => s.id === route.query.subcategory)?.id || '',
  )
  const context = computed(() =>
    [
      subtype.value,
      criteria.value?.en || '',
      requestedPhoto.value?.id || '',
      withQuestion.value ? 'details' : '',
      entry.value?.id || '',
      isList.value ? 'list-' + selected.value.map((s) => s.boat.id).join(',') : '',
      category.value?.id || '',
      story.value?.slug || '',
      guide.value?.slug || '',
      fromSheet.value ? 'worksheet-' + entered.value.join(';') : '',
    ].join('|'),
  )
  const contact = useState('rfq-contact-v4', () => ({ company: '', country: '', email: '' }))
  const blank = () => ({
    category:
      entry.value || isList.value
        ? 'boats'
        : story.value?.category || category.value?.id || guide.value?.categorySlug || '',
    type: entry.value ? roleOf(entry.value) : isList.value ? '' : subtype.value,
    model: entry.value?.id || '',
    quantity: 1 as string | number,
    terms: '',
    destination: '',
    date: '',
    message: tr(withQuestion.value),
    autoQuestion: withQuestion.value,
    asks: guide.value || withQuestion.value ? ['rfqSpecs', 'rfqDoc'] : ['rfqPrice', 'rfqLead'],
    attachments: [] as AttachmentMeta[],
    attachmentIssue: false,
    website: '',
    expanded: false,
    editingModel: false,
    models: isList.value ? selected.value.map((item) => item.boat.id) : [],
    reviewList: false,
  })
  const drafts = useState<Record<string, ReturnType<typeof blank>>>('rfq-drafts-v4', () => ({}))
  const lastList = useState<{ key: string; round: number } | undefined>('rfq:last-list')
  const receipt = ref<{
    id: string
    preview: boolean
    text: string
    title: string
    slug?: string
  }>()
  const attempted = ref(false)
  const sending = ref(false)
  const failed = ref('')
  watch(
    [context, ready],
    ([key, restored]) => {
      if (isList.value && restored && !invalidContext.value) {
        const previous = lastList.value
        if (previous && (previous.key !== key || previous.round !== listRound.value)) {
          const prior = drafts.value[previous.key]
          Reflect.deleteProperty(drafts.value, previous.key)
          drafts.value[key] =
            prior && previous.round === listRound.value ? reviseListDraft(prior, blank()) : blank()
        }
        lastList.value = { key, round: listRound.value }
      }
      drafts.value[key] ??= blank()
      receipt.value = undefined
      failed.value = ''
      attempted.value = false
    },
    { immediate: true, flush: 'sync' },
  )
  const form = computed(() => drafts.value[context.value]!)
  watch(
    locale,
    () => {
      const q = form.value.autoQuestion
      if (q && [q.zh, q.en].includes(form.value.message)) form.value.message = tr(q)
    },
    { immediate: true },
  )
  const product = computed(() => boatFor(form.value.model))
  const photo = computed(() =>
    product.value && entry.value?.id === product.value.id ? requestedPhoto.value : undefined,
  )
  const hasBoats = computed(() => !!product.value || (isList.value && selected.value.length > 0))
  const chosenCategory = computed(() => categories.find((c) => c.id === form.value.category))
  const types = computed(() => chosenCategory.value?.subcategories || [])
  const models = computed(() =>
    fleet.filter((b) => !form.value.type || roleOf(b) === form.value.type),
  )
  const service = computed(() => form.value.category === 'services')
  const unit = computed(() => {
    if (form.value.category === 'boats')
      return locale.value === 'en' && form.value.quantity === 1 ? 'boat' : t('rfqVessel')
    return form.value.category
      ? t(
          service.value
            ? 'unit_service'
            : form.value.category === 'coatings'
              ? 'unit_kg'
              : 'unit_set',
        )
      : ''
  })
  function changeCategory() {
    const f = form.value
    f.message = updateSuggestion(f.message, f.autoQuestion)
    f.autoQuestion = undefined
    if (f.category === 'services') f.asks = f.asks.filter((key) => key !== 'rfqFreight')
    Object.assign(f, { type: '', model: '', terms: '', quantity: 1 })
  }
  function changeType() {
    const f = form.value
    f.model = ''
    const prior = f.autoQuestion
    if (!prior) return
    if (criteria.value) {
      const updated = filterBrief({ ...route.query, subcategory: f.type, p_boat_type: undefined })
      f.message = updateSuggestion(f.message, prior, tr(updated))
      f.autoQuestion = updated
    } else if (entry.value) {
      f.message = updateSuggestion(f.message, prior)
      f.autoQuestion = undefined
    }
  }
  function chooseProduct() {
    const f = form.value
    if (entry.value && entry.value.id !== f.model && f.autoQuestion) {
      f.message = updateSuggestion(f.message, f.autoQuestion)
      f.autoQuestion = undefined
    }
    if (product.value) f.type = roleOf(product.value)
  }
  const items = computed(() =>
    isList.value
      ? selected.value.map(({ boat, quantity }) => ({
          model: boat.id,
          quantity: quantities.value[boat.id] ?? quantity,
        }))
      : [],
  )
  const subject = computed(() =>
    isList.value
      ? selected.value
          .map((s) => titleOf(s.boat, locale.value) + ' × ' + quantities.value[s.boat.id])
          .join('\n')
      : product.value
        ? titleOf(product.value, locale.value)
        : [
            tr(chosenCategory.value?.name),
            tr(types.value.find((s) => s.id === form.value.type)?.name),
          ]
            .filter(Boolean)
            .join(' / ') || t('generalSubject'),
  )
  const brief = computed(() => {
    const f = form.value
    const c = contact.value
    const place = buyerCountry(c.country)
    const rows = [
      'KAUP YACHT  /  ' + t('rfqSubject'),
      subject.value,
      photo.value && tr(photo.value.label) + ' · ' + photo.value.id,
      !isList.value && t('quantity') + ' · ' + f.quantity + ' ' + unit.value,
      story.value && tr(story.value.title),
      guide.value && t('rfqGuide') + ' · ' + tr(guide.value.title),
      c.company.trim(),
      place && new Intl.DisplayNames([locale.value], { type: 'region' }).of(place),
      c.email.trim(),
      f.asks.length && f.asks.map((k) => t(k)).join(' / '),
      f.message.trim(),
      f.destination && t(service.value ? 'inquiryServicePlace' : 'rfqDest') + ' · ' + f.destination,
      f.date && t(service.value ? 'inquiryServiceDate' : 'delivery') + ' · ' + f.date,
      f.terms,
      f.attachments.length &&
        t('rfqAttached') + ' · ' + f.attachments.map((file) => file.name).join(', '),
    ]
    return rows.filter(Boolean).join('\n')
  })
  const errors = computed(() => {
    const result: Record<string, string> = {}
    const f = form.value
    const c = contact.value
    if (!f.category) result.category = t('rfqNoItem')
    for (const item of items.value)
      if (!validQuantity(item.quantity)) result['qty-' + item.model] = t('rfqBadQty')
    if (!c.company.trim()) result.company = t('rfqContactNeeded')
    if (!buyerCountry(c.country)) result.country = t('rfqPick')
    if (!validEmail(c.email.trim())) result.email = t('rfqBadEmail')
    if (!isList.value && !validQuantity(f.quantity)) result.quantity = t('rfqBadQty')
    if (!f.message.trim() && (!hasBoats.value || !f.asks.length))
      result.message = t(hasBoats.value ? 'rfqNoAsk' : 'rfqBadMsg')
    if (f.message.length > CONTACT_LIMITS.message) result.message = t('rfqLongMessage')
    if (!validDate(f.date, calendarDay(new Date()))) result.delivery = t('rfqBadDate')
    if (
      f.attachmentIssue ||
      f.attachments.length > MAX_FILES ||
      f.attachments.some((file) => !validFileReference(file))
    )
      result.attachments = t('rfqBadFile')
    return result
  })
  const shown = computed<Record<string, string>>(() => (attempted.value ? errors.value : {}))
  // Reuse the opaque ID after a network failure. Changing the payload starts a new request.
  let last: { json: string; id: string } | undefined
  async function submit() {
    if (!available || sending.value || receipt.value || invalidContext.value || !ready.value) return
    attempted.value = true
    failed.value = ''
    const first = Object.keys(errors.value)[0]
    if (first) {
      if (errors.value.attachments || errors.value.delivery) form.value.expanded = true
      await nextTick()
      document.getElementById('rfq-' + first)?.focus()
      return
    }
    sending.value = true
    const key = context.value
    const f = form.value
    const payload = {
      category: f.category,
      model: f.model,
      ...(photo.value ? { photo: photo.value.id } : {}),
      type: f.type,
      quantity: f.quantity,
      items: items.value,
      terms: f.terms,
      date: f.date,
      destination: f.destination,
      language: locale.value,
      ...contact.value,
      website: f.website,
      attachments: f.attachments,
      guide: guide.value?.slug || '',
      story: story.value?.slug || '',
      message: f.message,
      asks: f.asks,
    }
    const text = brief.value,
      title = subject.value,
      slug = product.value?.slug
    try {
      const json = JSON.stringify(payload)
      if (!last || last.json !== json) last = { json, id: crypto.randomUUID() }
      const result = await $fetch('/api/inquiries', {
        method: 'POST',
        body: { ...payload, requestId: last.id },
        retry: 0,
        timeout: 12000,
      })
      if (context.value !== key) return
      if (!result || result.id !== last.id || result.preview !== preview) throw Error('No receipt')
      receipt.value = { id: result.id, preview: result.preview, text, title, slug }
      last = undefined
      drafts.value[key] = blank()
      if (isList.value) lastList.value = undefined
      contact.value = { company: '', country: contact.value.country, email: '' }
      attempted.value = false
      await nextTick()
      document.getElementById('receipt')?.focus()
    } catch (error) {
      if (context.value === key)
        failed.value = t(
          (error as { statusCode?: number }).statusCode === 429 ? 'rfqWait' : 'rfqFailed',
        )
    } finally {
      sending.value = false
    }
  }
  return {
    context,
    entry,
    invalidContext,
    isList,
    selected,
    ready,
    product,
    photo,
    guide,
    story,
    fromSheet,
    sheetQuestion,
    form,
    contact,
    chosenCategory,
    types,
    models,
    service,
    unit,
    hasBoats,
    changeCategory,
    changeType,
    chooseProduct,
    quantities,
    updateQuantity,
    submit,
    brief,
    shown,
    failed,
    sending,
    receipt,
    preview,
    available,
  }
}
