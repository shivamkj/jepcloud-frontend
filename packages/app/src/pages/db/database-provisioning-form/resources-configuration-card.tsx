// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseFormReturn } from 'core/form'
import { CardContent, SectionCard } from 'ui/core/card'
import { registerFunc } from 'ui/form'
import { Label } from 'ui/inputs/label'
import { Select } from 'ui/inputs/select'
import { Slider } from 'ui/inputs/slider'
import { dbFormSchema, DBFormValues } from './constants'

interface ResourcesConfigurationCardProps {
  formMethods: UseFormReturn<DBFormValues>
  readOnly: boolean
  instanceOptions: Record<string, Record<string, string[]>>
  estimatedCosts: Record<string, Record<string, number>>
}

export function ResourcesConfigurationCard({
  formMethods,
  readOnly,
  instanceOptions,
  estimatedCosts,
}: ResourcesConfigurationCardProps) {
  const { watch } = formMethods
  const selectedProvider = watch('provider')
  const selectedInstanceCategory = watch('instanceCategory')
  const selectedInstanceType = watch('instanceType')

  const register = registerFunc(formMethods.register, dbFormSchema)

  return (
    <SectionCard
      title="Resources Configuration"
      description="Configure compute and storage resources for your database">
      <CardContent className="space-y-6 pt-6">
        <div className="space-y-4">
          <Select<DBFormValues>
            name="instanceCategory"
            label="Instance Category"
            disabled={readOnly}
            placeholder="Select instance category"
            options={Object.keys(instanceOptions[selectedProvider]).map((category) => ({
              value: category,
              label: category,
            }))}
          />

          <div className="space-y-2">
            <Select<DBFormValues>
              disabled={readOnly}
              name="instanceType"
              label="Instance Type"
              placeholder="Select instance type"
              options={instanceOptions[selectedProvider][selectedInstanceCategory].map((instance) => ({
                value: instance,
                label: instance,
              }))}
            />
            <p className="mt-1 text-sm text-gray-500">
              {selectedInstanceType &&
                `Estimated cost: $${estimatedCosts[selectedProvider][selectedInstanceType] || 0}/month`}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="storage">Storage Size (GB)</Label>
              <span className="text-sm text-gray-500">{watch('storage')} GB</span>
            </div>

            <Slider disabled={readOnly} min={10} max={4000} step={10} className="py-4" {...register('storage')} />
          </div>

          {selectedProvider === 'aws' && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="iops">Provisioned IOPS</Label>
                <span className="text-sm text-gray-500">{watch('iops')} IOPS</span>
              </div>
              <Slider disabled={readOnly} min={1000} max={30000} step={1000} className="py-4" {...register('iops')} />
            </div>
          )}
        </div>
      </CardContent>
    </SectionCard>
  )
}
