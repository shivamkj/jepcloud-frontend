// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getInstanceListAdv } from 'app/shared/query-func'
import { instanceListAdv } from 'app/shared/query-keys'
import { useQuery } from 'fe/core/react-query'
import { Search } from 'fe/icons/lucide-react'
import { Table } from 'fe/ui/basic/table'
import { Input } from 'fe/ui/inputs/input'
import { useState } from 'react'
import { SelectedInstance } from '../utils/create-service'

interface Props {
  cloud: number
  region: number
  value?: SelectedInstance
  onChange: (value: SelectedInstance) => void
}

export function AdvancedInstanceSelector({ value, onChange, ...params }: Props) {
  const [searchQuery, setSearchQuery] = useState('')

  const { data: instanceTypes, isLoading } = useQuery({
    queryKey: instanceListAdv(params.cloud, params.region, searchQuery),
    queryFn: getInstanceListAdv
  })

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-orange-200 bg-orange-50 p-3 text-xs text-orange-800">
        Advanced mode gives you direct access to provider-specific instance types. This is recommended for users who
        need specific configurations.
      </div>

      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 size-4 text-gray-500" />
          <Input
            placeholder="Search instance types..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="overflow-hidden rounded-md border">
          <div className="max-h-80 overflow-y-auto">
            <Table className="w-full text-sm">
              <thead className="sticky top-0 z-10 bg-gray-50">
                <tr className="text-xs font-medium text-gray-500">
                  <th>Name</th>
                  <th>vCPU</th>
                  <th>Memory</th>
                  <th>Price</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-500">
                      Loading instance types...
                    </td>
                  </tr>
                ) : (instanceTypes?.length ?? 0) == 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-500">
                      No instance types found matching your search.
                    </td>
                  </tr>
                ) : (
                  instanceTypes!.map((instance) => (
                    <tr
                      key={instance.id}
                      className={value?.id == instance.id ? 'bg-gray-10 text-xs' : 'text-xs'}
                      onClick={() => onChange({ id: instance.id, name: instance.type })}>
                      <td className="font-semibold">{instance.type}</td>
                      <td>{instance.cpu}</td>
                      <td>{instance.memory}</td>
                      <td>${instance.price.toFixed(2)}/hr</td>
                      <td className="text-center">
                        <input
                          type="radio"
                          checked={value?.id == instance.id}
                          onChange={() => onChange({ id: instance.id, name: instance.type })}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  )
}
