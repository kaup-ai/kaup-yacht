// The return address lives in this tab. Keep product URLs and shares clean.
type ResultPosition = { slug: string; query: Record<string, string>; hash: string }
export function useCatalogReturn() {
  const localePath = useLocalePath()
  const last = useState<ResultPosition | null>('catalog:position', () => null)
  function location(slug: string) {
    const path = localePath('/products')
    const saved = last.value
    if (!saved || saved.slug !== slug) return { path }
    return { path, query: saved.query, hash: saved.hash }
  }
  return { last, location }
}
