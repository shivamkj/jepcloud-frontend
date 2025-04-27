// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseFormReturn } from 'core/form'
import { AlertCircle } from 'icons/lucide-react'
import { Badge } from 'ui/core/badge'
import { CardContent, SectionCard } from 'ui/core/card'
import { registerFunc } from 'ui/form'
import { Label } from 'ui/inputs/label'
import { RadioBtn, RadioGroup } from 'ui/inputs/radio'
import { Select } from 'ui/inputs/select'
import { Slider } from 'ui/inputs/slider'
import { Switch } from 'ui/inputs/switch'
import { Tooltip, TooltipContent, TooltipTrigger } from 'ui/interactive/tooltip'
import { Separator } from 'ui/utils/separator'
import { dbFormSchema, DBFormValues } from './constants'

interface HighAvailabilityCardProps {
  formMethods: UseFormReturn<DBFormValues>
  readOnly: boolean
  regionOptions: Record<string, string[]>
  estimatedCosts: Record<string, Record<string, number>>
}

export function HighAvailabilityCard({
  formMethods,
  readOnly,
  regionOptions,
  estimatedCosts,
}: HighAvailabilityCardProps) {
  const { watch } = formMethods
  const register = registerFunc(formMethods.register, dbFormSchema)
  const selectedProvider = watch('provider')
  const selectedInstanceType = watch('instanceType')
  const haType = watch('haType')

  // // Handle high availability changes
  // function handleHaTypeChange(type: string) {
  //   const setValue = formMethods.setValue
  //   setValue('haType', type as any)
  //   if (type === 'none') {
  //     setValue('highAvailability', false)
  //     setValue('haNodes', 0)
  //     setValue('automaticFailover', false)
  //   } else {
  //     setValue('highAvailability', true)
  //     setValue('haNodes', type === 'same-region' ? 1 : 2)
  //     setValue('automaticFailover', true)
  //   }
  // }

  const baseCost = estimatedCosts[selectedProvider][selectedInstanceType] || 0
  const replicaCost = baseCost * 0.7 * watch('readReplicas')

  return (
    <SectionCard
      title="High Availability & Replication"
      description="Configure high availability and read replicas for your database">
      <CardContent className="space-y-6 pt-6">
        <div className="space-y-6">
          <div className="space-y-4">
            <Label>High Availability Configuration</Label>

            <RadioGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <RadioBtn value="none" className="flex-col p-4" {...register('haType')}>
                <span className="font-medium">No High Availability</span>
                <span className="mt-1 text-sm text-gray-500">Single instance deployment</span>
                <Badge variant="outline" className="mt-2 w-fit">
                  No additional cost
                </Badge>
              </RadioBtn>

              <RadioBtn value="same-region" className="flex-col p-4" {...register('haType')}>
                <span className="font-medium">Same-Region HA</span>
                <span className="mt-1 text-sm text-gray-500">Multi-AZ deployment</span>
                <Badge variant="outline" className="mt-2 w-fit">
                  +50% cost
                </Badge>
              </RadioBtn>

              <RadioBtn value="multi-region" className="flex-col p-4" {...register('haType')}>
                <span className="font-medium">Multi-Region HA</span>
                <span className="mt-1 text-sm text-gray-500">Cross-region deployment</span>
                <Badge variant="outline" className="mt-2 w-fit">
                  +100% cost
                </Badge>
              </RadioBtn>
            </RadioGroup>
          </div>

          {haType !== 'none' && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-2">
                <Switch {...register('automaticFailover')} />
                <Label htmlFor="automaticFailover" className="flex items-center">
                  Enable Automatic Failover
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <AlertCircle className="ml-1 size-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-sm">Automatically promote a standby instance if the primary fails</p>
                    </TooltipContent>
                  </Tooltip>
                </Label>
              </div>

              {haType === 'multi-region' && (
                <Select<DBFormValues>
                  name="secondaryRegion"
                  disabled={readOnly}
                  label="Secondary Region"
                  placeholder="Select secondary region"
                  options={regionOptions[selectedProvider]
                    .filter((r) => r !== formMethods.getValues('region'))
                    .map((region) => ({ value: region, label: region }))}
                />
              )}
            </div>
          )}

          <Separator className="my-4" />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="readReplicas">Read Replicas</Label>
              <span className="text-sm text-gray-500">
                {watch('readReplicas')} {watch('readReplicas') === 1 ? 'replica' : 'replicas'}
              </span>
            </div>

            <Slider disabled={readOnly} className="py-4" {...register('readReplicas')} step={1} min={1} max={5} />
            <p className="text-sm text-gray-500">
              Each read replica costs approximately 70% of the primary instance cost.
              {watch('readReplicas') > 0 &&
                ` Adding ${watch('readReplicas')} replicas will increase cost by ~$${replicaCost}/month.`}
            </p>
          </div>
        </div>
      </CardContent>
    </SectionCard>
  )
}
