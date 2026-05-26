#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifestPath = resolve(repoRoot, 'flatpay.json')
const readmePath = resolve(repoRoot, 'README.md')

const fail = (msg) => {
  console.error(`sync-readme-preview: ${msg}`)
  process.exit(1)
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
const previewUrl = manifest.previewUrl
if (typeof previewUrl !== 'string' || previewUrl.trim() === '') {
  fail('flatpay.json is missing a non-empty "previewUrl" field')
}

const readme = await readFile(readmePath, 'utf8')
const match = readme.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
if (!match) {
  fail('README.md does not start with a YAML frontmatter block')
}

const [fullBlock, body] = [match[0], match[1]]
const previewLine = `preview: ${previewUrl}`
const hasPreview = /^preview:\s*.*$/m.test(body)
const nextBody = hasPreview
  ? body.replace(/^preview:\s*.*$/m, previewLine)
  : `${body}\n${previewLine}`

if (nextBody === body) {
  console.log('sync-readme-preview: README preview URL already in sync')
  process.exit(0)
}

const nextReadme = readme.replace(fullBlock, `---\n${nextBody}\n---\n`)
await writeFile(readmePath, nextReadme)
console.log(`sync-readme-preview: README preview URL synced to ${previewUrl}`)
