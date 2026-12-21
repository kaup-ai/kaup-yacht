import { countryCode } from '#shared/utils/countries'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  // Display suggestion only. Never infer eligibility or identity from this header.
  return { country: countryCode(getRequestHeader(event, 'x-vercel-ip-country')) }
})
