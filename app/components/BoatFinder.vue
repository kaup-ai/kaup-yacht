<script setup lang="ts">
import { matchingBoats, filterQuery, quoteFromFilters } from '#shared/utils/boatSearch'
import { boatTypes, materials, dimension } from '#shared/utils/fleet'
const { tr } = useLocalized()
const { t } = useI18n()
const localePath = useLocalePath()
const { unit } = useSelection()
const { type, length, hull, limits, selection } = useHomeSelection()
const count = computed(() => matchingBoats(selection.value).length)
const target = computed(() =>
  count.value
    ? { path: localePath('/products'), query: filterQuery(selection.value) }
    : { path: localePath('/rfq'), query: quoteFromFilters(selection.value) },
)
</script>
<template>
  <div class="find">
    <form class="container finder" @submit.prevent="navigateTo(target)">
      <div class="intro-finder">
        <UIcon name="i-lucide-compass" aria-hidden="true" /><strong>{{ t('byUse') }}</strong>
      </div>
      <label
        ><span>{{ t('categoryBoat') }}</span
        ><select v-model="type" name="subcategory">
          <option value="">{{ t('allTypes') }}</option>
          <option v-for="item in boatTypes" :key="item.id" :value="item.id">
            {{ tr(item.name) }}
          </option>
        </select></label
      >
      <label
        ><span>{{ t('lengthField') }}</span
        ><select v-model="length">
          <option v-for="([min, max], i) in limits" :key="i" :value="i">
            {{
              i === 0
                ? t('anyLength')
                : !min
                  ? '≤ ' + dimension(Number(max), unit)
                  : !max
                    ? '≥ ' + dimension(Number(min), unit)
                    : dimension(Number(min), unit) + ' – ' + dimension(Number(max), unit)
            }}
          </option>
        </select></label
      >
      <label
        ><span>{{ t('boatMaterial') }}</span
        ><select v-model="hull" name="p_material">
          <option value="">{{ t('anyMaterial') }}</option>
          <option v-for="(material, k) in materials" :key="k" :value="k">{{ tr(material) }}</option>
        </select></label
      >
      <button type="submit" class="button dark">
        <span aria-live="polite">{{
          count ? t('seeMatches') + ' (' + count + ')' : t('noMatchHelp')
        }}</span>
        →
      </button>
    </form>
  </div>
</template>
<style scoped>
.find {
  border-bottom: 1px solid var(--line);
  background: white;
}
.finder {
  display: grid;
  grid-template-columns: auto 1.35fr 1fr 1fr auto;
  align-items: center;
  gap: clamp(14px, 2.2vw, 34px);
  padding-block: 26px;
}
.intro-finder {
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 20px;
  color: #122f42;
  letter-spacing: -0.02em;
}
.intro-finder .iconify {
  font-size: 30px;
  color: var(--ocean);
}
label {
  border-left: 1px solid var(--line);
  padding-left: clamp(14px, 1.8vw, 28px);
  min-width: 0;
}
label span {
  display: block;
  font-size: 13px;
  color: #526b7b;
}
select {
  padding: 0 4px 0 0;
  border: 0;
  width: 100%;
  font-weight: 590;
  min-height: 35px;
  font-size: 16px;
  cursor: pointer;
  text-overflow: ellipsis;
}
.button {
  padding: 13px 19px;
  background: #12354c;
  white-space: nowrap;
}
@media (max-width: 1080px) {
  .finder {
    grid-template-columns: 1.3fr 1fr 1fr auto;
  }
  .intro-finder {
    display: none;
  }
  label:first-of-type {
    padding: 0;
    border-left: none;
  }
}
@media (max-width: 820px) {
  .finder {
    grid-template-columns: 1fr 1fr;
    gap: 10px 16px;
  }
  .finder label {
    border: none;
    padding: 0;
  }
  .button {
    font-size: 14px;
    padding: 12px;
  }
  .finder select {
    min-height: 44px;
    border-bottom: 1px solid var(--line);
    border-radius: 0;
  }
  .find .container {
    padding-block: 18px;
  }
}
@media (max-width: 520px) {
  .finder label:first-of-type,
  .finder button {
    grid-column: 1/-1;
  }
}
@media (max-width: 370px) {
  .button {
    font-size: 12px;
    padding: 13px 6px;
  }
}
</style>
