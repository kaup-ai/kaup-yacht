<script setup lang="ts">
import type { Boat } from '#shared/types/catalog'
import { titleOf } from '#shared/utils/fleet'
const props = defineProps<{ product: Boat; compact?: boolean }>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { toggle, isSaved, items } = useSelection()
const saved = computed(() => isSaved(props.product.id))
const full = ref(false)
watch(
  () => items.value.length,
  () => {
    full.value = false
  },
)
function leave(event: FocusEvent) {
  const target = event.relatedTarget
  if (!(target instanceof Node) || !(event.currentTarget as HTMLElement).contains(target))
    full.value = false
}
function change() {
  full.value = !toggle(props.product.id)
}
</script>
<template>
  <div class="save-wrap" @keydown.esc="full = false" @focusout="leave">
    <button
      type="button"
      class="save-boat"
      :class="{ compact }"
      :aria-pressed="saved"
      :aria-label="t(saved ? 'selectedBoat' : 'selectBoat') + ' · ' + titleOf(product, locale)"
      @click="change"
    >
      <UIcon
        :name="saved ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'"
        aria-hidden="true"
      /><span :class="{ 'sr-only': compact }">{{ t(saved ? 'selectedBoat' : 'selectBoat') }}</span>
    </button>
    <p v-if="full" role="alert">
      {{ t('selectTooMany') }}
      <NuxtLink :to="localePath('/shortlist')">{{ t('seeList') }} →</NuxtLink>
    </p>
  </div>
</template>
<style scoped>
.save-wrap {
  position: relative;
  display: inline-flex;
}
.save-boat {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 650;
  line-height: 1.3;
  color: #17445b;
  min-height: 44px;
  min-width: 44px;
  padding: 8px 12px;
  border: 1px solid #beccd5;
  border-radius: 5px;
  cursor: pointer;
  background: white;
}
.save-boat [class*='iconify'] {
  font-size: 18px;
}
.save-boat.compact {
  background: #fffffff2;
  box-shadow: 0 2px 7px #0a223823;
  border-radius: 50%;
  padding: 0;
  border-color: transparent;
}
@media (hover: hover) {
  .save-boat:hover {
    color: #005e65;
    border-color: #006b70;
    background: #e8f5f5;
  }
}
.save-boat[aria-pressed='true'] {
  background: #006b70;
  color: white;
  border-color: #006b70;
}
.save-wrap p {
  position: absolute;
  top: calc(100% + 5px);
  right: 0;
  min-width: min(210px, 65vw);
  background: white;
  color: #153c57;
  box-shadow: 0 8px 18px #0a223833;
  border: 1px solid #bed4da;
  z-index: 8;
  padding: 12px;
  font-size: 14px;
  line-height: 1.5;
}
.save-wrap a {
  display: block;
  color: #00666c;
  text-decoration: underline;
}
</style>
