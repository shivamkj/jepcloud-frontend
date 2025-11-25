// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { getRegistryList } from 'app/shared/query-func'
import { registryList } from 'app/shared/query-keys'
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
import { RegistryListing, registryNames } from './utils/schema'

async function deleteRegistry(id: number) {
  await deletes(`${apiUrl}/p/${getProjectId()}/cr/${id}`)
  toast.success('Container Registry Deleted')
  await queryClient.invalidateQueries({ queryKey: registryList() })
}

export default function ListRegistriesPage() {
  const queryResult = useQuery({ queryKey: registryList(), queryFn: getRegistryList })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Container Registries</h1>
        <Button onClick={() => navigate(routes.registryCreate)}>
          <RrPlus className="mr-2 size-4" />
          New Registry
        </Button>
      </div>

      <RenderQueryPage<RegistryListing[]>
        result={queryResult}
        render={(allRegistry) => (
          <Card>
            <CardHeader title="Your Registries" />
            <CardContent>
              <Table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Visibility</th>
                    <th>Provider</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allRegistry.map((registry) => (
                    <tr key={registry.id}>
                      <td className="font-medium">{registry.name}</td>
                      <td>
                        <Badge>{registry.private ? 'Private' : 'Public'}</Badge>
                      </td>
                      <td>{registryNames[registry.provider]}</td>
                      <td className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(routes.toRegistryDetail(registry.id))}>
                          View Details <RrAngleSmallRight className="ml-2 size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => confirmDelete(() => deleteRegistry(registry.id), 'Container Registry')}>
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
