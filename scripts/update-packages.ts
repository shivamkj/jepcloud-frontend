// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import * as cheerio from 'cheerio'
import { execSync } from 'child_process'
import { setTimeout } from 'timers/promises'

// Add packages to ignore from auto updates
const ignoreUpdates = new Set(['tailwindcss-patch', 'tailwindcss'])

// Update to latest package only after below days of release (for dev only)
const updateAfterDays = 5

const versionIgnoreRegex = /-pre|-experimental|-beta|-alpha|-rc/

interface OutdatedPackage {
  current: string
  wanted: string
  latest: string
  dependencyType: 'dependencies' | 'devDependencies'
}

type PackageName = string
type OutdatedData = Record<PackageName, OutdatedPackage>

interface VersionInfo {
  version: string
  downloads: number
}

async function getVersionsFromNpmPage(packageName: string): Promise<VersionInfo[]> {
  const url = `https://www.npmjs.com/package/${packageName}?activeTab=versions`
  const response = await fetch(url, {})

  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const html = await response.text()
  const $ = cheerio.load(html)
  const versions: VersionInfo[] = []

  // Look for version rows in the versions tab
  // eslint-disable-next-line @cspell/spellchecker
  $('[aria-labelledby="version-history"] tbody tr').each((_, element) => {
    const $row = $(element)
    const versionText = $row.find('td:first-child').text().trim()
    const downloadsText = $row.find('.downloads').text().trim()
    if (versionText == '' || downloadsText == '') {
      throw new Error(`Unable to extract version downloads`)
    }
    const downloads = parseInt(downloadsText.replace(/,/g, ''))
    versions.push({ version: versionText, downloads })
  })

  return versions
}

function compareVersions(a: string, b: string): number {
  // Ignore pre-released/beta/experimental versions
  if (versionIgnoreRegex.exec(a)) return -1

  function parseVersion(part: string) {
    const num = parseInt(part.replace(/[^\d]/g, ''))
    return isNaN(num) ? 0 : num
  }
  const aParts = a.split('.').map(parseVersion)
  const bParts = b.split('.').map(parseVersion)

  for (let i = 0; i < Math.max(aParts.length, bParts.length); i++) {
    const aPart = aParts[i] || 0
    const bPart = bParts[i] || 0

    if (aPart > bPart) return 1
    if (aPart < bPart) return -1
  }

  return 0
}

interface NpmRegistryResponse {
  time: Record<string, string>
}

async function getPackageReleaseDate(packageName: string, version: string): Promise<Date | null> {
  const response = await fetch(`https://registry.npmjs.org/${packageName}`)
  const data: NpmRegistryResponse = await response.json()
  const releaseDate = data.time[version]
  return releaseDate ? new Date(releaseDate) : null
}

async function findBestVersion(packageName: string, currentVersion: string): Promise<string | null> {
  const allVersions = await getVersionsFromNpmPage(packageName)

  if (allVersions.length === 0) {
    console.log(`No version data found for ${packageName}`)
    return null
  }

  const newerVersions = allVersions
    .filter((versionInfo) => compareVersions(versionInfo.version, currentVersion) > 0)
    .sort((a, b) => compareVersions(a.version, b.version))

  if (newerVersions.length === 0) return null

  const currentInfo = allVersions.find((v) => v.version === currentVersion)
  if (currentInfo == null) {
    throw new Error("couldn't find current version info for package: " + packageName)
  }
  const currentDownloads = currentInfo.downloads || 0

  console.log('current:', { version: currentInfo.version, downloads: formatNumber(currentDownloads) })

  let bestVersion = currentVersion
  let bestDownloads = currentDownloads

  console.log('== versions available: ==')
  for (const versionInfo of newerVersions) {
    console.log({ version: versionInfo.version, downloads: formatNumber(versionInfo.downloads) })
    if (versionInfo.downloads > bestDownloads) {
      bestVersion = versionInfo.version
      bestDownloads = versionInfo.downloads
    }
  }

  return bestVersion !== currentVersion ? bestVersion : null
}

function formatNumber(num: number) {
  const numStr = num.toString()
  if (numStr.length <= 3) return numStr

  const lastThree = numStr.slice(-3)
  const remaining = numStr.slice(0, -3)

  return remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
}

function getOutdatedPackages(): OutdatedData {
  try {
    const output = execSync('pnpm outdated --recursive --format json', { encoding: 'utf8' })
    return JSON.parse(output) as OutdatedData
  } catch (error: any) {
    if (error.stdout) return JSON.parse(error.stdout) as OutdatedData
    throw error
  }
}

async function main() {
  const outdatedData = getOutdatedPackages()
  const packagesToUpdate: { name: string; version: string }[] = []

  for (const packageName in outdatedData) {
    if (ignoreUpdates.has(packageName)) continue

    const packageInfo = outdatedData[packageName]
    console.log(`\nAnalyzing ${packageName} ...`)

    if (packageInfo.dependencyType == 'dependencies') {
      // For main dependencies, update only when any version greater than current has been more adopted (based on downloads)
      const bestVersion = await findBestVersion(packageName, packageInfo.current)

      if (bestVersion) {
        packagesToUpdate.push({ name: packageName, version: bestVersion })
        console.log(`✓ ${packageName}: ${packageInfo.current} -> ${bestVersion}`)
      } else {
        console.log(`✗ ${packageName}: staying at ${packageInfo.current} (no better version found)`)
      }
    } else {
      // For main dev dependencies, update to latest after some days of release
      const updateAfterDate = new Date(Date.now() - updateAfterDays * 24 * 60 * 60 * 1000)
      const releaseDate = await getPackageReleaseDate(packageName, packageInfo.latest)
      if (releaseDate == null) {
        throw new Error('unable to get release date for package ' + packageName)
      }
      if (releaseDate < updateAfterDate) {
        packagesToUpdate.push({ name: packageName, version: packageInfo.latest })
        console.log(`✓ ${packageName}: ${packageInfo.current} -> ${packageInfo.latest}`)
      } else {
        console.log(`✗ ${packageName}: staying at ${packageInfo.current} (no better version found)`)
      }
    }
    await setTimeout(1000) // Longer delay to be respectful to npm
  }

  if (packagesToUpdate.length > 0) {
    console.log(`\nUpdating ${packagesToUpdate.length} packages...`)
    for (const pkg of packagesToUpdate) {
      console.log(`Updating ${pkg.name} to ${pkg.version}`)
      execSync(`pnpm update ${pkg.name}@${pkg.version} -r`, { stdio: 'inherit' })
    }
  } else {
    console.log('No packages to update')
  }
}

main().catch(console.error)
