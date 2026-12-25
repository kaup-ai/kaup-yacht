<script setup lang="ts">
const { isZh } = useLocalized()
const { t } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig().public
const preview = String(config.previewOnly) === 'true' && config.inquiryMode === 'local'
const offline = !preview && config.inquiryMode !== 'relay'
useYachtSeo({
  title: () => t('rfqAgreement') + ' | KAUP YACHT',
  description: () => t('rfqUsage'),
  path: '/privacy',
  index: false,
})
</script>
<template>
  <article class="container info-page">
    <div class="page-intro">
      <h1>{{ t('rfqAgreement') }}</h1>
      <p v-if="preview">{{ t('rfqTest') }}</p>
    </div>
    <template v-if="isZh">
      <h2>选船与切换语言</h2>
      <p>
        清单在当前标签页的会话存储中保留型号、数量和长度单位。移除型号可清理对应记录。公司、邮箱与留言仅保留在当前页面的内存中，刷新会清空这些内容。浏览器自身的自动填充和您主动下载的文件由您管理。
      </p>
      <h2>国家或地区</h2>
      <p>
        如果托管服务提供了网络所在国家或地区代码，表单会给出建议。您可以改为公司注册或经营所在地。网站不请求设备的精确位置。
      </p>
      <h2>提交与文件</h2>
      <p v-if="offline">
        当前仅可在浏览器中整理、复制或下载询盘。网站不会接收表单或附件，文件清单只包含名称、类型和大小。
      </p>
      <p v-else>
        询盘会记录公司、国家或地区、联系邮箱、采购项目以及您填写的其他信息，用于核对需求和回复。文件选择器仅记录文件名、类型和大小，不上传文件内容。请勿提交证件、付款信息或未授权的技术资料。
      </p>
      <p v-if="preview">
        此版本将测试询盘存入运行预览的电脑上的私有目录。提交后的记录与本机清单分开保存。清空清单不会删除这些记录，请向本机维护人提供回执编号以便查询或删除。
      </p>
      <p v-else-if="!offline">
        请保留询盘编号。如需核对、更正或删除询盘，请在联系表单中注明原编号，并使用原联系邮箱。
      </p>
    </template>
    <template v-else>
      <h2>Saved boats and language changes</h2>
      <p>
        This tab stores boat IDs, quantities and the length unit in session storage. Remove a boat
        to clear that selection. The site keeps unsent contact details and notes in memory until you
        refresh. Your browser may manage autofill and any files you choose to download separately.
      </p>
      <h2>Company country or region</h2>
      <p>
        If the host provides a country or region code for your connection, it appears as a
        suggestion. Change it to your company's location. The form does not request precise device
        location.
      </p>
      <h2>Submitting an inquiry</h2>
      <p v-if="offline">
        You can prepare, copy or download a draft in your browser. The site does not receive the
        form or files. File references include names, types and sizes only.
      </p>
      <p v-else>
        The inquiry includes your company, country or region, email, requested items and any
        optional details you enter. These details support review and follow-up. Selecting a file
        records its name, type and size only. Do not include identity documents, payment details or
        restricted drawings.
      </p>
      <p v-if="preview">
        Test inquiries are saved in a private directory on the computer hosting this preview.
        Removing a boat from your shortlist does not delete a submitted record. Give the local site
        maintainer the reference to locate or remove it.
      </p>
      <p v-else-if="!offline">
        Keep the reference number. For access, correction or deletion requests, use the inquiry form
        with the original email address and reference.
      </p>
    </template>
    <NuxtLink :to="localePath('/rfq')" class="text-link">{{ t('contactNav') }} →</NuxtLink>
  </article>
</template>
<style scoped>
.info-page {
  max-width: 800px;
  padding: 24px 0 72px;
}
.info-page h2 {
  font-weight: 630;
  font-size: 22px;
  margin: 18px 0 8px;
}
.info-page p {
  font-size: 16px;
  line-height: 1.8;
  color: #355269;
}
</style>
