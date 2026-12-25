<script setup lang="ts">
import { storyPath } from '#shared/utils/publications'
import { parseDate } from '@internationalized/date'
import { inquiryQuestions } from '#shared/utils/buyerCountry'
import { calendarDay, CONTACT_LIMITS } from '#shared/utils/quote'
import { addFileReferences } from '#shared/utils/inquiryDraft'
import { categories } from '#shared/data/buyerCategories'
import { coverOf, titleOf, typeOfBoat, referenceCode } from '#shared/utils/fleet'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const {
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
  types,
  chosenCategory,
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
} = useQuote()
useYachtSeo({
  title: () => t('rfqTitle') + ' | KAUP YACHT',
  description: () => t('rfqDesc'),
  path: '/rfq',
  index: false,
})
const today = ref('')
const calendarOpen = ref(false)
const hasChoice = computed(() => !isList.value && (!entry.value || form.value.editingModel))
const topics = computed(() =>
  inquiryQuestions.filter((key) => !service.value || key !== 'rfqFreight'),
)
const choices = computed(() => {
  if (isList.value)
    return selected.value.map(({ boat }) => ({
      name: referenceCode(boat),
      quantity: quantities.value[boat.id],
      id: boat.id,
    }))
  const name = product.value
    ? referenceCode(product.value)
    : tr(types.value.find((s) => s.id === form.value.type)?.name ?? chosenCategory.value?.name)
  return name
    ? [{ name, quantity: form.value.quantity, id: form.value.model || form.value.category }]
    : []
})
const route = useRoute()
const oldPhotoMention = computed(() => {
  const key = route.query.photo
  return !photo.value && typeof key === 'string' && !!key && form.value.message.includes(key)
})
onMounted(() => (today.value = calendarDay(new Date())))
function setDelivery(date = '') {
  form.value.date = date
  calendarOpen.value = false
}
const deliveryTitle = computed(() => t(service.value ? 'inquiryServiceDate' : 'delivery'))
const calendarContent = computed(() => ({
  align: 'start' as const,
  collisionPadding: 8,
  'aria-label': deliveryTitle.value,
}))
const deliveryLabel = computed(() =>
  form.value.date
    ? parseDate(form.value.date)
        .toDate('UTC')
        .toLocaleDateString(locale.value === 'zh' ? 'zh-CN' : 'en-GB', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        })
    : t('pickDelivery'),
)
function selectFiles(event: Event) {
  const input = event.target as HTMLInputElement
  const picked = Array.from(input.files || [], ({ name, type, size }) => ({ name, type, size }))
  if (!picked.length) return
  const files = addFileReferences(form.value.attachments, picked)
  form.value.attachmentIssue = !files
  if (files) form.value.attachments = files
  input.value = ''
}
function removeReference(index: number) {
  form.value.attachments.splice(index, 1)
  form.value.attachmentIssue = false
}
function openDelivery(e: Event) {
  form.value.expanded = (e.target as HTMLDetailsElement).open
}
function changeQuantity(id: string, e: Event) {
  const input = e.target as HTMLInputElement
  updateQuantity(id, input.value === '' ? '' : input.valueAsNumber)
}
async function editModel() {
  form.value.editingModel = true
  await nextTick()
  document.getElementById('rfq-model')?.focus()
}
</script>
<template>
  <div class="container quote-page">
    <div class="page-intro">
      <div class="quote-heading">
        <h1>{{ receipt ? t(receipt.preview ? 'rfqReceived' : 'rfqRemote') : t('rfqTitle') }}</h1>
        <span v-if="preview && available" class="preview-tag">{{ t('rfqLocalLabel') }}</span>
      </div>
      <p v-if="!receipt">
        {{ t(!available ? 'rfqNoDelivery' : preview ? 'rfqIntroLocal' : 'rfqDesc') }}
      </p>
    </div>
    <div v-if="invalidContext" class="empty panel">
      <h2>{{ t('rfqSelectionMissing') }}</h2>
      <div class="receipt-links">
        <NuxtLink class="button" :to="localePath('/products')">{{ t('backBrowse') }}</NuxtLink>
        <NuxtLink class="button secondary" :to="localePath('/rfq')">{{ t('generalRfq') }}</NuxtLink>
      </div>
    </div>
    <p v-else-if="isList && !ready" role="status">{{ t('loadingShortlist') }}</p>
    <section v-else-if="receipt" id="receipt" class="panel" tabindex="-1">
      <UIcon name="i-lucide-circle-check" aria-hidden="true" />
      <h2>{{ receipt.title }}</h2>
      <p>
        {{ t('rfqReceipt') }} · <strong>{{ receipt.id }}</strong>
      </p>
      <p>{{ t(receipt.preview ? 'rfqTest' : 'rfqReceiptHelp') }}</p>
      <CopyBrief
        :text="receipt.text + '\n\n' + t('rfqReceipt') + ' · ' + receipt.id"
        :reference="receipt.id"
      />
      <div class="receipt-links">
        <NuxtLink
          class="button"
          :to="localePath(receipt.slug ? '/products/' + receipt.slug : '/products')"
          >{{ t(receipt.slug ? 'rfqReturn' : 'backBrowse') }}</NuxtLink
        >
        <button type="button" class="button secondary" @click="receipt = undefined">
          {{ t('rfqAgain') }}
        </button>
      </div>
    </section>
    <div v-else :key="context" class="form-layout">
      <form id="rfq-form" method="post" novalidate @submit.prevent="submit">
        <fieldset :disabled="sending">
          <legend class="sr-only">{{ t('rfqDetails') }}</legend>
          <input
            v-model="form.website"
            type="text"
            hidden
            tabindex="-1"
            name="website"
            autocomplete="off"
            aria-hidden="true"
          />
          <div v-if="isList" class="panel bulk">
            <div class="list-top">
              <h2>{{ t('shortlist') }}</h2>
              <NuxtLink :to="localePath('/shortlist')">{{ t('adjustList') }} ↗</NuxtLink>
            </div>
            <p v-if="form.reviewList" class="revision-note" role="status">
              {{ t('rfqListChanged') }}
            </p>
            <div v-for="{ boat } in selected" :key="boat.id" class="quote-line">
              <img :src="coverOf(boat)" v-bind="mediaSize(coverOf(boat), '120px')" alt="" />
              <NuxtLink :to="localePath('/products/' + boat.slug)">{{
                titleOf(boat, locale)
              }}</NuxtLink>
              <div class="field">
                <label :for="'rfq-qty-' + boat.id"
                  >{{ t('quantity') }}<span class="sr-only"> · {{ titleOf(boat, locale) }}</span>
                  <b>*</b></label
                >
                <input
                  :id="'rfq-qty-' + boat.id"
                  :value="quantities[boat.id]"
                  type="number"
                  min="1"
                  max="9999"
                  inputmode="numeric"
                  required
                  :aria-invalid="!!shown['qty-' + boat.id]"
                  :aria-describedby="shown['qty-' + boat.id] ? 'invalid-' + boat.id : undefined"
                  @input="changeQuantity(boat.id, $event)"
                />
              </div>
              <small v-if="shown['qty-' + boat.id]" :id="'invalid-' + boat.id" class="error">{{
                shown['qty-' + boat.id]
              }}</small>
            </div>
          </div>
          <div v-else-if="product" class="context">
            <img
              :src="photo?.src || coverOf(product)"
              :alt="photo ? tr(photo.label) : ''"
              :class="{ 'photo-ref': photo }"
              v-bind="mediaSize(photo?.src || coverOf(product), '146px')"
            />
            <div>
              <div class="eyebrow">{{ tr(typeOfBoat(product)) }}</div>
              <h2>
                <NuxtLink
                  :to="{
                    path: localePath('/products/' + product.slug),
                    hash: photo ? '#view-' + photo.id : '',
                  }"
                  >{{ titleOf(product, locale) }} ↗</NuxtLink
                >
              </h2>
              <p v-if="photo" class="photo-caption">{{ tr(photo.label) }}</p>
              <button v-if="!hasChoice" type="button" class="change" @click="editModel">
                {{ t('rfqChangeModel') }}
              </button>
            </div>
          </div>
          <div v-if="story" class="quote-source">
            <NuxtLink :to="localePath(storyPath(story))">{{ tr(story.title) }} ↗</NuxtLink>
          </div>
          <div v-if="guide" class="quote-source">
            <NuxtLink :to="localePath('/knowledge/' + guide.slug)"
              >{{ t('rfqGuide') }} · {{ tr(guide.title) }} ↗</NuxtLink
            >
            <p v-if="fromSheet" class="muted" role="status">
              {{ t(sheetQuestion ? 'sheetDraft' : 'sheetMissing') }}
            </p>
          </div>
          <section class="panel contact-panel">
            <h2>{{ t('rfqDetails') }}</h2>
            <div class="form-grid">
              <template v-if="hasChoice">
                <div class="field">
                  <label for="rfq-category">{{ t('category') }} <b>*</b></label>
                  <select
                    id="rfq-category"
                    v-model="form.category"
                    :aria-describedby="shown.category ? 'err-category' : undefined"
                    required
                    :aria-invalid="!!shown.category"
                    @change="changeCategory"
                  >
                    <option value="">{{ t('select') }}</option>
                    <option v-for="c in categories" :key="c.id" :value="c.id">
                      {{ tr(c.name) }}
                    </option></select
                  ><small v-if="shown.category" id="err-category" class="error">{{
                    shown.category
                  }}</small>
                </div>
                <div class="field">
                  <label for="rfq-subcategory">{{ t('subcategory') }}</label>
                  <select
                    id="rfq-subcategory"
                    v-model="form.type"
                    :disabled="!form.category"
                    @change="changeType"
                  >
                    <option value="">{{ form.category ? t('rfqAny') : t('select') }}</option>
                    <option v-for="sub in types" :key="sub.id" :value="sub.id">
                      {{ tr(sub.name) }}
                    </option>
                  </select>
                </div>
                <div v-if="form.category === 'boats'" class="field full">
                  <label for="rfq-model">{{ t('rfqModel') }} · {{ t('rfqOptional') }}</label>
                  <select id="rfq-model" v-model="form.model" @change="chooseProduct">
                    <option value="">{{ t('rfqAny') }}</option>
                    <option v-for="boat in models" :key="boat.id" :value="boat.id">
                      {{ titleOf(boat, locale) }}
                    </option>
                  </select>
                </div>
              </template>
              <div class="field">
                <label for="rfq-company">{{ t('rfqCompany') }} <b>*</b></label>
                <input
                  id="rfq-company"
                  v-model="contact.company"
                  name="organization"
                  autocomplete="organization"
                  :placeholder="t('rfqCompanyHint')"
                  required
                  maxlength="150"
                  :aria-invalid="!!shown.company"
                  :aria-describedby="shown.company ? 'err-company' : undefined"
                />
                <small v-if="shown.company" id="err-company" class="error">{{
                  shown.company
                }}</small>
              </div>
              <CountryField v-model="contact.country" :error="shown.country" />
              <div class="field" :class="{ full: isList }">
                <label for="rfq-email">{{ t('rfqEmail') }} <b>*</b></label>
                <input
                  id="rfq-email"
                  v-model="contact.email"
                  name="email"
                  type="email"
                  inputmode="email"
                  autocomplete="email"
                  autocapitalize="none"
                  spellcheck="false"
                  placeholder="name@company.com"
                  required
                  maxlength="254"
                  :aria-invalid="!!shown.email"
                  :aria-describedby="shown.email ? 'err-email' : undefined"
                />
                <small v-if="shown.email" id="err-email" class="error">{{ shown.email }}</small>
              </div>
              <div v-if="!isList" class="field">
                <label for="rfq-quantity"
                  >{{ service ? t('inquiryServiceCount') : t('quantity') }}
                  <span v-if="unit">({{ unit }})</span> <b>*</b></label
                >
                <input
                  id="rfq-quantity"
                  v-model="form.quantity"
                  type="number"
                  inputmode="numeric"
                  min="1"
                  step="1"
                  max="9999"
                  required
                  :aria-invalid="!!shown.quantity"
                  :aria-describedby="shown.quantity ? 'err-qty' : undefined"
                />
                <small v-if="shown.quantity" id="err-qty" class="error">{{ shown.quantity }}</small>
              </div>
              <fieldset class="field full questions">
                <legend>
                  {{ t('rfqQuestions') }} <span class="muted">· {{ t('rfqAskHint') }}</span>
                </legend>
                <div>
                  <label v-for="ask in topics" :key="ask"
                    ><input v-model="form.asks" type="checkbox" :value="ask" />{{ t(ask) }}</label
                  >
                </div>
              </fieldset>
              <div v-if="!service && form.asks.includes('rfqFreight')" class="field full">
                <label for="rfq-destination">{{ t('rfqDest') }}</label><input
                  id="rfq-destination"
                  v-model="form.destination"
                  maxlength="100"
                  :placeholder="t('rfqDestHint')"
                />
              </div>
              <div class="field full">
                <label for="rfq-message"
                  >{{ t('message') }} <b v-if="!hasBoats || !form.asks.length">*</b
                  ><span v-else class="muted"> · {{ t('rfqOptional') }}</span></label
                >
                <textarea
                  id="rfq-message"
                  v-model="form.message"
                  :maxlength="CONTACT_LIMITS.message"
                  :rows="form.autoQuestion && form.message ? 6 : 4"
                  :placeholder="
                    form.category ? t('inquiryHint_' + form.category) : t('messageHint')
                  "
                  :required="!hasBoats || !form.asks.length"
                  :aria-invalid="!!shown.message"
                  :aria-describedby="shown.message ? 'err-message' : undefined"
                />
                <small v-if="oldPhotoMention" class="message-warning" role="status">{{
                  t('rfqCheckPhoto')
                }}</small>
                <small v-if="form.message.length >= CONTACT_LIMITS.message - 200" class="char-count"
                  >{{ form.message.length }} / {{ CONTACT_LIMITS.message }}</small
                >
                <small v-if="shown.message" id="err-message" class="error">{{
                  shown.message
                }}</small>
              </div>
            </div>
            <details class="extras" :open="form.expanded" @toggle="openDelivery">
              <summary>
                {{ t(service ? 'rfqNoShippingExtra' : 'rfqExtra') }} · {{ t('rfqOptional') }}
              </summary>
              <div class="form-grid">
                <div class="field">
                  <label for="rfq-delivery">{{ deliveryTitle }}</label>
                  <UPopover v-model:open="calendarOpen" :content="calendarContent">
                    <button
                      id="rfq-delivery"
                      type="button"
                      class="date-choice"
                      :aria-invalid="!!shown.delivery"
                      :aria-describedby="shown.delivery ? 'err-delivery' : undefined"
                      :class="{ muted: !form.date }"
                    >
                      {{ deliveryLabel }}<UIcon name="i-lucide-calendar-days" aria-hidden="true" />
                    </button>
                    <template #content>
                      <UCalendar
                        class="delivery-calendar p-2"
                        color="neutral"
                        size="md"
                        :locale="locale === 'zh' ? 'zh-CN' : 'en-US'"
                        :model-value="form.date ? parseDate(form.date) : undefined"
                        :min-value="today ? parseDate(today) : undefined"
                        @update:model-value="setDelivery($event?.toString())"
                      />
                      <button
                        v-if="form.date"
                        type="button"
                        class="clear-date"
                        @click="setDelivery()"
                      >
                        {{ t('clearDelivery') }}
                      </button>
                    </template>
                  </UPopover>
                </div>
                <div v-if="service" class="field">
                  <label for="rfq-location">{{ t('inquiryServicePlace') }}</label>
                  <input id="rfq-location" v-model="form.destination" maxlength="100" />
                </div>
                <div v-else class="field">
                  <label for="rfq-terms">{{ t('terms') }}</label>
                  <select id="rfq-terms" v-model="form.terms">
                    <option value="">{{ t('select') }}</option>
                    <option value="EXW">EXW · {{ t('rfqExw') }}</option>
                    <option value="FOB">FOB · {{ t('rfqFob') }}</option>
                    <option value="CIF">CIF · {{ t('rfqCif') }}</option>
                  </select>
                </div>
                <p v-if="shown.delivery" id="err-delivery" class="error field full">
                  {{ shown.delivery }}
                </p>
                <div v-if="!service && !form.asks.includes('rfqFreight')" class="field full">
                  <label for="rfq-dest">{{ t('rfqDest') }}</label><input
                    id="rfq-dest"
                    v-model="form.destination"
                    maxlength="100"
                    :placeholder="t('rfqDestHint')"
                  />
                </div>
                <div class="field full">
                  <label for="rfq-attachments">{{ t('rfqAttached') }}</label>
                  <div class="file-choice">
                    <input
                      id="rfq-attachments"
                      :title="t('chooseAttachments')"
                      type="file"
                      multiple
                      :aria-invalid="!!shown.attachments || form.attachmentIssue"
                      :aria-describedby="
                        shown.attachments || form.attachmentIssue
                          ? 'file-hint err-files'
                          : 'file-hint'
                      "
                      @change="selectFiles"
                    />
                    <span>{{
                      t(form.attachments.length ? 'rfqFilesAdd' : 'chooseAttachments')
                    }}</span><span class="muted" aria-live="polite">{{
                      form.attachments.length
                        ? t('attachmentCount', { count: form.attachments.length })
                        : t('noAttachments')
                    }}</span>
                  </div>
                  <small id="file-hint" class="muted">{{ t('rfqDocumentCaution') }}</small>
                  <div v-if="form.attachmentIssue" id="err-files" role="alert" class="file-error">
                    <small class="error">{{ t('rfqFileNotAdded') }}</small>
                    <button type="button" class="link-button" @click="form.attachmentIssue = false">
                      {{ t('rfqFileRetain') }}
                    </button>
                  </div>
                  <small v-else-if="shown.attachments" id="err-files" class="error">{{
                    shown.attachments
                  }}</small>
                  <div v-for="(file, i) in form.attachments" :key="i" class="file-item">
                    {{ file.name }} · {{ Math.ceil(file.size / 1024) }} KB
                    <button
                      type="button"
                      :aria-label="t('removeItem') + ' · ' + file.name"
                      @click="removeReference(i)"
                    >
                      {{ t('removeItem') }}
                    </button>
                  </div>
                </div>
              </div>
            </details>
          </section>
          <p class="notice">
            {{ t(preview ? 'rfqTest' : available ? 'rfqUsage' : 'rfqNoDelivery') }}
            <NuxtLink :to="localePath('/privacy')">{{ t('rfqAgreement') }}</NuxtLink>
          </p>
          <p v-if="failed || Object.keys(shown).length" role="alert" class="error">
            {{ failed || t('rfqMissing') }}
          </p>
          <div v-if="available" class="form-actions">
            <button class="button" type="submit" :disabled="!ready || sending">
              {{ t(sending ? 'rfqBusy' : preview ? 'rfqLocalSend' : 'rfqSend') }} →
            </button>
          </div>
          <noscript>{{ t('rfqNoDelivery') }}</noscript>
        </fieldset>
      </form>
      <aside class="form-aside">
        <div class="summary">
          <h2>{{ t('rfqSummary') }}</h2>
          <p v-if="!choices.length">{{ t('rfqSummaryHint') }}</p>
          <div v-if="choices.length" class="review-selection">
            <h3>{{ t('rfqSelected') }}</h3>
            <div v-for="item in choices" :key="item.id" class="review-item">
              <strong>{{ item.name }}</strong> <span>× {{ item.quantity || '–' }}</span>
            </div>
            <p v-if="photo">{{ tr(photo.label) }}</p>
          </div>
          <div v-if="form.asks.length" class="review-line">
            <h3>{{ t('rfqDetailsReview') }}</h3>
            <p>{{ form.asks.map((k) => t(k)).join(locale === 'zh' ? '、' : ' · ') }}</p>
          </div>
          <div v-if="form.destination.trim() || form.date || form.terms" class="review-line">
            <h3>{{ t(service ? 'inquiryServicePlace' : 'rfqDeliveryReview') }}</h3>
            <p>
              {{
                [form.terms, form.destination.trim(), form.date && deliveryLabel]
                  .filter(Boolean)
                  .join(' · ')
              }}
            </p>
          </div>
          <CopyBrief :text="brief" />
          <small>{{ t('rfqDraftHint') }}</small>
        </div>
      </aside>
    </div>
  </div>
</template>
<style scoped>
.delivery-calendar :deep([data-slot='headCell']) {
  color: #155564;
}
.delivery-calendar :deep([data-today]:not([data-selected])) {
  color: #005d62;
  background: #e0f3f2;
  font-weight: 700;
}
.delivery-calendar :deep([data-selected]) {
  color: white;
  background: #075965;
}
.delivery-calendar :deep([data-slot='cellTrigger']:focus-visible) {
  outline: 2px solid #00666c;
  outline-offset: 1px;
}
.date-choice,
.file-choice {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  width: 100%;
  min-height: 46px;
  border: 1px solid #cbd8df;
  border-radius: 4px;
  padding: 10px 12px;
  cursor: pointer;
  font-size: 16px;
}
.date-choice {
  justify-content: space-between;
}
.file-choice {
  flex-wrap: wrap;
  font-size: 15px;
}
.file-choice span:first-of-type,
.clear-date {
  color: var(--ocean);
  font-weight: 600;
}
.clear-date {
  width: 100%;
  padding: 10px;
  cursor: pointer;
}
.file-choice:focus-within,
.date-choice:focus-visible {
  outline: 2px solid var(--ocean);
  outline-offset: 2px;
}
.file-choice input {
  position: absolute;
  inset: 0;
  opacity: 0;
  height: 100%;
  cursor: pointer;
}

#receipt,
.file-item {
  overflow-wrap: anywhere;
}
#receipt {
  scroll-margin-top: 100px;
}
.receipt-links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 18px;
}
summary {
  cursor: pointer;
  padding: 12px 0;
  font-weight: 550;
}
.field small {
  display: block;
  margin-top: 6px;
  line-height: 1.5;
}
@media (max-width: 760px) {
  .page-intro {
    padding: 18px 0;
    margin: 0;
  }
  #rfq-form .context {
    margin-bottom: 14px;
  }
  .field input,
  .field select,
  .field textarea {
    font-size: 16px;
    min-width: 0;
  }
  .field label,
  .form-actions .button {
    font-size: 15px;
  }
  .field textarea {
    min-height: 140px;
  }
  .form-actions .button {
    min-height: 48px;
  }
  .receipt-links > * {
    width: 100%;
  }
}

#rfq-model {
  text-overflow: ellipsis;
}
.context > div {
  min-width: 0;
  overflow-wrap: anywhere;
}

.quote-page {
  padding-bottom: 42px;
}
.quote-page .page-intro {
  padding-bottom: 20px;
}
.quote-page .page-intro h1 {
  font-weight: 660;
}
fieldset {
  min-width: 0;
  max-width: 100%;
}
.contact-panel h2,
.context h2,
.bulk h2,
.summary h2 {
  font-size: 19px;
  line-height: 1.4;
  font-weight: 650;
}
.context h2 {
  margin: 6px 0 0;
}
.context img {
  flex-shrink: 0;
}
.context img.photo-ref {
  object-fit: contain;
  background: #edf3f4;
}
.context .photo-caption {
  font-size: 14px;
  font-weight: 600;
  color: #116369;
  margin: 6px 0 0;
}
.change,
.file-item button,
.list-top a,
.quote-source a,
.notice a {
  font-size: 14px;
  color: #00696d;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.change,
.file-item button {
  min-height: 36px;
}
.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 7px;
}
.quote-source {
  margin: 0 0 18px;
}
.quote-source a {
  display: block;
}
.field label,
.questions legend {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 7px;
}
.field small,
.notice,
.summary small,
.summary p {
  font-size: 14px;
  line-height: 1.6;
}
.notice {
  margin-bottom: 12px;
  color: #466277;
}
.field select,
.field input:not([type='checkbox']),
.field textarea {
  font-size: 16px;
  border-color: #b9cbd5;
}
.field [aria-invalid='true'] {
  border-color: var(--danger) !important;
}
.questions > div {
  display: flex;
  flex-wrap: wrap;
  gap: 7px 10px;
}
.questions label {
  display: inline-flex;
  gap: 7px;
  align-items: center;
  border: 1px solid #c4d4dc;
  cursor: pointer;
  background: white;
  font-weight: 500;
  border-radius: 5px;
  min-height: 40px;
  padding: 7px 11px;
  margin: 0;
}
.questions label:has(:checked) {
  color: #00595e;
  background: #e8f5f4;
  border-color: #5fa3a7;
}
.questions input {
  min-height: 16px;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: #00666c;
  flex-shrink: 0;
}
.extras {
  border-top: 1px solid #d6e3e7;
  margin-top: 16px;
  color: #103b50;
}
.extras summary {
  font-size: 15px;
  color: #00636a;
}
.extras .form-grid {
  margin-top: 10px;
}
#receipt {
  max-width: 790px;
  background: white;
  padding: 36px;
}
#receipt h2 {
  white-space: pre-line;
}
#receipt > .iconify {
  font-size: 34px;
  color: #00686b;
}
.list-top,
.quote-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
.bulk .list-top h2 {
  margin: 0;
  border: 0;
  padding: 0;
}
.quote-line {
  border-top: 1px solid #d6e3e7;
  padding: 12px 0;
  font-weight: 600;
}
.quote-line img {
  width: 95px;
  height: 72px;
  object-fit: cover;
  border-radius: 4px;
}
.quote-line .field {
  margin-left: auto;
  max-width: 102px;
  flex-shrink: 0;
}
.quote-line .field label {
  font-size: 12px;
}
.summary {
  padding: 22px;
  background: #e8f0f2;
  border-radius: 6px;
}
.summary h2 {
  margin: 0 0 9px;
}
.summary p,
.summary small {
  display: block;
  color: #465f70;
}
.summary small {
  padding-top: 12px;
  border-top: 1px solid #c9d8df;
}
.form-aside {
  order: 1;
  position: sticky;
  top: 20px;
}
.error {
  font-size: 14px;
  font-weight: 500;
}
@media (max-width: 960px) {
  .form-aside {
    position: static;
  }
  .form-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 760px) {
  .context h2 {
    font-size: 16px;
  }
  .context img {
    width: 82px;
    height: 75px;
  }
  .questions label {
    font-size: 13px;
    min-height: 44px;
  }
  .questions > div {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .quote-line {
    gap: 10px;
    display: grid;
    grid-template-columns: 1fr 76px;
    font-size: 14px;
  }
  .quote-line img {
    display: none;
  }
  .quote-line .error {
    grid-column: 1/-1;
  }
  .summary {
    padding: 16px;
  }
  #receipt {
    padding: 20px;
  }
}
.quote-heading {
  display: flex;
  align-items: center;
  gap: 8px 15px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.quote-heading h1 {
  margin: 0;
}
.preview-tag {
  font-size: 12px;
  line-height: 1.5;
  letter-spacing: 0.01em;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 4px;
  color: #095c62;
  background: #dfedee;
}
.summary {
  overflow-wrap: anywhere;
}
.summary h3 {
  font-size: 12px;
  font-weight: 630;
  color: #326070;
  letter-spacing: 0.03em;
  margin: 0 0 6px;
}
.summary .review-item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  justify-content: space-between;
  font-size: 15px;
}
.summary .review-item span {
  flex: none;
  font-variant-numeric: tabular-nums;
  font-weight: 640;
}
.review-line,
.review-selection {
  padding-block: 13px;
  border-bottom: 1px solid #c9d8df;
}
.review-line p,
.review-selection p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
}
.review-selection p {
  margin-top: 6px;
}
.revision-note {
  margin: 12px 0 4px;
  padding: 10px 14px;
  color: #704119;
  background: #fff6eb;
  border-left: 3px solid #b04c14;
  font-size: 14px;
  line-height: 1.55;
}
.message-warning {
  color: #914019;
}
.char-count {
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: #425b6b;
}
.questions legend .muted {
  font-size: 13px;
  font-weight: 500;
}
.questions label {
  line-height: 1.45;
}
.field .file-error .link-button {
  padding-left: 0;
  min-height: 44px;
  font-size: 14px;
}
.field textarea {
  line-height: 1.6;
}
@supports (field-sizing: content) {
  .field #rfq-message {
    field-sizing: content;
    min-height: 122px;
    max-height: 315px;
  }
}
@media (min-width: 961px) {
  .form-aside .summary {
    max-height: calc(100dvh - 40px);
    overflow: auto;
    scrollbar-width: thin;
  }
}
@media (max-width: 760px) {
  .questions label {
    padding: 7px 9px;
  }
  .contact-panel .form-grid {
    gap: 17px;
  }
  .summary .review-line,
  .summary .review-selection {
    display: none;
  }
}
</style>
