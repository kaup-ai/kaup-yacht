<script setup lang="ts">
const { t } = useI18n()
const to = useInquiryLink()
</script>
<template>
  <section class="call-section">
    <div class="quote-band">
      <div>
        <h2>{{ t('quoteLead') }}</h2>
        <p>{{ t('quoteDesc') }}</p>
      </div>
      <NuxtLink class="button" :to="to">{{ t('generalRfq') }} ↗</NuxtLink>
    </div>
  </section>
</template>
<style scoped>
.call-section {
  padding: 12px 0 clamp(42px, 6vw, 80px);
}
.quote-band {
  background: #0d3249;
  padding: clamp(28px, 4vw, 54px);
  border-radius: 7px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 26px;
  color: white;
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.quote-band::after {
  position: absolute;
  inset: 0 0 0 auto;
  width: 48%;
  content: '';
  background:
    linear-gradient(90deg, #0d3249, #0d324944),
    url('/images/categories/boats-detail.webp') center 48% / cover;
  z-index: -1;
}
.quote-band h2 {
  font-size: clamp(25px, 2.3vw, 34px);
  font-weight: 620;
  line-height: 1.2;
  margin: 0 0 12px;
  color: white;
}
.quote-band p {
  color: #dcebf1;
  font-size: 16px;
  margin: 0;
  max-width: 550px;
}
.quote-band .button {
  flex: none;
}
@media (max-width: 790px) {
  .quote-band {
    flex-direction: column;
    align-items: flex-start;
  }
  .quote-band::after {
    opacity: 0.27;
    width: 100%;
  }
}
</style>
