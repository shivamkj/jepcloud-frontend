// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { DomainData } from '../new-domain'
import { DomainDetails, DomainListing } from './types'

export const allDomainKey = ['domain']

export function DomainKey(id: string) {
  return ['domain', id]
}

// Mock API functions - replace with real API calls in production
const mockDomainList: DomainListing[] = [
  {
    id: '1',
    name: 'example.com',
    provider: 'Cloudflare',
    updatedAt: '2022-01-15T00:00:00Z',
  },
  {
    id: '2',
    name: 'test.com',
    provider: 'Cloudflare',
    updatedAt: '2024-01-15T00:00:00Z',
  },
]

export async function fetchDomainList(): Promise<DomainListing[]> {
  await wait(800)
  return [...mockDomainList]
}

const providerName: Record<number, string> = {
  1: 'Cloudflare',
  2: 'Route53',
}

export async function createDomain(domain: DomainData) {
  await wait(500)
  const date = new Date()
  mockDomainList.push({
    id: date.getMilliseconds().toString(),
    name: domain.name,
    provider: providerName[domain.provider],
    updatedAt: date.toUTCString(),
  })
}

// Mock data for demonstration
export const mockDomain: DomainDetails = {
  id: '1',
  name: 'example.com',
  provider: 'Cloudflare',
  subdomains: [
    {
      id: '101',
      name: 'api.example.com',
      sslIssuer: "Let's Encrypt",
      issuedAt: '2023-06-10T00:00:00Z',
      expiresAt: '2023-09-10T00:00:00Z',
    },
    {
      id: '102',
      name: 'www.example.com',
      sslIssuer: "Let's Encrypt",
      issuedAt: '2023-05-15T00:00:00Z',
      expiresAt: '2023-08-15T00:00:00Z',
    },
    {
      id: '103',
      name: 'app.example.com',
      sslIssuer: "Let's Encrypt",
      issuedAt: '2023-07-01T00:00:00Z',
      expiresAt: '2023-10-01T00:00:00Z',
    },
  ],
}
