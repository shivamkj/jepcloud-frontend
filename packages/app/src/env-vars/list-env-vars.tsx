// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { envVarGroupList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { Copy, Edit, Filter, MoreVertical, Plus, Search, Trash2 } from 'fe/icons/lucide-react'
import { Badge } from 'fe/ui/basic/badge'
import { Button } from 'fe/ui/basic/button'
import { Table } from 'fe/ui/basic/table'
import { Input } from 'fe/ui/inputs/input'
import { DropdownMenu, MenuContent, MenuItem, MenuTrigger } from 'fe/ui/interactive/menu'
import { useState } from 'react'
import { getEnvVarGroupList } from './utils/query'

export default function EnvGroupList() {
  const [searchQuery, setSearchQuery] = useState('')

  const result = useQuery({ queryKey: envVarGroupList(), queryFn: getEnvVarGroupList })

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
          <div className="foreground overflow-hidden rounded-lg p-4 shadow">
            <Table>
              <thead>
                <tr>
                  <th className="w-72">Name</th>
                  <th>Environments</th>
                  <th>Variables</th>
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
                    <td className="space-x-1 text-right">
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
