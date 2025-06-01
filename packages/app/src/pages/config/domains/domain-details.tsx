// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Shield } from 'icons/lucide-react'
import { Badge } from 'ui/core/badge'
import { Card } from 'ui/core/card'
import { Domain } from './components/domain'
import DomainHeader from './components/domain-header'
import { SubdomainList } from './components/subdomain-list'

// Mock data for demonstration
const mockDomain: Domain = {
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

export function DomainDetails() {
  return (
    <>
      <DomainHeader domain={mockDomain} />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SubdomainList subdomains={mockDomain.subdomains} />
        </div>

        <div className="lg:col-span-1">
          <Card className="p-6">
            <h3 className="mb-4 flex items-center text-xl font-semibold">
              <Shield className="mr-2 size-5" />
              SSL Certificate Summary
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Certificates</span>
                <Badge variant="outline">{mockDomain.subdomains.length}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Active</span>
                <Badge variant="success">
                  {mockDomain.subdomains.filter((s) => s.sslCertificate?.status === 'active').length}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Expiring Soon</span>
                <Badge variant="warning">
                  {mockDomain.subdomains.filter((s) => s.sslCertificate?.status === 'expiring-soon').length}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Expired</span>
                <Badge variant="destructive">
                  {mockDomain.subdomains.filter((s) => s.sslCertificate?.status === 'expired').length}
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

export default DomainDetails
