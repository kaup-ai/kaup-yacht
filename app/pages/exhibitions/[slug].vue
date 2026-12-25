<script setup lang="ts">
import { exhibitions } from '#shared/data/editorial'
const slug = String(useRoute().params.slug)
const entry = exhibitions.find((s) => s.slug === slug)
if (!entry) throw createError({ statusCode: 404, statusMessage: 'Page not found' })
</script>
<template><StoryDetail :entry="entry" /></template>
