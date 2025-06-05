// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InternalError } from 'core/utils'

export async function getOrgId(input: string): Promise<number> {
  const domain = extractDomain(input.trim())
  if (domain == null) throw new InternalError('Invalid input', 400)
  const cached = localStorage.getItem(domain)
  if (cached) {
    const orgId = parseInt(cached)
    if (!Number.isNaN(orgId)) return orgId
  }
  const record = await retrieveTxtDnsRecord(`_j.${domain}`, [google, cloudflare])
  const orgId = parseInt(record)
  if (Number.isNaN(orgId)) throw new InternalError('Domain value error', 400)
  localStorage.setItem(domain, orgId.toString())
  return orgId
}

function extractDomain(input: string): string | undefined {
  try {
    // Handle case where input is already just a domain
    if (!input.includes('://') && !input.startsWith('//')) {
      // Remove any path, query parameters, or hash if present
      const domainOnly = input.split('/')[0].split('?')[0].split('#')[0]
      return domainOnly || undefined
    }

    // Parse the URL
    const parsedUrl = new URL(input.startsWith('//') ? `http:${input}` : input)
    return parsedUrl.hostname
  } catch {
    return undefined
  }
}

async function retrieveTxtDnsRecord(name: string, providers: DNSProvider[]): Promise<string> {
  let lastError: Error | null = null

  // Try each provider in sequence
  for (const provider of providers) {
    try {
      const response = await fetch(provider.getUrl(name), { headers: { accept: 'application/dns-json' } })
      if (!response.ok) throw new Error(`DNS query failed: ${response.status} ${response.statusText}`)

      const data = await response.json()
      const record = provider.extractRecord(data)

      // If we got a valid record, return it
      if (record) {
        if (record.startsWith('"') && record.endsWith('"')) return record.slice(1, -1)
        return record
      }
      // Otherwise continue to the next provider
    } catch (error) {
      console.error(`Error with provider ${provider.getUrl(name)}:`, error)
      lastError = error as Error
      // Continue to the next provider
    }
  }

  // If we've tried all providers and none worked
  throw lastError ?? new InternalError('Invalid Input. No site found', 400)
}

interface DNSProvider {
  getUrl: (name: string) => string
  extractRecord: (response: any) => string
}

/* eslint-disable @typescript-eslint/no-unsafe-return */

const google: DNSProvider = {
  getUrl: (name) => `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=TXT`,
  extractRecord: (res) => (!res.Answer || res.Answer.length == 0 ? '' : res.Answer[0].data),
}

const cloudflare: DNSProvider = {
  getUrl: (name) => `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=TXT`,
  extractRecord: (res) => (!res.Answer || res.Answer.length == 0 ? '' : res.Answer[0].data),
}
