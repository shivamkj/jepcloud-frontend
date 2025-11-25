// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getLBList } from 'app/shared/query-func'
import { lbList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { RrPlus } from 'fe/icons/rr/fi-rr-plus'
import { Button } from 'fe/ui/basic/button'
import { Tabs, TabsContent, TabsList, TabsTrigger, ValueChangeCallback } from 'fe/ui/interactive/tabs'
import { useState } from 'react'
import { LoadBalancerInfo } from './utils/load-balancer-info'

export default function LoadBalancers() {
  const [selectedLb, setSelectedLb] = useState(0)
  const query = useQuery({ queryKey: lbList(), queryFn: getLBList })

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
            <Tabs defaultValue={selectedLb} onValueChange={setSelectedLb as ValueChangeCallback}>
              <TabsList className="mb-4 grid grid-cols-4">
                {loadBalancers.map((lb, index) => (
                  <TabsTrigger key={index} value={index}>
                    <span className="ml-2">{lb.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {loadBalancers.map((lb, index) => (
                <TabsContent key={index} value={index} className="space-y-3">
                  <LoadBalancerInfo id={lb.id} />
                </TabsContent>
              ))}
            </Tabs>
          )
        }}
      />
    </div>
  )
}
