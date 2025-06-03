// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { DomainListing } from './domain-types'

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
  return mockDomainList
}
