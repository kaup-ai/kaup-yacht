import {
  boatFor,
  MAX_SELECTION,
  mergeSelection,
  restoreItems,
  validQuantity,
  type Item,
  type Unit,
} from '#shared/utils/fleet'

const key = 'ky:boats:1'
export function useSelection() {
  const items = useState<Item[]>('selected-vessels', () => [])
  // An unfinished edit belongs to the current tab. It can follow the buyer
  // to the inquiry form, but must never replace a saved valid quantity.
  const pending = useState<Record<string, string | number>>('selection:unfinished', () => ({}))
  const quantities = computed<Record<string, string | number>>(() =>
    Object.fromEntries(
      items.value.map(({ model, quantity }) => [model, pending.value[model] ?? quantity]),
    ),
  )
  const listRound = useState('selection:round', () => 0)
  const unit = useState<Unit>('measurement', () => 'm')
  const ready = useState('loaded-selection', () => false)
  const inMemoryOnly = useState('storage-blocked', () => false)
  const selected = computed(() =>
    items.value.map(({ model, quantity }) => ({ boat: boatFor(model)!, quantity })),
  )
  const isSaved = (model: string) => items.value.some((i) => i.model === model)
  function restore() {
    if (ready.value) return
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || '{}')
      items.value = restoreItems(saved?.items)
      unit.value = saved?.unit === 'ft' ? 'ft' : 'm'
    } catch {
      inMemoryOnly.value = true
    }
    ready.value = true
  }
  function persist() {
    try {
      sessionStorage.setItem(key, JSON.stringify({ items: items.value, unit: unit.value }))
      inMemoryOnly.value = false
    } catch {
      inMemoryOnly.value = true
    }
  }
  function toggle(model: string) {
    if (isSaved(model)) {
      Reflect.deleteProperty(pending.value, model)
      items.value = items.value.filter((i) => i.model !== model)
      if (!items.value.length) listRound.value++
    } else if (boatFor(model)?.id === model && items.value.length < MAX_SELECTION)
      items.value.push({ model, quantity: 1 })
    else return false
    persist()
    return true
  }
  function addGroup(models: string[]) {
    restore()
    const added = mergeSelection(items.value, models)
    if (!added) return false
    items.value = added
    persist()
    return true
  }
  function setQuantity(model: string, quantity: number | string) {
    const item = items.value.find((i) => i.model === model)
    if (!item) return
    if (!validQuantity(quantity)) {
      pending.value[model] =
        typeof quantity === 'number' && Number.isFinite(quantity) ? quantity : ''
      return
    }
    Reflect.deleteProperty(pending.value, model)
    if (item.quantity !== quantity) {
      item.quantity = quantity
      persist()
    }
  }
  function setUnit(value: Unit) {
    unit.value = value
    persist()
  }
  return {
    items,
    listRound,
    selected,
    unit,
    ready,
    inMemoryOnly,
    restore,
    toggle,
    addGroup,
    setQuantity,
    quantities,
    isSaved,
    setUnit,
  }
}
