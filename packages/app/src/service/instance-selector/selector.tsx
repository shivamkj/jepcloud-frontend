// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getInstanceList } from 'app/shared/query-func'
import { instanceList } from 'app/shared/query-keys'
import { useQuery } from 'fe/core/react-query'
import { Settings } from 'fe/icons/lucide-react'
import { CardDescription, CardTitle } from 'fe/ui/basic/card'
import { Label } from 'fe/ui/inputs/label'
import { Switch } from 'fe/ui/inputs/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger, ValueChangeCallback } from 'fe/ui/interactive/tabs'
import { Separator } from 'fe/ui/utils/separator'
import { useState } from 'react'
import { instanceCategories } from '.'
import { SelectedInstance } from '../utils/create-service'
import { AdvancedInstanceSelector } from './advanced-selector'
import { InstanceTypeCard } from './instance-type-card'

interface Props {
  cloud: number
  region: number
  instanceType: SelectedInstance | undefined
  setInstanceType: (type: SelectedInstance | undefined) => void
}

export function InstanceSelectorBase({ instanceType, setInstanceType, ...params }: Props) {
  const [selectedCategory, setSelectedCategory] = useState('1')
  const [advancedMode, setAdvancedMode] = useState(false)

  // Fetch instance types based on the selected category
  const { data: instanceTypes, isLoading } = useQuery({
    queryKey: instanceList(params.cloud, params.region, selectedCategory),
    queryFn: getInstanceList
  })

  function onAdvanceChange(value: boolean) {
    setAdvancedMode(value)
    setInstanceType(undefined) // Reset instance type when advance mode changes
  }

  return (
    <div className="flex flex-col space-y-1.5">
      <div className="flex items-center justify-between">
        <div>
          <CardTitle>Select Instance Type</CardTitle>
          <CardDescription>Choose the right instance for your application needs</CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="advanced-mode" checked={advancedMode} onChange={(e) => onAdvanceChange(e.target.checked)} />
          <Label htmlFor="advanced-mode" className="flex items-center">
            <Settings className="mr-1 size-4" />
            Advanced Mode
          </Label>
        </div>
      </div>

      <div className="p-6">
        {!advancedMode ? (
          <div className="space-y-4">
            <Tabs defaultValue={selectedCategory} onValueChange={setSelectedCategory as ValueChangeCallback}>
              <TabsList className="mb-4 grid grid-cols-4">
                {instanceCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id}>
                    {category.icon}
                    <span className="ml-2">{category.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {instanceCategories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="space-y-3">
                  <div className="mb-2 text-sm text-gray-800">{category.description}</div>

                  <Separator className="my-2" />

                  <div className="-mr-1 h-[320px] overflow-y-auto pr-1">
                    {isLoading ? (
                      <div className="grid animate-pulse grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                          <div key={i} className="h-24 rounded-lg bg-gray-100"></div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {instanceTypes?.map((instance) => (
                          <button
                            type="button"
                            key={instance.id}
                            className="relative disabled:opacity-50"
                            onClick={() => setInstanceType({ id: instance.id, name: instance.type })}>
                            <InstanceTypeCard instance={instance} isSelected={instanceType?.id == instance.id} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        ) : (
          <AdvancedInstanceSelector
            cloud={params.cloud}
            region={params.region}
            value={instanceType}
            onChange={setInstanceType}
          />
        )}
      </div>
    </div>
  )
}
