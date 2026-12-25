import { boatFilters, filterQuery, matchingBoats, type BoatFilters } from '#shared/utils/boatSearch'
import { displayLengthInput, parseLengthInput } from '#shared/utils/lengthInput'

export function useCatalogFilters() {
  const localePath = useLocalePath()
  const route = useRoute()
  const { unit } = useSelection()
  const filters = computed(() => boatFilters(route.query))
  const draft = ref(boatFilters(route.query))
  const drawer = ref<HTMLDialogElement>()
  const open = ref(false)
  const bounds = ['min', 'max'] as const
  const input = reactive({ min: '', max: '' })
  const numberError = reactive({ min: false, max: false })
  const invalid = computed(() => {
    if (numberError.min || numberError.max) return 'lengthInputError'
    const { min, max } = draft.value
    return min && max && Number(min) > Number(max) ? 'badRange' : ''
  })
  const resultCount = computed(() => (invalid.value ? 0 : matchingBoats(draft.value).length))

  function updateLimit(event: Event, side: (typeof bounds)[number]) {
    const value = (event.target as HTMLInputElement).value
    input[side] = value
    const parsed = parseLengthInput(value, unit.value)
    numberError[side] = parsed === null
    if (parsed !== null) draft.value[side] = parsed
  }
  function refreshBounds() {
    for (const side of bounds) {
      if (!numberError[side]) input[side] = displayLengthInput(draft.value[side], unit.value)
    }
  }
  function resetDraft(next = boatFilters(route.query)) {
    draft.value = next
    numberError.min = numberError.max = false
    refreshBounds()
  }
  watch(unit, refreshBounds, { immediate: true })

  // Keep one form and one set of input IDs. On small screens the same form
  // moves into a modal dialog that handles focus trapping and Escape.
  function closeDrawer() {
    if (!open.value) return
    drawer.value?.close()
    open.value = false
  }
  function cancelDrawer() {
    closeDrawer()
    resetDraft()
    document.querySelector<HTMLButtonElement>('.filter-toggle')?.focus({ preventScroll: true })
  }
  async function openDrawer() {
    if (!drawer.value || open.value) return
    resetDraft()
    open.value = true
    await nextTick()
    if (open.value) drawer.value?.showModal()
  }
  let desktop: MediaQueryList | undefined
  function resize() {
    if (desktop?.matches && open.value) cancelDrawer()
  }
  onMounted(() => {
    desktop = window.matchMedia('(min-width: 861px)')
    desktop.addEventListener('change', resize)
  })
  onBeforeUnmount(() => {
    desktop?.removeEventListener('change', resize)
    closeDrawer()
  })

  watch(
    () => route.query,
    (query) => {
      closeDrawer()
      resetDraft(boatFilters(query))
    },
  )

  async function showResults(next: BoatFilters, focus = true) {
    const query = filterQuery(next)
    closeDrawer()
    await navigateTo({ path: localePath('/products'), query, hash: '#catalog-top' })
    if (focus) {
      await nextTick()
      document.getElementById('catalog-top')?.focus({ preventScroll: true })
    }
  }
  function apply() {
    if (invalid.value) return
    return showResults(draft.value)
  }
  function sortBy(event: Event) {
    const sort = (event.target as HTMLSelectElement).value
    return showResults({ ...filters.value, sort }, false)
  }
  function clearFilters() {
    const { q, sort } = filters.value
    resetDraft(boatFilters({ q, sort }))
    if (!open.value) return apply()
  }
  function clearSearch() {
    return showResults({ ...filters.value, q: '', sort: 'updated' })
  }
  return {
    filters,
    draft,
    drawer,
    open,
    openDrawer,
    cancelDrawer,
    clearFilters,
    clearSearch,
    bounds,
    input,
    invalid,
    numberError,
    updateLimit,
    resultCount,
    showResults,
    sortBy,
    apply,
  }
}
