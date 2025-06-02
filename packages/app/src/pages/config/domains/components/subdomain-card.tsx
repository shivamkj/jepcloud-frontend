// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { formatDistanceToNow } from 'core/lib'
import { Calendar, Clock, RefreshCw, Shield } from 'icons/lucide-react'
import { Button } from 'ui/core/button'
import { SSLCertificate, Subdomain } from './domain-types'

interface Props {
  subdomain: Subdomain
  expandedSubdomain: string | undefined
  toggleExpand: (id: string) => void
}

export function SubdomainCard({ subdomain, expandedSubdomain, toggleExpand }: Props) {
  return (
    <div key={subdomain.id} className="overflow-hidden rounded-lg border">
      <div className="flex cursor-pointer items-center justify-between p-4" onClick={() => toggleExpand(subdomain.id)}>
        <div>
          <h3 className="font-medium">{subdomain.name}</h3>
          <p className="text-sm">
            {subdomain.type} Record • {subdomain.value}
          </p>
        </div>
        <div>
          <div className="text-sm text-gray-800">View Details</div>
        </div>
      </div>

      {expandedSubdomain === subdomain.id && subdomain.sslCertificate && certDetails(subdomain.sslCertificate)}
    </div>
  )
}

function certDetails(certificate: SSLCertificate) {
  const expiresIn = formatDistanceToNow(new Date(certificate.expiresAt), { addSuffix: true })
  const issuedAt = new Date(certificate.issuedAt).toLocaleDateString()
  const lastRenewal = new Date(certificate.lastRenewal).toLocaleDateString()

  function getStatusColor() {
    switch (certificate.status) {
      case 'active':
        return 'text-green-600'
      case 'expiring-soon':
        return 'text-yellow-600'
      case 'expired':
        return 'text-red-600'
      default:
        return ''
    }
  }

  return (
    <div className="border-t p-4">
      <div className="space-y-4">
        <div className="flex items-center">
          <Shield className={`mr-2 size-5 ${getStatusColor()}`} />
          <h4 className="font-medium">SSL Certificate Details</h4>
        </div>

        <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
          <div>
            <p className="mb-1">Provider</p>
            <p>{certificate.provider}</p>
          </div>
          <div>
            <p className="mb-1">Status</p>
            <p className={getStatusColor()}>{certificate.status === 'active' ? 'Active' : 'Expiring Soon'}</p>
          </div>
          <div>
            <p className="mb-1">Issued At</p>
            <div className="flex items-center">
              <Calendar className="mr-1 size-4" />
              <span>{issuedAt}</span>
            </div>
          </div>
          <div>
            <p className="mb-1">Expires</p>
            <div className="flex items-center">
              <Clock className="mr-1 size-4" />
              <span className={expiresIn.includes('ago') ? 'text-red-500' : ''}>{expiresIn}</span>
            </div>
          </div>
          <div>
            <p className="mb-1">Last Renewal</p>
            <div className="flex items-center">
              <RefreshCw className="mr-1 size-4" />
              <span>{lastRenewal}</span>
            </div>
          </div>
          <div>
            <p className="mb-1">Auto Renewal</p>
            <p>{certificate.autoRenewal ? 'Enabled' : 'Disabled'}</p>
          </div>
        </div>

        <div className="pt-2">
          <Button size="sm" variant="outline" className="mr-2">
            <RefreshCw className="mr-2 size-4" />
            Renew Certificate
          </Button>
        </div>
      </div>
    </div>
  )
}
