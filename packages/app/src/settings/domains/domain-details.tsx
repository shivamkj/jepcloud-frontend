// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getDomainDetails } from 'app/shared/query-func'
import { domainDetails } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate, useParams } from 'fe/core/routing'
import { Globe, Search } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { Card } from 'fe/ui/basic/card'
import { Input } from 'fe/ui/inputs/input'
import { useState } from 'react'
import { getProvider } from './utils/query'
import { SubdomainCard } from './utils/subdomain-card'

export default function DomainDetails() {
  const { id } = useParams<{ id: string }>()
  // const subdomains = mockDomain.subdomains

  const queryResult = useQuery({ queryKey: domainDetails(id), queryFn: getDomainDetails })
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSubdomain, setExpandedSubdomain] = useState<number | undefined>(undefined)

  // const filteredSubdomains = subdomains.filter((subdomain) =>
  //   subdomain.name.toLowerCase().includes(searchTerm.toLowerCase())
  // )

  function toggleExpand(id: number) {
    setExpandedSubdomain(expandedSubdomain === id ? undefined : id)
  }

  return (
    <RenderQueryPage
      result={queryResult}
      render={(result) => (
        <>
          {/* Domain Header */}
          <Card className="p-6">
            <div className="flex flex-row items-center justify-between">
              <div className="mb-4 flex items-center md:mb-0">
                <Globe className="mr-4 size-8" />
                <div>
                  <h1 className="text-2xl font-semibold">{result.domain.name}</h1>
                  <div className="text-sm">Registered with {getProvider(result.domain.provider)}</div>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-8">
            <Card className="p-6">
              <div className="mb-6 flex flex-col items-start justify-between sm:flex-row sm:items-center">
                <h2 className="mb-2 flex items-center text-xl font-semibold sm:mb-0">
                  <Globe className="mr-2 size-5" />
                  Sub Domains & Certificates
                </h2>
                <Button onClick={() => navigate(routes.toNewSubDomain(id))}>Add New</Button>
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
                {(result.subdomains?.length ?? 0) > 0 ? (
                  result.subdomains!.map((cert, index) => (
                    <SubdomainCard
                      key={index}
                      subdomain={cert}
                      expandedSubdomain={expandedSubdomain}
                      toggleExpand={toggleExpand}
                    />
                  ))
                ) : (
                  <div className="py-8 text-center">No certificates found</div>
                )}
              </div>
            </Card>
          </div>
        </>
      )}
    />
  )
}
