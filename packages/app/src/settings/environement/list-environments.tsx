// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { getEnvList } from 'app/shared/query-func'
import { envList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { confirmDelete } from 'fe/core/components/confirm-delete'
import { queryClient, RenderQueryPage, useQuery } from 'fe/core/react-query'
import { deletes } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { RrAngleSmallRight } from 'fe/icons/rr/fi-rr-angle-small-right'
import { RrPlus } from 'fe/icons/rr/fi-rr-plus'
import { RrTrash } from 'fe/icons/rr/fi-rr-trash'
import { Badge } from 'fe/ui/basic/badge'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardHeader } from 'fe/ui/basic/card'
import { Table } from 'fe/ui/basic/table'
import { EnvListing } from './utils/schema'

async function deleteEnv(pid: number, envId: number) {
  await deletes(`${apiUrl}/p/${pid}/env/${envId}`)
  toast.success('Environment Deleted')
  await queryClient.invalidateQueries({ queryKey: envList() })
}

export function ListEnvironmentsPage() {
  const pid = getProjectId()
  const query = useQuery({ queryKey: envList(), queryFn: getEnvList })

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
        result={query}
        render={(environments) => (
          <Card>
            <CardHeader title="Your Environments" />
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
                  {environments.map((env) => (
                    <tr key={env.id}>
                      <td className="font-medium">{env.name}</td>
                      <td>
                        <Badge>{env.prod ? 'Prod' : 'Internal'}</Badge>
                      </td>
                      <td className="space-x-2 text-right">
                        <Button variant="ghost" size="sm" onClick={() => navigate(routes.toEnvironmentDetail(env.id))}>
                          View Details <RrAngleSmallRight className="ml-2 size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => confirmDelete(() => deleteEnv(pid, env.id), 'Environment')}>
                          <RrTrash className="size-4" />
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
