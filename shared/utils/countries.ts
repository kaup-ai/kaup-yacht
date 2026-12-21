// ISO 3166-1 alpha-2. Each code has a matching local 4:3 flag.
export const countryCodes = (
  'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ ' +
  'CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET ' +
  'FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ' +
  'ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY ' +
  'MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ ' +
  'OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ ' +
  'TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'
).split(' ')

export function countryCode(value: unknown) {
  if (typeof value !== 'string' || !/^[a-z]{2}$/i.test(value)) return ''
  const code = value.toUpperCase()
  return countryCodes.includes(code) ? code : ''
}

export function countryName(code: string, lang: string) {
  if (!countryCode(code)) return ''
  return new Intl.DisplayNames(lang, { type: 'region' }).of(code) || code
}

export function countryOptions(lang: string) {
  const en = new Intl.DisplayNames('en', { type: 'region' })
  const zh = new Intl.DisplayNames('zh', { type: 'region' })
  const order = new Intl.Collator(lang)
  const aliases: Record<string, string> = {
    US: 'USA America',
    GB: 'UK Britain',
    AE: 'UAE',
    CN: 'PRC',
    KR: 'South Korea',
    TR: 'Turkey',
  }
  return countryCodes
    .map((code) => {
      const english = en.of(code) || code,
        chinese = zh.of(code) || code
      return {
        code,
        label: lang === 'zh' ? chinese : english,
        english,
        chinese,
        aliases: aliases[code] || '',
      }
    })
    .sort((a, b) => order.compare(a.label, b.label))
}

type ZoneLocale = Intl.Locale & { getTimeZones?: () => string[]; timeZones?: string[] }

export function regionFromZone(
  zone: string,
  zonesFor = (code: string) => {
    const locale = new Intl.Locale('und-' + code) as ZoneLocale
    return locale.getTimeZones?.() ?? locale.timeZones
  },
) {
  if (!zone.includes('/') || zone.startsWith('Etc/')) return ''
  const matches = countryCodes.filter((code) => zonesFor(code)?.includes(zone))
  return matches.length === 1 ? matches[0]! : ''
}
