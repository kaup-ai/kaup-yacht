import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import {
  countryCodes,
  countryCode,
  countryName,
  countryOptions,
  regionFromZone,
} from '../shared/utils/countries.ts'

test('every country has localized labels and a bundled flag', () => {
  assert.equal(countryCodes.length, 249)
  assert.equal(new Set(countryCodes).size, 249)
  for (const code of countryCodes) {
    assert.ok(existsSync('public/flags/' + code.toLowerCase() + '.svg'), code)
    for (const lang of ['en', 'zh']) assert.notEqual(countryName(code, lang), code)
  }
  const us = countryOptions('zh').find((option) => option.code === 'US')
  assert.equal(us?.label, '美国')
  assert.equal(us?.english, 'United States')
  assert.ok(us?.aliases.includes('USA'))
  assert.equal(countryName('CA', 'zh'), '加拿大')
})

test('network hints accept only listed alpha-2 codes', () => {
  assert.equal(countryCode('us'), 'US')
  for (const value of [null, undefined, '', 'US,CA', 'XX', 'ZZ', 'USA', '1A', '<script>', {}])
    assert.equal(countryCode(value), '')
})

test('device fallback requires exactly one region for a named zone', () => {
  const zones = (code: string) =>
    ['US', 'CA'].includes(code) ? ['America/Shared', 'America/' + code] : undefined
  assert.equal(regionFromZone('America/US', zones), 'US')
  for (const zone of ['UTC', 'Etc/GMT', 'America/Shared', 'Asia/Unknown'])
    assert.equal(regionFromZone(zone, zones), '')
})
