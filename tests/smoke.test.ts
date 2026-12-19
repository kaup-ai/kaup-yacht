import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('workspace metadata matches the kaup-yacht Nuxt project', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
  assert.equal(pkg.name, 'kaup-yacht')
  assert.equal(pkg.private, true)
  assert.equal(pkg.license, 'UNLICENSED')
  assert.equal(pkg.packageManager, 'pnpm@10.28.2')
})
