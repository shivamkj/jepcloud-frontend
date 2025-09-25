// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { getLBList } from 'app/shared/query-func'
import { lbList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { confirmDelete } from 'core/components/confirm-delete'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { deletes } from 'core/request'
import { getProjectId, navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Settings, Trash2 } from 'icons/lucide-react'
import { RrPlus } from 'icons/rr/fi-rr-plus'
import { useState } from 'react'
import { Button } from 'ui/basic/button'
import { DropdownMenu, MenuContent, MenuItem, MenuTrigger } from 'ui/interactive/menu'
import { Tabs, TabsContent, TabsList, TabsTrigger, TabValue } from 'ui/interactive/tabs'

export default function LoadBalancers() {
  const [selectedLb, setSelectedLb] = useState(0)
  const query = useQuery({ queryKey: lbList(), queryFn: getLBList })

  async function deleteLb(id: number) {
    await deletes(`${apiUrl}/p/${getProjectId()}/lb/${id}`)
    await queryClient.invalidateQueries({ queryKey: lbList() })
    toast.success('Load Balancer deletion has started')
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl text-gray-900">Load Balancers</h1>
        <Button onClick={(_) => navigate(routes.newLoadBalancer)} size="sm" variant="outline">
          <RrPlus className="mr-2 size-4" />
          New Load Balancer
        </Button>
      </div>

      <RenderQueryPage
        result={query}
        render={(loadBalancers) => {
          return (
            <Tabs
              defaultValue={selectedLb}
              onValueChange={setSelectedLb as React.Dispatch<React.SetStateAction<TabValue>>}>
              <TabsList className="mb-4 grid grid-cols-4">
                {loadBalancers.map((lb, index) => (
                  <TabsTrigger key={index} value={index}>
                    <span className="ml-2">{lb.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {loadBalancers.map((lb, index) => (
                <TabsContent key={index} value={index} className="space-y-3">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="mb-2 text-2xl font-semibold text-gray-800">{lb.name}</div>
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
                          onClick={() => confirmDelete(() => deleteLb(lb.id), 'Load Balancer')}
                        />
                      </MenuContent>
                    </DropdownMenu>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          )
        }}
      />
    </div>
  )
}
