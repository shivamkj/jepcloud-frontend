// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Globe, Search } from 'icons/lucide-react'
import { useState } from 'react'
import { Card } from 'ui/basic/card'
import { Input } from 'ui/inputs/input'
import { mockDomain } from './utils/query'
import { SubdomainCard } from './utils/subdomain-card'

export default function DomainDetails() {
  const subdomains = mockDomain.subdomains

  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSubdomain, setExpandedSubdomain] = useState<string | undefined>(undefined)

  const filteredSubdomains = subdomains.filter((subdomain) =>
    subdomain.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function toggleExpand(id: string) {
    setExpandedSubdomain(expandedSubdomain === id ? undefined : id)
  }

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
              filteredSubdomains.map((subdomain, index) => (
                <SubdomainCard
                  key={index}
                  subdomain={subdomain}
                  expandedSubdomain={expandedSubdomain}
                  toggleExpand={toggleExpand}
                />
              ))
            ) : (
              <div className="py-8 text-center">No subdomains found matching your search</div>
            )}
          </div>
        </Card>
      </div>
    </>
  )
}
