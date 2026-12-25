import { boatFilters, quoteFromFilters } from '#shared/utils/boatSearch'
import { storyFor, storyPath } from '#shared/utils/publications'
import { boatFor } from '#shared/utils/fleet'
import { knowledgeTopics } from '#shared/data/knowledge'
export function useInquiryLink() {
  const route = useRoute()
  const localePath = useLocalePath()
  const { items } = useSelection()
  const { inquiry: homeInquiry } = useHomeSelection()
  return computed(() => {
    const segments = route.path.replace(/^\/zh(?=\/|$)/, '').split('/')
    const [, area, key] = segments
    const query: Record<string, string> = {}
    if (!area) Object.assign(query, homeInquiry.value)
    const boat = area === 'products' ? boatFor(key) : undefined
    if (boat) query.product = boat.id
    if (area === 'products' && !key) {
      const filters = boatFilters(route.query)
      if (
        filters.type ||
        filters.min ||
        filters.max ||
        filters.materials.length ||
        filters.power.length
      ) {
        Object.assign(query, quoteFromFilters(filters))
      }
    }
    if (area === 'categories' && key) query.category = key
    if (area === 'knowledge' && key && knowledgeTopics.some((g) => g.slug === key))
      query.guide = key
    const story = storyFor(key)
    if (story && storyPath(story) === '/' + area + '/' + key) query.story = story.slug
    if (area === 'shortlist' && items.value.length) query.list = '1'
    return { path: localePath('/rfq'), query: area === 'rfq' ? route.query : query }
  })
}
