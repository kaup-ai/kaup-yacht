import { displayShows, showStatus } from '#shared/utils/publications'
import type { Show } from '#shared/types/catalog'
export function useShowCalendar() {
  const at = useState<number>('calendar-time', () => Date.now())
  const update = () => {
    at.value = Date.now()
  }
  let timer: ReturnType<typeof setInterval>
  onMounted(() => {
    update()
    timer = setInterval(update, 60000)
    document.addEventListener('visibilitychange', update)
  })
  onBeforeUnmount(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', update)
  })
  const status = (s: Show) => showStatus(s, at.value)
  const events = computed(() => displayShows(at.value))
  const upcoming = computed(() => events.value.filter((e) => status(e) !== 'past'))
  return { events, status, upcoming }
}
