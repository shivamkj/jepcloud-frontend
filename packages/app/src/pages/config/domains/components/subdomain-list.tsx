// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Globe, Search } from 'icons/lucide-react'
import { useState } from 'react'
import { Card } from 'ui/core/card'
import { Input } from 'ui/inputs/input'
import { Subdomain } from './domain-types'
import { SubdomainCard } from './subdomain-card'

interface Props {
  subdomains: Subdomain[]
}

export function SubdomainList({ subdomains }: Props) {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSubdomain, setExpandedSubdomain] = useState<string | undefined>(undefined)

  const filteredSubdomains = subdomains.filter((subdomain) =>
    subdomain.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function toggleExpand(id: string) {
    setExpandedSubdomain(expandedSubdomain === id ? undefined : id)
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
  )
}
