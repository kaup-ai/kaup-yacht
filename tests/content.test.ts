import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { knowledgeTopics } from '../shared/data/knowledge.ts'
import { exhibitions, news } from '../shared/data/editorial.ts'

function parseFrontmatter(raw: string) {
  const text = raw.replace(/\r\n/g, '\n')
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  assert.ok(match, 'frontmatter block')
  const data: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const separator = line.indexOf(':')
    if (separator < 0) continue
    const key = line.slice(0, separator).trim()
    let value = line.slice(separator + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    data[key] = value
  }
  return { data, body: match[2] }
}

test('every buyer guide has paired English and Chinese articles', () => {
  assert.equal(knowledgeTopics.length, 18)
  const markdownFiles = readdirSync('content/knowledge').filter((file) => file.endsWith('.md'))
  assert.equal(markdownFiles.length, knowledgeTopics.length * 2)
  for (const topic of knowledgeTopics) {
    for (const language of ['en', 'zh'] as const) {
      const path = 'content/knowledge/' + topic.slug + '.' + language + '.md'
      assert.ok(existsSync(path), path)
      const parsed = parseFrontmatter(readFileSync(path, 'utf8'))
      assert.equal(parsed.data.language, language, path)
      assert.equal(parsed.data.translationKey, topic.slug, path)
      assert.equal(parsed.data.order, String(topic.order), path)
      assert.equal(parsed.data.categorySlug, topic.categorySlug, path)
      assert.equal(parsed.data.title, topic.title[language], path + ' title')
      assert.equal(parsed.data.description, topic.description[language], path + ' description')
      assert.ok(parsed.body.length > 200, path + ' body length')
      assert.ok((parsed.body.match(/^## /gm) || []).length >= 2, path + ' headings')
    }
  }
})

test('buyer publications carry original sources and paired summaries', () => {
  assert.equal(news.length, 4)
  assert.equal(exhibitions.length, 4)
  for (const entry of [...news, ...exhibitions]) {
    assert.match(entry.source, /^https:\/\//, entry.slug)
    assert.ok(!entry.slug.includes('demo'), entry.slug)
    assert.ok(entry.title.en.trim() && entry.title.zh.trim(), entry.slug)
    assert.ok(entry.summary.en.trim() && entry.summary.zh.trim(), entry.slug)
  }
})
