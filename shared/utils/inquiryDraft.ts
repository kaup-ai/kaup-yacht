import type { AttachmentMeta } from '../types/catalog.ts'
import { MAX_FILES } from './quote.ts'

type Suggestion = { zh: string; en: string }

// Keep everything the buyer typed. Replace only an intact template at the
// edge of the draft, never individual model numbers inside their own words.
export function updateSuggestion(message: string, prior: Suggestion | undefined, next = '') {
  if (!prior) return message
  for (const suggestion of [prior.en, prior.zh]) {
    if (!suggestion) continue
    if (message === suggestion) return next
    if (message.startsWith(suggestion)) {
      const extra = message.slice(suggestion.length)
      return next ? next + extra : extra.trimStart()
    }
    if (message.endsWith(suggestion)) {
      const extra = message.slice(0, -suggestion.length)
      return next ? extra + next : extra.trimEnd()
    }
  }
  return message
}

// Reuse a draft only while the original shortlist is being revised. When the
// buyer starts a different list, shipping details and files must stay behind.
type ListDraft = {
  models: string[]
  message: string
  autoQuestion?: Suggestion
  asks: string[]
  reviewList: boolean
}

export function reviseListDraft<T extends ListDraft>(prior: T, fresh: T): T {
  if (!fresh.models.some((id) => prior.models.includes(id))) return fresh
  const changed = fresh.models.join(',') !== prior.models.join(',')
  const nextTemplate = fresh.message
  const priorTemplate = prior.autoQuestion
  const message = priorTemplate
    ? updateSuggestion(prior.message, priorTemplate, nextTemplate)
    : [nextTemplate, prior.message].filter(Boolean).join('\n\n')
  const changedMode = !!priorTemplate !== !!fresh.autoQuestion
  const defaults = priorTemplate ? ['rfqSpecs', 'rfqDoc'] : ['rfqPrice', 'rfqLead']
  const customTopics = prior.asks.join(',') !== defaults.join(',')
  return {
    ...prior,
    models: fresh.models,
    message,
    autoQuestion: fresh.autoQuestion,
    asks: changedMode && !customTopics ? fresh.asks : prior.asks,
    reviewList: changed || prior.reviewList,
  }
}

// File bytes stay on the buyer's device. Validate the same metadata at
// both ends so an invalid name can be corrected before submitting.
export function validFileReference(file: AttachmentMeta) {
  return (
    !!file.name.trim() &&
    file.name.length <= 255 &&
    !/[\\/]/.test(file.name) &&
    (file.type || '').length <= 128 &&
    Number.isSafeInteger(file.size) &&
    file.size >= 0 &&
    !Array.from(file.name + (file.type || '')).some((c) => c.charCodeAt(0) < 32)
  )
}

export function addFileReferences(current: AttachmentMeta[], chosen: AttachmentMeta[]) {
  const files = current.slice()
  for (const file of chosen) {
    if (
      files.some(
        (old) => old.name === file.name && old.type === file.type && old.size === file.size,
      )
    )
      continue
    if (files.length >= MAX_FILES || !validFileReference(file)) return null
    files.push(file)
  }
  return files
}
