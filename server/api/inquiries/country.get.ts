import { buyerCountry } from '#shared/utils/buyerCountry'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  // Only a suggestion. The buyer can always choose a different company location.
  return { country: buyerCountry(getRequestHeader(event, 'x-vercel-ip-country')) }
})
