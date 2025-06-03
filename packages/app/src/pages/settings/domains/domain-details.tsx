// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Globe } from 'icons/lucide-react'
import { Card } from 'ui/core/card'
import type { DomainDetails } from './components/domain-types'
import { SubdomainList } from './components/subdomain-list'

// Mock data for demonstration
const mockDomain: DomainDetails = {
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

export default function DomainDetails() {
  return (
    <>
      {/* Domain Header */}
      <Card className="p-6">
        <div className="flex flex-row items-center justify-between">
          <div className="mb-4 flex items-center md:mb-0">
            <Globe className="mr-4 size-8" />
            <div>
              <h1 className="text-2xl font-semibold">{mockDomain.name}</h1>
              <div className="text-sm">Registered with {mockDomain.provider}</div>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-8">
        <SubdomainList subdomains={mockDomain.subdomains} />
      </div>
    </>
  )
}
