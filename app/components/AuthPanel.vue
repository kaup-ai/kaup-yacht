<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { safeReturn } from '#shared/utils/accounts'
import { BUSINESS_TYPE_VALUES, COUNTRY_VALUES, countryKey } from '~/utils/accountOptions'

const props = defineProps<{ role: 'buyer' | 'supplier' }>()
const { t } = useI18n()
const { tr } = useLocalized()
const route = useRoute()
const localePath = useLocalePath()
const { login, register } = useDemoSession()

const tab = ref<'login' | 'register'>(route.query.tab === 'register' ? 'register' : 'login')
const busy = ref(false)
const authError = ref('')
const placeholderNote = ref('')
const errors = ref<Record<string, string>>({})

const form = reactive({
  email: '',
  password: '',
  remember: false,
  name: '',
  company: '',
  company_en: '',
  country: '',
  city: '',
  website: '',
  business_type: 'manufacturer',
  contact: '',
  position: '',
  phone: '',
  main_categories: [] as string[],
  license: '',
  terms: false,
  supplier_terms: false,
  confirm_password: '',
})

const returnTo = computed(() => {
  const raw = route.query.return
  return typeof raw === 'string' ? safeReturn(raw, '/') : ''
})
const countryOptions = computed(() =>
  Array.from(new Set([...COUNTRY_VALUES, form.country].filter(Boolean))),
)
const identityEyebrow = computed(() =>
  t(props.role === 'supplier' ? 'identitySupplier' : 'identityBuyer'),
)

function localizedTarget(fallback: string) {
  const target = returnTo.value || fallback
  return target.startsWith('/zh') ? target : localePath(target)
}

function setTab(next: 'login' | 'register') {
  if (busy.value) return
  tab.value = next
  form.password = ''
  form.confirm_password = ''
  errors.value = {}
  authError.value = ''
  placeholderNote.value = ''
  const query = { ...route.query, tab: next }
  navigateTo({ path: route.path, query }, { replace: true })
}

function fillDemo() {
  form.email = props.role + '@kaupyacht.demo'
  form.password = 'Demo123!'
  authError.value = ''
}

function onLicenseChange(event: Event) {
  const input = event.target as HTMLInputElement
  form.license = input.files?.[0]?.name || ''
}

async function focusFirstInvalid() {
  await nextTick()
  if (!import.meta.client) return
  const target = document.querySelector<HTMLElement>('[aria-invalid="true"]')
  target?.scrollIntoView({ block: 'center' })
  target?.focus()
}

function setFieldErrors(next: Record<string, string>) {
  errors.value = next
  focusFirstInvalid()
}

async function submit() {
  if (busy.value) return
  authError.value = ''
  placeholderNote.value = ''

  if (tab.value === 'login') {
    const next: Record<string, string> = {}
    if (!form.email.trim()) next.email = 'required'
    if (!form.password) next.password = 'required'
    if (Object.keys(next).length) return setFieldErrors(next)

    busy.value = true
    const result = await login(props.role, form.email, form.password)
    busy.value = false
    if (!result.ok) {
      authError.value = result.error === 'storage' ? t('storageError') : t('loginError')
      return
    }
    const fallback = props.role === 'supplier' ? '/supplier' : '/'
    await navigateTo(localizedTarget(fallback))
    return
  }

  busy.value = true
  const result = await register(props.role, {
    ...form,
    main_categories: [...form.main_categories],
    terms: form.terms,
    supplier_terms: form.supplier_terms,
  })
  busy.value = false
  if (!result.ok) {
    if (result.error === 'validation') {
      setFieldErrors(result.fields || {})
      authError.value = t('validation')
    } else if (result.error === 'duplicate') {
      authError.value = t('duplicateEmail')
    } else if (result.error === 'storage') {
      authError.value = t('storageError')
    } else {
      authError.value = t('validation')
    }
    return
  }
  const fallback = props.role === 'supplier' ? '/supplier' : '/'
  await navigateTo(localizedTarget(fallback))
}
</script>

<template>
  <div class="container auth-container">
    <div class="page-intro">
      <div class="eyebrow">{{ identityEyebrow }}</div>
      <h1>{{ t(tab === 'register' ? 'register' : 'login') }}</h1>
      <p>{{ t('loginDemo') }}</p>
      <nav class="auth-identities" :aria-label="t('accountMenu')">
        <NuxtLink
          :class="{ active: role === 'buyer' }"
          :aria-current="role === 'buyer' ? 'page' : undefined"
          :to="{
            path: localePath('/auth/buyer'),
            query: { ...(route.query.return ? { return: route.query.return } : {}), tab },
          }"
        >
          {{ t('buyerEntry') }}
        </NuxtLink>
        <NuxtLink
          :class="{ active: role === 'supplier' }"
          :aria-current="role === 'supplier' ? 'page' : undefined"
          :to="{
            path: localePath('/auth/supplier'),
            query: { ...(route.query.return ? { return: route.query.return } : {}), tab },
          }"
        >
          {{ t('supplierEntry') }}
        </NuxtLink>
      </nav>
    </div>

    <div class="auth-layout">
      <section class="panel auth-panel">
        <div class="auth-tabs" role="tablist" :aria-label="t('login')">
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'login'"
            :tabindex="tab === 'login' ? 0 : -1"
            :class="{ selected: tab === 'login' }"
            @click="setTab('login')"
          >
            {{ t('login') }}
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'register'"
            :tabindex="tab === 'register' ? 0 : -1"
            :class="{ selected: tab === 'register' }"
            @click="setTab('register')"
          >
            {{ t('register') }}
          </button>
        </div>

        <p v-if="returnTo" class="auth-return">{{ t('authReturnHint') }}</p>

        <form novalidate @submit.prevent="submit">
          <p class="form-required">{{ t('requiredHint') }}</p>
          <div class="form-grid">
            <template v-if="tab === 'login'">
              <div class="field">
                <label for="auth-email">{{ t('email') }} <b>*</b></label>
                <input
                  id="auth-email"
                  v-model="form.email"
                  name="email"
                  type="text"
                  autocomplete="username"
                  :aria-invalid="Boolean(errors.email) || undefined"
                />
                <small class="error">{{ errors.email ? t(errors.email) : '' }}</small>
              </div>
              <div class="field">
                <label for="auth-password">{{ t('password') }} <b>*</b></label>
                <input
                  id="auth-password"
                  v-model="form.password"
                  name="password"
                  type="password"
                  autocomplete="current-password"
                  :aria-invalid="Boolean(errors.password) || undefined"
                />
                <small class="error">{{ errors.password ? t(errors.password) : '' }}</small>
              </div>
              <label v-if="role === 'buyer'" class="field full check-label">
                <input v-model="form.remember" type="checkbox" name="remember" />
                {{ t('remember') }}
              </label>
            </template>

            <template v-else-if="role === 'buyer'">
              <div class="field">
                <label for="reg-name">{{ t('name') }} <b>*</b></label>
                <input
                  id="reg-name"
                  v-model="form.name"
                  name="name"
                  type="text"
                  autocomplete="name"
                  :aria-invalid="Boolean(errors.name) || undefined"
                />
                <small class="error">{{ errors.name ? t(errors.name) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-company">{{ t('company') }} <b>*</b></label>
                <input
                  id="reg-company"
                  v-model="form.company"
                  name="company"
                  type="text"
                  autocomplete="organization"
                  :aria-invalid="Boolean(errors.company) || undefined"
                />
                <small class="error">{{ errors.company ? t(errors.company) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-email">{{ t('email') }} <b>*</b></label>
                <input
                  id="reg-email"
                  v-model="form.email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  :aria-invalid="Boolean(errors.email) || undefined"
                />
                <small class="error">{{ errors.email ? t(errors.email) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-country">{{ t('countryRegion') }} <b>*</b></label>
                <select
                  id="reg-country"
                  v-model="form.country"
                  name="country"
                  :aria-invalid="Boolean(errors.country) || undefined"
                >
                  <option value="">{{ t('select') }}</option>
                  <option v-for="country in countryOptions" :key="country" :value="country">
                    {{ t(countryKey(country)) }}
                  </option>
                </select>
                <small class="error">{{ errors.country ? t(errors.country) : '' }}</small>
              </div>
            </template>

            <template v-else>
              <div class="field">
                <label for="reg-company">{{ t('companyName') }} <b>*</b></label>
                <input
                  id="reg-company"
                  v-model="form.company"
                  name="company"
                  type="text"
                  autocomplete="organization"
                  :aria-invalid="Boolean(errors.company) || undefined"
                />
                <small class="error">{{ errors.company ? t(errors.company) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-company-en">{{ t('companyEn') }} <b>*</b></label>
                <input
                  id="reg-company-en"
                  v-model="form.company_en"
                  name="company_en"
                  type="text"
                  :aria-invalid="Boolean(errors.company_en) || undefined"
                />
                <small class="error">{{ errors.company_en ? t(errors.company_en) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-country">{{ t('countryRegion') }} <b>*</b></label>
                <select
                  id="reg-country"
                  v-model="form.country"
                  name="country"
                  :aria-invalid="Boolean(errors.country) || undefined"
                >
                  <option value="">{{ t('select') }}</option>
                  <option v-for="country in countryOptions" :key="country" :value="country">
                    {{ t(countryKey(country)) }}
                  </option>
                </select>
                <small class="error">{{ errors.country ? t(errors.country) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-city">{{ t('city') }} <b>*</b></label>
                <input
                  id="reg-city"
                  v-model="form.city"
                  name="city"
                  type="text"
                  :aria-invalid="Boolean(errors.city) || undefined"
                />
                <small class="error">{{ errors.city ? t(errors.city) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-website">{{ t('website') }}</label>
                <input
                  id="reg-website"
                  v-model="form.website"
                  name="website"
                  type="url"
                  :aria-invalid="Boolean(errors.website) || undefined"
                />
                <small class="error">{{ errors.website ? t(errors.website) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-business-type">{{ t('businessType') }}</label>
                <select id="reg-business-type" v-model="form.business_type" name="business_type">
                  <option v-for="type in BUSINESS_TYPE_VALUES" :key="type" :value="type">
                    {{ t(type) }}
                  </option>
                </select>
              </div>
              <div class="field">
                <label for="reg-contact">{{ t('contact') }} <b>*</b></label>
                <input
                  id="reg-contact"
                  v-model="form.contact"
                  name="contact"
                  type="text"
                  autocomplete="name"
                  :aria-invalid="Boolean(errors.contact) || undefined"
                />
                <small class="error">{{ errors.contact ? t(errors.contact) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-position">{{ t('position') }} <b>*</b></label>
                <input
                  id="reg-position"
                  v-model="form.position"
                  name="position"
                  type="text"
                  :aria-invalid="Boolean(errors.position) || undefined"
                />
                <small class="error">{{ errors.position ? t(errors.position) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-phone">{{ t('phone') }} <b>*</b></label>
                <input
                  id="reg-phone"
                  v-model="form.phone"
                  name="phone"
                  type="tel"
                  :aria-invalid="Boolean(errors.phone) || undefined"
                />
                <small class="error">{{ errors.phone ? t(errors.phone) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-email">{{ t('email') }} <b>*</b></label>
                <input
                  id="reg-email"
                  v-model="form.email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  :aria-invalid="Boolean(errors.email) || undefined"
                />
                <small class="error">{{ errors.email ? t(errors.email) : '' }}</small>
              </div>
              <div class="field full">
                <fieldset class="category-checks">
                  <legend>{{ t('mainCategories') }} <b>*</b></legend>
                  <label v-for="category in categories" :key="category.id">
                    <input
                      v-model="form.main_categories"
                      type="checkbox"
                      name="main_categories"
                      :value="category.id"
                      :aria-invalid="Boolean(errors.main_categories) || undefined"
                    />
                    {{ tr(category.name) }}
                  </label>
                </fieldset>
                <small class="error">
                  {{ errors.main_categories ? t(errors.main_categories) : '' }}
                </small>
              </div>
              <div class="field full">
                <label for="reg-license">{{ t('license') }}</label>
                <input id="reg-license" type="file" accept="image/*" @change="onLicenseChange" />
                <div v-if="form.license" class="file-item">{{ form.license }}</div>
                <p class="muted">{{ t('profilePreviewHint') }}</p>
              </div>
            </template>

            <template v-if="tab === 'register'">
              <div class="field">
                <label for="reg-password">{{ t('password') }} <b>*</b></label>
                <input
                  id="reg-password"
                  v-model="form.password"
                  name="password"
                  type="password"
                  autocomplete="new-password"
                  :aria-invalid="Boolean(errors.password) || undefined"
                />
                <small class="input-hint">{{ t('passwordHint') }}</small>
                <small class="error">{{ errors.password ? t(errors.password) : '' }}</small>
              </div>
              <div class="field">
                <label for="reg-confirm">{{ t('confirmPassword') }} <b>*</b></label>
                <input
                  id="reg-confirm"
                  v-model="form.confirm_password"
                  name="confirm_password"
                  type="password"
                  autocomplete="new-password"
                  :aria-invalid="Boolean(errors.confirm_password) || undefined"
                />
                <small class="error">
                  {{ errors.confirm_password ? t(errors.confirm_password) : '' }}
                </small>
              </div>
              <div class="field full">
                <label class="check-label">
                  <input
                    v-model="form.terms"
                    type="checkbox"
                    name="terms"
                    :aria-invalid="Boolean(errors.terms) || undefined"
                  />
                  {{ t('termsConsent') }}
                </label>
                <small class="error">{{ errors.terms ? t(errors.terms) : '' }}</small>
                <label v-if="role === 'supplier'" class="check-label">
                  <input
                    v-model="form.supplier_terms"
                    type="checkbox"
                    name="supplier_terms"
                    :aria-invalid="Boolean(errors.supplier_terms) || undefined"
                  />
                  {{ t('supplierConsent') }}
                </label>
                <small v-if="role === 'supplier'" class="error">
                  {{ errors.supplier_terms ? t(errors.supplier_terms) : '' }}
                </small>
                <button
                  type="button"
                  class="text-link"
                  @click="placeholderNote = t('termsDetails')"
                >
                  {{ t('viewTerms') }}
                </button>
              </div>
            </template>
          </div>

          <p v-if="authError" class="error" role="alert">{{ authError }}</p>
          <p v-if="placeholderNote" class="muted" role="status">{{ placeholderNote }}</p>
          <button class="button full-width" type="submit" :disabled="busy">
            {{
              t(tab === 'login' ? 'login' : role === 'supplier' ? 'registrationSubmit' : 'register')
            }}
          </button>
        </form>

        <div v-if="tab === 'login'" class="auth-extras">
          <button type="button" class="text-link" @click="placeholderNote = t('oauthPlaceholder')">
            {{ t('forgot') }}
          </button>
          <button type="button" class="button secondary" @click="fillDemo">
            {{ t('demoFill') }}
          </button>
        </div>
        <p v-if="tab === 'login'" class="muted">{{ role }}@kaupyacht.demo · Demo123!</p>

        <div v-if="role === 'buyer'" class="oauth-buttons">
          <button
            type="button"
            class="button secondary"
            @click="placeholderNote = t('oauthPlaceholder')"
          >
            Google
          </button>
          <button
            type="button"
            class="button secondary"
            @click="placeholderNote = t('oauthPlaceholder')"
          >
            LinkedIn
          </button>
        </div>

        <button
          v-if="tab === 'register'"
          type="button"
          class="text-link demo-register-link"
          @click="setTab('login')"
        >
          {{ t('demoAccessHint') }}
        </button>
      </section>

      <aside class="auth-story">
        <div class="eyebrow">KAUP YACHT · BOATS, PARTS & SUPPORT</div>
        <div class="marine-route" aria-hidden="true"><span /><i /><span /></div>
        <h2>{{ t(role === 'supplier' ? 'authSupplierTitle' : 'authBuyerTitle') }}</h2>
        <p>{{ t(role === 'supplier' ? 'authSupplierCopy' : 'authBuyerCopy') }}</p>
        <ul>
          <li>{{ t(role === 'supplier' ? 'authBenefitCompany' : 'authBenefitSearch') }}</li>
          <li>{{ t(role === 'supplier' ? 'authBenefitPublish' : 'authBenefitInquiry') }}</li>
        </ul>
        <div class="auth-demo-note">{{ t('loginDemo') }}</div>
      </aside>
    </div>
  </div>
</template>
