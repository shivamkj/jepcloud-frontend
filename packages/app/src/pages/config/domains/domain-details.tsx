// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { formatDistanceToNow } from 'core/lib'
import { Calendar, Clock, Globe } from 'icons/lucide-react'
import { Badge } from 'ui/core/badge'
import { Card } from 'ui/core/card'
import type { DomainDetails } from './components/domain-types'
import { SubdomainList } from './components/subdomain-list'

// Mock data for demonstration
const mockDomain: DomainDetails = {
  id: '1',
  name: 'example.com',
  registrar: 'Cloudflare',
  status: 'active',
  createdAt: '2022-01-15T00:00:00Z',
  expiresAt: '2024-01-15T00:00:00Z',
  autoRenew: true,
  subdomains: [
    {
      id: '101',
      name: 'api.example.com',
      type: 'A',
      value: '192.168.1.1',
      sslCertificate: {
        id: 'cert-101',
        provider: "Let's Encrypt",
        issuedAt: '2023-06-10T00:00:00Z',
        expiresAt: '2023-09-10T00:00:00Z',
        status: 'active',
        autoRenewal: true,
        lastRenewal: '2023-06-10T00:00:00Z',
      },
    },
    {
      id: '102',
      name: 'www.example.com',
      type: 'CNAME',
      value: 'example.com',
      sslCertificate: {
        id: 'cert-102',
        provider: "Let's Encrypt",
        issuedAt: '2023-05-15T00:00:00Z',
        expiresAt: '2023-08-15T00:00:00Z',
        status: 'active',
        autoRenewal: true,
        lastRenewal: '2023-05-15T00:00:00Z',
      },
    },
    {
      id: '103',
      name: 'app.example.com',
      type: 'A',
      value: '192.168.1.2',
      sslCertificate: {
        id: 'cert-103',
        provider: "Let's Encrypt",
        issuedAt: '2023-07-01T00:00:00Z',
        expiresAt: '2023-10-01T00:00:00Z',
        status: 'expiring-soon',
        autoRenewal: true,
        lastRenewal: '2023-07-01T00:00:00Z',
      },
    },
  ],
}

export default function DomainDetails() {
  const expiresIn = formatDistanceToNow(new Date(mockDomain.expiresAt), { addSuffix: true })

  return (
    <>
      {/* Domain Header */}
      <Card className="p-6">
        <div className="flex flex-row items-center justify-between">
          <div className="mb-4 flex items-center md:mb-0">
            <div className="mr-4 rounded-full p-3">
              <Globe className="size-8" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">{mockDomain.name}</h1>
              <div className="text-sm">
                Registered with {mockDomain.registrar}
                <Badge variant={mockDomain.status === 'active' ? 'default' : 'outline'} className="ml-2">
                  {mockDomain.status}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex flex-row gap-8">
            <div className="flex items-center">
              <Calendar className="mr-2 size-4" />
              <span className="mr-1">Created:</span>
              <span>{new Date(mockDomain.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center">
              <Clock className="mr-2 size-4" />
              <span className="mr-1">Expires:</span>
              <span className={expiresIn.includes('ago') ? 'text-red-500' : ''}>{expiresIn}</span>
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
