import { boatFilters, quoteFromFilters } from '#shared/utils/boatSearch'
const limits = [
  ['', ''],
  ['', '10'],
  ['10', '15'],
  ['15', '20'],
  ['20', '25'],
  ['25', ''],
] as const

// Only vessel preferences are shared across the two languages. Keep this
// state per Nuxt request/tab, never in a module-level ref or persistent store.
export function useHomeSelection() {
  const featureIndex = useState('home:feature', () => 0)
  const type = useState('home:type', () => '')
  const length = useState('home:length', () => 0)
  const hull = useState('home:hull', () => '')
  const selection = computed(() => {
    const [min, max] = limits[length.value] || limits[0]
    return {
      ...boatFilters({}),
      type: type.value,
      min: min || '',
      max: max || '',
      materials: hull.value ? [hull.value] : [],
    }
  })

  const inquiry = computed<Record<string, string>>(() => {
    if (length.value || hull.value) return quoteFromFilters(selection.value)
    const q: Record<string, string> = {}
    if (type.value) {
      q.category = 'boats'
      q.subcategory = type.value
    }
    return q
  })
  return { featureIndex, type, length, hull, limits, selection, inquiry }
}
