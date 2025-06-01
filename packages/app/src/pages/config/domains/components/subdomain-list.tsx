// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Globe, Search } from 'icons/lucide-react'
import { useState } from 'react'
import { Card } from 'ui/core/card'
import { Input } from 'ui/inputs/input'
import { Subdomain } from './domain'
import { SSLCertificateDetails } from './ssl-certificate-details'

interface Props {
  subdomains: Subdomain[]
}

export function SubdomainList({ subdomains }: Props) {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSubdomain, setExpandedSubdomain] = useState<string | null>(null)

  const filteredSubdomains = subdomains.filter((subdomain) =>
    subdomain.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function toggleExpand(id: string) {
    setExpandedSubdomain(expandedSubdomain === id ? null : id)
  }

  return (
    <Card className="p-6">
      <div className="mb-6 flex flex-col items-start justify-between sm:flex-row sm:items-center">
        <h2 className="mb-2 flex items-center text-xl font-semibold sm:mb-0">
          <Globe className="mr-2 size-5" />
          Subdomains & SSL Certificates
        </h2>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2" />
        <Input
          placeholder="Search subdomains..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredSubdomains.length > 0 ? (
          filteredSubdomains.map((subdomain) => (
            <div key={subdomain.id} className="overflow-hidden rounded-lg border">
              <div
                className="flex cursor-pointer items-center justify-between p-4"
                onClick={() => toggleExpand(subdomain.id)}>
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

              {expandedSubdomain === subdomain.id && subdomain.sslCertificate && (
                <div className="border-t p-4">
                  <SSLCertificateDetails certificate={subdomain.sslCertificate} />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="py-8 text-center">No subdomains found matching your search</div>
        )}
      </div>
    </Card>
  )
}
