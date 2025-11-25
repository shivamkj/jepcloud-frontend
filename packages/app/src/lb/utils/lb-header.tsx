// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { lbList } from 'app/shared/query-keys'
import { confirmDelete } from 'fe/core/components/confirm-delete'
import { queryClient } from 'fe/core/react-query'
import { deletes } from 'fe/core/request'
import { getProjectId } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { Clock, Globe, MapPin, Settings, Shield, Trash2 } from 'fe/icons/lucide-react'
import { Badge } from 'fe/ui/basic/badge'
import { Button } from 'fe/ui/basic/button'
import { Card } from 'fe/ui/basic/card'
import { DropdownMenu, MenuContent, MenuItem, MenuTrigger } from 'fe/ui/interactive/menu'
import { LBInfo } from './types'

interface LbHeaderProps {
  id: number
  data: LBInfo
}

export function LbHeader({ data, id }: LbHeaderProps) {
  async function deleteLb() {
    await deletes(`${apiUrl}/p/${getProjectId()}/lb/${id}`)
    await queryClient.invalidateQueries({ queryKey: lbList() })
    toast.success('Load Balancer deletion has started')
  }

  return (
    <Card>
      <div className="flex items-start justify-between p-6">
        <div>
          <h1 className="mb-2 text-2xl font-semibold text-gray-900">{data.name}</h1>
          <p className="mb-4 font-mono text-sm text-gray-600">{data.dnsName}</p>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Globe className="size-4" />
              <span className="capitalize">{data.scheme}</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield className="size-4" />
              <span className="capitalize">{data.type}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="size-4" />
              <span>{new Date(data.createdTime).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="size-4" />
              <span>{data.availabilityZones.length} AZs</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 space-x-2">
          <Badge variant={getVariant(data.state)}>{data.state}</Badge>

          <DropdownMenu>
            <MenuTrigger asChild>
              <Button variant="ghost" size="sm" className="space-x-2">
                <Settings className="size-4" />
                <label>Settings</label>
              </Button>
            </MenuTrigger>
            <MenuContent>
              <MenuItem
                label="Delete"
                className="text-red-600"
                icon={<Trash2 className="mr-2 size-4" />}
                onClick={() => confirmDelete(() => deleteLb(), 'Load Balancer')}
              />
            </MenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Card>
  )
}

function getVariant(state: string) {
  switch (state) {
    case 'active':
      return 'success'
    case 'provisioning':
      return 'secondary'
    case 'failed':
      return 'destructive'
    default:
      return 'default'
  }
}
