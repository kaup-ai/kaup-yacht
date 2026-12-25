<script setup lang="ts">
const { unit, setUnit } = useSelection()
const { t } = useI18n()
</script>
<template>
  <div class="units" role="group" :aria-label="t('dimensionUnit')">
    <button
      v-for="u in ['m', 'ft'] as const"
      :key="u"
      type="button"
      :aria-pressed="unit === u"
      :title="t(u === 'm' ? 'metres' : 'feet')"
      @click="setUnit(u)"
    >
      {{ u }}
    </button>
  </div>
</template>
<style scoped>
.units {
  display: inline-flex;
  background: white;
  color: #254154;
  border: 1px solid #c4d4dc;
  border-radius: 5px;
  overflow: hidden;
  flex-shrink: 0;
}
.units button {
  font-size: 14px;
  min-width: 44px;
  padding: 7px 10px;
  font-weight: 650;
  cursor: pointer;
}
.units button[aria-pressed='true'] {
  background: #11354c;
  color: white;
}
.units button:focus-visible {
  outline-offset: -3px;
}
</style>
