// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { format } from 'core/lib'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { navigate } from 'core/routing'
import { RrAngleSmallRight } from 'icons/rr/fi-rr-angle-small-right'
import { RrPlus } from 'icons/rr/fi-rr-plus'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardHeader } from 'ui/basic/card'
import { Table } from 'ui/basic/table'
import { allEnvironmentKey, fetchEnvironments } from './utils/query'
import { EnvListing } from './utils/schema'

export function ListEnvironmentsPage() {
  const queryResult = useQuery({ queryKey: allEnvironmentKey, queryFn: fetchEnvironments })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Environments</h1>
        <Button onClick={() => navigate(routes.environmentCreate)}>
          <RrPlus className="mr-2 size-4" />
          New Environment
        </Button>
      </div>

      <RenderQueryPage<EnvListing[]>
        result={queryResult}
        render={(environments) => (
          <Card>
            <CardHeader title="Your Environments" />
            <CardContent>
              <Table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Last Updated</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {environments.map((env) => (
                    <tr key={env.id}>
                      <td className="font-medium">{env.name}</td>
                      <td>
                        <Badge>{env.isProd ? 'Prod' : 'Dev'}</Badge>
                      </td>
                      <td>{format(env.updatedAt, 'MMM dd, yyyy HH:mm')}</td>
                      <td className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => navigate(routes.toEnvironmentDetail(env.id))}>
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
