// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getDomainsList } from 'app/shared/query-func'
import { domainsList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { confirmDelete } from 'fe/core/components/confirm-delete'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { RrAngleSmallRight } from 'fe/icons/rr/fi-rr-angle-small-right'
import { RrPlus } from 'fe/icons/rr/fi-rr-plus'
import { RrTrash } from 'fe/icons/rr/fi-rr-trash'
import { Badge } from 'fe/ui/basic/badge'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardHeader } from 'fe/ui/basic/card'
import { Table } from 'fe/ui/basic/table'
import { deleteDomain, getProvider } from './utils/query'
import { DomainListing } from './utils/types'

export default function DomainsList() {
  const queryResult = useQuery({ queryKey: domainsList(), queryFn: getDomainsList })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Domains</h1>
        <Button onClick={() => navigate(routes.newDomain)}>
          <RrPlus className="mr-2 size-4" />
          New Domain
        </Button>
      </div>

      <RenderQueryPage<DomainListing[]>
        result={queryResult}
        render={(environments) => (
          <Card>
            <CardHeader title="Your Domains" />
            <CardContent>
              <Table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Provider</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {environments.map((domain) => (
                    <tr key={domain.id}>
                      <td className="font-medium">{domain.name}</td>
                      <td>
                        <Badge>{getProvider(domain.provider)}</Badge>
                      </td>
                      <td className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => confirmDelete(() => deleteDomain(domain.id), 'Domain')}>
                          <RrTrash className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => navigate(routes.toDomainDetails(domain.id))}>
                          View Details <RrAngleSmallRight className="ml-2 size-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </CardContent>
          </Card>
        )}
      />
    </div>
  )
}
