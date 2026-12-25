<script setup lang="ts">
import { allowIndexing } from '#shared/utils/seo'
const props = defineProps<{ url: string; title: string; compact?: boolean }>()
const { t } = useI18n()
const config = useRuntimeConfig()
const canShare = ref(false)
const status = ref('')
const manual = ref<HTMLInputElement>()
const fallback = ref(false)
const approved = computed(
  () =>
    allowIndexing(config.public) &&
    props.url.startsWith(String(config.public.siteUrl).replace(/\/$/, '') + '/'),
)
onMounted(() => {
  canShare.value = !!navigator.share
})
watch(
  () => props.url,
  () => {
    status.value = ''
    fallback.value = false
  },
)
const social = computed(() => {
  if (!approved.value) return []
  const u = encodeURIComponent(props.url),
    d = encodeURIComponent(props.title)
  return [
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u],
    ['X', 'https://twitter.com/intent/tweet?text=' + d + '&url=' + u],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
    ['WhatsApp', 'https://wa.me/?text=' + d + '%20' + u],
  ] as const
})
async function copy() {
  try {
    await navigator.clipboard.writeText(props.url)
    status.value = t('guideLinkDone')
    fallback.value = false
  } catch {
    fallback.value = true
    status.value = t('guideFail')
    await nextTick()
    manual.value?.select()
  }
}
async function share() {
  try {
    await navigator.share({ title: props.title, url: props.url })
  } catch (err) {
    if ((err as Error)?.name !== 'AbortError') await copy()
  }
}
function print() {
  window.print()
}
</script>
<template>
  <div class="share-actions no-print">
    <div class="tools">
      <button type="button" @click="copy">
        <UIcon name="i-lucide-link" aria-hidden="true" />{{ t('shareLink') }}
      </button>
      <button v-if="!compact" type="button" @click="print">
        <UIcon name="i-lucide-printer" aria-hidden="true" />{{ t('printPage') }}
      </button>
      <button v-if="canShare && approved" type="button" @click="share">
        <UIcon name="i-lucide-share-2" aria-hidden="true" />{{ t('shareNative') }}
      </button>
      <details v-if="social.length" class="networks">
        <summary>{{ t('shareHere') }}</summary>
        <div>
          <a
            v-for="[name, href] in social"
            :key="name"
            :href="href"
            target="_blank"
            rel="noopener noreferrer nofollow"
            >{{ name }} ↗</a
          >
        </div>
      </details>
    </div>
    <span v-if="status" role="status">{{ status }}</span>
    <input
      v-if="fallback"
      ref="manual"
      type="text"
      readonly
      :aria-label="t('shareLink')"
      :value="url"
      @focus="manual?.select()"
    />
  </div>
</template>
<style scoped>
.share-actions {
  font-size: 14px;
  color: var(--ocean);
  max-width: 100%;
}
.tools,
.networks > div {
  display: flex;
  align-items: center;
  gap: 0 19px;
  flex-wrap: wrap;
}
button,
summary,
.networks a {
  color: inherit;
  min-height: 44px;
  font-size: 14px;
  font-weight: 590;
  padding: 10px 0;
  line-height: 1.45;
}
button,
.networks a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
button:hover,
.networks a:hover {
  text-decoration: underline;
}
.iconify {
  font-size: 17px;
}
input {
  display: block;
  width: 100%;
  max-width: 480px;
  color: var(--ink);
  background: white;
  border: 1px solid var(--line);
  padding: 10px;
  margin: 6px 0;
}
footer .share-actions {
  color: #d1e5ee;
}
</style>
