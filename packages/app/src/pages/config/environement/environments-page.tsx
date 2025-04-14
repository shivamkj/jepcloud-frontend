// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { useQuery } from 'core/react-query'
import { navigate } from 'core/routing'
import { RrAngleSmallRight } from 'icons/rr/fi-rr-angle-small-right'
import { RrPlus } from 'icons/rr/fi-rr-plus'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardHeader } from 'ui/core/card'
import { Table } from 'ui/core/table'
import { Skeleton } from 'ui/utils/skeleton'
import { allEnvironmentKey, fetchEnvironments } from './utils'

export function EnvironmentsList() {
  const {
    data: environments,
    isLoading,
    isError,
  } = useQuery({ queryKey: allEnvironmentKey, queryFn: fetchEnvironments })

  function formatDate(dateString: string) {
    return new Date(dateString).toISOString()
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-500">Failed to load environments. Please try again.</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-gray-900">Environments</h1>
        <Button onClick={() => navigate(routes.environmentCreate)}>
          <RrPlus className="mr-2 size-4" />
          New Environment
        </Button>
      </div>

      <Card>
        <CardHeader title="Your Environments" />
        <CardContent>
          {isLoading ? (
            <div>
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="mb-2 h-12 w-full" />
              ))}
            </div>
          ) : environments?.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <p className="mb-4">No environments created yet</p>
              <Button variant="outline" onClick={() => navigate(routes.environmentCreate)}>
                Create your first environment
              </Button>
            </div>
          ) : (
            <Table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Last Updated</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {environments?.map((env) => (
                  <tr key={env.id}>
                    <td className="font-medium">{env.name}</td>
                    <td>
                      <Badge>{env.type}</Badge>
                    </td>
                    <td>{formatDate(env.updatedAt)}</td>
                    <td className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => navigate(routes.toEnvironmentDetail(env.id))}>
                        View Details <RrAngleSmallRight className="ml-2 size-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
