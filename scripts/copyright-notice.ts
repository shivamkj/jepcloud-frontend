// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { execSync } from 'child_process'
import * as fs from 'fs'
import isCI from 'is-ci'
import * as path from 'path'

// Set strict mode
process.on('unhandledRejection', (err) => {
  console.error(err)
  process.exit(1)
})

// Cache file path
const CACHE_FILE = path.join(process.cwd(), 'node_modules/.tmp/.copyright-cache.json')
const MESSAGE_FILE = './copyright.msg'
const copyrightMessage = fs.readFileSync(MESSAGE_FILE, 'utf8') + '\n'

main()

interface CacheEntry {
  lastChecked: number
  mtime: number
}

type Cache = Map<string, CacheEntry>

// Load cache
function loadCache(): Cache {
  if (isCI) return new Map()
  if (fs.statSync(MESSAGE_FILE).mtimeMs > (fs.statSync(CACHE_FILE, { throwIfNoEntry: false })?.mtimeMs ?? 0)) {
    return new Map()
  }
  if (fs.existsSync(CACHE_FILE)) {
    const object = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'))
    return new Map(object)
  }
  return new Map()
}

// Save cache
function saveCache(cache: Cache): void {
  if (isCI) return
  fs.writeFileSync(CACHE_FILE, JSON.stringify(Array.from(cache.entries()), null, 2))
}

// Check if file needs to be processed based on cache
function needsProcessing(filename: string, cache: Cache): boolean {
  const stats = fs.statSync(filename)
  const mtime = stats.mtimeMs

  const cacheEntry = cache.get(filename)
  if (!cacheEntry) return true

  return mtime > cacheEntry.mtime
}

// Update cache entry
function updateCache(filename: string, cache: Cache): void {
  const stats = fs.statSync(filename)
  cache.set(filename, {
    lastChecked: Date.now(),
    mtime: stats.mtimeMs,
  })
}

// Process copyright messages
function processCopyrightMsg(files: string[]): boolean {
  let addedCopyright = false
  const cache = loadCache()

  for (const file of files) {
    if (!needsProcessing(file, cache)) continue

    if (!isCI) console.info(`Checking copyright notice in ${file}`)
    const fileContent = fs.readFileSync(file, 'utf8')
    updateCache(file, cache)

    if (!fileContent.startsWith(copyrightMessage)) {
      fs.writeFileSync(file, addCopyright(fileContent))
      addedCopyright = true
    }
  }

  saveCache(cache)
  return addedCopyright
}

function addCopyright(fileContent: string) {
  if (fileContent.includes('Copyright (©)')) {
    return copyrightMessage + fileContent.split('\n').slice(3).join('\n')
  }
  return copyrightMessage + fileContent
}

// Get files for checking & adding copyright message
function listFiles(): string[] {
  /* eslint-disable @cspell/spellchecker */
  const command = `
find . -type f \\( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \\) \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path './packages/external-lib/build/*' \
  -not -path './.pnpm-store/*' \
  -not -path './shadcn/*' \
  -not -path './packages/icons*'
`
  /* eslint-enable @cspell/spellchecker */
  const output = execSync(command, { encoding: 'utf8' })
  return output.trim().split('\n').filter(Boolean)
}

// Main function
function main(): void {
  const files = listFiles()
  const addedCopyright = processCopyrightMsg(files)

  // Check if any file was changed
  if (addedCopyright) {
    console.error('Some files were missing the copyright notice and have been modified. Please commit the changes.')
    process.exit(1)
  } else {
    console.info('All files have the correct copyright notice.')
    process.exit(0)
  }
}
