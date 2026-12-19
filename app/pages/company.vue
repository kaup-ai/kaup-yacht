<script setup lang="ts">
import type { AccountProfile, Certification } from '#shared/types/catalog'
import { validateProfile } from '#shared/utils/accounts'
import { effectiveVerificationStatus } from '#shared/utils/workspace'
import {
  BUSINESS_TYPE_VALUES,
  CERTIFICATION_TYPES,
  COUNTRY_VALUES,
  countryKey,
} from '~/utils/accountOptions'
import { categories } from '#shared/data/taxonomy'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const route = useRoute()
const {
  session,
  supplierProfile,
  ready,
  error: sessionError,
  saveProfile,
  simulateApproval,
} = useDemoSession()

useYachtSeo({
  title: computed(() => t('companyProfile') + ' | KAUP YACHT'),
  description: computed(() => t('loginDemo')),
  path: '/company',
  index: false,
})

const editing = ref(false)
const notice = ref('')
const storageError = ref('')
const errors = ref<Record<string, string>>({})
const certs = ref<Certification[]>([])
const photos = ref<string[]>([])
const form = reactive({
  company: '',
  company_en: '',
  country: '',
  contact: '',
  email: '',
  city: '',
  phone: '',
  website: '',
  business_type: 'manufacturer',
  position: '',
  founded: '',
  employees: '',
  introZh: '',
  introEn: '',
  main_categories: [] as string[],
})

const isSupplier = computed(() => session.value?.role === 'supplier')
const isBuyer = computed(() => session.value?.role === 'buyer')
const profile = computed<AccountProfile>(() => supplierProfile.value || {})
const status = computed(() => effectiveVerificationStatus(profile.value))
const countryOptions = computed(() =>
  Array.from(new Set([...COUNTRY_VALUES, form.country].filter(Boolean))),
)
const returnTo = computed(() => route.fullPath)
const supplierLoginLink = computed(() => ({
  path: localePath('/auth/supplier'),
  query: { return: returnTo.value },
}))

function startEdit() {
  const current = profile.value
  Object.assign(form, {
    company: current.company || '',
    company_en: current.company_en || '',
    country: current.country || '',
    contact: current.contact || '',
    email: current.email || '',
    city: current.city || '',
    phone: current.phone || '',
    website: current.website || '',
    business_type: current.business_type || 'manufacturer',
    position: current.position || '',
    founded: current.founded || '',
    employees: current.employees || '',
    introZh: current.intro?.zh || '',
    introEn: current.intro?.en || '',
    main_categories: [...(current.main_categories || [])],
  })
  certs.value = (current.certifications || []).map((cert) => ({ ...cert }))
  photos.value = [...(current.photos || [])]
  errors.value = {}
  notice.value = ''
  storageError.value = ''
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  errors.value = {}
}

function addCert(cert?: Partial<Certification>) {
  certs.value = [
    ...certs.value,
    { type: cert?.type || 'CCS', number: cert?.number || '', image: cert?.image || '' },
  ]
}

function removeCert(index: number) {
  certs.value = certs.value.filter((_, position) => position !== index)
}

function onCertFile(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const next = [...certs.value]
  const current = next[index]
  if (!current) return
  next[index] = { ...current, image: file.name }
  certs.value = next
}

function onPhotosChange(event: Event) {
  const input = event.target as HTMLInputElement
  photos.value = Array.from(input.files || []).map((file) => file.name)
}

function setErrors(next: Record<string, string>) {
  errors.value = next
  if (import.meta.client) {
    nextTick(() => {
      const target = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      target?.scrollIntoView({ block: 'center' })
      target?.focus()
    })
  }
}

function fieldError(key: string) {
  return errors.value[key] ? t(errors.value[key] || '') : ''
}

function save() {
  notice.value = ''
  storageError.value = ''
  const candidate: AccountProfile = {
    ...profile.value,
    company: form.company.trim(),
    company_en: form.company_en.trim(),
    country: form.country,
    contact: form.contact.trim(),
    email: form.email.trim().toLowerCase(),
    city: form.city.trim(),
    phone: form.phone.trim(),
    website: form.website.trim(),
    business_type: form.business_type,
    position: form.position.trim(),
    founded: form.founded.trim(),
    employees: form.employees.trim(),
    intro: { zh: form.introZh.trim(), en: form.introEn.trim() },
    main_categories: [...form.main_categories],
    certifications: certs.value.map((cert) => ({
      type: cert.type,
      number: cert.number.trim(),
      image: cert.image || '',
    })),
    photos: [...photos.value],
  }
  const nextErrors = validateProfile(candidate)
  if (!candidate.main_categories?.length) nextErrors.main_categories = 'required'
  candidate.certifications?.forEach((cert, index) => {
    if (!cert.number.trim()) nextErrors['cert_number_' + index] = 'required'
  })
  if (Object.keys(nextErrors).length) {
    setErrors(nextErrors)
    notice.value = t('validation')
    return
  }
  if (saveProfile(candidate)) {
    errors.value = {}
    editing.value = false
    notice.value = t('savedCompany')
  } else {
    storageError.value = t('storageError')
  }
}

function simulateVerify() {
  notice.value = ''
  storageError.value = ''
  if (simulateApproval()) {
    notice.value = t('savedCompany')
  } else {
    storageError.value = t('storageError')
  }
}

function businessLabel(value?: string) {
  if (!value) return t('notProvided')
  return BUSINESS_TYPE_VALUES.includes(value as (typeof BUSINESS_TYPE_VALUES)[number])
    ? t(value)
    : value
}
</script>

<template>
  <div class="container company-container">
    <div class="page-intro">
      <div class="eyebrow">{{ t('identitySupplier') }}</div>
      <h1>{{ t('companyProfile') }}</h1>
      <p>{{ t('loginDemo') }}</p>
    </div>

    <div v-if="!ready" class="ia-aside-card">
      <p class="muted">{{ t('redirecting') }}</p>
    </div>

    <template v-else-if="!session">
      <div class="empty">
        <h2>{{ t('profileEmpty') }}</h2>
        <p>{{ t('loginDemo') }}</p>
        <NuxtLink class="button" :to="supplierLoginLink">{{ t('supplierLogin') }}</NuxtLink>
      </div>
    </template>

    <template v-else-if="isBuyer">
      <div class="empty">
        <h2>{{ t('sellerOnlyTitle') }}</h2>
        <p>{{ t('sellerOnlyHint') }}</p>
        <NuxtLink class="button" :to="supplierLoginLink">{{ t('switchSupplier') }}</NuxtLink>
      </div>
    </template>

    <template v-else-if="isSupplier && !profile.company">
      <div class="empty">
        <h2>{{ t('profileEmpty') }}</h2>
        <p>{{ sessionError ? t('storageError') : t('publishDesc') }}</p>
        <NuxtLink class="button" :to="localePath('/publish')">{{ t('publish') }}</NuxtLink>
      </div>
    </template>

    <template v-else-if="isSupplier">
      <div v-if="notice" class="ia-callout" role="status" style="margin-bottom: 18px">
        {{ notice }}
      </div>
      <div
        v-if="storageError || sessionError"
        class="ia-callout warning"
        role="alert"
        style="margin-bottom: 18px"
      >
        {{ storageError || t('storageError') }}
      </div>

      <div class="company-heading panel">
        <div class="company-avatar">{{ profile.company?.charAt(0) || 'S' }}</div>
        <div>
          <h2>{{ profile.company }}</h2>
          <p>{{ profile.company_en || '' }}</p>
          <span class="badge">
            {{
              t(
                status === 'verified'
                  ? 'verifiedStatus'
                  : status === 'rejected'
                    ? 'rejectedStatus'
                    : 'pendingStatus',
              )
            }}
          </span>
        </div>
        <div class="company-actions">
          <button v-if="!editing" type="button" class="button" @click="startEdit">
            {{ t('edit') }}
          </button>
          <button
            v-if="!editing && status !== 'verified'"
            type="button"
            class="button secondary"
            @click="simulateVerify"
          >
            {{ t('simulateVerify') }}
          </button>
        </div>
      </div>

      <form v-if="editing" novalidate class="company-form" @submit.prevent="save">
        <section class="panel supplier-information">
          <h2>{{ t('supplierInformation') }}</h2>
          <p class="muted">{{ t('supplierFormHint') }}</p>
          <div class="form-grid">
            <div class="field">
              <label for="company-name">{{ t('companyName') }} <b>*</b></label>
              <input
                id="company-name"
                v-model="form.company"
                type="text"
                :aria-invalid="Boolean(errors.company) || undefined"
              />
              <small class="error">{{ fieldError('company') }}</small>
            </div>
            <div class="field">
              <label for="company-en">{{ t('companyEn') }}</label>
              <input id="company-en" v-model="form.company_en" type="text" />
            </div>
            <div class="field">
              <label for="company-country">{{ t('countryRegion') }} <b>*</b></label>
              <select
                id="company-country"
                v-model="form.country"
                :aria-invalid="Boolean(errors.country) || undefined"
              >
                <option value="">{{ t('select') }}</option>
                <option v-for="country in countryOptions" :key="country" :value="country">
                  {{ t(countryKey(country)) }}
                </option>
              </select>
              <small class="error">{{ fieldError('country') }}</small>
            </div>
            <div class="field">
              <label for="company-contact">{{ t('contact') }} <b>*</b></label>
              <input
                id="company-contact"
                v-model="form.contact"
                type="text"
                :aria-invalid="Boolean(errors.contact) || undefined"
              />
              <small class="error">{{ fieldError('contact') }}</small>
            </div>
            <div class="field">
              <label for="company-email">{{ t('email') }} <b>*</b></label>
              <input
                id="company-email"
                v-model="form.email"
                type="email"
                :aria-invalid="Boolean(errors.email) || undefined"
              />
              <small class="error">{{ fieldError('email') }}</small>
            </div>
            <div class="field">
              <label for="company-city">{{ t('city') }}</label>
              <input id="company-city" v-model="form.city" type="text" />
            </div>
            <div class="field">
              <label for="company-phone">{{ t('phone') }}</label>
              <input id="company-phone" v-model="form.phone" type="tel" />
            </div>
            <div class="field">
              <label for="company-website">{{ t('website') }}</label>
              <input
                id="company-website"
                v-model="form.website"
                type="url"
                :aria-invalid="Boolean(errors.website) || undefined"
              />
              <small class="error">{{ fieldError('website') }}</small>
            </div>
            <div class="field full">
              <label for="company-intro-zh">{{ t('introZh') }}</label>
              <textarea id="company-intro-zh" v-model="form.introZh" />
            </div>
            <div class="field full">
              <label for="company-intro-en">{{ t('introEn') }}</label>
              <textarea id="company-intro-en" v-model="form.introEn" />
            </div>
          </div>
        </section>

        <section class="panel">
          <h2>{{ t('basic') }}</h2>
          <div class="form-grid">
            <div class="field">
              <label for="company-business-type">{{ t('businessType') }}</label>
              <select id="company-business-type" v-model="form.business_type">
                <option v-for="type in BUSINESS_TYPE_VALUES" :key="type" :value="type">
                  {{ t(type) }}
                </option>
              </select>
            </div>
            <div class="field">
              <label for="company-position">{{ t('position') }}</label>
              <input id="company-position" v-model="form.position" type="text" />
            </div>
            <div class="field">
              <label for="company-founded">{{ t('founded') }}</label>
              <input id="company-founded" v-model="form.founded" type="text" />
            </div>
            <div class="field">
              <label for="company-employees">{{ t('employees') }}</label>
              <input id="company-employees" v-model="form.employees" type="text" />
            </div>
            <div class="field full">
              <fieldset class="category-checks">
                <legend>{{ t('mainCategories') }} <b>*</b></legend>
                <label v-for="category in categories" :key="category.id">
                  <input
                    v-model="form.main_categories"
                    type="checkbox"
                    :value="category.id"
                    :aria-invalid="Boolean(errors.main_categories) || undefined"
                  />
                  {{ tr(category.name) }}
                </label>
              </fieldset>
              <small class="error">{{ fieldError('main_categories') }}</small>
            </div>
          </div>
        </section>

        <section class="panel">
          <h2>{{ t('certs') }}</h2>
          <div v-for="(cert, index) in certs" :key="index" class="dynamic-row company-cert">
            <div class="field">
              <label :for="'cert-type-' + index">{{ t('certType') }}</label>
              <select :id="'cert-type-' + index" v-model="cert.type">
                <option v-for="type in CERTIFICATION_TYPES" :key="type" :value="type">
                  {{ type }}
                </option>
              </select>
            </div>
            <div class="field">
              <label :for="'cert-number-' + index">{{ t('certNumber') }} <b>*</b></label>
              <input
                :id="'cert-number-' + index"
                v-model="cert.number"
                type="text"
                :aria-invalid="Boolean(errors['cert_number_' + index]) || undefined"
              />
              <small class="error">{{ fieldError('cert_number_' + index) }}</small>
            </div>
            <div class="field">
              <label :for="'cert-file-' + index">{{ t('certImage') }}</label>
              <input
                :id="'cert-file-' + index"
                type="file"
                accept="image/*"
                @change="onCertFile(index, $event)"
              />
              <small v-if="cert.image" class="muted">{{ cert.image }}</small>
            </div>
            <button
              type="button"
              class="remove"
              :aria-label="t('remove')"
              @click="removeCert(index)"
            >
              ×
            </button>
          </div>
          <button type="button" class="button secondary" @click="addCert()">
            {{ t('addCert') }}
          </button>
        </section>

        <section class="panel">
          <h2>{{ t('companyPhotos') }}</h2>
          <div class="field">
            <label for="company-photos">{{ t('companyPhotos') }}</label>
            <input
              id="company-photos"
              type="file"
              multiple
              accept="image/*"
              @change="onPhotosChange"
            />
          </div>
          <p class="muted">{{ t('profilePreviewHint') }}</p>
          <div v-if="photos.length" class="previews">
            <div v-for="photo in photos" :key="photo" class="file-item">{{ photo }}</div>
          </div>
        </section>

        <p v-if="notice" class="error" role="alert">{{ notice }}</p>
        <div class="form-actions">
          <button class="button" type="submit">{{ t('saveCompany') }}</button>
          <button class="button secondary" type="button" @click="cancelEdit">
            {{ t('cancel') }}
          </button>
        </div>
      </form>

      <template v-else>
        <section class="panel">
          <h2>{{ t('basic') }}</h2>
          <table class="param-table">
            <tbody>
              <tr>
                <th>{{ t('countryRegion') }}</th>
                <td>{{ profile.country || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('city') }}</th>
                <td>{{ profile.city || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('website') }}</th>
                <td>{{ profile.website || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('businessType') }}</th>
                <td>{{ businessLabel(profile.business_type) }}</td>
              </tr>
              <tr>
                <th>{{ t('founded') }}</th>
                <td>{{ profile.founded || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('employees') }}</th>
                <td>{{ profile.employees || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('contact') }}</th>
                <td>{{ profile.contact || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('position') }}</th>
                <td>{{ profile.position || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('email') }}</th>
                <td>{{ profile.email || '—' }}</td>
              </tr>
              <tr>
                <th>{{ t('phone') }}</th>
                <td>{{ profile.phone || '—' }}</td>
              </tr>
            </tbody>
          </table>

          <h3>{{ t('mainCategories') }}</h3>
          <div class="cert-row">
            <span v-for="id in profile.main_categories || []" :key="id" class="badge">
              {{ tr(categories.find((category) => category.id === id)?.name) }}
            </span>
            <span v-if="!profile.main_categories?.length">{{ t('noData') }}</span>
          </div>

          <h3>{{ t('introZh') }}</h3>
          <p>{{ profile.intro?.zh || '—' }}</p>
          <h3>{{ t('introEn') }}</h3>
          <p>{{ profile.intro?.en || '—' }}</p>
        </section>

        <section class="panel">
          <h2>{{ t('certs') }}</h2>
          <div class="cert-row">
            <div
              v-for="(cert, index) in profile.certifications || []"
              :key="index"
              class="cert-button"
            >
              <strong>{{ cert.type }}</strong>
              <small>{{ cert.number }}</small>
              <small v-if="cert.image">{{ cert.image }} · {{ t('filePlaceholder') }}</small>
            </div>
            <span v-if="!profile.certifications?.length">{{ t('noData') }}</span>
          </div>
        </section>

        <section class="panel">
          <h2>{{ t('companyPhotos') }}</h2>
          <p class="muted">{{ t('profilePreviewHint') }}</p>
          <div v-if="profile.photos?.length" class="previews">
            <div v-for="photo in profile.photos" :key="photo" class="file-item">{{ photo }}</div>
          </div>
          <p v-else class="muted">{{ t('noData') }}</p>
        </section>

        <div class="form-actions">
          <NuxtLink class="text-link" :to="localePath('/supplier')">
            {{ t('myProducts') }} →
          </NuxtLink>
          <NuxtLink class="text-link" :to="localePath('/inbox')"> {{ t('inbox') }} → </NuxtLink>
          <NuxtLink class="text-link" :to="localePath('/publish')"> {{ t('publish') }} → </NuxtLink>
        </div>
      </template>
    </template>
  </div>
</template>
