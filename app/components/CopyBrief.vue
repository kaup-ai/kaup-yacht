<script setup lang="ts">
const props = defineProps<{ text: string; reference?: string }>()
const { t } = useI18n()
const feedback = ref('')
const preview = ref<HTMLDetailsElement>()
const field = ref<HTMLTextAreaElement>()
watch(
  () => props.text,
  () => (feedback.value = ''),
)
async function copy() {
  try {
    await navigator.clipboard.writeText(props.text)
    feedback.value = 'rfqCopied'
  } catch {
    feedback.value = 'rfqFallback'
    if (preview.value) preview.value.open = true
    field.value?.focus()
    field.value?.select()
  }
}
function download() {
  const href = URL.createObjectURL(
    new Blob(['\ufeff', props.text], { type: 'text/plain;charset=utf-8' }),
  )
  const anchor = document.createElement('a')
  anchor.href = href
  anchor.download = 'KAUP-YACHT-' + (props.reference || 'inquiry') + '.txt'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(href), 3000)
  feedback.value = 'rfqSaved'
}
</script>
<template>
  <div class="brief-copy">
    <details ref="preview">
      <summary>{{ t('rfqPreview') }}</summary>
      <textarea ref="field" :value="text" rows="9" :aria-label="t('rfqPreview')" readonly />
    </details>
    <div>
      <button type="button" @click="copy">
        <UIcon name="i-lucide-copy" aria-hidden="true" />{{ t('rfqCopy') }}
      </button>
      <button type="button" @click="download">
        <UIcon name="i-lucide-download" aria-hidden="true" />{{ t('rfqDownload') }}
      </button>
    </div>
    <p role="status">{{ feedback ? t(feedback) : '' }}</p>
  </div>
</template>
<style scoped>
.brief-copy {
  font-size: 14px;
  width: 100%;
  margin-block: 12px;
}
.brief-copy summary {
  cursor: pointer;
  font-weight: 650;
  color: #17374b;
  padding: 8px 0;
}
.brief-copy div {
  display: flex;
  gap: 4px 16px;
  flex-wrap: wrap;
}
.brief-copy button {
  color: #006469;
  font-weight: 640;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  min-height: 44px;
}
.brief-copy button:hover {
  text-decoration: underline;
}
.brief-copy textarea {
  width: 100%;
  color: #193e51;
  background: #fff;
  border: 1px solid #adc3cc;
  border-radius: 5px;
  padding: 10px;
  line-height: 1.65;
  resize: vertical;
}
.brief-copy p {
  color: #006469;
  font-size: 14px;
  line-height: 1.5;
}
.brief-copy p:empty {
  display: none;
}
</style>
