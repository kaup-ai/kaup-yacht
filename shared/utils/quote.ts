export const CONTACT_LIMITS = { company: 150, email: 254, message: 2400, destination: 100 }
export const MAX_FILES = 5
export const validEmail = (value: string) =>
  /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value) && value.length <= CONTACT_LIMITS.email
export function calendarDay(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
export function validDate(value: string, today: string) {
  return (
    !value ||
    (/^\d{4}-\d\d-\d\d$/.test(value) &&
      value >= today &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().slice(0, 10) === value)
  )
}
export function isToken(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(value)
  )
}
