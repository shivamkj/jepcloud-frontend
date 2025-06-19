// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { navigate } from 'core/routing'
import { RrAngleSmallRight } from 'icons/rr/fi-rr-angle-small-right'
import { RrPlus } from 'icons/rr/fi-rr-plus'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardHeader } from 'ui/basic/card'
import { Table } from 'ui/basic/table'
import { allProviderKey, fetchAllProvider, ProviderList, providerTypeName } from './utils/query'

export default function ListRegistriesPage() {
  const queryResult = useQuery({ queryKey: allProviderKey, queryFn: fetchAllProvider })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Providers</h1>
        <Button onClick={() => navigate(routes.registryCreate)}>
          <RrPlus className="mr-2 size-4" />
          New Provider
        </Button>
      </div>

      <RenderQueryPage<ProviderList[]>
        result={queryResult}
        render={(allProviders) => (
          <Card>
            <CardHeader title="Your Providers" />
            <CardContent>
              <Table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allProviders.map((provider) => (
                    <tr key={provider.id}>
                      <td className="font-medium">{provider.name}</td>
                      <td>
                        <Badge>{providerTypeName[provider.type]}</Badge>
                      </td>
                      <td className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => console.log('Hello')}>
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
