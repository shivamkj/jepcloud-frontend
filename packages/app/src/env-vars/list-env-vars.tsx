// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { navigate } from 'core/routing'
import { Copy, Edit, Filter, MoreVertical, Plus, Search, Trash2 } from 'icons/lucide-react'
import { useState } from 'react'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Table } from 'ui/basic/table'
import { Input } from 'ui/inputs/input'
import { DropdownMenu, MenuContent, MenuItem, MenuTrigger } from 'ui/interactive/menu'
import { fetchEnvVariableGroups } from './utils/query'

export default function EnvGroupList() {
  const [searchQuery, setSearchQuery] = useState('')

  const result = useQuery({
    queryKey: ['envVariableGroups'],
    queryFn: fetchEnvVariableGroups,
  })

  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Environment Variable Groups</h1>
          <p className="mt-1 text-sm text-gray-500">Manage environment variables across different environments</p>
        </div>
      </div>

      <div className="my-6 flex items-center justify-between">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search groups..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 size-4" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="mr-2 size-4" />
            New Group
          </Button>
        </div>
      </div>

      <RenderQueryPage
        result={result}
        render={(envGroups) => (
          <div className="foreground overflow-hidden rounded-lg shadow">
            <Table>
              <thead>
                <tr>
                  <th className="w-72">Name</th>
                  <th>Environments</th>
                  <th>Variables</th>
                  <th>Last Updated</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {envGroups.map((group) => (
                  <tr key={group.id}>
                    <td className="font-medium">{group.name}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {group.environments.map((env) => (
                          <Badge key={env} variant="outline">
                            {env}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td>{group.variablesCount}</td>
                    <td>{new Date(group.updatedAt).toLocaleDateString()}</td>
                    <td className="text-right space-x-1">
                      <Button size="sm" variant="outline" onClick={() => navigate(routes.envGroupView)}>
                        View
                      </Button>
                      <DropdownMenu>
                        <MenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="size-4" />
                          </Button>
                        </MenuTrigger>
                        <MenuContent>
                          <MenuItem label="Edit" icon={<Edit className="mr-2 size-4" />} />
                          <MenuItem label="Duplicate" icon={<Copy className="mr-2 size-4" />} />
                          <MenuItem label="Delete" className="text-red-600" icon={<Trash2 className="mr-2 size-4" />} />
                        </MenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      />
    </>
  )
}
